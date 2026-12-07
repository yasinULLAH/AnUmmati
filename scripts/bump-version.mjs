#!/usr/bin/env node
/**
 * Increments the patch version in package.json (the single source of truth for
 * every build) and mirrors it into electron/package.json.
 *
 * Usage: node scripts/bump-version.mjs [patch|minor|major]
 */
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bumpType = process.argv[2] || 'patch';

async function stampPwa() {
  // version.json is read by pwa-register.js to force the browser to fetch a
  // fresh service worker after every release.
  const versionPath = path.join(root, 'version.json');
  const stamp = Math.floor(Date.now() / 1000);
  await writeFile(versionPath, `${JSON.stringify({ version: stamp })}\n`);

  // The Workbox precache entry for index.html has a fixed revision. Refresh it
  // so an installed PWA picks up the freshly built page instead of serving the
  // old cached copy forever.
  const swPath = path.join(root, 'sw.js');
  const sw = await readFile(swPath, 'utf8');
  const indexHash = createHash('md5')
    .update(await readFile(path.join(root, 'index.html')))
    .digest('hex');
  const stamped = sw.replace(
    /("url":\s*"index\.html",\s*"revision":\s*")[a-f0-9]+(")/,
    `$1${indexHash}$2`,
  );
  if (stamped === sw) {
    console.warn('  ! Could not refresh the index.html revision in sw.js');
  }
  await writeFile(swPath, stamped);
  return { stamp, indexHash };
}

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

  const pwa = await stampPwa();
  console.log(
    `Stamped version.json (${pwa.stamp}) and sw.js index revision (${pwa.indexHash.slice(0, 8)})`,
  );

  console.log(nextVersion);
}

main().catch((error) => {
  console.error(`Version bump failed: ${error.message}`);
  process.exit(1);
});
