#!/usr/bin/env node
/**
 * Builds "dist/www" - a fully offline copy of the app.
 *
 * index.html normally loads Tailwind, Chart.js, Lucide and the Google Fonts
 * stylesheet from the internet. This script downloads every one of those files
 * once, stores it under dist/www/vendor/, and rewrites the HTML so the packaged
 * APK / EXE never needs a network connection.
 */
import { mkdir, writeFile, readFile, rm, stat, copyFile, cp, access, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const indexPath = path.join(root, 'index.html');
const outDir = path.join(root, 'dist', 'www');
const vendorDir = path.join(outDir, 'vendor');
const fontDir = path.join(vendorDir, 'fonts');

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

// Each asset has mirrors: if one CDN blocks or is down, the next one is tried.
const SCRIPT_ASSETS = [
  {
    // The URL that index.html references is always the first entry.
    sources: ['https://cdn.tailwindcss.com/3.4.17'],
    target: 'vendor/tailwind.js',
  },
  {
    sources: [
      'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js',
      'https://unpkg.com/chart.js@4.4.1/dist/chart.umd.js',
    ],
    target: 'vendor/chart.umd.min.js',
  },
  {
    sources: [
      'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js',
      'https://cdn.jsdelivr.net/npm/lucide@0.460.0/dist/umd/lucide.min.js',
    ],
    target: 'vendor/lucide.min.js',
  },
];

// Files the (optional) web/PWA version generates next to index.html. They are
// copied so the packaged app has working icons and a manifest. The service
// worker registrar is removed below: it imports Workbox from the internet and
// native builds are already fully offline.
const PWA_ASSETS = [
  'manifest.json',
  'favicon.ico',
  'icon-72.png',
  'icon-96.png',
  'icon-128.png',
  'icon-144.png',
  'icon-152.png',
  'icon-192.png',
  'icon-384.png',
  'icon-512.png',
];

const FONT_CSS_SOURCE =
  'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Carlito:wght@400;700&family=Inter:wght@400;500;600;700;800&family=Lora:wght@400;600;700&family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Open+Sans:wght@400;600;700&family=Poppins:wght@400;500;600;700&family=Roboto:wght@400;500;700&family=Scheherazade+New:wght@400;700&display=swap';

async function download(url, { binary = false, tries = 4 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= tries; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': UA,
          Accept: binary ? '*/*' : 'text/css,*/*;q=0.8',
        },
        redirect: 'follow',
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }
      return binary
        ? Buffer.from(await response.arrayBuffer())
        : await response.text();
    } catch (error) {
      lastError = error;
      console.warn(`  attempt ${attempt}/${tries} failed for ${url}: ${error.message}`);
      await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
    }
  }
  throw new Error(`Could not download ${url}: ${lastError && lastError.message}`);
}

async function fileSize(file) {
  try {
    const info = await stat(file);
    return info.size;
  } catch {
    return 0;
  }
}

