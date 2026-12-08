import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const RECITER_NAME = 'Yasin Ullah';
const TIMEZONE = 'Asia/Karachi';

const PKT_PARTS_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false
});

const PKT_WEEKDAY_FORMATTER = new Intl.DateTimeFormat('en-US', {
  timeZone: TIMEZONE,
  weekday: 'long'
});

function extractArrayLiteral(source, declarationName) {
  const marker = `const ${declarationName} =`;
  const startIdx = source.indexOf(marker);
  if (startIdx === -1) {
    throw new Error(`Could not find ${declarationName} in index.html`);
  }
  const openBracketIdx = source.indexOf('[', startIdx + marker.length);
  if (openBracketIdx === -1) {
    throw new Error(`Could not find opening bracket for ${declarationName}`);
  }

  let depth = 0;
  let quote = null;
  let escaped = false;

  for (let i = openBracketIdx; i < source.length; i += 1) {
    const ch = source[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (quote) {
      if (ch === '\\') {
        escaped = true;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch;
      continue;
    }
    if (ch === '[') {
      depth += 1;
    } else if (ch === ']') {
      depth -= 1;
      if (depth === 0) {
        return source.slice(openBracketIdx, i + 1);
      }
    }
  }
  throw new Error(`Unbalanced brackets while extracting ${declarationName}`);
}

function loadAppCore(indexHtmlPath) {
  const html = fs.readFileSync(indexHtmlPath, 'utf8');
  const azkarLiteral = extractArrayLiteral(html, 'DEFAULT_AZKAR');
  const routinesLiteral = extractArrayLiteral(html, 'DEFAULT_ROUTINES');
  const context = {};
  vm.runInNewContext(
    `azkar = ${azkarLiteral}; routines = ${routinesLiteral};`,
    context
  );
  if (!Array.isArray(context.azkar) || context.azkar.length === 0) {
    throw new Error('Parsed DEFAULT_AZKAR is empty');
  }
  return {
    azkar: context.azkar,
    routines: Array.isArray(context.routines) ? context.routines : []
  };
}

function getPktParts(date = new Date()) {
  const parts = PKT_PARTS_FORMATTER.formatToParts(date);

  const map = {};
  for (const p of parts) {
    if (p.type !== 'literal') {
      map[p.type] = p.value;
    }
  }
  const hourNum = Number(map.hour) % 24;
  const hourStr = String(hourNum).padStart(2, '0');
  const dateKey = `${map.year}-${map.month}-${map.day}`;
  const timeStr = `${hourStr}:${map.minute}:${map.second}`;
  const weekday = PKT_WEEKDAY_FORMATTER.format(date);

  return {
    dateKey,
    timeStr,
    hourNum,
    weekday,
    pktDateTime: `${dateKey} ${timeStr} PKT`,
    utcIso: date.toISOString()
  };
}

function resolveSessions(requestedSession, pktHour) {
  const normalized = (requestedSession || 'auto').toLowerCase().trim();
  if (normalized === 'both') return ['morning', 'evening'];
  if (normalized === 'morning' || normalized === 'subah') return ['morning'];
  if (normalized === 'evening' || normalized === 'shaam') return ['evening'];
  // Auto mode. A delayed evening run can cross PKT midnight; hours 00–03 still
  // belong to the previous day's evening, not to the new day's morning.
  if (pktHour < 4) return ['evening'];
  return pktHour < 12 ? ['morning'] : ['evening'];
}

function isAutoSession(requestedSession) {
  const normalized = (requestedSession || 'auto').toLowerCase().trim();
  return !['both', 'morning', 'subah', 'evening', 'shaam'].includes(normalized);
}

// Resolve which PKT day a run belongs to. A late evening run (00:00–03:59 PKT)
// is attributed to the previous day so it fills that day's missing Evening column
// instead of creating an early Morning entry for the new day.
function resolveTargetDay(nowPkt, requestedSession) {
  if (!isAutoSession(requestedSession) || nowPkt.hourNum >= 4) {
    return { dateKey: nowPkt.dateKey, weekday: nowPkt.weekday };
  }
  const [year, month, day] = nowPkt.dateKey.split('-').map(Number);
  const previous = new Date(Date.UTC(year, month - 1, day) - 86400000);
  const weekday = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'long' }).format(previous);
  return { dateKey: previous.toISOString().slice(0, 10), weekday };
}

