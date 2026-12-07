# 🌙 NoorZikr Pro — Complete Feature, Functionality & Module Report

> **Application:** NoorZikr Pro — Auto-Azkar, Durood & Tasbih Companion
> **Platforms:** Android (signed APK) · Windows 10/11 (portable EXE) · Web/PWA (GitHub Pages)
> **Offline:** 100% — no account, no ads, no tracking, no subscription
> **Version:** Auto-incremented on every release
> **Owner:** Yasin Ullah — Bannu Software Solutions
> **Repository:** <https://github.com/yasinULLAH/AnUmmati>

---

## 📦 1. Platform, Packaging & Distribution

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **📱 Android APK**<br>✅ Capacitor 6 native wrapper<br>✅ Signed release build (`apksigner`)<br>✅ Version code auto-increases every build<br>✅ Version name follows the app version<br>✅ Full-screen, status bar hidden<br>✅ Edge-to-edge / notch safe areas<br>✅ Fixed package id `com.noorzikr.pro` | 🔄 Installs over older builds and **keeps all data**<br>📥 Direct latest-version download link<br>📦 ~7–10 MB APK (includes 31 offline recitations)<br>🤖 Android 5.1+ (API 22), 7.0+ recommended | 🔐 Signed with a stable release key so Android accepts updates<br>🛡️ Only microphone + notification permissions are declared<br>🚫 No background services, no trackers, no remote code |
| **🖥️ Windows Portable EXE**<br>✅ Electron 33 wrapper<br>✅ Single-file portable executable<br>✅ Runs from Desktop, folder or USB<br>✅ Full-screen by default<br>✅ `F11` toggles full screen/window<br>✅ No installer, no registry changes<br>✅ Data stored in `NoorZikr-Data` beside the EXE | 🚀 Double-click to run<br>💾 Progress travels with the file/folder<br>🪟 Windows 10/11 64-bit<br>📦 ~150–160 MB self-contained EXE | 🔒 `contextIsolation`, `sandbox`, no Node.js in renderer<br>🚫 External navigation and pop-ups blocked<br>🎤 Permission handler allows only audio, notifications, fullscreen, clipboard |
| **🌐 Web / PWA**<br>✅ Hosted from the `main` branch<br>✅ `manifest.json` + install prompt<br>✅ Service worker (`sw.js`) with Workbox<br>✅ Offline fallback page<br>✅ Cache-first fonts/Qari audio/images<br>✅ Auto cache-busting `version.json`<br>✅ Fresh `index.html` revision every release | 📲 “Install App” button when supported<br>🌍 Works on Chrome/Edge/Android browsers<br>📴 Core app usable offline after first load<br>🔔 Browser notification support where allowed | 🔐 HTTPS-only hosting via GitHub Pages<br>🧩 Workbox caches only same-app and approved CDN assets<br>🚫 No analytics or third-party tracking scripts |
| **🚀 Release automation**<br>✅ GitHub Actions builds APK + EXE on every app push<br>✅ Automatic semantic version bump<br>✅ Git tag + GitHub Release<br>✅ SHA-256 checksums<br>✅ Bilingual release notes<br>✅ Direct download links in every release<br>✅ Manual run with patch/minor/major choice | ⏱️ ~6–12 minutes per release<br>📝 “What changed” generated from commits<br>🔗 Permanent filenames for the latest downloads<br>🏷️ Version history preserved in tags | 🔐 `GITHUB_TOKEN` with `contents: write` only<br>🔒 Keystore committed deliberately for stable APK signatures<br>📋 Build runs on isolated GitHub-hosted runners |

---

## 🏠 2. Home & Smart Command Module

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **👋 Time-aware hero**<br>✅ Greeting changes by time of day<br>✅ “Subah Azkar Time” (04:00–11:59)<br>✅ “Shaam Azkar Time” (15:00–19:59)<br>✅ “Night & Sleep Azkar” (20:00–03:59)<br>✅ “Daily Zikr & Durood” otherwise<br>✅ Today’s count and day streak cards | 🕰️ Context-aware guidance<br>📊 Live totals from local history<br>🌙 Encourages the right routine at the right time | 🔓 No login or account required<br>📱 Same behaviour on APK, EXE and web |
| **💬 Smart Command box**<br>✅ Type a natural sentence to configure and start a session<br>✅ Understands counts, speeds, modes, voice language and Zikr names<br>✅ Recognises Arabic/Urdu/English keywords<br>✅ Falls back to the selected Zikr when the name is unknown<br>✅ Microphone command button (Chrome/Edge only) | 🗣️ “1000 durood fast arabic voice”<br>✍️ “100 alhamdulillah slow writing urdu”<br>🔁 “subah” / “shaam” / “fatimah” launch routines<br>🔢 “hazar” = 1000, “sau” = 100<br>⚡ “turbo”, “fast”, “normal”, “slow”<br>⏱️ “60 rpm”, “2x” custom pace | 🔐 Commands run entirely on-device<br>🎤 Speech recognition uses the browser engine only when you press the mic<br>🚫 No command text is stored or uploaded |
| **⚡ Instant command chips**<br>✅ 1000× Durood (Fast)<br>✅ 100× Astaghfirullah<br>✅ 100× Alhamdulillah (Write)<br>✅ 33× SubhanAllah<br>✅ Subah ke Azkar<br>✅ Shaam ke Azkar | 👆 One-tap session launch<br>🎯 Sensible presets for daily use<br>📱 Large, thumb-friendly buttons | 🔓 Visible to every user |
| **🚀 Quick-launch cards**<br>✅ Subah ke Azkaar — full morning playlist<br>✅ Shaam ke Azkaar — full evening playlist<br>✅ 1000× Durood Marathon | 🌅 Complete routine in one tap<br>🌇 Evening protection sequence<br>💛 Friday Salawat boost | 🔓 Visible to every user |
| **📿 Essential Daily Tasbihat**<br>✅ Durood Sharif<br>✅ Astaghfirullah<br>✅ SubhanAllah<br>✅ Alhamdulillah<br>✅ Allahu Akbar<br>✅ Kalima Tayyibah / Tahlil | 📋 Arabic preview + transliteration<br>🔢 Default count badge<br>👆 Tap to open in Auto-Zikr Studio | 🔓 Visible to every user |
| **🕌 Jummah banner**<br>✅ Appears automatically every Friday<br>✅ “Jummah Mubarak — Increase Salawat Today”<br>✅ One-tap 1000× Durood button | 📅 Date-aware reminder<br>💛 Encourages Friday Salawat<br>🎯 Directly starts the marathon | 🔓 Visible to every user |
| **💡 First-run guide**<br>✅ Dismissible quick tip<br>✅ Explains commands and voice recording<br>✅ Choice remembered across launches | 🧭 Reduces first-use confusion<br>💾 Persisted in local storage<br>♻️ Never shown again after “Got it” | 🔓 No personal data collected |