async function main() {
  console.log('Preparing offline web bundle...');
  await rm(outDir, { recursive: true, force: true });
  await mkdir(fontDir, { recursive: true });

  // 1. JavaScript libraries -------------------------------------------------
  for (const asset of SCRIPT_ASSETS) {
    let body = null;
    for (const source of asset.sources) {
      try {
        body = await download(source, { binary: true });
        break;
      } catch (error) {
        console.warn(`  ! ${error.message}`);
      }
    }
    if (!body) {
      throw new Error(`Every mirror failed for ${asset.target}`);
    }
    if (body.length < 1000) {
      throw new Error(`${asset.target} returned an unexpectedly small file`);
    }
    const destination = path.join(outDir, asset.target);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, body);
    console.log(`  + ${asset.target} (${(body.length / 1024).toFixed(0)} KB)`);
  }

  // 2. Fonts ---------------------------------------------------------------
  const fontCss = await download(FONT_CSS_SOURCE);
  if (!fontCss.includes('@font-face')) {
    throw new Error('Google Fonts did not return a stylesheet with @font-face rules');
  }

  const fontFiles = new Map();
  const fontUrls = [...new Set(fontCss.match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g) || [])];
  for (const [index, fontUrl] of fontUrls.entries()) {
    const originalName = path.basename(new URL(fontUrl).pathname);
    const localName = `${index}-${originalName}`;
    const body = await download(fontUrl, { binary: true });
    if (body.length < 500) throw new Error(`Font file too small: ${fontUrl}`);
    await writeFile(path.join(fontDir, localName), body);
    fontFiles.set(fontUrl, localName);
  }

  const localFontCss = fontCss.replace(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g, (url) => {
    const localName = fontFiles.get(url);
    if (!localName) throw new Error(`Unmapped font URL: ${url}`);
    return localName;
  });

  await writeFile(path.join(fontDir, 'fonts.css'), localFontCss);
  console.log(`  + vendor/fonts/fonts.css (${fontFiles.size} font files)`);

  // 3. Optional PWA assets -------------------------------------------------
  for (const file of PWA_ASSETS) {
    const source = path.join(root, file);
    try {
      await access(source);
      await copyFile(source, path.join(outDir, file));
    } catch {
      // The app does not need to be a PWA to be packaged; skip missing files.
    }
  }

  // 3b. Bundled recitations ------------------------------------------------
  // The studio can play a bundled male Arabic recitation for every built-in
  // Zikr, so the APK/EXE keeps a natural voice even with no TTS engine and no
  // internet. index.html requests them as ./audio/ar/<zikr-id>.mp3.
  const audioSource = path.join(root, 'audio');
  try {
    await access(path.join(audioSource, 'ar'));
    await cp(audioSource, path.join(outDir, 'audio'), { recursive: true });
    const audioFiles = await readdir(path.join(outDir, 'audio', 'ar'));
    console.log(`  + audio/ar (${audioFiles.length} offline recitations)`);
  } catch {
    console.warn('  ! audio/ar not found; the app will use device TTS voices only');
  }

  // 4. Rewrite index.html --------------------------------------------------
  let html = await readFile(indexPath, 'utf8');

  // Remove preconnect hints (the fonts are local now). Match any attribute
  // order so reformatting index.html cannot break the build.
  html = html.replace(/[ \t]*<link\b(?=[^>]*\brel=["']preconnect["'])[^>]*>\s*\n?/g, '');
  html = html.replace(
    /<link href="https:\/\/fonts\.googleapis\.com\/css2[^"]*"[^>]*>/,
    '<link href="vendor/fonts/fonts.css" rel="stylesheet" />',
  );

  for (const asset of SCRIPT_ASSETS) {
    const referenced = asset.sources.find((source) => html.includes(source));
    if (!referenced) {
      throw new Error(
        `index.html no longer references ${asset.sources[0]}; update build-www.mjs`,
      );
    }
    html = html.split(referenced).join(asset.target);
  }

  html = html.replace(/\s*<script[^>]*src="\.?\/?pwa-register\.js"[^>]*>\s*<\/script>/g, '');

  // The Qari recitation is streamed from the internet. When the device is
  // offline, skip it immediately and use the on-device voice instead of waiting
  // for a network timeout on every repetition.
  const qariGuard = /const wantsQari = state\.session\.voiceLang === 'ar' && qariAyahs &&/;
  if (qariGuard.test(html)) {
    html = html.replace(
      qariGuard,
      "const wantsQari = navigator.onLine !== false && state.session.voiceLang === 'ar' && qariAyahs &&",
    );
  } else {
    console.warn('  ! Qari offline guard not applied (source changed); voice will still fall back.');
  }

  const leftovers = html.match(/(?:src|href)="https?:\/\/[^"]+"/g) || [];
  if (leftovers.length) {
    throw new Error(`index.html still loads remote assets:\n${leftovers.join('\n')}`);
  }
  if (!html.includes('vendor/fonts/fonts.css') || !html.includes('vendor/tailwind.js')) {
    throw new Error('index.html rewrite did not apply');
  }

  await writeFile(path.join(outDir, 'index.html'), html);

  // 5. Sanity check --------------------------------------------------------
  for (const file of ['index.html', ...SCRIPT_ASSETS.map((a) => a.target), 'vendor/fonts/fonts.css']) {
    const size = await fileSize(path.join(outDir, file));
    if (size <= 0) throw new Error(`Missing build output: ${file}`);
  }

  let total = 0;
  for (const file of ['index.html', ...SCRIPT_ASSETS.map((a) => a.target), 'vendor/fonts/fonts.css']) {
    total += await fileSize(path.join(outDir, file));
  }
  for (const fontFile of await readdir(fontDir)) {
    total += await fileSize(path.join(fontDir, fontFile));
  }
  const audioDir = path.join(outDir, 'audio', 'ar');
  try {
    for (const audioFile of await readdir(audioDir)) {
      total += await fileSize(path.join(audioDir, audioFile));
    }
  } catch {
    // Bundled recitations are optional.
  }
  console.log(`Offline bundle ready in dist/www (${(total / 1024 / 1024).toFixed(1)} MB of core assets)`);
}

main().catch((error) => {
  console.error(`\nOffline build failed: ${error.message}`);
  process.exit(1);
});
