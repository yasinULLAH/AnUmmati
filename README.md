<div align="center">

<img src="logo.png" alt="NoorZikr Pro" width="132" />

# 🌙 NoorZikr Pro

### Auto-Azkar & Tasbih Companion — 100% offline, full screen, no account, no ads

**A single-file Islamic remembrance app that recites, writes and counts Azkar for you — on your phone or PC, with or without internet.**

[![Build APK & Portable EXE](https://github.com/yasinULLAH/AnUmmati/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/yasinULLAH/AnUmmati/actions/workflows/release.yml)
[![Latest release](https://img.shields.io/github/v/release/yasinULLAH/AnUmmati?label=latest%20release&style=flat&cache=v103)](https://github.com/yasinULLAH/AnUmmati/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-065F46.svg)](#-license)
[![Platform](https://img.shields.io/badge/platform-Android%20%7C%20Windows%20%7C%20Web-065F46.svg)](#-download--install)
[![Offline](https://img.shields.io/badge/offline-100%25-10B981.svg)](#-what-works-offline)

[⬇️ Download APK](#-download--install) · [⬇️ Download EXE](#-download--install) · [📸 Screenshots](#-screenshots) · [✨ Features](#-complete-feature-tour) · [📘 Client Guide (اردو)](CLIENT-README.md) · [📊 Feature Report](FEATURES.md) · [اردو حصہ](#-اردو-حصہ)

</div>

---

## 📑 Table of contents

- [Download & install](#-download--install)
- [Screenshots](#-screenshots)
- [First launch in 5 minutes](#-first-launch-in-5-minutes)
- [What is NoorZikr Pro?](#-what-is-noorzikr-pro)
- [Complete feature tour](#-complete-feature-tour)
  - [1. Home & Smart Command](#-1-home--smart-command)
  - [2. Auto-Zikr Studio](#-2-auto-zikr-studio)
  - [3. Azkar Library](#-3-azkar-library)
  - [4. Routines & Custom](#-4-routines--custom)
  - [5. Insights & Settings](#-5-insights--settings)
  - [6. Reminders & notifications](#-6-reminders--notifications)
  - [7. Themes, languages & accessibility](#-7-themes-languages--accessibility)
- [What works offline](#-what-works-offline)
- [Data, backup & privacy](#-data-backup--privacy)
- [Automated Azkar logs](#-automated-azkar-logs)
- [Project structure](#-project-structure)
- [Build & release automation](#-build--release-automation)
- [Troubleshooting](#-troubleshooting)
- [FAQ](#-faq)
- [Documentation index](#-documentation-index)
- [License & credits](#-license)
- [اردو حصہ](#-اردو-حصہ)

---

## 📥 Download & install

Every push to `main` that changes the app builds and publishes a fresh release automatically. The download filenames never change, so these links always point at the newest version:

| Platform | Direct download | Size | Notes |
| --- | --- | --- | --- |
| **Android 5.1+** | **[NoorZikr-Pro.apk](https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro.apk)** | ≈ 7–10 MB | Signed release APK; installs over older versions and keeps your data |
| **Windows 10 / 11 (64-bit)** | **[NoorZikr-Pro-Portable.exe](https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro-Portable.exe)** | ≈ 150–160 MB | Portable — no installer, runs from a USB stick too |
| **Web / PWA** | **[Open the web app](https://yasinullah.github.io/AnUmmati/)** | — | Installable from Chrome/Edge; works offline after first load |
| **All releases & version history** | [Releases page](https://github.com/yasinULLAH/AnUmmati/releases) | — | Each version lists its changes, sizes and SHA-256 checksums |

> **Where do I get the newest file?** Always use the two links above or the **Releases** page. The files are also attached to every release, so you can download an exact older version if you ever need to.

### Android

1. Download `NoorZikr-Pro.apk` on the phone (or copy it from the PC).
2. Tap the file. Android will ask to allow installs from that app — tap **Settings → Allow from this source**.
3. Tap **Install**, then **Open**. The app opens in full screen with no status bar.
4. **Updates:** download the new APK and install it directly — Android keeps all your data because every build is signed with the same key.
5. To verify the download, compare its SHA-256 with the `checksums.txt` file attached to the release.

> The APK asks only for **microphone** permission (for “My Voice” recording/import) and optionally **notifications**. Deny either one and everything else still works.

### Windows

1. Download `NoorZikr-Pro-Portable.exe` and put it anywhere — Desktop, a folder, or a USB stick.
2. Double-click it. Windows SmartScreen may say “Windows protected your PC” because the file is not code-signed: click **More info → Run anyway**.
3. The app opens in full screen. Press **F11** to switch between full screen and a window, **Alt+F4** to quit.
4. Your progress is stored in a **`NoorZikr-Data`** folder created next to the `.exe`, so the whole thing stays portable. Move the EXE **and** that folder together.

### Web / PWA

Open <https://yasinullah.github.io/AnUmmati/> in Chrome or Edge. If the browser offers an **Install App** button (also shown in the app header), use it to add NoorZikr Pro to your home screen / desktop. The first load needs internet; after that the core app is cached and works offline.

---

## 📸 Screenshots

| Home & Smart Command | Auto-Zikr Studio |
| :---: | :---: |
| ![Home & Smart Command](screenshots/home.png) | ![Auto-Zikr Studio](screenshots/auto-studio.png) |
| **Azkar Library (43 Authentic Azkar)** | **Routines & Playlists (Morning 22 / Evening 21)** |
| ![Azkar Library](screenshots/azkar-library.png) | ![Routines & Playlists](screenshots/routines.png) |
| **Insights, Charts & Milestones** | **Mobile Midnight Dark Mode** |
| ![Insights & Settings](screenshots/insights.png) | <img src="screenshots/mobile-midnight.png" alt="Mobile Midnight Dark Mode" width="260" /> |

---

## ⚡ First launch in 5 minutes

1. **Pick a theme** — the palette button in the header cycles Emerald → Midnight → Parchment → Sapphire.
2. **Pick a language** — the `EN / اردو` button cycles English → Urdu → Arabic interface labels.
3. **Set your daily target** — *Insights & Settings → Daily Zikr Target* (default 1,000).
4. **Allow notifications** (optional) — *Insights & Settings → Enable Browser Alerts*.
5. **Start your first Zikr** — type `100 subhanallah` in the Home command box, or tap **Start Auto-Zikr** in the studio.
6. **Keep the screen awake** — tap **Awake: Off** in the header for long sessions.
7. **Back up when convenient** — *Insights & Settings → Export JSON*.

---

## 🌙 What is NoorZikr Pro?

NoorZikr Pro is a complete, private, offline Islamic remembrance companion. It brings together:

- **43 authentic Azkar** with Arabic, transliteration, Urdu, English and Fazilat references.
- A **voice + writing Auto-Zikr Studio** that recites, animates calligraphy and counts every repetition.
- **Four ready-made routines** (Subah, Shaam, Tasbih Fatimah, 1000× Durood) plus a routine builder.
- **Personal voice recording** so the app can loop your own recitation hundreds of times.
- **Bundled male Arabic recitation** for all 43 Azkar, so the Arabic voice works with no internet and no TTS engine.
- **Statistics, streaks, badges, charts and session history** to keep you consistent.
- **Reminders, four themes and multilingual content** for daily use.
- **Signed Android APK**, **portable Windows EXE** and an **installable PWA**, all from one codebase.

It is designed for people who want a focused, ad-free, account-free Zikr companion that works on a plane, in a village with weak signal, or on a USB stick — without ever sending personal data anywhere.

---

## ✨ Complete feature tour

NoorZikr Pro has five main tabs (desktop sidebar, mobile bottom bar), a floating mini-player, six dialogs and a live audio/writing engine. Everything below is available in both the APK and the portable EXE unless explicitly marked otherwise.

### 🏠 1. Home & Smart Command

| Feature | What it does |
| --- | --- |
| **Hero greeting** | Time-aware greeting (Subah / Shaam / Night / Daily) with today’s count and day streak. |
| **Smart Command box** | Type a natural sentence and the app configures and starts the session. |
| **Voice command** | Microphone button dictates your command (*web version only — see limitations*). |
| **Command chips** | One-tap presets: 1000× Durood (Fast), 100× Astaghfirullah, 100× Alhamdulillah (Write), 33× SubhanAllah, Subah ke Azkar, Shaam ke Azkar. |
| **Quick-launch cards** | Run the full Morning playlist, Evening playlist or the 1000× Durood Marathon. |
| **Essential Daily Tasbihat** | Six most-used Azkar (Durood, Istighfar, SubhanAllah, Alhamdulillah, Allahu Akbar, Tahlil) — tap to open in the studio. |
| **Jummah banner** | Appears automatically on Fridays with a one-tap 1000× Durood button. |
| **First-run tip** | A dismissible hint explaining commands and recording; the choice is remembered. |
| **Live totals** | Today’s count and streak update after every session. |
| **Time-of-day context** | 04:00–11:59 Subah, 15:00–19:59 Shaam, 20:00–03:59 Night, otherwise Daily. |

**What the command parser understands**

| You type | Result |
| --- | --- |
| `1000 durood fast` | Durood Sharif, target 1000, fast preset, starts automatically |
| `100 astaghfirullah normal voice arabic` | Istighfar ×100, normal speed, voice-only, Arabic voice |
| `100 alhamdulillah slow writing urdu` | Alhamdulillah ×100, slow, writing-only, Urdu voice |
| `33 subhanallah` | SubhanAllah ×33 |
| `5000 salawat turbo` | Durood ×5000 at Turbo |
| `60 rpm durood` | Durood at exactly 60 repetitions/minute |
| `2x durood` | Durood at 60 repetitions/minute |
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
- **Circular tasbih ring** — tap or press `Space`/`Enter` to count +1; the progress ring fills toward the target.
- **Animated bead strand** beneath the ring that shifts with every completed repetition.
- **Transport controls**: reset, −1 undo, Start/Pause/Resume, +1, Listen (voice-recognition counting).
- **Tasbih Fatimah quick switcher**: SubhanAllah 33 · Alhamdulillah 33 · Allahu Akbar 34.
- **Quick strip** for phones: Voice+Write / Voice / Write / Tap and Slow / Normal / Fast / Turbo / Custom without scrolling.
- **Virtue (Fazilat)** box with the hadith reference for the selected Zikr.
- **Zen Focus Mode** hides everything except the counter; exit with `Esc` or the Exit button.
- **Live Writing & Calligraphy Scroll** — every repetition is inscribed with a timestamp; clear, copy or download the whole ledger as a `.txt` file.
- **Manual write box** — type any Zikr yourself and press Enter to add one count.
- **Floating mini-player** appears when you leave the studio during a running session: expand, pause or stop from any tab.
- **Completion celebration** — “Alhamdulillah!” modal with repetitions, today’s total, Repeat, Copy and Done.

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
- Speed presets: **Slow** (15 reps/min, 0.75×, 1.6 s gap), **Normal** (30 reps/min, 1.0×, 0.6 s), **Fast** (60 reps/min, 1.6×, 0.25 s), **Turbo** (150 reps/min, 2.6×, 0.05 s).
- **Custom pace**: 5–600 repetitions per minute with quick buttons (15, 30, 60, 120, 240, 400 per minute). The live badge shows the current pace and seconds per repetition.
- **Pace timing mode**: *Exact Speed (Guaranteed RPM)* fires strictly on the clock; *Wait for Full Voice Recitation* waits until the voice finishes before counting the next repetition.
- **Auto-stop timer**: Off, 5, 10, 15 or 30 minutes, shown as a countdown badge.
- Speech/playback speed slider (0.5×–3.5×), voice pitch (0.7–1.4) and pause between repetitions (0.05–5.0 s).
- ETA display while running, based on the target, remaining count and current pace.

**Voice & audio engine**

- **Voice language**: Arabic (عربي), Urdu (اردو) or English.
- **Voice sources**:
  - **Auto Best** — picks the bundled studio recitation or the highest-quality installed voice for the selected language; if no Arabic/Urdu voice exists, it automatically speaks the phonetic transliteration instead of staying silent.
  - **Studio Male Arabic Reciter (Offline)** — an authentic male Arabic recitation bundled with the app for all 43 built-in Azkar. It plays **fully offline**, needs no TTS engine, and is used automatically when Arabic is selected.
  - **Qari Mishary Alafasy** — full studio Quran recitation for Ayat al-Kursi and the three Quls (streams from `cdn.islamic.network` when online; offline the bundled studio recitation or device voice is used automatically).
  - **My Recorded / Imported Audio** — your own voice or an MP3/WAV/M4A file, looped with adjustable playback speed.
  - Any TTS voice installed on the device (Samsung, Google, Microsoft Natural, etc.), grouped as “Recommended” and “Other Device Voices”.
- **Test Voice** button and an **Active Engine** badge that tells you exactly what will be used.
- **Tasbih sounds**: Wooden Bead, Crystal Chime, Soft Tap or Silent (all synthesized, so no audio files are downloaded).
- **Haptic vibrate** on supported phones.
- **Global mute** in the header (instantly silences speech, audio and chimes).
- **Screen Wake Lock** to stop the phone sleeping mid-session.

**Voice Recorder Studio**

- Record up to 30 seconds, preview, delete, or import an audio file up to 10 MB.
- Saved per Zikr in the device’s IndexedDB; recording once lets the app loop your own recitation hundreds of times.
- Works fully offline and never uploads the audio.

**Queue & routines**

- Any Zikr can be added to an “Up-Next” queue from the library.
- While a routine runs, the queue banner shows *Step X of Y* with **View Queue**, **Prev**, **Next Step** and **Exit Routine**.
- Open **View Queue** to jump to a step or remove one.
- When a step completes, the next step starts automatically.

### 📚 3. Azkar Library

- **43 authentic Azkar** built in, searchable across Arabic, transliteration, Urdu and English.
- Categories: All, Favorites, Tasbihat, Durood, Subah, Shaam, After-Salah, Sleep, Asma-ul-Husna, Duas, Custom.
- Each card shows category, default count, Arabic (adjustable size 1.25–2.4 rem), transliteration, Urdu, English and Fazilat.
- Card actions: **Auto-Zikr**, **Queue**, **Rec** (record your voice), **Copy**, and favourite toggle.
- Display switches for transliteration, Urdu, English and Fazilat.
- **Add Custom Zikr**: title, Arabic, transliteration, Urdu, English, category, default count and an optional virtue/note. Custom entries can be edited or deleted later.

Built-in library: Durood Sharif, Durood-e-Ibrahim, SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah, Kalima Tayyibah/Tahlil, SubhanAllahi wa Bihamdihi, La Hawla wa La Quwwata, HasbunAllahu wa Ni'mal Wakeel, Ayat al-Kursi, Surah Al-Ikhlas, Surah Al-Falaq, Surah An-Nas, Sayyidul Istighfar, Subah Dua (Asbahna), Allahumma Bika Asbahna, Subah Witnessing Dua (4×), Subah Gratitude (Ma Asbaha Bi), Subah Victory & Light, Allahumma 'Afini fi Badani (3×), Dua 'Alimal-Ghaybi wash-Shahadah, SubhanAllahi 'Adada Khalqihi (3×), Ya Hayyu Ya Qayyum (Aslih li Sha'ni), Bismillahilladhi La Yadurru, Raditu Billahi Rabba, Hasbiyallahu (7×), Shaam Dua (Amsayna), Allahumma Bika Amsayna, Shaam Witnessing Dua (4×), Shaam Gratitude (Ma Amsa Bi), Evening Protection (Kalimatillah), Dua for Afiyah, Refuge from Kufr/Poverty/Grave (3×), After-Salah Peace Dua, Before Sleeping Dua, Upon Waking Up Dua, Ayat-e-Karima (Dua Yunus), Ya Hayyu Ya Qayyum, Ya Latif, Ya Razzaq, Ya Shafi, Dua for Halal Rizq & Barakah.

See the [complete catalogue with counts](FEATURES.md#-built-in-azkar-catalogue-31).

### 🎵 4. Routines & Custom

- **Four ready-made routines**:
  1. **Subah ke Mukammal Azkar** — 22 steps (247 reps): Ayat al-Kursi, 3 Quls ×3, full Asbahna, Allahumma Bika Asbahna, Sayyidul Istighfar, Ushhiduka ×4, Ma Asbaha Bi, 'Afini fi Badani ×3, Hasbiyallahu ×7, Kalimatillah ×3, Afiyah, 'Alimal-Ghayb, Bismillahilladhi ×3, Raditu Billah ×3, SubhanAllahi 'Adada Khalqihi ×3, SubhanAllahi wa Bihamdihi ×100, Ya Hayyu Ya Qayyum (Aslih li Sha'ni), Tahlil ×100, Asbahna Rabbil-'Alamin, Refuge from Kufr/Poverty/Grave ×3.
  2. **Shaam ke Mukammal Azkar** — 21 steps (179 reps): Ayat al-Kursi, 3 Quls ×3, full Amsayna, Allahumma Bika Amsayna, Sayyidul Istighfar, Ushhiduka ×4, Ma Amsa Bi, 'Afini fi Badani ×3, Hasbiyallahu ×7, Kalimatillah ×3, Afiyah, 'Alimal-Ghayb, Bismillahilladhi ×3, Raditu Billah ×3, SubhanAllahi 'Adada Khalqihi ×3, SubhanAllahi wa Bihamdihi ×100, Ya Hayyu Ya Qayyum (Aslih li Sha'ni), Refuge from Kufr/Poverty/Grave ×3, Astaghfirullah ×33.
  3. **Tasbih Fatimah (After Salah)** — Salam dua, SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 34, Tahlil 1.
  4. **1000× Durood Sharif Marathon** — one 1000-count Salawat session.
- **Routine Builder**: name a routine, pick any Zikr, set the count, add/remove steps, then save. Custom routines sit beside the built-ins and can be deleted.
- **Custom Azkar & Voice Recordings** list: shows every custom Zikr with edit/delete, plus which ones have your recorded audio.
- One tap runs a routine: each step loads its own count and starts automatically when the previous one finishes.

### 📊 5. Insights & Settings

| Area | Details |
| --- | --- |
| **KPI cards** | Today’s Azkar, Lifetime Total, Active Streak and Sessions Logged. |
| **Daily goal** | Default 1,000; editable 10–100,000. Drives the sidebar progress bar and goal %. |
| **Spiritual Milestones** | 6 badges: First Steps (100+), Steadfast 313 (313+), Salawat Lover (1,000+ Durood), Istiqamah (3-day streak), Weekly Zakir (7-day streak), 10K Devotion (10,000+ total). Unlocked badges turn gold. |
| **7-Day Zikr Activity** | Chart.js bar chart of daily repetitions. |
| **Breakdown by Category** | Doughnut chart of lifetime share per category. |
| **Daily Azkar Reminders** | Four editable reminders (Subah 06:00, Shaam 17:30, Durood 13:30, Sleep 22:00) with on/off and time pickers; in-app chime + toast, plus a system notification when permitted. |
| **Appearance themes** | Emerald, Midnight, Parchment, Sapphire. |
| **Data backup** | Export JSON, import JSON (validated), reset statistics (keeps custom Azkar and routines). |
| **Session history** | Last 20 sessions shown with Zikr name, date/time, mode, duration and count (latest 80 stored). |
| **Hijri date** | Computed on the device and shown in the sidebar and header. |
| **Browser alerts** | One button to request notification permission. |

### 🔔 6. Reminders & notifications

- Four daily reminders are pre-configured: **Subah ke Azkar 06:00**, **Shaam ke Azkar 17:30**, **Daily Durood Goal 13:30** (off by default) and **Sone se Pehle Azkar 22:00**.
- Toggle each reminder on/off and change its time.
- While the app is open, the reminder check runs every 45 seconds: you get an in-app chime + toast, and a system notification if permission is granted.
- The app is fully offline; there is **no cloud push scheduler**. If the app is completely closed, the reminder cannot fire. Keep it open, or use your phone’s alarm for a guaranteed wake-up.

### 🎨 7. Themes, languages & accessibility

- **Themes**: Emerald, Midnight, Parchment, Sapphire — remembered across launches.
- **Display language**: `EN / اردو` cycles English → Urdu → Arabic for navigation, hero and key labels. The Azkar content itself is always multilingual (Arabic + transliteration + Urdu + English).
- **Typography**: bundled Amiri, Noto Naskh Arabic, Noto Nastaliq Urdu and Inter — no font downloads at runtime in the APK/EXE.
- **RTL support**: proper right-to-left rendering for Urdu and Arabic content.
- **Responsive layout**: desktop sidebar, mobile bottom tab bar, safe-area spacing for notched phones.
- **Accessibility**: keyboard-operable tasbih ring, `aria-live` counter announcements, visible focus states, `Escape` closes any dialog.
- **Feedback everywhere**: toasts for every action, a completion celebration modal with repeat/copy options, and confirmation dialogs for destructive actions.
- **Global mute** and **screen wake lock** in the header.

---

## 🔌 What works offline

The packaged APK and EXE contain Tailwind CSS, Chart.js, Lucide icons and all font families locally. **No CDN, no remote script, no remote font is loaded** — the build fails if any remain.

| Feature | Offline APK / EXE | Web/PWA version |
| --- | --- | --- |
| All 43 Azkar, custom Azkar, routines, queue | ✅ | ✅ (after first load) |
| Device TTS voice, writing animation, counting | ✅ | ✅ |
| Your recorded / imported audio | ✅ | ✅ |
| Tasbih sounds, haptics, wake lock | ✅ | ✅ |
| Stats, charts, badges, backups | ✅ | ✅ |
| Reminders (in-app chime/toast) | ✅ | ✅ |
| System notifications | ⚠️ Depends on platform permission | ✅ |
| Bundled male Arabic recitation (all 43 Azkar) | ✅ | ✅ (after first load / cached) |
| Qari Mishary Alafasy Quran streaming | ⚠️ Needs internet; offline uses the bundled recitation | ⚠️ Same |
| Voice command & “Listen” recognition | ❌ Android WebView has no speech recognition | ✅ Chrome / Edge |
| PWA installation | ❌ already a native app | ✅ |

---

## 💾 Data, backup & privacy

- **No account. No login. No ads. No analytics. No tracking.**
- Counts, favourites, custom Azkar, routines, reminders and session history are saved in the app’s local storage on your device.
- Voice recordings are saved in the device’s IndexedDB, per Zikr.
- The Windows build stores everything in `NoorZikr-Data` beside the EXE.
- **Backup:** *Insights & Settings → Export JSON* downloads a single file with your custom Azkar, routines, favourites, goal, daily logs, category totals, session history and reminders.
- **Restore:** *Import JSON* validates the file and restores it. Voice recordings are **not** included in the JSON backup.
- **Reset Stats** clears counts, streaks, category totals and session history while keeping custom Azkar and routines.
- The **only optional network request** is the streaming Qari audio (and the PWA’s first CDN load). The bundled studio recitation never touches the network, and nothing about you is sent.

> ⚠️ Clearing app data, uninstalling the app, clearing browser storage or deleting `NoorZikr-Data` removes your progress. Export a JSON backup regularly.

---

## 🕌 Automated Azkar logs

This repository also contains a separate scheduled workflow, **Auto Azkar Morning & Evening** ([`.github/workflows/auto-azkar.yml`](.github/workflows/auto-azkar.yml)), which performs the morning and evening Azkar automatically and publishes the results to the orphan [`azkar-logs`](https://github.com/yasinULLAH/AnUmmati/tree/azkar-logs) branch.

- **Schedule:** 01:00 UTC (06:00 PKT) morning and 12:30 UTC (17:30 PKT) evening, every day.
- **Manual run:** Actions → *Auto Azkar Morning & Evening* → Run workflow → choose `auto`, `morning`, `evening` or `both`.
- **Input:** the workflow reads the Azkar and routines directly from `index.html`.
- **Outputs:**
  - [`azkar-logs/SUMMARY.md`](https://github.com/yasinULLAH/AnUmmati/blob/azkar-logs/azkar-logs/SUMMARY.md) — lifetime totals, streaks, category totals and daily history.
  - `azkar-logs/daily/YYYY-MM-DD.md` — morning/evening session details for each day.
  - `azkar-logs/data/summary.json` — machine-readable cumulative data.
- **Branch README:** [`azkar-logs` README](https://github.com/yasinULLAH/AnUmmati/blob/azkar-logs/README.md).
- This workflow does **not** modify the app, the APK or the EXE. It only writes logs to its own branch.

---

## 🗂 Project structure

```
.
├── index.html                     # the whole app (UI + engine + library)
├── manifest.json / sw.js          # optional PWA layer (web hosting)
├── pwa-register.js                # service-worker registration
├── offline.html                   # PWA offline fallback page
├── version.json                   # PWA cache-busting stamp (updated on release)
├── icons, favicon, logo.png
├── capacitor.config.json          # Android wrapper config
├── screenshots/                   # App UI screenshots for README
├── README.md                      # this bilingual documentation
├── CLIENT-README.md               # simple Urdu client handbook
├── FEATURES.md                    # complete feature/module report
├── electron/
│   ├── main.js                    # full-screen offline desktop window
│   └── package.json               # electron-builder portable EXE config
├── scripts/
│   ├── build-www.mjs              # vendors CDNs/fonts → dist/www (offline bundle)
│   ├── build-electron.mjs         # copies bundle + syncs version
│   ├── patch-android.mjs          # versionCode, fullscreen, permissions
│   ├── bump-version.mjs           # semver bump + PWA stamp
│   └── release-notes.mjs          # bilingual release description + checksums
├── signing/                       # Android release keystore (see below)
├── android/                       # committed Capacitor Android project
└── .github/
    ├── workflows/
    │   ├── release.yml            # build + sign + publish pipeline
    │   └── auto-azkar.yml         # scheduled morning/evening Azkar logs
    └── scripts/run-azkar.mjs      # Azkar log generator
```

---

## ⚙️ Build & release automation

### When it runs

- **Every push to `main` that changes the app.** Documentation-only commits (`**.md`) are skipped to save build minutes.
- **Manually** from *Actions → Build APK & Portable EXE → Run workflow*, where you can choose **patch**, **minor** or **major**.
- The workflow’s own version-bump commit is pushed with the repository token, which does not re-trigger workflows.

### What the pipeline does

1. **Prepare** — bumps the version (patch by default), updates `electron/package.json`, stamps `version.json`, refreshes the `sw.js` index revision, commits `chore(release): vX.Y.Z [skip ci]`, creates tag `vX.Y.Z`, and pushes the commit + tag with retries.
2. **Android (ubuntu-latest)** — installs Node 20 + Java 17, runs `npm ci`, builds the offline bundle, syncs the committed Capacitor project (`cap sync android`), patches versionCode/versionName/fullscreen/permissions, runs Gradle `assembleRelease`, then `zipalign` + `apksigner`, verifies the signature and writes a SHA-256 checksum.
3. **Windows (windows-latest)** — builds the same offline bundle, prepares the Electron app, packages it with electron-builder into a single portable `.exe`, verifies it and writes a SHA-256 checksum.
4. **Release** — downloads both artifacts, combines the checksums, generates bilingual release notes from the commit log, and publishes a GitHub Release titled `NoorZikr Pro vX.Y.Z` containing:
   - `NoorZikr-Pro.apk`
   - `NoorZikr-Pro-Portable.exe`
   - `checksums.txt`

Version numbers follow **semantic versioning** and increase on every build. Android `versionCode` uses the GitHub run number, which is always increasing, so updates install cleanly over older versions. Android `versionName` matches the release version.

### About the committed keystore

`signing/noorzikr-release.jks` is deliberately committed. Android refuses to update an app signed with a different key, so CI must always sign with the same one. The password is in `signing/keystore.properties` and only protects this app’s builds — it is not a secret of value. Never reuse it for another app.

### Build locally

```bash
npm ci
node scripts/build-www.mjs        # → dist/www (fully offline)

# Android (needs JDK 17 + Android SDK)
npx cap sync android
VERSION_CODE=1 node scripts/patch-android.mjs
cd android && ./gradlew assembleRelease

# Windows portable EXE
node scripts/build-electron.mjs
npm install --prefix electron
cd electron && npx electron-builder --win portable
```

Typical release time in Actions: ~6–12 minutes (the Android Gradle build dominates).

---

## 🛠 Troubleshooting

| Problem | Solution |
| --- | --- |
| “App not installed” / “package appears to be invalid” on Android | Uninstall any older copy installed from a different source, then install again. Updates from this repo always install over each other. |
| No sound in Auto-Zikr | Check global mute (speaker icon) and device volume. For Arabic, keep “Auto Best” selected — the bundled studio recitation works without any TTS voice. |
| Arabic recitation sounds wrong / English accent | Choose “Studio Male Arabic Reciter (Offline)” in the Voice Engine list, install an Arabic TTS voice, or record/import your own recitation. |
| Qari audio does not play | The streaming Qari needs internet. Offline, the app automatically uses the bundled studio recitation or the device voice. |
| “Listen” or voice command does nothing in the APK | Android WebView does not support browser speech recognition. Use the web version in Chrome/Edge, or tap the ring manually. |
| Reminder does not pop up | Keep the app open; allow notifications when asked. In-app chime/toast always works while the app is open. |
| Screen turns off during a long session | Tap **Awake: Off** in the header to enable the wake lock. |
| Counts or custom Azkar disappeared | Data lives in app storage on the device. Clearing app data, uninstalling, or clearing browser storage removes it — export a JSON backup regularly. |
| Charts are empty | Charts appear after your first counted session. |
| EXE blocked by SmartScreen | *More info → Run anyway*. The binary is unsigned, not unsafe. |
| EXE does not remember data after moving | Data is stored in `NoorZikr-Data` next to the `.exe`; move that folder together with the file. |
| Windows text-to-speech has no Arabic voice | Not a problem any more — the bundled studio recitation plays offline. You can also install the Arabic language pack or use your own recording. |
| PWA shows an old version | Close all tabs, reopen, and let the service worker update. `version.json` and the `sw.js` index revision are refreshed on every release. |
| Import JSON fails | Make sure it is a backup exported by NoorZikr Pro (`.json`), not renamed or edited. |

---

## ❓ FAQ

**Is it really free and offline?**
Yes. No login, no subscription, no ads, and no network calls for the core app. Even the Arabic voice is bundled, so it works with no internet. The only optional online feature is the streaming Qari Quran audio.

**Does the Arabic voice work offline?**
Yes. Every built-in Zikr ships with a male Arabic recitation inside the APK/EXE, so Arabic playback works on a plane or with no TTS voice installed.

**Does it collect any data?**
No. Counts, favourites, routines and recordings stay on your device. Nothing is uploaded.

**Can I use my own voice?**
Yes — record up to 30 seconds per Zikr, or import an MP3/WAV/M4A (up to 10 MB), then select “My Recorded / Imported Voice”.

**Will I lose my progress when updating?**
No, as long as you install the new APK over the old one or keep `NoorZikr-Data` next to the EXE. Export a JSON backup for extra safety.

**Can I install it on more than one phone?**
Yes. Each device keeps its own separate progress. Use Export/Import JSON to copy progress manually.

**How do I back up?**
*Insights & Settings → Export JSON*. Voice recordings are not included in the backup file.

**Why does Turbo not go faster than 150 reps/min?**
Use **Custom pace** and type any value up to 600 reps/min; playback speed itself is capped at 3.5× for clarity.

**Why is the status bar hidden?**
Both native builds run full screen by design. `F11` toggles windowed mode on Windows.

**Does it support Urdu/Arabic typography correctly?**
Yes, the app bundles Amiri, Noto Naskh Arabic and Noto Nastaliq Urdu and uses RTL layout.

**Can I add my own Azkar?**
Yes — *Azkar Library → Add Custom Zikr*, with Arabic, transliteration, Urdu, English, category, count and virtue.

**Can I share a session?**
The completion dialog has a **Copy** button that copies a shareable summary.

**Which Android version do I need?**
Android 5.1 (API 22) or newer; Android 7.0+ is recommended.

**Is the Windows build 32-bit?**
No, it is 64-bit (Windows 10/11).

**Where is the app version shown?**
In the release title/tag, in *Settings → Apps → NoorZikr Pro* on Android, and in the EXE file’s properties on Windows.

**What happens if a build fails?**
The release is not published. Fix the error, push again, and the next run creates the next version. The previous release stays available.

---

## 📚 Documentation index

| Document | Language | Audience | Contents |
| --- | --- | --- | --- |
| **README.md** (this file) | English + Urdu | Everyone | Overview, features, install, offline matrix, build pipeline, troubleshooting, FAQ |
| **[CLIENT-README.md](CLIENT-README.md)** | Urdu only | Non-technical client | Step-by-step handbook, every screen, practical examples, FAQ, glossary, checklist |
| **[FEATURES.md](FEATURES.md)** | English | Client / technical reviewer | Complete module-by-module feature report with capabilities and access notes |
| **[Releases](https://github.com/yasinULLAH/AnUmmati/releases)** | English + Urdu | Users | Download files, checksums, changelog |
| **[Azkar logs](https://github.com/yasinULLAH/AnUmmati/blob/azkar-logs/azkar-logs/SUMMARY.md)** | English | Community | Automated morning/evening Azkar reports |

---

## 🧾 License

MIT — free to use, modify and share. Attribution appreciated.

<div align="center">

**Yasin Ullah** — Bannu Software Solutions
📱 WhatsApp: 0336-1593533

*Built for the Ummah. May Allah accept every Zikr counted with it.*

</div>

---

# 🕌 اردو حصہ

<div dir="rtl">

## تعارف

**نور ذکر پرو** ایک مکمل اسلامی یاددہانی ایپ ہے جو اذکار خود پڑھتی، لکھتی اور شمار کرتی ہے۔ یہ اینڈرائیڈ فون، ونڈوز کمپیوٹر اور ویب براؤزر تینوں کے لیے دستیاب ہے، **انٹرنیٹ کے بغیر بھی مکمل چلتی ہے**، کوئی اکاؤنٹ یا لاگ اِن نہیں چاہیے، اور کوئی اشتہار نہیں۔

یہ ایپ اُن لوگوں کے لیے بنائی گئی ہے جو ایک ایسا سادہ، نجی اور توجہ مرکوز کرنے والا ذکر ساتھی چاہتے ہیں جو ہوائی جہاز میں، کم سگنل والے علاقے میں، یا یو ایس بی پر بھی کام کرے — اور آپ کا کوئی ذاتی ڈیٹا کہیں نہ بھیجے۔

## ڈاؤن لوڈ اور انسٹال

| پلیٹ فارم | فائل | طریقہ |
| --- | --- | --- |
| اینڈرائیڈ 5.1 یا بعد | [NoorZikr-Pro.apk](https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro.apk) | فائل کھولیں → "اس ذریعے سے انسٹال کی اجازت دیں" → **Install** → **Open** |
| ونڈوز 10/11 (64-bit) | [NoorZikr-Pro-Portable.exe](https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro-Portable.exe) | فائل ڈاؤن لوڈ کر کے کسی بھی فولڈر میں رکھیں اور ڈبل کلک کریں؛ انسٹال کی ضرورت نہیں |
| ویب / PWA | [ویب ایپ کھولیں](https://yasinullah.github.io/AnUmmati/) | Chrome یا Edge میں کھولیں؛ پہلی بار انٹرنیٹ، پھر آف لائن |
| تمام ورژنز | [ریلیز صفحہ](https://github.com/yasinULLAH/AnUmmati/releases) | ہر ورژن کی تبدیلیاں، سائز اور SHA-256 چیک سم یہاں درج ہیں |

ونڈوز پر اگر "Windows protected your PC" آئے تو **More info → Run anyway** دبائیں۔ ایپ مکمل اسکرین میں کھلتی ہے؛ **F11** سے اسکرین بدلیں، **Alt+F4** سے بند کریں۔

**اینڈرائیڈ اپ ڈیٹ:** نئی APK پرانی کے اوپر انسٹال کریں؛ آپ کا ڈیٹا محفوظ رہتا ہے کیونکہ ہر بلڈ ایک ہی دستخط شدہ کی (key) سے بنتا ہے۔

**ونڈوز اپ ڈیٹ / منتقلی:** آپ کا ڈیٹا EXE کے ساتھ بننے والے `NoorZikr-Data` فولڈر میں رہتا ہے۔ EXE کو منتقل کریں تو یہ فولڈر بھی ساتھ رکھیں۔

## پہلی بار استعمال (پانچ منٹ)

1. ہیڈر میں پیلٹ بٹن سے **تھیم** چنیں: Emerald، Midnight، Parchment یا Sapphire۔
2. `EN / اردو` بٹن سے انٹرفیس کی زبان بدلیں (انگریزی → اردو → عربی)۔
3. **رپورٹس اور سیٹنگز** میں جا کر **روزانہ ہدف** مقرر کریں (ڈیفالٹ 1,000)۔
4. چاہیں تو **Enable Browser Alerts** دبا کر نوٹیفکیشن کی اجازت دیں۔
5. ہوم پر کمانڈ باکس میں `100 subhanallah` لکھیں، یا اسٹوڈیو میں **Start Auto-Zikr** دبائیں۔
6. لمبے سیشن کے لیے ہیڈر میں **Awake: Off** دبا کر اسکرین آن رکھیں۔
7. وقتاً فوقتاً **Export JSON** سے بیک اپ لیتے رہیں۔

## پانچ مرکزی حصے

### 1. ہوم اور سمارٹ کمانڈ

- وقت کے مطابق سلام اور پیغام: صبح (04:00–11:59)، شام (15:00–19:59)، رات (20:00–03:59)، باقی وقت عام روزانہ ذکر۔
- آج کی گنتی اور مسلسل دنوں کا اسٹریک سامنے نظر آتا ہے۔
- **کمانڈ باکس:** ایک جملے میں حکم لکھیں، مثلاً `1000 درود تیز آواز`، `100 استغفار آہستہ لکھائی`، `60 rpm درود`۔ ایپ خود ترتیب بنا کر شروع کر دیتی ہے۔
- **آواز سے کمانڈ:** مائیک بٹن صرف Chrome/Edge (ویب) میں کام کرتا ہے۔
- ایک ٹیپ والے بٹن: 1000 درود (تیز)، 100 استغفار، 100 الحمدللہ (لکھائی)، 33 سبحان اللہ، صبح کے اذکار، شام کے اذکار۔
- تین بڑے کارڈ: صبح کے مکمل اذکار، شام کے مکمل اذکار، ہزار درود۔
- **روزمرہ تسبیحات:** درود، استغفار، سبحان اللہ، الحمدللہ، اللہ اکبر، کلمہ طیبہ — ٹیپ کرتے ہی اسٹوڈیو میں کھل جاتے ہیں۔
- **جمعہ بینر:** ہر جمعہ خود ظاہر ہوتا ہے، ایک ٹیپ میں ہزار درود شروع۔
- پہلی بار کی ٹپ: "Got it" دبا کر مستقل بند کر سکتے ہیں۔

**کمانڈ کی مثالیں**

| آپ لکھیں | نتیجہ |
| --- | --- |
| `1000 durood fast` | درود شریف، ہدف 1000، تیز رفتار، خود شروع |
| `100 astaghfirullah voice arabic` | استغفار ×100، صرف آواز، عربی آواز |
| `100 alhamdulillah slow writing urdu` | الحمدللہ ×100، آہستہ، صرف لکھائی، اردو آواز |
| `33 subhanallah` | سبحان اللہ ×33 |
| `5000 salawat turbo` | درود ×5000، ٹربو |
| `subah` / `morning` | صبح کے اذکار کا معمول |
| `shaam` / `evening` | شام کے اذکار کا معمول |
| `fatimah` / `namaz` | نماز کے بعد تسبیح فاطمہ |
| `hazar` / `thousand` | 1000 مرتبہ |
| `sau` / `hundred` | 100 مرتبہ |
| `manual` / `tap` | ہاتھ سے گننے کا موڈ |

اگر ذکر کا نام نہ پہچانے تو بھی گنتی، رفتار اور موڈ موجودہ منتخب ذکر پر لاگو ہو جاتے ہیں۔

### 2. خودکار ذکر اسٹوڈیو

- منتخب ذکر عربی، نقلِ حروف، اردو اور انگریزی معنی کے ساتھ دکھتا ہے۔
- **گول تسبیح کی انگوٹھی:** ٹیپ کریں یا اسپیس دبائیں تو گنتی +1؛ انگوٹھی ہدف کی طرف بھرتی ہے۔
- **موتیوں کی لڑی:** ہر مکمل تکرار پر حرکت کرتی ہے۔
- کنٹرول: ری سیٹ، −1، شروع/وقفہ/جاری، +1، **Listen** (آواز سے گننا، صرف ویب)۔
- **تسبیح فاطمہ:** سبحان اللہ 33، الحمدللہ 33، اللہ اکبر 34 — ایک ٹیپ میں۔
- موبائل پر فوری پٹی: آواز+لکھائی / آواز / لکھائی / ٹیپ اور سست / نارمل / تیز / ٹربو / کسٹم۔
- **فضلےت باکس:** ہر ذکر کی حدیث/حوالہ۔
- **زین فوکس:** صرف گنتی نظر آتی ہے؛ `Esc` یا Exit سے باہر آئیں۔
- **لائیو لکھائی:** ہر تکرار وقت کے ساتھ لکھی جاتی ہے؛ صاف کریں، کاپی کریں یا `.txt` ڈاؤن لوڈ کریں۔
- اپنا ذکر لکھ کر **Write +1** سے گنتی بڑھائیں۔
- **منی پلیئر:** دوسرے ٹیب پر جائیں تو چلتی سیشن کی چھوٹی پٹی نظر آتی ہے؛ پھر سے کھولیں، روکیں یا بند کریں۔
- **تکمیل کا پیغام:** "الحمدللہ!" کے ساتھ تکرار، آج کا مجموعہ، دوبارہ، کاپی اور ڈن۔

**چار موڈ**

| موڈ | کام |
| --- | --- |
| آواز + لکھائی | ہر تکرار بولی/چلائی اور لکھی جاتی ہے (ڈیفالٹ) |
| صرف آواز | صرف آواز، لکھائی نہیں |
| صرف لکھائی | خاموش لکھائی، آواز نہیں |
| ہاتھ سے تسبیح | کوئی خودکاری نہیں، آپ انگوٹھی ٹیپ کرتے ہیں |

ہر موڈ میں ہاتھ سے گننا کام کرتا ہے، یعنی ایپ عام ڈیجیٹل تسبیح کی طرح بھی استعمال ہو سکتی ہے۔

**گنتی، رفتار اور وقت**

- ہدف: 33، 99، 100، 313، 500، 1000، لامحدود، یا 100,000 تک کوئی بھی عدد۔
- رفتار: سست (15 فی منٹ)، نارمل (30)، تیز (60)، ٹربو (150)، کسٹم (5–600 فی منٹ)۔
- کسٹم رفتار کی فوری اقدار: 15، 30، 60، 120، 240، 400 فی منٹ۔
- رفتار کی قسم: **Exact Speed** (گھڑی کے مطابق) یا **Wait for Full Voice Recitation** (آواز مکمل ہونے کا انتظار)۔
- آٹو اسٹاپ: بند، 5، 10، 15 یا 30 منٹ۔
- آواز کی رفتار 0.5×–3.5×، پچ 0.7–1.4، تکرار کے درمیان وقفہ 0.05–5 سیکنڈ۔
- چلتے وقت باقی وقت کا اندازہ (ETA) بھی دکھتا ہے۔

**آواز کا انجن**

- زبان: عربی، اردو یا انگریزی۔
- **Auto Best:** بہترین دستیاب آواز خود چنتی ہے؛ عربی کے لیے ایپ کے ساتھ شامل مستند مرد عربی قاری کی آواز آف لائن چلتی ہے؛ عربی/اردو آواز نہ ہو تو نقلِ حروف بولتی ہے۔
- **Studio Male Arabic Reciter (Offline):** تمام 43 اذکار کے لیے مستند مرد عربی تلاوت ایپ میں شامل ہے؛ انٹرنیٹ یا TTS کی ضرورت نہیں۔
- **قاری مشاری العفاسی:** آیۃ الکرسی اور تین قل کے لیے، انٹرنیٹ ضروری؛ آف لائن خود شامل شدہ آواز یا موبائل آواز پر آ جاتا ہے۔
- **میری ریکارڈنگ / درآمد شدہ آڈیو:** اپنی آواز یا MP3/WAV/M4A (10 MB تک)، جسے بار بار چلایا جا سکتا ہے۔
- فون/کمپیوٹر کی تمام نصب آوازیں "Recommended" اور "Other" میں۔
- **Test Voice** اور **Active Engine** بیج سے پتہ چلتا ہے کون سی آواز چلے گی۔
- تسبیح کی آوازیں: لکڑی کا موتی، کرسٹل جھنکار، نرم ٹیپ، خاموش۔
- وائبریشن (جہاں دستیاب ہو)، ہیڈر میں مکمل خاموشی، اسکرین آن رکھنے کا آپشن۔

**ریکارڈنگ اسٹوڈیو:** 30 سیکنڈ تک ریکارڈ، پیش نظارہ، حذف، یا آڈیو درآمد؛ ہر ذکر کے لیے الگ محفوظ (IndexedDB میں)۔ ایک بار ریکارڈ کریں، سینکڑوں بار چلائیں۔

**قطار اور معمولات:** لائبریری سے کوئی بھی ذکر "Up-Next" قطار میں ڈالیں؛ بینر پر مرحلہ X از Y، View Queue، Prev، Next، Exit؛ مرحلہ ختم ہونے پر اگلا خود شروع۔

### 3. اذکار لائبریری

- **43 مستند اذکار** بلٹ اِن، عربی/نقلِ حروف/اردو/انگریزی میں تلاش کے ساتھ۔
- اقسام: All، Favorites، Tasbihat، Durood، Subah، Shaam، After-Salah، Sleep، Asma-ul-Husna، Duas، Custom۔
- ہر کارڈ پر قسم، ڈیفالٹ گنتی، عربی (سائز 1.25–2.4 rem)، نقلِ حروف، اردو، انگریزی اور فضیلت۔
- کارڈ کے بٹن: Auto-Zikr، Queue، Rec (اپنی آواز)، Copy، پسندیدہ دل۔
- نقلِ حروف، اردو، انگریزی، فضیلت دکھانے/چھپانے کے سوئچ۔
- **اپنا ذکر شامل کریں:** عنوان، عربی، نقلِ حروف، اردو، انگریزی، قسم، گنتی، فضیلت/نوٹ؛ بعد میں ترمیم یا حذف بھی۔

**بلٹ اِن اذکار:** درود شریف، درود ابراہیمی، سبحان اللہ، الحمدللہ، اللہ اکبر، استغفار، کلمہ طیبہ/تہلیل، سبحان اللہ وبحمدہ، لا حول ولا قوۃ، حسبنا اللہ ونعم الوکیل، آیۃ الکرسی، سورۃ الاخلاص، سورۃ الفلق، سورۃ الناس، سید الاستغفار، صبح کی دعا (اصبحنا)، بسم اللہ الذی لا یضر، رضیت باللہ رباً، حسبی اللہ (7 بار)، شام کی دعا (امسینا)، شام کی حفاظت (کلمات اللہ)، دعائے عافیہ، نماز کے بعد سلام کی دعا، سونے سے پہلے کی دعا، جاگنے کی دعا، آیۃ کریمہ (دعائے یونس)، یا حی یا قیوم، یا لطیف، یا رزاق، یا شافی، حلال رزق و برکت کی دعا۔

### 4. معمولات اور کسٹم

- **چار تیار معمولات:**
  1. **صبح کے مکمل اذکار** — 10 مراحل: آیۃ الکرسی، تین قل ×3، سید الاستغفار، اصبحنا، بسم اللہ الذی لا یضر، رضیت باللہ، حسبی اللہ ×7، سبحان اللہ وبحمدہ ×100۔
  2. **شام کے مکمل اذکار** — 9 مراحل: امسینا، تین قل ×3، سید الاستغفار، کلمات اللہ ×3، بسم اللہ الذی لا یضر ×3، عافیہ ×3، استغفار ×33۔
  3. **تسبیح فاطمہ (نماز کے بعد)** — سلام کی دعا، سبحان اللہ 33، الحمدللہ 33، اللہ اکبر 34، تہلیل 1۔
  4. **ہزار درود شریف** — ایک 1000 گنتی والا سیشن۔
- **اپنا معمول بنائیں:** نام، کوئی بھی ذکر، گنتی، مرحلے شامل/حذف، محفوظ؛ بلٹ اِن کے ساتھ نظر آتا ہے اور حذف بھی ہو سکتا ہے۔
- **آپ کے کسٹم اذکار اور آوازیں:** ہر کسٹم ذکر کی ترمیم/حذف اور یہ پتہ کہ کس کی آواز محفوظ ہے۔
- ایک ٹیپ سے پورا معمول؛ ہر مرحلہ اپنی گنتی کے ساتھ خود شروع ہوتا ہے۔

### 5. رپورٹس اور سیٹنگز

| حصہ | تفصیل |
| --- | --- |
| اعداد و شمار | آج کے اذکار، کل مجموعہ، مسلسل دن، سیشنز |
| روزانہ ہدف | ڈیفالٹ 1,000؛ 10–100,000 تک تبدیل |
| چھ اعزازات | First Steps (100+)، Steadfast 313، Salawat Lover (1000+ درود)، Istiqamah (3 دن)، Weekly Zakir (7 دن)، 10K Devotion (10,000+) |
| سات دن کا چارٹ | روزانہ تکرار کی بار چارٹ |
| قسم کے حساب سے چارٹ | ڈونٹ چارٹ |
| یاددہانیاں | صبح 06:00، شام 17:30، درود 13:30، سونے سے پہلے 22:00 — وقت اور آن/آف |
| تھیم | Emerald، Midnight، Parchment، Sapphire |
| بیک اپ | Export JSON، Import JSON، Reset Stats |
| سیشن ہسٹری | آخری 20 سیشن (80 محفوظ) |
| ہجری تاریخ | خود حساب، سائیڈبار اور ہیڈر میں |
| براؤزر الرٹس | نوٹیفکیشن کی اجازت کا بٹن |

**یاددہانی کی اہم بات:** ایپ کھلی ہو تو ہر 45 سیکنڈ میں وقت چیک ہوتا ہے اور چائم/ٹوسٹ ملتا ہے؛ اجازت ہو تو سسٹم نوٹیفکیشن بھی۔ ایپ مکمل بند ہو تو یاددہانی نہیں آ سکتی کیونکہ کوئی کلاؤڈ پش نہیں — فون کا الارم استعمال کریں یا ایپ کھلی رکھیں۔

## آف لائن کیا کیا کام کرتا ہے

| خصوصیت | APK / EXE | ویب / PWA |
| --- | --- | --- |
| 43 اذکار، کسٹم اذکار، معمولات، قطار | ✅ | ✅ پہلی لوڈ کے بعد |
| ڈیوائس آواز، لکھائی، گنتی | ✅ | ✅ |
| اپنی ریکارڈنگ / درآمد شدہ آڈیو | ✅ | ✅ |
| تسبیح کی آوازیں، وائبریشن، اسکرین آن | ✅ | ✅ |
| اعداد، چارٹس، اعزازات، بیک اپ | ✅ | ✅ |
| یاددہانی (چائم/ٹوسٹ) | ✅ | ✅ |
| سسٹم نوٹیفکیشن | ⚠️ اجازت پر منحصر | ✅ |
| شامل شدہ مرد عربی تلاوت (تمام 43 اذکار) | ✅ | ✅ پہلی لوڈ / کیش کے بعد |
| قاری مشاری العفاسی (آن لائن قرآن) | ⚠️ انٹرنیٹ ضروری؛ آف لائن شامل شدہ آواز | ⚠️ ایسا ہی |
| آواز سے کمانڈ اور Listen | ❌ اینڈرائیڈ WebView میں نہیں | ✅ Chrome / Edge |

## ڈیٹا، بیک اپ اور رازداری

- کوئی اکاؤنٹ، لاگ اِن، اشتہار، تجزیہ یا ٹریکنگ نہیں۔
- گنتی، پسندیدہ، کسٹم اذکار، معمولات، یاددہانیاں اور ہسٹری صرف آپ کے آلے پر محفوظ ہیں۔
- آواز کی ریکارڈنگ IndexedDB میں، ہر ذکر کے لیے الگ۔
- ونڈوز پر `NoorZikr-Data` فولڈر EXE کے ساتھ۔
- **بیک اپ:** رپورٹس اور سیٹنگز → Export JSON۔ **بحالی:** Import JSON۔
- **نوٹ:** آواز کی ریکارڈنگ بیک اپ فائل میں شامل نہیں ہوتی۔
- **Reset Stats:** گنتی، اسٹریک، اقسام اور ہسٹری صاف؛ کسٹم اذکار اور معمولات محفوظ رہتے ہیں۔
- صرف اختیاری نیٹ ورک استعمال آن لائن قاری کی آواز (اور PWA کی پہلی لوڈ) ہے؛ شامل شدہ عربی آواز کبھی انٹرنیٹ استعمال نہیں کرتی، اور آپ کا کوئی ڈیٹا نہیں بھیجا جاتا۔

> ⚠️ ایپ ڈیٹا صاف کرنا، ان انسٹال کرنا، براؤزر اسٹوریج صاف کرنا یا `NoorZikr-Data` حذف کرنا آپ کی پیش رفت مٹا دے گا۔ وقتاً فوقتاً JSON بیک اپ لیں۔

## خودکار اذکار لاگ (GitHub)

اسی ریپو میں ایک الگ شیڈول شدہ ورک فلو **Auto Azkar Morning & Evening** موجود ہے جو روزانہ صبح و شام کے اذکار خود انجام دے کر نتائج `azkar-logs` برانچ میں شائع کرتا ہے:

- اوقات: روزانہ 01:00 UTC (06:00 PKT) صبح اور 12:30 UTC (17:30 PKT) شام۔
- دستی: Actions → Auto Azkar Morning & Evening → Run workflow → `auto`، `morning`، `evening` یا `both`۔
- خلاصہ: [SUMMARY.md](https://github.com/yasinULLAH/AnUmmati/blob/azkar-logs/azkar-logs/SUMMARY.md)
- روزانہ لاگ: `azkar-logs/daily/YYYY-MM-DD.md`
- یہ ورک فلو ایپ، APK یا EXE کو تبدیل نہیں کرتا؛ صرف اپنی برانچ میں لاگ لکھتا ہے۔

## پروجیکٹ کی ساخت

- `index.html` — پوری ایپ (UI + انجن + لائبریری)
- `manifest.json`، `sw.js`، `pwa-register.js`، `offline.html` — ویب/PWA پرت
- `electron/` — ونڈوز پورٹیبل ایپ
- `android/` — کیپیسیٹر اینڈرائیڈ پروجیکٹ
- `scripts/` — آف لائن بلڈ، ورژن، اینڈرائیڈ پیچ، ریلیز نوٹس
- `signing/` — اینڈرائیڈ ریلیز کی (key)
- `.github/workflows/release.yml` — APK + EXE بلڈ اور ریلیز
- `.github/workflows/auto-azkar.yml` — خودکار اذکار لاگ
- `CLIENT-README.md` — آسان اردو کلائنٹ گائیڈ
- `FEATURES.md` — مکمل فیچر رپورٹ

## بلڈ اور ریلیز

- ہر ایپ تبدیلی کی `main` پر پش پر ورک فلو خود چلتا ہے۔
- صرف `.md` دستاویزات کی تبدیلی پر بلڈ نہیں چلتا (اقتدار بچانے کے لیے)۔
- دستی طور پر Actions سے patch/minor/major چن کر چلایا جا سکتا ہے۔
- ورژن خود بڑھتا ہے (ڈیفالٹ patch)، `package.json`، `electron/package.json`، `version.json` اور `sw.js` اپ ڈیٹ ہوتے ہیں۔
- اینڈرائیڈ `versionCode` = رن نمبر، `versionName` = ایپ ورژن۔
- APK `zipalign` + `apksigner` سے دستخط اور تصدیق شدہ؛ SHA-256 چیک سم ریلیز میں شامل۔
- EXE electron-builder سے single portable فائل؛ SHA-256 چیک سم۔
- ریلیز نوٹس انگریزی + اردو، ڈاؤن لوڈ لنکس، سائز، تبدیلیاں اور ہدایات کے ساتھ۔

**مقامی بلڈ:**

```bash
npm ci
node scripts/build-www.mjs
# Android (JDK 17 + Android SDK)
npx cap sync android
VERSION_CODE=1 node scripts/patch-android.mjs
cd android && ./gradlew assembleRelease
# Windows
node scripts/build-electron.mjs
npm install --prefix electron
cd electron && npx electron-builder --win portable
```

## مسائل کا حل

| مسئلہ | حل |
| --- | --- |
| اینڈرائیڈ پر "App not installed" | پرانی مختلف ذریعے سے نصب کاپی ان انسٹال کریں، پھر دوبارہ نصب کریں |
| آواز نہیں آتی | ہیڈر کا اسپیکر (mute) چیک کریں، فون کی آواز بڑھائیں، عربی کے لیے Auto Best / Studio Male Arabic چنیں، یا اپنی ریکارڈنگ چنیں |
| عربی آواز غلط / انگریزی لہجہ | آواز میں **Studio Male Arabic Reciter (Offline)** یا Auto Best چنیں، یا ایک بار اپنی آواز ریکارڈ کر کے "My Recorded Voice" چنیں |
| قاری کی آن لائن آواز نہیں چلتی | اسے انٹرنیٹ چاہیے؛ آف لائن ایپ خود شامل شدہ مرد عربی آواز یا ڈیوائس آواز استعمال کرتی ہے |
| APK میں Listen/آواز کمانڈ کام نہیں کرتی | اینڈرائیڈ WebView میں سپیچ ریکگنیشن نہیں؛ Chrome/Edge ویب یا ہاتھ سے گنتی کریں |
| یاددہانی نہیں آئی | ایپ کھلی رکھیں، نوٹیفکیشن کی اجازت دیں؛ ایپ بند ہو تو یاددہانی نہیں آ سکتی |
| اسکرین بند ہو جاتی ہے | ہیڈر میں Awake: Off دبا کر اسکرین آن رکھیں |
| گنتی/کسٹم اذکار غائب | ایپ ڈیٹا صاف کرنے/ان انسٹال سے ڈیٹا مٹ جاتا ہے؛ JSON بیک اپ رکھیں |
| چارٹس خالی | پہلی گنتی کے بعد چارٹس بنتے ہیں |
| EXE پر SmartScreen | More info → Run anyway؛ فائل unsigned ہے، غیر محفوظ نہیں |
| EXE ڈیٹا یاد نہیں رکھتا | `NoorZikr-Data` فولڈر EXE کے ساتھ رکھیں/منتقل کریں |
| ونڈوز میں عربی آواز نہیں | Windows میں عربی لینگویج پیک نصب کریں یا اپنی ریکارڈنگ استعمال کریں |
| PWA پرانا ورژن دکھاتا ہے | تمام ٹیب بند کر کے دوبارہ کھولیں؛ ہر ریلیز پر version.json اور sw.js اپ ڈیٹ ہوتے ہیں |
| JSON امپورٹ ناکام | یقینی بنائیں کہ فائل اسی ایپ کا `.json` بیک اپ ہے |

## عام سوالات

**کیا واقعی مفت اور آف لائن ہے؟** جی ہاں۔ کوئی لاگ اِن، سبسکرپشن، اشتہار یا بنیادی نیٹ ورک کال نہیں۔ صرف قاری آڈیو اختیاری آن لائن ہے۔

**کیا ڈیٹا جمع کرتی ہے؟** نہیں۔ گنتی، پسندیدہ، معمولات اور ریکارڈنگ آپ کے آلے پر رہتے ہیں۔

**اپنی آواز استعمال کر سکتا ہوں؟** جی ہاں — 30 سیکنڈ تک ریکارڈ یا MP3/WAV/M4A (10 MB تک) درآمد کریں۔

**اپ ڈیٹ پر ڈیٹا ضائع ہوگا؟** نہیں، نئی APK پرانی کے اوپر نصب کریں یا `NoorZikr-Data` ساتھ رکھیں۔ احتیاطاً JSON بیک اپ بھی رکھیں۔

**ایک سے زیادہ فون پر؟** جی ہاں، ہر آلے کا الگ ڈیٹا؛ منتقلی کے لیے Export/Import JSON۔

**بیک اپ کیسے؟** رپورٹس اور سیٹنگز → Export JSON۔ آواز شامل نہیں۔

**ٹربو 150 سے تیز کیوں نہیں؟** Custom pace میں 600 فی منٹ تک لکھیں؛ آواز کی رفتار 3.5× تک محدود ہے۔

**اردو/عربی درست دکھتا ہے؟** جی ہاں، Amiri، Noto Naskh Arabic اور Noto Nastaliq Urdu شامل ہیں اور RTL ہے۔

**اپنا ذکر شامل کر سکتا ہوں؟** جی ہاں — اذکار لائبریری → Add Custom Zikr۔

**سیشن شیئر؟** تکمیل کے پیغام میں Copy بٹن ہے۔

**کون سا اینڈرائیڈ؟** Android 5.1 (API 22) یا بعد؛ 7.0+ بہتر۔

**ونڈوز 32-bit؟** نہیں، 64-bit (Windows 10/11)۔

**ورژن کہاں دیکھیں؟** ریلیز ٹیگ، اینڈرائیڈ Settings → Apps → NoorZikr Pro، یا EXE کی properties۔

**بلڈ فیل ہو جائے تو؟** ریلیز شائع نہیں ہوتی؛ مسئلہ ٹھیک کر کے دوبارہ پش کریں، اگلا ورژن بن جائے گا۔ پرانی ریلیز دستیاب رہتی ہے۔

## دستاویزات

| دستاویز | زبان | کس کے لیے |
| --- | --- | --- |
| README.md | انگریزی + اردو | سب |
| [CLIENT-README.md](CLIENT-README.md) | صرف اردو | غیر تکنیکی کلائنٹ |
| [FEATURES.md](FEATURES.md) | انگریزی | کلائنٹ / جائزہ لینے والا |

## لائسنس

MIT — استعمال، ترمیم اور اشتراک آزاد ہے۔ حوالہ دیں تو نوازش ہوگی۔

<div align="center">

**یاسین اللہ** — بنوں سافٹ ویئر سلوشنز
📱 واٹس ایپ: 0336-1593533

*امت کے لیے بنایا گیا۔ اللہ اس سے گنی گئی ہر ذکر قبول فرمائے۔*

</div>

</div>


---

## 🤲 Dua for Acceptance | دعائے قبولیت و التجا

> **وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ**
>
> *"Wa idh yarfa'u Ibrāhīmu al-qawā'ida mina al-bayti wa Ismā'īl, Rabbanā taqabbal minnā innaka anta as-Samī'u al-'Alīm."*
>
> **English Translation:** "And [mention] when Ibrāhīm was raising the foundations of the House and Ismā'īl, [saying], 'Our Lord, accept [this] from us. Indeed, You are the Hearing, the Knowing.'" — **Surah Al-Baqarah 2:127**
>
> **اردو ترجمہ:** "اور (وہ وقت بھی یاد کرو) جب ابراہیم (علیہ السلام) اور اسماعیل (علیہ السلام) بیت اللہ کی بنیادیں اٹھا رہے تھے (اور دعا مانگ رہے تھے کہ) **اے ہمارے رب! ہم سے (یہ خدمت) قبول فرما لے، بے شک تو ہی خوب سننے والا، خوب جاننے والا ہے۔**" — **سورۃ البقرۃ ۲:۱۲۷**

**عاجزانہ التجا و دعا (Urdu):**

یا اللہ! یا ارحم الراحمین! یا اکرم الاکرمین! اے ہمارے خالق و مالک، اے بے سہاروں کے سہارے اور اے ٹوٹے دلوں کے ملجا و ماویٰ!

ہم نہایت عاجزی، انکساری، شرمندگی اور شکستہ دلی کے ساتھ تیرے درِ اقدس پر ہاتھ پھیلائے کھڑے ہیں۔ ہماری کوئی اوقات نہیں، ہماری کوئی حیثیت نہیں، نہ ہمارا علم تیرے لائق ہے اور نہ ہماری یہ ٹوٹی پھوٹی محنت تیری عظمت کے شایانِ شان ہے — اگر تیرا فضل و کرم شاملِ حال نہ ہو تو ہم کچھ بھی نہیں۔ یا اللہ! جیسے تو نے سیدنا ابراہیم اور سیدنا اسماعیل علیہما السلام کی اس دعا کو شرفِ قبولیت بخشا تھا، آج اسی سنتِ ابراہیمی کے صدقے، اپنے پیارے حبیب حضرت محمد مصطفیٰ ﷺ کے طفیل، اپنی بے پایاں رحمت سے ہماری اس ناچیز سی کوشش، اس پروجیکٹ اور اس ادنیٰ سی خدمت کو اپنی بارگاہِ عالیہ میں شرفِ قبولیت عطا فرما۔

یا اللہ! اس کام کو ہم سے **قبولِ عامہ، قبولِ تامہ اور قبولِ دائمہ** عطا فرما۔ اسے ہر قسم کے ریا، دکھاوے، عُجب، تکبر، فخر اور نفسانی آمیزش سے پاک رکھ، اور اسے صرف اور صرف اپنی خالص رضا کے لیے خالص بنا دے۔ یا اللہ! ہم سے اس کام کے دوران جو بھی کوتاہیاں، غلطیاں، لغزشیں اور کمی رہ گئی ہوں، تو اپنے عفو و درگزر سے انہیں معاف فرما اور اپنی قدرتِ کاملہ سے انہیں خیر اور نفع سے بدل دے۔

یا اللہ! اس کاوش کو قیامت تک آنے والی پوری امتِ مسلمہ کے لیے علمِ نافع، ہدایت، خیر اور برکت کا ذریعہ بنا دے۔ اسے ہمارے لیے، ہمارے والدین کے لیے، ہمارے اساتذہ، مشائخ، اہلِ خانہ، احباب اور ہر اس شخص کے لیے جس نے اس کام میں ذرہ برابر بھی حصہ لیا یا اس سے فائدہ اٹھایا، **صدقۂ جاریہ، ذخیرۂ آخرت، نجات کا سبب اور تیری رضا و جنت الفردوس میں بلندیِ درجات کا ذریعہ** بنا دے۔ یا اللہ! اس کی وجہ سے ہمیں کبھی مایوسی، تکلیف یا رسوائی نہ دکھا، بلکہ اس کے نور کو دنیا کے کونے کونے تک پہنچا دے اور مرنے کے بعد بھی ہماری قبروں میں اس کی ٹھنڈک اور روشنی پہنچاتا رہ۔

یا اللہ! ہمارے دلوں کو توڑ دے مگر اپنی یاد اور محبت سے جوڑ دے، ہمارے ہاتھوں سے صرف وہی کام لے جو تجھے پسند ہو، اور ہمارا خاتمہ ایمان، عافیت اور تیری مکمل رضا پر فرما۔ یا اللہ! تو ہی سننے والا ہے، تو ہی جاننے والا ہے، تیرے سوا ہمارا کوئی نہیں — پس تو اسے قبول فرما لے، قبول فرما لے، قبول فرما لے!

**آمِین، ثم آمِین، یا رب العالمین، برحمتک یا ارحم الراحمین۔**

**Heartfelt Arabic Supplication:**

*اللَّهُمَّ إِنَّا نَسْأَلُكَ بِذِلَّتِنَا وَعَجْزِنَا وَافْتِقَارِنَا إِلَيْكَ، وَبِاسْمِكَ الْأَعْظَمِ وَرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ، أَنْ تَتَقَبَّلَ مِنَّا هَذَا الْعَمَلَ الْيَسِيرَ قَبُولًا عَامًّا تَامًّا دَائِمًا خَالِصًا لِوَجْهِكَ الْكَرِيمِ. اللَّهُمَّ اجْعَلْهُ عِلْمًا نَافِعًا، وَصَدَقَةً جَارِيَةً، وَذُخْرًا لَنَا وَلِوَالِدَيْنَا وَلِمَشَايِخِنَا وَلِلْمُسْلِمِينَ أَجْمَعِينَ يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ. اللَّهُمَّ طَهِّرْ نِيَّاتِنَا مِنَ الرِّيَاءِ وَالْعُجْبِ وَالسُّمْعَةِ، وَاغْفِرْ تَقْصِيرَنَا وَزَلَّاتِنَا، وَانْفَعْ بِهِ عِبَادَكَ إِلَى يَوْمِ الدِّينِ، إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ. آمِينَ يَا رَبَّ الْعَالَمِينَ.*

**Humble English Dua:**

*O Allah, Most Merciful of all who show mercy, we stand before You in utter humility, helplessness, and need — fully aware that our knowledge is small, our effort is imperfect, and we have nothing worthy of Your Majesty except Your boundless grace. Just as You accepted the supplication of Prophet Ibrahim and Prophet Ismail (peace be upon them), we beg You, for the sake of Your beloved Messenger ﷺ and Your infinite mercy, to accept this humble work from us with **complete, universal, and everlasting acceptance (Qabool-e-Aama, Taama, and Daima)**.*

*Purify our intentions from every trace of showing off, pride, or self-admiration, and make it purely for Your noble Countenance. Forgive every shortcoming, mistake, and oversight in it. Make it beneficial knowledge, a source of guidance for the Ummah until the Day of Judgment, and an enduring charity (Sadaqah Jariyah), a treasure for the Hereafter, and a means of forgiveness and elevation for us, our parents, our teachers, our elders, our families, and everyone who contributed to or benefited from it. Indeed, You alone are the All-Hearing, the All-Knowing. **Ameen, thumma Ameen, Ya Rabbal Alameen.***