### 🗣️ Smart Command grammar

| You type | What happens |
|---|---|
| `1000 durood fast` | Durood Sharif, target 1000, fast preset, starts automatically |
| `100 astaghfirullah normal voice arabic` | Istighfar ×100, normal speed, voice-only, Arabic voice |
| `100 alhamdulillah slow writing urdu` | Alhamdulillah ×100, slow, writing-only, Urdu voice |
| `33 subhanallah` | SubhanAllah ×33 |
| `5000 salawat turbo` | Durood ×5000 at Turbo |
| `60 rpm durood` | Durood at an exact 60 repetitions/minute |
| `2x durood` | Durood at 60 repetitions/minute |
| `subah`, `morning` | Launches the Morning Azkar routine |
| `shaam`, `sham`, `evening` | Launches the Evening Azkar routine |
| `fatimah`, `namaz`, `salah` | Launches Tasbih Fatimah after-Salah routine |
| `hazar`, `thousand` | 1000 repetitions |
| `sau`, `hundred` | 100 repetitions |
| `manual`, `tap` | Manual tasbih mode, no auto-start |

---

## 🎛️ 3. Auto-Zikr Studio Module

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **🖥️ Session stage**<br>✅ Selected Zikr name + category badge<br>✅ Live status pill (Ready / Running / Paused)<br>✅ Optional countdown badge<br>✅ Arabic text<br>✅ Transliteration<br>✅ Urdu translation<br>✅ English meaning<br>✅ Fazilat / hadith reference | 📖 Complete context while reciting<br>🔤 Proper Arabic and Urdu fonts<br>🎨 Theme-aware colours<br>📱 Responsive typography | 🔓 No data leaves the device<br>🧾 Content bundled with the app |
| **⭕ Circular tasbih ring**<br>✅ Tap the ring to count +1<br>✅ `Space` / `Enter` keyboard counting<br>✅ Progress ring fills toward target<br>✅ Live count and target display<br>✅ ETA (“~2m 30s left”)<br>✅ Pulsing orb while running<br>✅ Unlimited/open mode | 👆 Works in every execution mode<br>♿ Keyboard accessible<br>🎯 Visual progress feedback<br>🔁 Manual counting always available | 🔓 No permissions required |
| **📿 Animated bead strand**<br>✅ Decorative beads below the ring<br>✅ Shifts with every completed repetition<br>✅ Gold milestone bead styling<br>✅ Pure CSS animation (no assets) | ✨ Traditional tasbih feel<br>⚡ Lightweight animation<br>📱 Smooth on low-end phones | 🔓 No data collection |
| **🎛️ Transport controls**<br>✅ Reset session<br>✅ −1 undo<br>✅ Start / Pause / Resume<br>✅ +1 manual count<br>✅ Listen (speech-recognition counting)<br>✅ Screen wake lock in the header | 🎮 Full control at a glance<br>↩️ Correct accidental over-counts<br>🗣️ Voice counting on supported browsers<br>💡 Manual tapping always works | 🎤 Listen requests microphone only when activated<br>🚫 APK WebView has no speech recognition (documented limitation) |
| **⚡ Quick strip (mobile-first)**<br>✅ Voice + Write<br>✅ Voice only<br>✅ Write only<br>✅ Tap / Manual<br>✅ Slow · Normal · Fast · Turbo · Custom | 📱 No scrolling to change mode<br>👆 One-tap switches mid-session<br>🔄 Live updates without restart | 🔓 No permissions required |
| **🕌 Tasbih Fatimah switcher**<br>✅ SubhanAllah 33<br>✅ Alhamdulillah 33<br>✅ Allahu Akbar 34 | 📿 After-Salah sequence ready<br>⚡ Instant Zikr + target change<br>🔄 Keeps current session settings | 🔓 No permissions required |
| **🎯 Target engine**<br>✅ Presets 33, 99, 100, 313, 500, 1000<br>✅ ∞ Open / unlimited mode<br>✅ Custom target up to 100,000 | 🔢 Covers everyday and long sessions<br>♾️ Never stops in open mode<br>📊 Progress ring and ETA adapt | 🔓 Local only |
| **⏱️ Auto-stop timer**<br>✅ Off<br>✅ 5 / 10 / 15 / 30 minutes<br>✅ Live countdown badge<br>✅ Clean automatic stop | ⌛ Time-boxed sessions<br>🕰️ Useful for commute or breaks<br>🔔 Visible remaining time | 🔓 Local only |
| **🏃 Speed presets**<br>✅ Slow — 15 reps/min, 0.75× rate, 1.6 s gap<br>✅ Normal — 30 reps/min, 1.0×, 0.6 s<br>✅ Fast — 60 reps/min, 1.6×, 0.25 s<br>✅ Turbo — 150 reps/min, 2.6×, 0.05 s<br>✅ Custom | 🎚️ Match your recitation comfort<br>🚀 Long counts finish faster<br>🎯 Badge shows live reps/min | 🔓 Local only |
| **🎚️ Custom pace engine**<br>✅ 5–600 repetitions per minute<br>✅ Quick buttons 15 / 30 / 60 / 120 / 240 / 400<br>✅ Live seconds-per-repetition badge<br>✅ Manual numeric input | ⏱️ Exact control for long Durood<br>📈 Up to 10 reps/second<br>🔁 Counter still respects the target | 🔓 Local only |
| **🔀 Pace timing mode**<br>✅ Exact Speed (Guaranteed RPM)<br>✅ Wait for Full Voice Recitation | 🎯 Strict clock-based counting<br>🗣️ Natural voice-paced counting<br>🔁 Switch live during a session | 🔓 Local only |
| **🎙️ Voice tuning**<br>✅ Speech/playback speed 0.5×–3.5×<br>✅ Voice pitch 0.7–1.4<br>✅ Pause between repetitions 0.05–5.0 s<br>✅ Test Voice button | 🎧 Tune clarity and cadence<br>🗣️ Slower for learning, faster for flow<br>🔊 Instant preview | 🔓 Local only |
| **🌍 Voice language**<br>✅ Arabic (عربي)<br>✅ Urdu (اردو)<br>✅ English | 🗣️ Correct pronunciation source<br>🔁 Falls back to transliteration when no native voice exists<br>📱 Uses installed device voices | 🔓 No voice data uploaded |
| **🔊 Voice engine selector**<br>✅ Auto Best<br>✅ Studio Male Arabic Reciter — bundled, offline, all 31 Azkar<br>✅ Qari Mishary Alafasy (Ayat al-Kursi + 3 Quls, online)<br>✅ My Recorded / Imported Audio<br>✅ All installed device voices, grouped “Recommended” and “Other”<br>✅ Active Engine badge<br>✅ Unsupported-voice warning note | 🎧 Natural male Arabic recitation with **no internet and no TTS**<br>📴 Bundled 1.9 MB recitation set inside APK/EXE<br>🎙️ Your own voice for any Zikr<br>🤖 Neural/natural voices detected | 🔐 Qari streaming uses HTTPS only when online<br>🚫 No user identifiers sent<br>🔒 Recordings stay in local IndexedDB |
| **🎙️ Voice Recorder Studio**<br>✅ Record up to 30 seconds<br>✅ Live timer<br>✅ Preview playback<br>✅ Delete recording<br>✅ Import MP3 / WAV / M4A up to 10 MB<br>✅ Save per Zikr<br>✅ “Use for Auto-Zikr”<br>✅ “Voice Saved ✓” badge | 🎤 Record once, loop hundreds of times<br>💾 Stored locally in IndexedDB<br>🔁 Per-Zikr audio library<br>📥 Import existing recitations | 🔐 Microphone permission requested only on Record<br>🚫 Audio never uploaded<br>🗑️ Delete removes the local copy |
| **🔔 Tasbih sounds & haptics**<br>✅ Wooden Bead<br>✅ Crystal Chime<br>✅ Soft Tap<br>✅ Silent<br>✅ Haptic vibrate toggle<br>✅ Global mute in header | 🔊 Synthesized sounds (no audio files)<br>📳 Physical feedback on supported phones<br>🤫 Silent mode for quiet places | 🔓 Device-only<br>🚫 No microphone access for sounds |
| **✍️ Live Writing & Calligraphy Scroll**<br>✅ Every repetition inscribed with timestamp<br>✅ Animated writing stage<br>✅ Clear ledger<br>✅ Copy all entries<br>✅ Download `.txt` log<br>✅ Manual “write +1” input<br>✅ Counts whatever you type | 🖋️ Visual remembrance record<br>📄 Exportable personal log<br>🧾 Timestamped entries<br>✍️ Type Arabic/Urdu/English and count it | 🔓 Log stays in memory until cleared<br>📥 Download is user-initiated |
| **🧘 Zen Focus Mode**<br>✅ Hides everything except the counter<br>✅ One-tap from studio<br>✅ Exit bar with button<br>✅ `Esc` exits<br>✅ Auto-switches to studio if needed | 🧘 Distraction-free counting<br>📱 Great for long sessions<br>⌨️ Keyboard-friendly escape | 🔓 Local only |
| **🪟 Floating mini-player**<br>✅ Appears when leaving the studio during a run<br>✅ Title + count/progress<br>✅ Expand back to studio<br>✅ Play/pause<br>✅ Stop and reset<br>✅ Progress bar | 🔁 Keep a session alive while browsing<br>📚 Check the library without stopping<br>🎛️ Control from anywhere | 🔓 Local only |
| **📋 Queue / Up-Next system**<br>✅ Add any Zikr from the library<br>✅ Queue banner with “Step X of Y”<br>✅ View Queue modal<br>✅ Previous / Next step<br>✅ Jump to a step<br>✅ Remove a step<br>✅ Exit routine<br>✅ Auto-advance on completion | 🔗 Chain multiple Azkar<br>🔄 Seamless routine flow<br>🗂️ Editable on the fly<br>🚪 One-tap exit | 🔓 Local only |
| **🎉 Completion celebration**<br>✅ “Alhamdulillah!” modal<br>✅ Repetitions + total today<br>✅ Repeat session<br>✅ Copy shareable summary<br>✅ Done button | 🏆 Positive reinforcement<br>📤 Share progress text<br>🔁 Instant restart<br>📊 Today total updated | 🔓 No automatic sharing |
| **📝 Session history logging**<br>✅ Logs Zikr name, mode, duration, count, timestamp<br>✅ Stores the latest 80 sessions<br>✅ Shows the latest 20 in Insights<br>✅ Included in JSON backup | 📈 Long-term progress record<br>🕰️ See when and how you recited<br>💾 Backup-friendly | 🔓 Stored only on-device |