function calculateStreaks(dayKeys) {
  const sorted = [...dayKeys].sort();
  if (sorted.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  const toDayNumber = (key) => {
    const [y, m, d] = key.split('-').map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  };

  let longest = 1;
  let running = 1;
  for (let i = 1; i < sorted.length; i += 1) {
    if (toDayNumber(sorted[i]) - toDayNumber(sorted[i - 1]) === 1) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 1;
    }
  }

  const todayNum = toDayNumber(getPktParts(new Date()).dateKey);
  const lastNum = toDayNumber(sorted[sorted.length - 1]);
  let current = 0;
  if (todayNum - lastNum <= 1) {
    current = 1;
    for (let i = sorted.length - 2; i >= 0; i -= 1) {
      if (toDayNumber(sorted[i + 1]) - toDayNumber(sorted[i]) === 1) {
        current += 1;
      } else {
        break;
      }
    }
  }

  return { currentStreak: current, longestStreak: longest };
}

const MORNING_ONLY_IDS = new Set([
  'subah_asbahna',
  'subah_bika_asbahna',
  'subah_ushhiduka',
  'subah_nimah',
  'subah_fathahu'
]);

const EVENING_ONLY_IDS = new Set([
  'shaam_amsayna',
  'shaam_bika_amsayna',
  'shaam_ushhiduka',
  'shaam_nimah'
]);

function buildSessionAzkarList(sessionType, azkarList, routines) {
  const routineId = sessionType === 'morning' ? 'routine_subah' : 'routine_shaam';
  const routine = routines.find((r) => r.id === routineId);
  const azkarById = new Map(azkarList.map((z) => [z.id, z]));
  const excludedIds = sessionType === 'morning' ? EVENING_ONLY_IDS : MORNING_ONLY_IDS;
  const ordered = [];
  const seen = new Set();

  if (routine && Array.isArray(routine.steps)) {
    for (const step of routine.steps) {
      const zikr = azkarById.get(step.zikrId);
      if (!zikr || seen.has(zikr.id) || excludedIds.has(zikr.id)) continue;
      seen.add(zikr.id);
      ordered.push({
        ...zikr,
        sessionCount: Math.max(1, Number(zikr.defaultCount) || 1, Number(step.count) || 1)
      });
    }
  }

  for (const zikr of azkarList) {
    if (seen.has(zikr.id) || excludedIds.has(zikr.id)) continue;
    seen.add(zikr.id);
    ordered.push({
      ...zikr,
      sessionCount: Math.max(1, Number(zikr.defaultCount) || 1)
    });
  }

  return ordered;
}

function executeSession(sessionType, azkarList, trigger) {
  const startNow = new Date();
  const startPkt = getPktParts(startNow);
  const itemsCompleted = [];
  let sessionRepetitions = 0;
  const categoryBreakdown = {};

  for (let idx = 0; idx < azkarList.length; idx += 1) {
    const zikr = azkarList[idx];
    const target = Math.max(1, Number(zikr.sessionCount || zikr.defaultCount) || 1);
    const zikrStartTime = getPktParts(new Date()).timeStr;
    let completedReps = 0;
    for (let rep = 1; rep <= target; rep += 1) {
      completedReps += 1;
      sessionRepetitions += 1;
    }
    const zikrEndTime = getPktParts(new Date()).timeStr;
    categoryBreakdown[zikr.category] = (categoryBreakdown[zikr.category] || 0) + completedReps;
    itemsCompleted.push({
      index: idx + 1,
      id: zikr.id,
      name: zikr.name,
      category: zikr.category,
      count: completedReps,
      arabic: zikr.arabic,
      translit: zikr.translit,
      urdu: zikr.urdu,
      english: zikr.english,
      fazilat: zikr.fazilat,
      startedTime: zikrStartTime,
      completedTime: zikrEndTime
    });
  }

  const endPkt = getPktParts(new Date());
  return {
    sessionType,
    label: sessionType === 'morning' ? 'Morning Session (Subah)' : 'Evening Session (Shaam)',
    trigger,
    startedAtPkt: startPkt.pktDateTime,
    completedAtPkt: endPkt.pktDateTime,
    startedAtUtc: startPkt.utcIso,
    completedAtUtc: endPkt.utcIso,
    uniqueAzkarCount: itemsCompleted.length,
    totalRepetitions: sessionRepetitions,
    categoryBreakdown,
    itemsCompleted
  };
}

