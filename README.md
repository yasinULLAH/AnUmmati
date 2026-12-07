<div align="center">

# 🌙 NoorZikr Pro

### Auto-Azkar & Tasbih Companion — 100% offline, full screen, no account, no ads

[![Build APK & Portable EXE](https://github.com/yasinULLAH/AnUmmati/actions/workflows/release.yml/badge.svg)](https://github.com/yasinULLAH/AnUmmati/actions/workflows/release.yml)
[![Latest release](https://img.shields.io/github/v/release/yasinULLAH/AnUmmati?label=latest%20release)](https://github.com/yasinULLAH/AnUmmati/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-065F46.svg)](#-license)

**A single-file Islamic remembrance app that recites, writes and counts Azkar for you — on your phone or PC, with or without internet.**

[⬇️ Download APK](#-download--install) · [⬇️ Download EXE](#-download--install) · [Features](#-feature-tour) · [اردو حصہ](#-اردو-حصہ)

</div>

---

## 📥 Download & install

Every push to `main` builds and publishes a fresh release automatically. The file names never change, so these links always point at the newest version:

| Platform | Direct download | Size | Notes |
| --- | --- | --- | --- |
| **Android 7.0+** | **[NoorZikr-Pro.apk](https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro.apk)** | ~5 MB | Signed release APK, installs over older versions |
| **Windows 10 / 11 (64-bit)** | **[NoorZikr-Pro-Portable.exe](https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro-Portable.exe)** | ~85 MB | Portable — no installer, runs from USB too |
| **All releases & version history** | [Releases page](https://github.com/yasinULLAH/AnUmmati/releases) | — | Each version lists its changes |

### Android

1. Download `NoorZikr-Pro.apk` on the phone (or copy it from the PC).
2. Tap the file. Android will ask to allow installs from that app — tap **Settings → Allow from this source**.
3. Tap **Install**, then **Open**. The app opens in full screen with no status bar.
4. Updates: download the new APK and install it directly — Android keeps all your data because every build is signed with the same key.

> The APK asks only for microphone permission (for “My Voice” recording / import). Deny it and everything else still works.

### Windows

1. Download `NoorZikr-Pro-Portable.exe` and put it anywhere — Desktop, a folder, or a USB stick.
2. Double-click it. Windows SmartScreen may say “Windows protected your PC” because the file is not code-signed: click **More info → Run anyway**.
3. The app opens in full screen. Press **F11** to switch between full screen and a window, **Alt+F4** to quit.
4. Your progress is stored in a `NoorZikr-Data` folder created next to the `.exe`, so the whole thing stays portable.

### First launch checklist

- Pick your **Theme** and **display language** (top-right buttons).
- Set **Daily Zikr Target** in *Insights & Settings*.
- Allow **browser alerts** if you want the reminder chime/notification.
- Tap **Awake: Off** to keep the screen on during long sessions.

---

## ✨ Feature tour

NoorZikr Pro has five tabs (sidebar on desktop, bottom bar on mobile) plus a set of dialogs and a live audio/writing engine. Everything below is available in both the APK and the portable EXE.

### 🏠 1. Home & Smart Command

| Feature | What it does |
| --- | --- |
| **Hero greeting** | Time-aware greeting (Subah / Doosra / Shaam / Raat) with today's count and day streak. |
| **Smart Command box** | Type a natural sentence and the app configures and starts the session. |
| **Voice command** | Microphone button dictates your command (*web version only — see limitations*). |
| **Command chips** | One-tap presets: 1000x Durood (Fast), 100x Astaghfirullah, 100x Alhamdulillah (Write), 33x SubhanAllah, Subah ke Azkar, Shaam ke Azkar. |
| **Quick-launch cards** | Run the full Morning playlist, Evening playlist or the 1000x Durood Marathon. |
| **Essential Daily Tasbihat** | Six most-used Azkar (Durood, Istighfar, SubhanAllah, Alhamdulillah, Allahu Akbar, Tahlil) — tap to open in the studio. |
| **Jummah banner** | Appears automatically on Fridays with a one-tap 1000x Durood button. |
| **First-run tip** | A dismissible hint explaining commands and recording; the choice is remembered. |

**What the command parser understands**

| You type | Result |
| --- | --- |
| `1000 durood fast` | Durood Sharif, target 1000, fast preset, starts automatically |
| `100 astaghfirullah normal voice arabic` | Istighfar ×100, normal speed, voice-only, Arabic voice |
| `100 alhamdulillah slow writing urdu` | Alhamdulillah ×100, slow, writing-only, Urdu voice |
| `33 subhanallah` | SubhanAllah ×33 |
| `5000 salawat turbo` | Durood ×5000 at Turbo (up to 600 reps/min via Custom) |
| `subah`, `morning` | Starts the Morning Azkar routine |
| `shaam`, `sham`, `evening` | Starts the Evening Azkar routine |
| `fatimah`, `namaz`, `salah` | Starts Tasbih Fatimah after-Salah routine |
| `hazar`, `thousand` / `sau`, `hundred` | 1000 / 100 repetitions |
| `manual`, `tap` | Manual tasbih mode (no auto-start) |

If no Zikr name is recognised, the command still applies the count, speed and mode to the currently selected Zikr.

### 🔁 2. Auto-Zikr Studio

The heart of the app: it recites (device voice or your own recording), “writes” the Zikr in an animated calligraphy stage, counts each repetition and records everything.

**Session stage**

- Selected Zikr with Arabic, transliteration, Urdu and English meaning.
- Category badge, live status pill, optional countdown badge, favourite (♥) and “My Voice” buttons.
- **Circular tasbih ring** — tap or press Space to count +1; progress ring fills toward the target.
- **Animated bead strand** beneath the ring that shifts with every completed repetition.
- **Transport controls**: reset, −1 undo, Start/Pause, +1, Listen (voice-recognition counting).
- **Tasbih Fatimah quick switcher**: SubhanAllah 33 · Alhamdulillah 33 · Allahu Akbar 34.
- **Quick strip** for phones: Voice+Write / Voice / Write / Tap and Slow / Normal / Fast without scrolling.
- **Virtue (Fazilat)** box with the hadith reference for the selected Zikr.
- **Zen Focus Mode** hides everything except the counter; exit with Esc or the Exit button.
- **Live Writing & Calligraphy Scroll** — every repetition is inscribed with a timestamp; clear, copy or download the whole ledger as a `.txt` file.
- **Manual write box** — type any Zikr yourself and press Enter to add one count.
- **Floating mini-player** appears when you leave the studio during a running session: expand, pause or stop from any tab.

**Execution modes**

| Mode | Behaviour |
| --- | --- |
| **Voice + Writing** | Speaks/plays each repetition and writes it on screen (default). |
| **Voice only** | Audio only; the writing stage stays idle. |
| **Writing only** | Silent calligraphy animation, no speech. |
| **Manual Tasbih** | No automation; you tap the ring. |

Manual tapping always works in every mode, so the app is usable as a plain digital tasbih.

**Count, speed and timing**

- Targets: 33, 99, 100, 313, 500, 1000, ∞ (open) or any custom number up to 100,000.
- Speed presets: **Slow** (0.75×, 1.6 s gap), **Normal** (1.0×, 0.7 s), **Fast** (1.4×, 0.3 s), **Turbo** (1.9×, 0.1 s).
- **Custom pace**: 5–600 repetitions per minute with quick buttons (15, 30, 60, 120, 240, 400 per minute). The live badge shows the current pace and seconds per repetition.
- **Pace timing mode**: *Exact Speed (Guaranteed RPM)* fires strictly on the clock; *Wait for Full Voice Recitation* waits until the voice finishes before counting the next repetition.
- **Auto-stop timer**: Off, 5, 10, 15 or 30 minutes, shown as a countdown badge.
- Speech/playback speed slider (0.5×–3.5×), voice pitch (0.7–1.4) and pause between repetitions (0.05–5.0 s).

**Voice & audio engine**

- **Voice language**: Arabic (عربي), Urdu (اردو) or English.
- **Voice sources**:
  - **Auto Best** — picks the highest-quality installed voice for the selected language; if no Arabic/Urdu voice exists, it automatically speaks the phonetic transliteration instead of staying silent.
  - **Qari Mishary Alafasy** — full studio recitation for Ayat al-Kursi and the three Quls (streams from `cdn.islamic.network`, so it needs internet; offline it falls back to the device voice automatically).
  - **My Recorded / Imported Audio** — your own voice or an MP3/WAV/M4A file, looped with adjustable playback speed.
  - Any TTS voice installed on the device (Samsung, Google, Microsoft Natural, etc.), grouped as “Recommended” and “Other Device Voices”.
- **Test Voice** button and an **Active Engine** badge that tells you exactly what will be used.
- **Tasbih sounds**: Wooden Bead, Crystal Chime, Soft Tap or Silent (all synthesized, so no audio files are downloaded).
- **Haptic vibrate** on supported phones.
- **Global mute** in the header (instantly silences speech, audio and chimes).
- **Screen Wake Lock** to stop the phone sleeping mid-session.

**Voice Recorder Studio**

- Record up to 30 seconds, preview, delete, or import an audio file.
- Saved per Zikr in the device's IndexedDB; recording once lets the app loop your own recitation hundreds of times.

**Queue & routines**

- Any Zikr can be added to an “Up-Next” queue from the library.
- While a routine runs, the queue banner shows *Step X of Y* with **View Queue**, **Prev**, **Next Step** and **Exit Routine**.
- When a step completes, the next step starts automatically.

### 📚 3. Azkar Library

- **31 authentic Azkar** built in, searchable across Arabic, transliteration, Urdu and English.
- Categories: All, Favorites, Tasbihat, Durood, Subah, Shaam, After-Salah, Sleep, Asma-ul-Husna, Duas, Custom.
- Each card shows category, default count, Arabic (adjustable size 1.25–2.4 rem), transliteration, Urdu, English and Fazilat.
- Card actions: **Auto-Zikr**, **Queue**, **Rec** (record your voice), **Copy**, and favourite toggle.
- Display switches for transliteration, Urdu, English and Fazilat.
- **Add Custom Zikr**: title, Arabic, transliteration, Urdu, English, category, default count and an optional virtue/note. Custom entries can be edited or deleted later.

Built-in library: Durood Sharif, Durood-e-Ibrahim, SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah, Kalima Tayyibah/Tahlil, SubhanAllahi wa Bihamdihi, La Hawla wa La Quwwata, Ayat al-Kursi, Surah Al-Ikhlas, Surah Al-Falaq, Surah An-Nas, Sayyidul Istighfar, Subah Dua (Asbahna), Bismillahilladhi La Yadurru, Raditu Billahi Rabba, Hasbiyallahu (7×), Shaam Dua (Amsayna), Evening Protection (Kalimatillah), Dua for Afiyah, After-Salah Peace Dua, Before Sleeping Dua, Upon Waking Up Dua, Ayat-e-Karima (Dua Yunus), Ya Hayyu Ya Qayyum, Ya Latif, Ya Razzaq, Ya Shafi, Dua for Halal Rizq & Barakah.

### 🎵 4. Routines & Custom

- **Four ready-made routines**:
  1. **Subah ke Mukammal Azkar** — 10 steps: Ayat al-Kursi, 3 Quls ×3, Sayyidul Istighfar, Asbahna, Bismillahilladhi, Raditu Billah, Hasbiyallahu ×7, SubhanAllahi wa Bihamdihi ×100.
  2. **Shaam ke Mukammal Azkar** — 9 steps: Amsayna, 3 Quls ×3, Sayyidul Istighfar, Kalimatillah ×3, Bismillahilladhi ×3, Afiyah ×3, Astaghfirullah ×33.
  3. **Tasbih Fatimah (After Salah)** — Salam dua, SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 34, Tahlil 1.
  4. **1000x Durood Sharif Marathon** — one 1000-count Salawat session.
- **Routine Builder**: name a routine, pick any Zikr, set the count, add/remove steps, reorder by adding in sequence, then save. Custom routines sit beside the built-ins and can be deleted.
- **Custom Azkar & Voice Recordings** list: shows every custom Zikr with edit/delete, plus which ones have your recorded audio.
- One tap runs a routine: each step loads its own count and starts automatically when the previous one finishes.

### 📊 5. Insights & Settings

| Area | Details |
| --- | --- |
| **KPI cards** | Today's Azkar, Lifetime Total, Active Streak and Sessions Logged. |
| **Daily goal** | Default 1,000; editable 10–100,000. Drives the sidebar progress bar and goal %. |
| **Spiritual Milestones** | 6 badges: First Steps (100+), Steadfast 313 (313+), Salawat Lover (1,000+ Durood), Istiqamah (3-day streak), Weekly Zakir (7-day streak), 10K Devotion (10,000+ total). Unlocked badges turn gold. |
| **7-Day Zikr Activity** | Chart.js bar chart of daily repetitions. |
| **Breakdown by Category** | Doughnut chart of lifetime share per category. |
| **Daily Azkar Reminders** | Four editable reminders (Subah 06:00, Shaam 17:30, Durood 13:30, Sleep 22:00) with on/off and time pickers; in-app chime + toast, plus a system notification when permitted. |
| **Appearance themes** | Emerald, Midnight, Parchment, Sapphire. |
| **Data backup** | Export JSON, import JSON (validated), reset statistics (keeps custom Azkar). |
| **Session history** | Last 20 sessions with Zikr name, date/time, mode, duration and count. |
| **Hijri date** | Computed on the device and shown in the sidebar and header. |

### 🧩 Cross-cutting features

- **Display languages**: English, اردو and العربية switch instantly; Urdu/Arabic use proper RTL typography (Amiri, Noto Naskh Arabic, Noto Nastaliq Urdu — all bundled offline).
- **Responsive layout**: desktop sidebar, mobile bottom tab bar, safe-area spacing for notched phones.
- **Accessibility**: keyboard-operable tasbih ring, aria-live counter announcements, visible focus states, Escape closes any dialog.
- **Feedback everywhere**: toasts for every action, completion celebration modal with repeat/share options.
- **Optional PWA layer**: `manifest.json`, icons, `sw.js` and an offline fallback page are generated for the web version. Native builds skip the service worker (they are already offline).
- **No accounts, no analytics, no ads, no tracking.** The app never sends your data anywhere.

---

## 🔌 What works offline

The packaged APK and EXE contain Tailwind CSS, Chart.js, Lucide icons and all eight font families locally. **No CDN, no remote script, no remote font is loaded** — the build fails if any remain.

| Feature | Offline APK / EXE | Web/PWA version |
| --- | --- | --- |
| All 31 Azkar, custom Azkar, routines, queue | ✅ | ✅ (after first load) |
| Device TTS voice, writing animation, counting | ✅ | ✅ |
| Your recorded / imported audio | ✅ | ✅ |
| Tasbih sounds, haptics, wake lock | ✅ | ✅ |
| Stats, charts, badges, backups | ✅ | ✅ |
| Reminders (in-app chime/toast) | ✅ | ✅ |
| Qari Mishary Alafasy recitation | ⚠️ Needs internet; falls back to device voice | ⚠️ Same |
| Voice command & “Listen” recognition | ❌ Android WebView has no speech recognition | ✅ Chrome / Edge |
| System notifications | ⚠️ Depends on platform permission | ✅ |

---

## 🗂 Project structure

```
.
├── index.html                     # the whole app (UI + engine + library)
├── manifest.json / sw.js          # optional PWA layer (web hosting)
├── icons, favicon, logo.png
├── capacitor.config.json          # Android wrapper config
├── electron/
│   ├── main.js                    # full-screen offline desktop window
│   └── package.json               # electron-builder portable EXE config
├── scripts/
│   ├── build-www.mjs              # vendors CDNs/fonts → dist/www (offline bundle)
│   ├── build-electron.mjs         # copies bundle + syncs version
│   ├── patch-android.mjs          # versionCode, fullscreen, permissions
│   ├── bump-version.mjs           # semver patch bump
│   └── release-notes.mjs          # release description generator
├── signing/                       # Android release keystore (see below)
└── .github/workflows/release.yml  # build + sign + publish pipeline
```

---

## ⚙️ Build & release automation

### When it runs

- **Every push to `main`** (the version-bump commit itself is skipped via `[skip ci]`).
- **Manually** from *Actions → Build APK & Portable EXE → Run workflow*.

### What the pipeline does

1. **Prepare** — bumps `package.json` patch version (e.g. `1.0.0 → 1.0.1`), mirrors it into `electron/package.json`, generates `release-notes.md` from the commit log, commits `chore(release): vX.Y.Z [skip ci]`, tags `vX.Y.Z`, and pushes both with retry.
2. **Android (ubuntu)** — installs Capacitor, builds the offline bundle, generates the Android project, patches versionCode/versionName/fullscreen/permissions, runs Gradle `assembleRelease`, then `zipalign` + `apksigner`, and verifies the signature.
3. **Windows (windows-latest)** — builds the same offline bundle, packages it with electron-builder into a single portable `.exe`.
4. **Release** — waits for both builds and publishes a GitHub Release titled `NoorZikr Pro vX.Y.Z`, containing `NoorZikr-Pro.apk` and `NoorZikr-Pro-Portable.exe`, with installation instructions and the change list.

Version numbers follow **semantic versioning** and increase on every build. Android `versionCode` uses the GitHub run number, which is always increasing, so updates install cleanly over older versions. The in-app version is shown by Android in *Settings → Apps → NoorZikr Pro*.

### About the committed keystore

`signing/noorzikr-release.jks` is deliberately committed. Android refuses to update an app signed with a different key, so CI must always sign with the same one. The password is in `signing/keystore.properties` and only protects this app's builds — it is not a secret of value. Never reuse it for another app.

### Build locally

```bash
npm ci
node scripts/build-www.mjs        # → dist/www (fully offline)

# Android (needs JDK 17 + Android SDK)
npx cap add android
npx cap sync android
VERSION_CODE=1 node scripts/patch-android.mjs
cd android && ./gradlew assembleRelease

# Windows portable EXE
node scripts/build-electron.mjs
npm install --prefix electron
cd electron && npx electron-builder --win portable
```

Typical release time in Actions: ~6–9 minutes (the Android Gradle build dominates).

---

## 🛠 Troubleshooting

| Problem | Solution |
| --- | --- |
| “App not installed” / “package appears to be invalid” on Android | Uninstall any older copy installed from a different source, then install again. Updates from this repo always install over each other. |
| No sound in Auto-Zikr | Check global mute (speaker icon), device volume, and that a TTS voice is installed (*Settings → Language & input → Text-to-speech*). Choose “Auto Best” in the studio. |
| Arabic recitation sounds wrong / English accent | Install an Arabic TTS voice, or record/import your own recitation once and select “My Recorded Voice”. |
| Qari audio does not play | It needs internet. Offline, the app automatically uses the device voice. |
| “Listen” or voice command does nothing in the APK | Android WebView does not support browser speech recognition. Use the web version in Chrome/Edge, or tap the ring manually. |
| Reminder does not pop up | Keep the app open; allow notifications when asked. In-app chime/toast always works while the app is open. |
| Screen turns off during a long session | Tap **Awake: Off** in the header to enable the wake lock. |
| Counts or custom Azkar disappeared | Data lives in app storage on the device. Clearing app data, uninstalling, or clearing browser storage removes it — export a JSON backup regularly. |
| Charts are empty | Charts appear after your first counted session. |
| EXE blocked by SmartScreen | *More info → Run anyway*. The binary is unsigned, not unsafe. |
| EXE does not remember data after moving | Data is stored in `NoorZikr-Data` next to the `.exe`; move that folder together with the file. |
| Windows text-to-speech has no Arabic voice | Install the Arabic language pack in Windows Settings, or use your own recording. |

---

## ❓ FAQ

**Is it really free and offline?** Yes. No login, no subscription, no ads, no network calls for the core app.

**Does it collect any data?** No. Counts, favourites, routines and recordings stay on your device. The only optional network request is Qari audio, which sends nothing about you.

**Can I use my own voice?** Yes — record up to 30 seconds per Zikr, or import an MP3/WAV/M4A, then select “My Recorded / Imported Voice”.

**Will I lose my progress when updating?** No, as long as you install the new APK over the old one or keep `NoorZikr-Data` next to the EXE.

**Can I install it on more than one phone?** Yes. Each device keeps its own separate progress.

**How do I back up?** *Insights & Settings → Export JSON*. Voice recordings are not included in the backup file.

**Why does Turbo not go faster than 1.9×?** Use **Custom pace** and type any value up to 600 reps/min; playback speed itself is capped at 3.5× for clarity.

**Why is the status bar hidden?** Both builds run full screen by design. F11 toggles windowed mode on Windows.

**Does it support Urdu/Arabic typography correctly?** Yes, the app bundles Amiri, Noto Naskh Arabic and Noto Nastaliq Urdu and uses RTL layout.

**Can I add my own Azkar?** Yes — *Azkar Library → Add Custom Zikr*, with Arabic, transliteration, Urdu, English, category, count and virtue.

**Can I share a session?** The completion dialog has a **Copy** button that copies a shareable summary.

**Which Android version do I need?** Android 7.0 (API 24) or newer.

**Is the Windows build 32-bit?** No, it is 64-bit (Windows 10/11).

---

## 🕌 اردو حصہ

### تعارف

**نور ذکر پرو** ایک مکمل اسلامی یاددہانی ایپ ہے جو اذکار خود پڑھتی، لکھتی اور شمار کرتی ہے۔ یہ اینڈرائیڈ فون اور ونڈوز کمپیوٹر دونوں کے لیے دستیاب ہے، **انٹرنیٹ کے بغیر بھی مکمل چلتی ہے**، کوئی اکاؤنٹ یا لاگ اِن نہیں چاہیے، اور کوئی اشتہار نہیں۔

### ڈاؤن لوڈ اور انسٹال

| پلیٹ فارم | فائل | طریقہ |
| --- | --- | --- |
| اینڈرائیڈ 7 یا بعد | [NoorZikr-Pro.apk](https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro.apk) | فائل کھولیں → "اس ذریعے سے انسٹال کی اجازت دیں" → انسٹال |
| ونڈوز 10/11 | [NoorZikr-Pro-Portable.exe](https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro-Portable.exe) | فائل ڈاؤن لوڈ کر کے ڈبل کلک کریں، انسٹال کی ضرورت نہیں |
| تمام ورژنز | [ریلیز صفحہ](https://github.com/yasinULLAH/AnUmmati/releases) | ہر ورژن کی تبدیلیاں یہاں درج ہیں |

ونڈوز پر اگر "Windows protected your PC" آئے تو **More info → Run anyway** دبائیں۔ ایپ مکمل اسکرین میں کھلتی ہے؛ **F11** سے اسکرین بدلیں، **Alt+F4** سے بند کریں۔

### پانچ مرکزی حصے

1. **ہوم اور کمانڈ** — ایک جملے میں حکم لکھیں، مثلاً `1000 درود تیز آواز` یا `100 استغفار آہستہ لکھائی`۔ ایپ خود ترتیب بنا کر شروع کر دیتی ہے۔ یہاں صبح/شام کے اذکار، ہزار درود اور روزمرہ تسبیحات کے بٹن بھی ہیں۔ جمعہ کے دن خصوصی بینر خود ظاہر ہوتا ہے۔
2. **خودکار ذکر اسٹوڈیو** — منتخب ذکر عربی، اردو اور انگریزی معنی کے ساتھ دکھتا ہے۔ آواز یا لکھائی کے ذریعے شمار ہوتا ہے، گول تسبیح کی انگوٹھی اور موتیوں کی لڑی حرکت کرتی ہے۔ رفتار (سست/نارمل/تیز/ٹربو یا 5–600 فی منٹ)، ہدف (33 سے لے کر 1000 یا لامحدود)، وقت (5–30 منٹ)، آواز کی زبان (عربی/اردو/انگریزی) اور موڈ (آواز + لکھائی، صرف آواز، صرف لکھائی، ہاتھ سے گننا) سب ایک جگہ بدل سکتے ہیں۔ اپنی آواز ریکارڈ کریں یا MP3/WAV فائل لگائیں تو ایپ وہی آواز بار بار چلاتی ہے۔ "زین فوکس" موڈ میں صرف گنتی نظر آتی ہے۔
3. **اذکار لائبریری** — 31 مستند اذکار (درود، تسبیحات، صبح، شام، نماز کے بعد، سونے/جاگنے کی دعائیں، اسمائے حسنیٰ اور دعائیں)۔ تلاش، پسندیدہ، اور اپنے ذکر شامل کرنے کی سہولت موجود ہے۔ ہر ذکر کے ساتھ فضیلت بھی لکھی ہے۔
4. **معمولات اور کسٹم** — صبح کے مکمل اذکار، شام کے مکمل اذکار، نماز کے بعد تسبیح فاطمہ اور ہزار درود کے تیار معمولات ایک بٹن سے چلتے ہیں۔ اپنا معمول بنا کر کئی ذکر ترتیب سے چلا سکتے ہیں؛ ایک مرحلہ ختم ہونے پر اگلا خود شروع ہوتا ہے۔
5. **رپورٹس اور سیٹنگز** — آج کی گنتی، کل گنتی، مسلسل دن، سیشنز، روزانہ ہدف، چھ اعزازی نشان، سات دن کی رپورٹ، قسم کے حساب سے گراف، سیشن کی تاریخ، یاددہانی کے اوقات، چار تھیم، بیک اپ (JSON) اور ری سیٹ۔

### اہم باتیں

- **ڈیٹا صرف آپ کے آلے پر رہتا ہے۔** کوئی اکاؤنٹ، کوئی تشہیر، کوئی جاسوسی نہیں۔
- **بیک اپ**: رپورٹس اور سیٹنگز میں "Export JSON" سے محفوظ کریں۔ آواز کی ریکارڈنگ بیک اپ میں شامل نہیں ہوتی۔
- **اپ ڈیٹ**: نئی APK پرانی کے اوپر انسٹال کریں، ڈیٹا محفوظ رہتا ہے۔ ونڈوز پر `NoorZikr-Data` فولڈر exe کے ساتھ رکھیں۔
- **انٹرنیٹ کب چاہیے؟** صرف قاری مشاری العفاسی کی آواز کے لیے۔ باقی سب کچھ آف لائن چلتا ہے؛ انٹرنیٹ نہ ہو تو ایپ خود موبائل کی آواز استعمال کرتی ہے۔
- **آواز نہ آئے تو**: اوپر والا اسپیکر بٹن (mute) چیک کریں، فون کی آواز بڑھائیں، اور سیٹنگز میں کوئی عربی/اردو آواز انسٹال کریں یا اپنی ریکارڈنگ منتخب کریں۔
- **صبح/شام کے اذکار** ہوم سے یا کمانڈ باکس میں `صبح` / `شام` لکھ کر چلائیں۔
- **کوئی مسئلہ ہو** تو نیچے "Troubleshooting" جدول دیکھیں یا اپنی گنتی کا بیک اپ لے کر ایپ ڈیٹا صاف کر کے دوبارہ آزمائیں۔

---

## 🧾 License

MIT — free to use, modify and share. Attribution appreciated.

<div align="center">

**Yasin Ullah** — Bannu Software Solutions
📱 WhatsApp: 0336-1593533

*Built for the Ummah. May Allah accept every Zikr counted with it.*

</div>