---

## 📚 4. Azkar Library Module

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **📖 31 authentic Azkar**<br>✅ Arabic text<br>✅ Transliteration<br>✅ Urdu translation<br>✅ English translation<br>✅ Fazilat / reference<br>✅ Default count<br>✅ Category<br>✅ Search keywords | 🕌 Authentic daily remembrance<br>📖 Full multilingual context<br>🔢 Ready-made counts<br>🔍 Search across all languages | 🔓 Bundled offline<br>🚫 No external content fetched |
| **🗂️ Category filters**<br>✅ All<br>✅ Favorites<br>✅ Tasbihat<br>✅ Durood<br>✅ Subah<br>✅ Shaam<br>✅ After-Salah<br>✅ Sleep<br>✅ Asma-ul-Husna<br>✅ Duas<br>✅ Custom | 🗂️ Fast navigation<br>⭐ Personal favourites<br>➕ Custom entries grouped together<br>📱 Horizontally scrollable pills | 🔓 Local only |
| **🔍 Search**<br>✅ Arabic text<br>✅ Transliteration<br>✅ Urdu<br>✅ English<br>✅ Zikr name<br>✅ Case-insensitive | ⚡ Instant filtering<br>🧠 Find by meaning or keyword<br>🈳 Clear empty-state message | 🔓 Local only |
| **🎛️ Display controls**<br>✅ Transliteration on/off<br>✅ Urdu on/off<br>✅ English on/off<br>✅ Fazilat on/off<br>✅ Arabic font size 1.25–2.4 rem | 👁️ Personal reading preference<br>🔤 Larger Arabic for comfort<br>🧹 Cleaner cards when needed | 🔓 Local only |
| **🃏 Card actions**<br>✅ Auto-Zikr<br>✅ Queue<br>✅ Rec (record voice)<br>✅ Copy Arabic + Urdu + English<br>✅ Favorite heart toggle<br>✅ Edit custom Zikr<br>✅ Delete custom Zikr | ▶️ Start instantly<br>➕ Add to up-next<br>🎙️ Personal recitation<br>📋 Clipboard sharing | 🔓 Explicit user actions only<br>📋 Clipboard access is user-initiated |
| **➕ Add / Edit Custom Zikr**<br>✅ Title (English/Urdu)<br>✅ Arabic text (required)<br>✅ Transliteration<br>✅ Urdu translation<br>✅ English meaning<br>✅ Category<br>✅ Default count (1–100,000)<br>✅ Optional virtue/note<br>✅ Edit later<br>✅ Delete later | 🧩 Add personal duas and Azkar<br>📚 Appear beside built-in content<br>🔁 Available to routines and studio<br>💾 Saved locally | 🔓 Local storage only<br>🚫 No cloud sync |