function formatSessionMarkdown(result, runNumber) {
  const headingPrefix = result.sessionType === 'morning'
    ? '## Morning Session (Subah)'
    : '## Evening Session (Shaam)';
  const runSuffix = runNumber > 1 ? ` — Run #${runNumber}` : '';
  const lines = [
    `${headingPrefix}${runSuffix}`,
    '',
    `- **Recited On Behalf Of:** ${RECITER_NAME} (Fi Sabilillah — For the sake of Allah SWT)`,
    `- **Started (PKT):** ${result.startedAtPkt}`,
    `- **Completed (PKT):** ${result.completedAtPkt}`,
    `- **Completed (UTC):** ${result.completedAtUtc}`,
    `- **Trigger:** \`${result.trigger}\``,
    `- **Unique Azkar Completed:** ${result.uniqueAzkarCount}`,
    `- **Total Repetitions:** ${result.totalRepetitions.toLocaleString('en-US')}`,
    '',
    '### Azkar Completed Table',
    '',
    '| # | Zikr | Category | Count | Arabic |',
    '|---:|---|---|---:|---|'
  ];

  for (const item of result.itemsCompleted) {
    const safeArabic = String(item.arabic || '').replace(/\|/g, '\\|');
    const safeName = String(item.name || '').replace(/\|/g, '\\|');
    lines.push(`| ${item.index} | ${safeName} | ${item.category} | ${item.count} | ${safeArabic} |`);
  }

  lines.push('', '### Detailed Azkar Log', '');

  for (const item of result.itemsCompleted) {
    const timeRange = item.startedTime === item.completedTime
      ? `${item.completedTime} PKT`
      : `${item.startedTime} → ${item.completedTime} PKT`;
    lines.push(
      `<details>`,
      `<summary><strong>${item.index}. ${item.name}</strong> (${item.category}) — ${item.count}x [${timeRange}]</summary>`,
      '',
      `- **Status:** Completed \`#1\` through \`#${item.count}\` (${item.count} repetitions) at ${timeRange}`,
      `- **Arabic:** ${item.arabic}`,
      `- **Transliteration:** ${item.translit || ''}`,
      `- **Urdu:** ${item.urdu || ''}`,
      `- **English:** ${item.english || ''}`,
      `- **Virtue / Reference:** ${item.fazilat || ''}`,
      '',
      '</details>',
      ''
    );
  }

  return lines.join('\n');
}

function extractExistingSessionsBody(dailyMdPath) {
  if (!fs.existsSync(dailyMdPath)) return '';
  const raw = fs.readFileSync(dailyMdPath, 'utf8');
  const morningIdx = raw.indexOf('\n## Morning Session');
  const eveningIdx = raw.indexOf('\n## Evening Session');
  const indices = [morningIdx, eveningIdx].filter((i) => i !== -1);
  if (indices.length === 0) return '';
  const firstSessionIdx = Math.min(...indices);
  return raw.slice(firstSessionIdx + 1).trim();
}

