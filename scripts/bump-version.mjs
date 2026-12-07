#!/usr/bin/env node
/**
 * Increments the patch version in package.json (the single source of truth for
 * every build) and mirrors it into electron/package.json.
 *
 * Usage: node scripts/bump-version.mjs [patch|minor|major]
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bumpType = process.argv[2] || 'patch';

async function main() {
  if (!['patch', 'minor', 'major'].includes(bumpType)) {
    throw new Error(`Unknown bump type "${bumpType}" (use patch, minor or major)`);
  }

  const rootPkgPath = path.join(root, 'package.json');
  const rootPkg = JSON.parse(await readFile(rootPkgPath, 'utf8'));
  const parts = String(rootPkg.version).split('.').map((value) => Number.parseInt(value, 10));
  if (parts.length !== 3 || parts.some((value) => !Number.isFinite(value))) {
    throw new Error(`package.json has an invalid version: ${rootPkg.version}`);
  }

  let [major, minor, patch] = parts;
  if (bumpType === 'major') {
    major += 1;
    minor = 0;
    patch = 0;
  } else if (bumpType === 'minor') {
    minor += 1;
    patch = 0;
  } else {
    patch += 1;
  }

  const nextVersion = `${major}.${minor}.${patch}`;
  rootPkg.version = nextVersion;
  await writeFile(rootPkgPath, `${JSON.stringify(rootPkg, null, 2)}\n`);

  const electronPkgPath = path.join(root, 'electron', 'package.json');
  const electronPkg = JSON.parse(await readFile(electronPkgPath, 'utf8'));
  electronPkg.version = nextVersion;
  await writeFile(electronPkgPath, `${JSON.stringify(electronPkg, null, 2)}\n`);

  console.log(nextVersion);
}

main().catch((error) => {
  console.error(`Version bump failed: ${error.message}`);
  process.exit(1);
});