### 📜 Built-in Azkar catalogue (31)

| # | Zikr | Category | Default count |
|---:|---|---|---:|
| 1 | Durood Sharif (Salawat) | Durood | 1000 |
| 2 | Durood-e-Ibrahim | Durood | 100 |
| 3 | SubhanAllah | Tasbihat | 33 |
| 4 | Alhamdulillah | Tasbihat | 33 |
| 5 | Allahu Akbar | Tasbihat | 34 |
| 6 | Astaghfirullah (Istighfar) | Tasbihat | 100 |
| 7 | Kalima Tayyibah / Tahlil | Tasbihat | 100 |
| 8 | SubhanAllahi wa Bihamdihi | Tasbihat | 100 |
| 9 | La Hawla wa La Quwwata | Tasbihat | 100 |
| 10 | HasbunAllahu wa Ni'mal Wakeel | Tasbihat | 100 |
| 11 | Ayat al-Kursi | Subah | 1 |
| 12 | Surah Al-Ikhlas (3 Quls) | Subah | 3 |
| 13 | Surah Al-Falaq (3 Quls) | Subah | 3 |
| 14 | Surah An-Nas (3 Quls) | Subah | 3 |
| 15 | Sayyidul Istighfar | Subah | 1 |
| 16 | Subah Dua (Asbahna) | Subah | 1 |
| 17 | Bismillahilladhi La Yadurru | Subah | 3 |
| 18 | Raditu Billahi Rabba | Subah | 3 |
| 19 | Hasbiyallahu La Ilaha Illa Huwa (7×) | Subah | 7 |
| 20 | Shaam Dua (Amsayna) | Shaam | 1 |
| 21 | Evening Protection (Kalimatillah) | Shaam | 3 |
| 22 | Dua for Afiyah (Well-being) | Shaam | 3 |
| 23 | After-Salah Peace Dua | After-Salah | 1 |
| 24 | Before Sleeping Dua | Sleep | 1 |
| 25 | Upon Waking Up Dua | Sleep | 1 |
| 26 | Ayat-e-Karima (Dua Yunus AS) | Duas | 100 |
| 27 | Ya Hayyu Ya Qayyum | Asma-ul-Husna | 100 |
| 28 | Ya Latif (The Subtle & Kind) | Asma-ul-Husna | 129 |
| 29 | Ya Razzaq (The Provider) | Asma-ul-Husna | 100 |
| 30 | Ya Shafi (The Healer) | Asma-ul-Husna | 33 |
| 31 | Dua for Halal Rizq & Barakah | Duas | 33 |

---