function writeDailyMarkdown(dailyMdPath, dateKey, dayRecord, existingBody, newSessionBlocks) {
  const combinedBody = [existingBody, ...newSessionBlocks]
    .filter(Boolean)
    .join('\n\n---\n\n');

  const headerLines = [
    `# Daily Azkar Log — ${dateKey} (${dayRecord.weekday})`,
    '',
    `> Performed automatically on behalf of **${RECITER_NAME}** solely for the sake of **Allah (SWT)**.`,
    '',
    '## Daily Overview',
    '',
    '| Metric | Value |',
    '|---|---|',
    `| Date (${TIMEZONE}) | ${dateKey} (${dayRecord.weekday}) |`,
    `| Morning Sessions | ${dayRecord.morningRuns} (${dayRecord.morningRepetitions.toLocaleString('en-US')} repetitions) |`,
    `| Evening Sessions | ${dayRecord.eveningRuns} (${dayRecord.eveningRepetitions.toLocaleString('en-US')} repetitions) |`,
    `| Daily Total Repetitions | ${dayRecord.totalRepetitions.toLocaleString('en-US')} |`,
    `| Last Updated (PKT) | ${dayRecord.lastUpdatedPkt} |`,
    `| Summary File | [SUMMARY.md](../SUMMARY.md) |`,
    '',
    combinedBody,
    ''
  ];

  fs.writeFileSync(dailyMdPath, headerLines.join('\n'), 'utf8');
}

function writeSummaryMarkdown(summaryMdPath, summary, azkarList) {
  const dayKeysDesc = Object.keys(summary.days).sort().reverse();
  const { currentStreak, longestStreak } = calculateStreaks(dayKeysDesc);

  const lines = [
    '# AnUmmati — Daily Auto-Azkar Summary',
    '',
    `> **Fi Sabilillah** — Automated Morning & Evening Azkar performed on behalf of **${RECITER_NAME}** using the core Azkar library from \`index.html\`.`,
    '',
    '## Overall Statistics',
    '',
    '| Metric | Value |',
    '|---|---|',
    `| Reciter / On Behalf Of | ${summary.reciter} |`,
    `| Timezone | ${summary.timezone} |`,
    `| Active Days | ${dayKeysDesc.length.toLocaleString('en-US')} |`,
    `| Current Daily Streak | ${currentStreak} day(s) |`,
    `| Longest Daily Streak | ${longestStreak} day(s) |`,
    `| Total Morning Sessions | ${summary.totalMorningSessions.toLocaleString('en-US')} |`,
    `| Total Evening Sessions | ${summary.totalEveningSessions.toLocaleString('en-US')} |`,
    `| Total Sessions Completed | ${summary.totalSessions.toLocaleString('en-US')} |`,
    `| Grand Total Repetitions | ${summary.totalRepetitions.toLocaleString('en-US')} |`,
    `| Last Run (PKT) | ${summary.lastRunPkt || 'N/A'} |`,
    `| Last Run (UTC) | ${summary.lastRunUtc || 'N/A'} |`,
    `| Last Session | ${summary.lastSessionLabel || 'N/A'} |`,
    '',
    '## Category Totals',
    '',
    '| Category | Total Repetitions |',
    '|---|---:|'
  ];

  const categories = Object.entries(summary.categoryTotals).sort((a, b) => b[1] - a[1]);
  for (const [cat, count] of categories) {
    lines.push(`| ${cat} | ${count.toLocaleString('en-US')} |`);
  }

  lines.push(
    '',
    `## Lifetime Azkar Totals (All ${azkarList.length} App Azkar)`,
    '',
    '| # | Zikr | Category | Default Count | Lifetime Total |',
    '|---:|---|---|---:|---:|'
  );

  azkarList.forEach((zikr, idx) => {
    const total = summary.zikrTotals[zikr.id] || 0;
    lines.push(
      `| ${idx + 1} | ${zikr.name} | ${zikr.category} | ${zikr.defaultCount} | ${total.toLocaleString('en-US')} |`
    );
  });

  lines.push(
    '',
    '## Daily Log History',
    '',
    '| Date | Day | Morning | Evening | Daily Total | Last Updated (PKT) | Log File |',
    '|---|---|---|---|---:|---|---|'
  );

  for (const dateKey of dayKeysDesc) {
    const day = summary.days[dateKey];
    const morningStatus = day.morningRuns > 0 ? `Done (${day.morningRuns}x)` : 'Pending';
    const eveningStatus = day.eveningRuns > 0 ? `Done (${day.eveningRuns}x)` : 'Pending';
    lines.push(
      `| ${dateKey} | ${day.weekday} | ${morningStatus} | ${eveningStatus} | ${day.totalRepetitions.toLocaleString('en-US')} | ${day.lastUpdatedPkt} | [daily/${dateKey}.md](./daily/${dateKey}.md) |`
    );
  }

  lines.push('');
  fs.writeFileSync(summaryMdPath, lines.join('\n'), 'utf8');
}

