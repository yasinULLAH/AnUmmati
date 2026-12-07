#!/usr/bin/env node
/**
 * Copies the offline web bundle into the Electron app folder and keeps the
 * desktop package version in sync with the root package.json.
 */
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'dist', 'www');
const target = path.join(root, 'electron', 'www');

async function main() {
  const rootPkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));

  await rm(target, { recursive: true, force: true });
  await mkdir(target, { recursive: true });
  await cp(source, target, { recursive: true });

  const electronPkgPath = path.join(root, 'electron', 'package.json');
  const electronPkg = JSON.parse(await readFile(electronPkgPath, 'utf8'));
  electronPkg.version = rootPkg.version;
  await writeFile(electronPkgPath, `${JSON.stringify(electronPkg, null, 2)}\n`);

  console.log(`Electron bundle prepared (v${rootPkg.version}) in electron/www`);
}

main().catch((error) => {
  console.error(`Electron bundle failed: ${error.message}`);
  process.exit(1);
});