## 🔁 5. Routines, Playlists & Queue Module

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **🌅 Subah ke Mukammal Azkar**<br>✅ 10 steps<br>✅ Ayat al-Kursi ×1<br>✅ 3 Quls ×3 each<br>✅ Sayyidul Istighfar ×1<br>✅ Asbahna ×1<br>✅ Bismillahilladhi ×3<br>✅ Raditu Billah ×3<br>✅ Hasbiyallahu ×7<br>✅ SubhanAllahi wa Bihamdihi ×100 | 🌄 Complete morning protection<br>⏱️ Automatic step-by-step flow<br>🔢 Correct traditional counts | 🔓 Bundled offline |
| **🌇 Shaam ke Mukammal Azkar**<br>✅ 9 steps<br>✅ Amsayna ×1<br>✅ 3 Quls ×3 each<br>✅ Sayyidul Istighfar ×1<br>✅ Kalimatillah ×3<br>✅ Bismillahilladhi ×3<br>✅ Afiyah ×3<br>✅ Astaghfirullah ×33 | 🌆 Evening protection<br>🔁 Automatic transitions<br>🕌 Authentic sequence | 🔓 Bundled offline |
| **🌙 Tasbih Fatimah (After Salah)**<br>✅ After-Salah peace dua ×1<br>✅ SubhanAllah ×33<br>✅ Alhamdulillah ×33<br>✅ Allahu Akbar ×34<br>✅ Tahlil ×1 | 🕌 Post-prayer routine<br>✅ Traditional 33/33/34<br>⚡ One-tap start | 🔓 Bundled offline |
| **💛 1000× Durood Marathon**<br>✅ Single 1000-count Salawat session<br>✅ Ideal for Jummah<br>✅ Voice + writing support | 🏆 Long Durood devotion<br>📅 Friday shortcut<br>⏱️ Custom pace available | 🔓 Bundled offline |
| **🛠️ Routine Builder**<br>✅ Custom routine name<br>✅ Choose any built-in or custom Zikr<br>✅ Set count per step<br>✅ Add unlimited steps<br>✅ Remove a step<br>✅ Save locally<br>✅ Appears beside built-in routines<br>✅ Delete custom routines | 🧩 Build personal playlists<br>🔄 One-tap full sequence<br>⏭️ Auto-advance<br>💾 Persisted across launches | 🔓 Local only |
| **📋 Queue behaviour**<br>✅ Add from any library card<br>✅ “Step X of Y” banner<br>✅ View full queue<br>✅ Jump to any step<br>✅ Previous / Next<br>✅ Remove individual steps<br>✅ Exit routine<br>✅ Auto-start next step | 🔗 Chain Azkar flexibly<br>🎛️ Stay in control<br>🚪 Exit without losing progress | 🔓 Local only |
| **🎙️ Custom Azkar & recordings list**<br>✅ Lists all custom Azkar<br>✅ Edit button<br>✅ Delete button<br>✅ Shows recorded-voice availability<br>✅ Stored locally | 🧾 Manage personal content<br>🎤 See which Zikr has your voice<br>🗑️ Clean up anytime | 🔓 Local only |

---

## 📊 6. Insights, Statistics & Gamification Module

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **📈 KPI cards**<br>✅ Today’s Azkar<br>✅ Lifetime total<br>✅ Active streak<br>✅ Sessions logged<br>✅ Goal percentage | 📊 At-a-glance progress<br>🔥 Daily consistency<br>🧮 Accurate local aggregation | 🔓 Local only |
| **🎯 Daily goal**<br>✅ Default 1,000<br>✅ Range 10–100,000<br>✅ Sidebar progress bar<br>✅ Percentage and today count<br>✅ Drives KPI subtitle | 🎯 Personal daily target<br>📈 Visible on every tab (desktop)<br>💾 Persisted | 🔓 Local only |
| **🏅 Six spiritual milestones**<br>✅ First Steps — 100+ lifetime Azkar<br>✅ Steadfast 313 — 313+ lifetime<br>✅ Salawat Lover — 1,000+ Durood<br>✅ Istiqamah — 3-day streak<br>✅ Weekly Zakir — 7-day streak<br>✅ 10K Devotion — 10,000+ lifetime | 🏆 Gamified encouragement<br>🥇 Gold unlocked badges<br>🔒 Locked badges dimmed<br>📊 Unlocked counter | 🔓 Local only |
| **📉 7-Day Zikr Activity chart**<br>✅ Chart.js bar chart<br>✅ Daily repetitions for the last 7 days<br>✅ Weekday labels<br>✅ Theme-aware colours | 📅 Weekly pattern insight<br>📊 Visual motivation<br>🔄 Refreshes from local data | 🔓 Local only |
| **🍩 Breakdown by Category chart**<br>✅ Doughnut chart<br>✅ Lifetime share per category<br>✅ Theme-aware palette | 🧩 See which Azkar dominate<br>📊 Balanced routine awareness<br>🎨 Visual summary | 🔓 Local only |
| **🕰️ Recent session history**<br>✅ Latest 20 sessions shown<br>✅ Zikr name<br>✅ Date/time<br>✅ Mode<br>✅ Duration in seconds<br>✅ Count<br>✅ Latest 80 stored | 🧾 Review practice history<br>📈 Verify consistency<br>💾 Included in backup | 🔓 Local only |
| **🌙 Hijri date**<br>✅ Computed on-device<br>✅ Sidebar badge<br>✅ Header badge<br>✅ Islamic calendar formatting | 📅 Contextual date display<br>📴 Works offline<br>🔄 Updates on launch | 🔓 Local only |

---

## 🔔 7. Reminders & Notifications Module

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **⏰ Four daily reminders**<br>✅ Subah ke Azkar — 06:00<br>✅ Shaam ke Azkar — 17:30<br>✅ Daily Durood Goal — 13:30<br>✅ Sone se Pehle Azkar — 22:00 | 🕰️ Habit-building schedule<br>✏️ Editable times<br>🔁 On/off switches<br>💾 Saved locally | 🔓 Local only |
| **🔔 In-app alert**<br>✅ Chime sound<br>✅ Toast notification<br>✅ Checks every 45 seconds while the app is open<br>✅ One alert per minute | 🎵 Immediate feedback<br>📱 Works without system permission<br>🔕 Respects global mute? (chime plays unless muted) | 🔓 No server push |
| **🖥️ System notification**<br>✅ Requests permission via “Enable Browser Alerts”<br>✅ Shows a native notification when allowed<br>✅ Graceful fallback when blocked | 📲 Notification outside the page (where supported)<br>✅ Android/Windows browser support<br>🚫 Never asks repeatedly | 🔐 Browser-controlled permission<br>🚫 No remote push service |
| **⚠️ Reminder limitation**<br>✅ Reliable while the app is open or running in the background<br>✅ No cloud scheduler<br>✅ The app must be launched to check the clock | 📴 Keeps the app fully offline<br>🔋 No background battery drain<br>💡 Pair with the phone’s own alarm for guaranteed wake-ups | 🔓 No background service |

