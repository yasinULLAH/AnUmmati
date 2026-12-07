#!/usr/bin/env node
/**
 * Writes release-notes.md for the GitHub Release.
 *
 * Usage: node scripts/release-notes.mjs [previous-tag]
 */
import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const previousTag = process.argv[2] || '';

function git(args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
}

function readVersion() {
  return JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version;
}

async function main() {
  const version = readVersion();
  const repository = process.env.GITHUB_REPOSITORY || 'yasinULLAH/AnUmmati';
  const date = new Date().toISOString().slice(0, 10);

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

  const unique = [...new Set(commits)].slice(0, 30);
  const changeList = unique.length
    ? unique.map((line) => `- ${line}`).join('\n')
    : '- Maintenance rebuild with the latest app code.';

  const body = `# NoorZikr Pro v${version}

Azkar, Tasbih and Durood companion — **100% offline**, full screen, no account, no ads.
Released ${date}.

## 📥 Download

| Platform | File | How to install |
| --- | --- | --- |
| **Android phone / tablet** | [NoorZikr-Pro.apk](https://github.com/${repository}/releases/latest/download/NoorZikr-Pro.apk) | Open the file on your phone → allow "Install unknown apps" for your browser/file manager → Install |
| **Windows 10 / 11 (portable)** | [NoorZikr-Pro-Portable.exe](https://github.com/${repository}/releases/latest/download/NoorZikr-Pro-Portable.exe) | Put the .exe anywhere (USB, Desktop) and double-click. No installation needed. |

Both builds open in full screen and work with **no internet connection**. Your counts, favourites, custom Azkar, routines and voice recordings are stored only on your own device.

## 🆕 What's new in this build

${changeList}

## ✅ Checks performed by this build

- Offline bundle verified: zero remote scripts, stylesheets or fonts are loaded.
- Android APK signed and signature verified (\`apksigner verify\`).
- Portable EXE built from the same offline bundle.

---

Built automatically by GitHub Actions from commit ${process.env.GITHUB_SHA ? process.env.GITHUB_SHA.slice(0, 7) : 'HEAD'}.
`;

  await writeFile(path.join(root, 'release-notes.md'), body);
  console.log(`Release notes written for v${version} (${unique.length} changes)`);
}

main().catch((error) => {
  console.error(`Release notes failed: ${error.message}`);
  process.exit(1);
});
