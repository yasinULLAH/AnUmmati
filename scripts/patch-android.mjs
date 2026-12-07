#!/usr/bin/env node
/**
 * Patches the Android project that `npx cap add android` generates.
 *
 * - sets versionCode / versionName
 * - hides the status bar (true fullscreen)
 * - declares the microphone + notification permissions the app can use
 *
 * Run after `cap add android` and `cap sync android`.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const androidDir = path.join(root, 'android');
const gradlePath = path.join(androidDir, 'app', 'build.gradle');
const stylesPath = path.join(androidDir, 'app', 'src', 'main', 'res', 'values', 'styles.xml');
const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');

async function main() {
  const rootPkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  const versionName = rootPkg.version;
  const versionCode = String(process.env.VERSION_CODE || process.env.GITHUB_RUN_NUMBER || 1);

  // --- build.gradle -------------------------------------------------------
  let gradle = await readFile(gradlePath, 'utf8');
  if (!/versionCode\s+\d+/.test(gradle) || !/versionName\s+"[^"]*"/.test(gradle)) {
    throw new Error('Could not find versionCode/versionName in android/app/build.gradle');
  }
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
  gradle = gradle.replace(/versionName\s+"[^"]*"/, `versionName "${versionName}"`);
  await writeFile(gradlePath, gradle);

  // --- styles.xml (fullscreen) -------------------------------------------
  let styles = await readFile(stylesPath, 'utf8');
  const fullscreenItems = [
    '<item name="android:windowFullscreen">true</item>',
    '<item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>',
    '<item name="android:statusBarColor">#065F46</item>',
    '<item name="android:navigationBarColor">#F4F7F5</item>',
  ].join('\n        ');

  if (!styles.includes('android:windowFullscreen')) {
    // Both the normal theme and the splash/launch theme need this, otherwise
    // the status bar can stay visible on some Android versions.
    for (const themeName of ['AppTheme.NoActionBar', 'AppTheme.NoActionBarLaunch']) {
      const anchor = new RegExp(
        `(<style name="${themeName.replace(/\./g, '\\.')}"[^>]*>)([\\s\\S]*?)(<\\/style>)`,
      );
      if (!anchor.test(styles)) continue;
      styles = styles.replace(anchor, (_match, open, body, close) => {
        return `${open}${body.trimEnd()}\n        ${fullscreenItems}\n    ${close}`;
      });
    }
    if (!styles.includes('android:windowFullscreen')) {
      throw new Error('Could not find the app themes in styles.xml');
    }
    await writeFile(stylesPath, styles);
  }

  // --- AndroidManifest.xml (permissions) ---------------------------------
  let manifest = await readFile(manifestPath, 'utf8');
  const permissions = ['android.permission.RECORD_AUDIO', 'android.permission.POST_NOTIFICATIONS'];
  const missing = permissions.filter((permission) => !manifest.includes(permission));
  if (missing.length) {
    const block = missing
      .map((permission) => `    <uses-permission android:name="${permission}" />`)
      .join('\n');
    manifest = manifest.replace(/(<application[\s>])/, `${block}\n    $1`);
    await writeFile(manifestPath, manifest);
  }

  console.log(`Android project patched: versionName ${versionName}, versionCode ${versionCode}, fullscreen on`);
}

main().catch((error) => {
  console.error(`Android patch failed: ${error.message}`);
  process.exit(1);
});