---

## ⚙️ 8. Settings, Personalisation & Data Module

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **🎨 Four themes**<br>✅ Emerald (default green/gold)<br>✅ Midnight (dark)<br>✅ Parchment (warm light)<br>✅ Sapphire (blue)<br>✅ Header cycle button<br>✅ Settings grid | 🎨 Personal visual comfort<br>🌙 Dark mode for night<br>💾 Saved across launches | 🔓 Local only |
| **🌍 Display language**<br>✅ English<br>✅ Urdu (اردو)<br>✅ Arabic (عربي)<br>✅ Cycles EN → UR → AR<br>✅ Translates navigation, hero and labels<br>✅ Urdu/Arabic typing and content fonts | 🌐 Inclusive interface<br>📖 Azkar always show Arabic + Urdu + English<br>💾 Persisted | 🔓 Local only |
| **💾 Export backup (JSON)**<br>✅ Custom Azkar<br>✅ Custom routines<br>✅ Favourites<br>✅ Daily goal<br>✅ Daily logs<br>✅ Category totals<br>✅ Session history<br>✅ Reminders<br>✅ Export timestamp | 📦 One-file complete backup<br>💻 Move to another device<br>🛡️ Protect against app-data loss | 🔓 User-initiated download<br>🚫 Voice recordings are **not** included |
| **📥 Import backup (JSON)**<br>✅ Validates JSON<br>✅ Restores custom Azkar<br>✅ Restores custom routines<br>✅ Restores favourites<br>✅ Restores daily logs<br>✅ Restores category totals<br>✅ Restores session history<br>✅ Restores daily goal<br>✅ Success / invalid-file toast | 🔄 Easy device migration<br>🧩 Merge-style restore<br>⚠️ Invalid files rejected safely | 🔓 Read locally only<br>🚫 No upload |
| **🗑️ Reset statistics**<br>✅ Confirmation dialog<br>✅ Clears daily counts<br>✅ Clears streak data<br>✅ Clears category totals<br>✅ Clears session history<br>✅ Keeps custom Azkar<br>✅ Keeps custom routines | 🧹 Fresh start without losing content<br>⚠️ Two-step confirmation<br>🔄 Charts and KPIs refresh | 🔓 Local only |
| **💾 Local storage model**<br>✅ `localStorage` for app state<br>✅ `IndexedDB` for voice recordings<br>✅ No server database<br>✅ No account sync<br>✅ Data tied to the app/browser profile | 📴 Full offline persistence<br>🔒 Private by design<br>⚠️ Clearing app data removes it — export backups | 🔐 Origin-scoped browser storage<br>🚫 No cloud copy |
| **🖥️ Portable EXE data**<br>✅ `NoorZikr-Data` folder next to the EXE<br>✅ Moves with the EXE/folder<br>✅ No registry writes<br>✅ No installer | 💼 USB-friendly<br>🔁 Same data on the same drive<br>📦 Truly portable | 🔒 Local filesystem only |
| **🎤 Microphone permission**<br>✅ Requested only when recording<br>✅ Denying it keeps every other feature working<br>✅ Audio stays in IndexedDB | 🎙️ Optional personal recitation<br>🚫 No always-on listening<br>🔇 Manual tasbih unaffected | 🔐 Explicit OS/browser permission |
| **🔔 Notification permission**<br>✅ Optional<br>✅ Requested from a clear button<br>✅ In-app alerts work without it | 🔔 Native reminders when granted<br>🤫 No nagging prompts<br>🔕 Fully usable without notifications | 🔐 Browser-controlled permission |

---

## 🌐 9. Cross-Cutting Experience Module

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **📱 Responsive layout**<br>✅ Desktop sidebar navigation<br>✅ Mobile bottom tab bar<br>✅ Sticky top app bar<br>✅ Safe-area spacing for notched phones<br>✅ Max-width content shell<br>✅ Touch-friendly controls | 💻📱 One app, every screen<br>🖐️ Comfortable one-hand use<br>🔄 Layout adapts automatically | 🔓 No device fingerprinting |
| **♿ Accessibility**<br>✅ Keyboard-operable tasbih ring<br>✅ `Space` / `Enter` counting<br>✅ `aria-live` counter announcements<br>✅ Focus states<br>✅ `Esc` closes dialogs / Zen mode<br>✅ Semantic buttons and labels | ⌨️ Desktop-friendly<br>🔊 Screen-reader updates<br>🧭 Predictable navigation | 🔓 Local only |
| **🔔 Feedback everywhere**<br>✅ Toast notifications for actions<br>✅ Success / error / info styles<br>✅ Confirmation dialog for destructive actions<br>✅ Completion celebration<br>✅ Inline status pills | ✅ Clear cause-and-effect<br>⚠️ Prevents accidental resets<br>🏆 Celebrates milestones | 🔓 Local only |
| **🔇 Global mute**<br>✅ Header speaker button<br>✅ Instantly stops speech/audio/chimes<br>✅ Restores with one tap<br>✅ Visual mute icon | 🤫 Silent environments<br>⚡ Instant control<br>🔊 No session reset | 🔓 Local only |
| **💡 Screen wake lock**<br>✅ Header “Awake” toggle<br>✅ Keeps the screen on during long sessions<br>✅ Auto-releases on tab close<br>✅ Shows On/Off state | 📿 Long tasbih without sleep<br>🔋 Explicit user control<br>📱 Supported phones/browsers only | 🔒 Browser permission model |
| **🖨️ Export & sharing**<br>✅ Copy Zikr text<br>✅ Copy writing ledger<br>✅ Download ledger `.txt`<br>✅ Copy completion summary<br>✅ Export JSON backup<br>✅ Download files named by date | 📤 Easy sharing<br>🧾 Personal records<br>📦 Portable backups | 🔓 User-initiated only |
| **🌙 Islamic visual identity**<br>✅ Green/gold palette<br>✅ Arabic calligraphy fonts<br>✅ Islamic pattern accents<br>✅ Bead strand animation<br>✅ Custom NoorZikr Pro logo<br>✅ Crescent/moon iconography | 🕌 Respectful aesthetic<br>🎨 Calm, focused interface<br>📱 Consistent branding | 🔓 No external assets at runtime in APK/EXE |
| **📴 Offline-first architecture**<br>✅ Vendored Tailwind CSS<br>✅ Vendored Chart.js<br>✅ Vendored Lucide icons<br>✅ Bundled Amiri / Noto Naskh Arabic / Noto Nastaliq Urdu / Inter fonts<br>✅ Build fails if remote assets remain<br>✅ Native builds skip service worker | ✈️ Airplane-mode ready<br>🚫 No CDN dependency in APK/EXE<br>⚡ Fast local load<br>🔒 Predictable privacy | 🔐 All assets packaged locally<br>✅ Verified during CI build |