function writeBranchReadme(outputRoot, summary) {
  const dayKeys = Object.keys(summary.days).sort().reverse();
  const latestDay = dayKeys[0];
  const { currentStreak, longestStreak } = calculateStreaks(dayKeys);

  const lines = [
    '# AnUmmati — Online Azkar Logs',
    '',
    `> Automated Morning (Subah) & Evening (Shaam) Azkar logs performed on behalf of **${RECITER_NAME}** for the sake of **Allah (SWT)**.`,
    '',
    'This branch stores daily Azkar execution logs and cumulative summaries online without syncing to the local development workspace on `main`.',
    '',
    `- **Summary Report:** [azkar-logs/SUMMARY.md](./azkar-logs/SUMMARY.md)`,
    `- **Daily Logs Folder:** [azkar-logs/daily/](./azkar-logs/daily/)`,
    latestDay ? `- **Latest Daily Log:** [azkar-logs/daily/${latestDay}.md](./azkar-logs/daily/${latestDay}.md)` : '',
    `- **Grand Total Repetitions:** ${summary.totalRepetitions.toLocaleString('en-US')}`,
    `- **Total Sessions:** ${summary.totalSessions.toLocaleString('en-US')} (Morning: ${summary.totalMorningSessions}, Evening: ${summary.totalEveningSessions})`,
    `- **Streak:** ${currentStreak} day(s) (Best: ${longestStreak} day(s))`,
    `- **Last Updated:** ${summary.lastRunPkt || 'N/A'}`,
    ''
  ].filter((line, i, arr) => !(line === '' && arr[i - 1] === ''));

  fs.writeFileSync(path.join(outputRoot, 'README.md'), lines.join('\n'), 'utf8');
}

