#!/usr/bin/env node
/**
 * Writes release-notes.md for the GitHub Release.
 *
 * Usage: node scripts/release-notes.mjs [previous-tag]
 *
 * The APK / EXE and their .sha256 files are expected in the repository root
 * (the release job copies them there before calling this script).
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const previousTag = process.argv[2] || '';

const APK = 'NoorZikr-Pro.apk';
const EXE = 'NoorZikr-Pro-Portable.exe';

function git(args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
}

function readVersion() {
  if (process.env.VERSION) return process.env.VERSION;
  return JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version;
}

function readTag() {
  if (process.env.RELEASE_TAG) return process.env.RELEASE_TAG;
  return `v${readVersion()}`;
}

function fileInfo(name) {
  const filePath = path.join(root, name);
  if (!existsSync(filePath)) return null;
  const size = statSync(filePath).size;
  const hash = createHash('sha256').update(readFileSync(filePath)).digest('hex');
  return {
    size,
    sizeMb: (size / 1024 / 1024).toFixed(1),
    sha256: hash,
  };
}

function formatBytes(bytes) {
  if (!bytes) return '—';
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

async function main() {
  const version = readVersion();
  const tag = readTag();
  const repository = process.env.GITHUB_REPOSITORY || 'yasinULLAH/AnUmmati';
  const date = new Date().toISOString().slice(0, 10);
  const apk = fileInfo(APK);
  const exe = fileInfo(EXE);

  let commits = [];
  try {
    const range = previousTag ? `${previousTag}..HEAD` : 'HEAD';
    commits = git(['log', range, '--no-merges', '--pretty=format:%s'])
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .filter((line) => !/^chore\(release\)/i.test(line))
      .filter((line) => !/\[skip ci\]/i.test(line));
  } catch {
    commits = [];
  }

  const unique = [...new Set(commits)].slice(0, 40);
  const changeList = unique.length
    ? unique.map((line) => `- ${line}`).join('\n')
    : '- Fresh build with the latest app code and all bundled Azkar, routines and fixes.';

  const downloadTable = [
    '| Platform | File | Size | Direct download |',
    '| --- | --- | --- | --- |',
    `| **Android** (5.1+) | \`NoorZikr-Pro.apk\` | ${apk ? apk.sizeMb + ' MB' : '—'} | [Download APK](https://github.com/${repository}/releases/download/${tag}/${APK}) |`,
    `| **Windows** 10/11 (64-bit) | \`NoorZikr-Pro-Portable.exe\` | ${exe ? exe.sizeMb + ' MB' : '—'} | [Download portable EXE](https://github.com/${repository}/releases/download/${tag}/${EXE}) |`,
    `| **All versions** | — | — | [Release history](https://github.com/${repository}/releases) |`,
  ].join('\n');

  const checksumBlock = [
    '```text',
    `${apk ? apk.sha256 : '(APK checksum not available)'}  ${APK}`,
    `${exe ? exe.sha256 : '(EXE checksum not available)'}  ${EXE}`,
    '```',
  ].join('\n');

  const body = `# NoorZikr Pro ${tag}

**Auto-Azkar, Durood and Tasbih companion — 100% offline, full screen, no account, no ads.**

Released **${date}** · Version **${version}** · Built automatically from commit \`${process.env.GITHUB_SHA ? process.env.GITHUB_SHA.slice(0, 7) : 'HEAD'}\`.

## Download & install

${downloadTable}

### Android (phone / tablet)

1. Download **NoorZikr-Pro.apk** on your phone.
2. Tap the file, then allow **Install unknown apps** for your browser or file manager when Android asks.
3. Tap **Install → Open**. The app opens in full screen.
4. To update later, download the newest APK and install it directly over the old one. Your counts, routines, favourites and recordings are kept.

### Windows 10 / 11 (portable)

1. Download **NoorZikr-Pro-Portable.exe** and place it in any folder, the Desktop, or a USB drive.
2. Double-click it. If SmartScreen appears, choose **More info → Run anyway** (the file is not code-signed, not unsafe).
3. The app opens in full screen. Press **F11** to toggle full screen / windowed, **Alt+F4** to quit.
4. Your progress is stored in a **NoorZikr-Data** folder next to the EXE. Move that folder together with the EXE.

> Both builds work completely offline. No account, no login, no ads, and no data is uploaded anywhere.

## What's new in this build

${changeList}

## Included in every build

- 31 authentic Azkar with Arabic, transliteration, Urdu and English, plus Fazilat references.
- Bundled male Arabic recitation for all 31 Azkar — the Arabic voice works with no internet and no TTS engine.
- Voice + writing auto-Zikr studio with 4 execution modes, targets, timers and custom pace.
- Four ready-made routines (Subah, Shaam, Tasbih Fatimah, 1000x Durood) and a routine builder.
- 31-item library, custom Azkar, custom routines, favourites and search.
- Record your own voice once and loop it for hundreds of repetitions.
- Statistics, 6 milestone badges, 7-day chart, category chart and session history.
- Daily reminders, 4 themes, English / Urdu / Arabic display and RTL typography.
- JSON backup and restore; your data never leaves your device.

## Checksums (SHA-256)

${checksumBlock}

## System requirements

- **Android:** 5.1 (API 22) or newer. Android 7.0+ recommended. About 30 MB free space.
- **Windows:** 10 or 11, 64-bit. No installation required.

## Installation guide (اردو)

- **اینڈرائیڈ:** \`NoorZikr-Pro.apk\` ڈاؤن لوڈ کریں → فائل کھولیں → "اس ذریعے سے انسٹال کرنے کی اجازت دیں" → **Install** → **Open**۔
- **ونڈوز:** \`NoorZikr-Pro-Portable.exe\` ڈاؤن لوڈ کر کے کسی بھی فولڈر میں رکھیں اور ڈبل کلک کریں۔ انسٹال کرنے کی ضرورت نہیں۔
- **آف لائن:** دونوں ایپس انٹرنیٹ کے بغیر مکمل چلتی ہیں۔ کوئی اکاؤنٹ، اشتہار یا ڈیٹا بھیجنا نہیں ہے۔
- **اپ ڈیٹ:** نئی APK پرانی کے اوپر انسٹال کریں؛ آپ کا ڈیٹا محفوظ رہتا ہے۔ ونڈوز پر \`NoorZikr-Data\` فولڈر EXE کے ساتھ رکھیں۔

---

Built with ❤️ for the Ummah by **Yasin Ullah — Bannu Software Solutions** · WhatsApp 0336-1593533
`;

  await writeFile(path.join(root, 'release-notes.md'), body, 'utf8');
  console.log(
    `Release notes written for ${tag}: ${unique.length} changes, APK ${apk ? formatBytes(apk.size) : 'missing'}, EXE ${exe ? formatBytes(exe.size) : 'missing'}`,
  );
}

main().catch((error) => {
  console.error(`Release notes failed: ${error.message}`);
  process.exit(1);
});