---

## 🔌 10. Offline Capability Matrix

| Feature | APK / EXE | Web / PWA |
|---|---|---|
| All 31 Azkar, custom Azkar, routines, queue | ✅ | ✅ after first load |
| Device TTS voice, writing animation, counting | ✅ | ✅ |
| Recorded / imported audio | ✅ | ✅ |
| Tasbih sounds, haptics, wake lock | ✅ | ✅ |
| Statistics, charts, badges, backups | ✅ | ✅ |
| Reminders (in-app chime/toast) | ✅ | ✅ |
| System notifications | ⚠️ platform permission | ✅ permission-based |
| Bundled male Arabic recitation (all 31 Azkar) | ✅ | ✅ (after first load / cached) |
| Qari Mishary Alafasy streaming | ⚠️ online only; offline uses the bundled recitation | ⚠️ same |
| Voice command & “Listen” recognition | ❌ Android WebView has no speech recognition | ✅ Chrome / Edge |
| PWA installation | ❌ native app is already installed | ✅ install prompt |

---

## 🔐 11. Privacy, Data & Security Summary

| Area | Implementation |
|---|---|
| **Accounts** | None. No sign-up, login, password, email or profile. |
| **Tracking** | None. No analytics, pixels, ads or telemetry. |
| **Data location** | Device-only: `localStorage` + `IndexedDB` (web/APK), `NoorZikr-Data` folder (EXE). |
| **Network calls** | Optional Qari streaming from `cdn.islamic.network` when online. The bundled male Arabic recitation for all 31 Azkar never uses the network. PWA first load fetches CDN assets and Workbox. Nothing about the user is sent. |
| **Permissions** | Microphone (recording), notifications (optional), wake lock (browser API). No contacts, location, storage-wide or phone permissions. |
| **Electron hardening** | `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`, external navigation blocked, window-open denied. |
| **Android signing** | Stable release keystore committed so updates install over each other. |
| **Backups** | User-exported JSON only; recordings excluded. |
| **Data deletion** | “Reset Stats” clears counts/history; clearing app data or uninstalling removes everything. |

---

## 🤖 12. Automation & DevOps Module

| 📋 Module & Features | ✨ Key Capabilities | 🔐 Security & Access |
|---|---|---|
| **🏗️ Build workflow**<br>✅ `.github/workflows/release.yml`<br>✅ Runs on every app push to `main`<br>✅ Manual trigger with patch/minor/major<br>✅ Skips documentation-only commits<br>✅ Serial concurrency (no overlapping releases)<br>✅ 40-minute job timeouts | 🔁 Hands-free releases<br>📦 Consistent artifacts<br>⚡ Saves local disk and CPU<br>🛠️ Reproducible builds | 🔐 Least-privilege `contents: write`<br>🔒 Secrets handled by GitHub |
| **🔢 Versioning**<br>✅ SemVer (`major.minor.patch`)<br>✅ Patch bump by default<br>✅ Mirrors version into `electron/package.json`<br>✅ Stamps `version.json`<br>✅ Refreshes `sw.js` index revision<br>✅ Android `versionCode` = run number<br>✅ Android `versionName` = app version<br>✅ Git tag `vX.Y.Z` | 🏷️ Predictable releases<br>📈 Always-increasing Android code<br>🔄 PWA cache busting<br>📝 Clear history | 🔐 Automated commit by `github-actions[bot]` |
| **🤖 Android job**<br>✅ Node 20 + Java 17<br>✅ `npm ci`<br>✅ Offline web bundle<br>✅ `cap sync android` (or create if absent)<br>✅ Patch version/fullscreen/permissions<br>✅ Gradle `assembleRelease`<br>✅ `zipalign` + `apksigner`<br>✅ Signature verification<br>✅ SHA-256 checksum | 📱 Installable signed APK<br>🔒 Full-screen native shell<br>🧾 Verifiable artifact<br>📤 Uploaded to release | 🔐 Stable signing key<br>✅ Signature verified in CI |
| **🖥️ Windows job**<br>✅ Node 20<br>✅ Same offline bundle<br>✅ Electron bundle preparation<br>✅ electron-builder portable target<br>✅ EXE existence check<br>✅ SHA-256 checksum | 💼 Single portable EXE<br>🪟 Runs without installation<br>📦 Compressed maximum<br>📤 Uploaded to release | 🔒 Electron fuses/hardening<br>🚫 No installer privileges |
| **📝 Release job**<br>✅ Downloads both artifacts<br>✅ Combines checksums<br>✅ Bilingual release notes<br>✅ Version, date, commit<br>✅ Change list from git log<br>✅ Install instructions (EN + UR)<br>✅ System requirements<br>✅ Publishes latest release | 📥 Direct download links<br>🧾 Transparent changelog<br>🌍 English + Urdu guidance<br>🔗 Stable “latest” URLs | 🔐 Token-scoped release creation<br>✅ `fail_on_unmatched_files` |
| **🕌 Auto-Azkar workflow**<br>✅ `.github/workflows/auto-azkar.yml`<br>✅ Morning run 01:00 UTC (06:00 PKT)<br>✅ Evening run 12:30 UTC (17:30 PKT)<br>✅ Manual `auto/morning/evening/both`<br>✅ Parses the app’s Azkar + routines<br>✅ Generates daily Markdown logs<br>✅ Builds cumulative summary JSON<br>✅ Tracks streaks and category totals<br>✅ Commits to the `azkar-logs` branch | 📿 Daily automated remembrance log<br>📊 Lifetime totals for all 31 Azkar<br>📅 Per-day morning/evening status<br>🔥 Current and best streak<br>🔗 Shareable reports | 🔐 Separate branch, no app-code changes<br>📝 Commit author recorded<br>🚫 Runs independently of APK/EXE builds |
| **🌐 GitHub Pages**<br>✅ Deploys from `main` root<br>✅ Serves the web/PWA version<br>✅ HTTPS enforced<br>✅ Public URL | 🌍 Instant web access<br>📲 Installable PWA<br>🔗 Shareable link | 🔐 HTTPS-only<br>✅ Public static hosting |