function main() {
  const [, , indexHtmlArg, outputRootArg, sessionArg = 'auto', triggerArg = 'manual', forceArg = 'false'] = process.argv;
  if (!indexHtmlArg || !outputRootArg) {
    throw new Error('Usage: node run-azkar.mjs <index.html> <outputRoot> [session] [trigger] [force]');
  }

  const force = String(forceArg).toLowerCase() === 'true' || String(forceArg) === '1';
  const indexHtmlPath = path.resolve(indexHtmlArg);
  const outputRoot = path.resolve(outputRootArg);
  const logsDir = path.join(outputRoot, 'azkar-logs');
  const dailyDir = path.join(logsDir, 'daily');
  const dataDir = path.join(logsDir, 'data');
  const summaryJsonPath = path.join(dataDir, 'summary.json');
  const summaryMdPath = path.join(logsDir, 'SUMMARY.md');

  fs.mkdirSync(dailyDir, { recursive: true });
  fs.mkdirSync(dataDir, { recursive: true });

  const { azkar: azkarList, routines } = loadAppCore(indexHtmlPath);

  const nowPkt = getPktParts(new Date());
  const requestedSessions = resolveSessions(sessionArg, nowPkt.hourNum);
  const targetDay = resolveTargetDay(nowPkt, sessionArg);

  let summary = {
    reciter: RECITER_NAME,
    intention: 'Fi Sabilillah (For the sake of Allah SWT)',
    timezone: `${TIMEZONE} (UTC+05:00)`,
    totalSessions: 0,
    totalMorningSessions: 0,
    totalEveningSessions: 0,
    totalRepetitions: 0,
    categoryTotals: {},
    zikrTotals: {},
    days: {}
  };

  if (fs.existsSync(summaryJsonPath)) {
    summary = JSON.parse(fs.readFileSync(summaryJsonPath, 'utf8'));
  }

  const dateKey = targetDay.dateKey;
  if (!summary.days[dateKey]) {
    summary.days[dateKey] = {
      date: dateKey,
      weekday: targetDay.weekday,
      morningRuns: 0,
      eveningRuns: 0,
      morningRepetitions: 0,
      eveningRepetitions: 0,
      totalRepetitions: 0,
      lastUpdatedPkt: nowPkt.pktDateTime,
      sessions: []
    };
  }

  const dayRecord = summary.days[dateKey];
  const skippedSessions = [];
  const sessionsToRun = requestedSessions.filter((sessionType) => {
    if (force) return true;
    const alreadyDone = sessionType === 'morning' ? dayRecord.morningRuns > 0 : dayRecord.eveningRuns > 0;
    if (alreadyDone) {
      skippedSessions.push(sessionType);
      return false;
    }
    return true;
  });

  const dailyMdPath = path.join(dailyDir, `${dateKey}.md`);
  const existingBody = extractExistingSessionsBody(dailyMdPath);
  const newSessionBlocks = [];

  for (const sessionType of sessionsToRun) {
    const sessionAzkar = buildSessionAzkarList(sessionType, azkarList, routines);
    const result = executeSession(sessionType, sessionAzkar, triggerArg);

    summary.totalSessions += 1;
    summary.totalRepetitions += result.totalRepetitions;
    if (sessionType === 'morning') {
      summary.totalMorningSessions += 1;
      dayRecord.morningRuns += 1;
      dayRecord.morningRepetitions += result.totalRepetitions;
    } else {
      summary.totalEveningSessions += 1;
      dayRecord.eveningRuns += 1;
      dayRecord.eveningRepetitions += result.totalRepetitions;
    }

    dayRecord.totalRepetitions += result.totalRepetitions;
    dayRecord.lastUpdatedPkt = result.completedAtPkt;
    dayRecord.sessions.push({
      sessionType: result.sessionType,
      trigger: result.trigger,
      completedAtPkt: result.completedAtPkt,
      completedAtUtc: result.completedAtUtc,
      uniqueAzkarCount: result.uniqueAzkarCount,
      totalRepetitions: result.totalRepetitions
    });

    for (const [cat, count] of Object.entries(result.categoryBreakdown)) {
      summary.categoryTotals[cat] = (summary.categoryTotals[cat] || 0) + count;
    }
    for (const item of result.itemsCompleted) {
      summary.zikrTotals[item.id] = (summary.zikrTotals[item.id] || 0) + item.count;
    }

    summary.lastRunPkt = result.completedAtPkt;
    summary.lastRunUtc = result.completedAtUtc;
    summary.lastSessionLabel = result.label;

    const runNumber = sessionType === 'morning' ? dayRecord.morningRuns : dayRecord.eveningRuns;
    newSessionBlocks.push(formatSessionMarkdown(result, runNumber));
  }

  if (newSessionBlocks.length > 0 || fs.existsSync(dailyMdPath)) {
    writeDailyMarkdown(dailyMdPath, dateKey, dayRecord, existingBody, newSessionBlocks);
  }

  if (newSessionBlocks.length > 0) {
    writeSummaryMarkdown(summaryMdPath, summary, azkarList);
    fs.writeFileSync(summaryJsonPath, JSON.stringify(summary, null, 2), 'utf8');
    writeBranchReadme(outputRoot, summary);
  }

  console.log(
    JSON.stringify({
      dateKey,
      sessionsRequested: requestedSessions,
      sessionsExecuted: sessionsToRun,
      sessionsSkipped: skippedSessions,
      dailyTotalRepetitions: dayRecord.totalRepetitions,
      grandTotalRepetitions: summary.totalRepetitions,
      totalSessions: summary.totalSessions
    })
  );
}

main();