---

## 🏆 13. System Highlights

| 🌟 Category | 🎯 Key Achievements |
|---|---|
| **🕌 Authentic Content** | 31 carefully curated Azkar with Arabic, transliteration, Urdu, English and Fazilat references, plus 4 complete Sunnah routines. |
| **📴 True Offline** | Every script, stylesheet, icon, font and recitation is bundled into the APK/EXE; the build fails if any remote script, style or font remains. |
| **🔊 True Offline Voice** | A natural male Arabic recitation for all 31 Azkar is bundled (≈1.9 MB) — no TTS engine, no internet, no download at runtime. |
| **🎙️ Personal Voice** | Record or import your own recitation once, then loop it hundreds of times entirely on-device. |
| **🎛️ Deep Customisation** | 4 modes, 4 speed presets, custom 5–600 RPM, two pace-timing modes, targets up to 100,000, timers, pitch/rate/gap tuning. |
| **🖋️ Live Calligraphy** | Every repetition is written with a timestamp; copy or download the full ledger. |
| **📊 Meaningful Insights** | Daily goal, lifetime totals, streaks, six badges, 7-day chart, category doughnut and session history. |
| **🌍 Multilingual** | Arabic, Urdu and English content with RTL typography and an EN/UR/AR interface switcher. |
| **🎨 Four Themes** | Emerald, Midnight, Parchment and Sapphire, remembered across launches. |
| **📱 Cross-Platform** | One codebase → signed APK, portable EXE and installable PWA. |
| **🔐 Privacy by Design** | No account, no ads, no analytics, no telemetry; data never leaves the device. |
| **⚙️ Zero-Touch Releases** | Every app commit produces a versioned, signed, checksummed release with bilingual notes. |
| **📿 Automated Azkar Logs** | A separate scheduled workflow records morning/evening Azkar and publishes daily + lifetime reports. |
| **💼 Portable Data** | The Windows build stores everything beside the EXE, so it travels on a USB stick. |
| **♿ Accessible** | Keyboard counting, screen-reader announcements, focus states, large touch targets and Escape-to-exit. |

---

## ⚠️ 14. Known Limitations (Documented Honestly)

| Limitation | Explanation | Workaround |
|---|---|---|
| No speech recognition in the APK/EXE | Android WebView and Electron do not expose the browser SpeechRecognition API. | Use the web/PWA version in Chrome/Edge, or tap the ring manually. |
| Qari audio needs internet | Mishary Alafasy streaming comes from `cdn.islamic.network`. | Offline the app automatically plays the bundled male Arabic recitation, so no internet is ever required for Arabic voice. |
| Reminders need the app open | There is no background scheduler or push server. | Keep the app open, or use the phone’s alarm; in-app chime works reliably. |
| Voice recordings are not in JSON backup | Audio is stored in IndexedDB to keep backups small. | Re-record on the new device if needed. |
| Windows EXE is unsigned | Code-signing certificates are paid. SmartScreen may warn. | **More info → Run anyway**; the binary is built from this public repo. |
| Arabic/Urdu TTS depends on the device | Some Windows/Android installations lack a native voice. | Install a language voice pack or use “My Recorded Voice”. |
| UI translation is partial | Navigation, hero and key labels switch language; detailed content remains multilingual by design. | Azkar cards always show Arabic + Urdu + English. |
| PWA first load needs internet | CDN assets and Workbox are fetched once, then cached. | Use the APK/EXE for guaranteed first-run offline. |
| One device = one dataset | There is no cloud sync between devices. | Export/import JSON to move progress manually. |

---

## 👨‍💻 Created By

<div align="center">

**Yasin Ullah** — Bannu Software Solutions
📱 WhatsApp: **0336-1593533**
🌙 *Built for the Ummah. May Allah accept every Zikr counted with it.*

</div>

---

<p align="center">
  <a href="README.md">⬅️ Back to README</a> ·
  <a href="CLIENT-README.md">📘 Client Guide (اردو)</a> ·
  <a href="https://github.com/yasinULLAH/AnUmmati/releases/latest">⬇️ Latest release</a>
</p>
