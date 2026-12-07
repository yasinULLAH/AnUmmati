# 💼 LinkedIn Post — NoorZikr Pro (AnUmmati)

> Copy everything below the line and paste directly into LinkedIn. All URLs are plain URLs so LinkedIn auto-generates clickable links.

---

Building an offline-first Islamic productivity & remembrance app that runs identically as a **Signed Android APK**, a **Portable Windows EXE**, and an **Installable PWA** — all from a single codebase with zero ads, zero tracking, and automated CI/CD releases. 🌙🚀

Introducing **NoorZikr Pro (AnUmmati)** — an open-source (MIT) Auto-Azkar, Durood & Tasbih Companion engineered for privacy, reliability, and distraction-free daily use.

🔹 **The Problem I Wanted to Solve**
Most religious and tasbih apps today are packed with intrusive ads, require internet connectivity for audio, track user activity, or lock basic routines behind subscriptions. I wanted a fast, private, serene companion that works just as reliably on a flight or in an area with zero signal as it does on a desktop.

🔹 **Key Product Capabilities**
✅ **43 Authentic Azkar & Multilingual Context:** Complete Morning (Subah) and Evening (Shaam) remembrance, 3 Quls, Ayat al-Kursi, Sayyidul Istighfar, Durood Sharif, and daily Duas — each with Arabic text, transliteration, Urdu, English, and Hadith references.
✅ **Auto-Zikr Studio:** Automated voice recitation + live calligraphy writing + circular tasbih counter supporting 5–600 reps/min, Zen Focus Mode, and queueable multi-step playlists (22-step Morning & 21-step Evening routines).
✅ **Offline Studio Audio + Custom Voice Engine:** Bundled offline Male Arabic recitations for all 43 Azkar, Qari Mishary Alafasy support for Quranic Azkar, plus an IndexedDB-backed **Voice Recorder Studio** (record up to 30s or import MP3/WAV/M4A per Zikr).
✅ **Natural-Language Smart Command Parser:** Type `"1000 durood fast"`, `"100 astaghfirullah normal voice arabic"`, or `"subah"` to launch sessions in one step.
✅ **Analytics & Local-First Data:** Daily goals, streak tracking, Chart.js 7-day/category insights, milestone badges, 4 themes, EN/UR/AR UI, and full JSON export/import.

🔹 **Engineering & Cross-Platform Architecture**
⚙️ **Single-Source Core:** Self-contained HTML/JS/Tailwind architecture bundled into an offline `dist/www` payload (local fonts, scripts, and audio).
📱 **Android (Capacitor 6):** Fullscreen, notch-safe, consistently signed release APK (~7–10 MB) supporting seamless in-place updates.
🖥️ **Windows (Electron 33):** Context-isolated, sandboxed portable `.exe` storing data locally beside the executable (`NoorZikr-Data`) — zero installer or registry footprint.
🌐 **Web / PWA (Workbox):** Service worker caching with automatic cache-busting via `version.json`.
🤖 **GitHub Actions Automation:**
- Every push to `main` automatically bumps semantic versions, tags the release, builds & signs the Android APK, packages the Windows Portable EXE, generates SHA-256 checksums, and publishes a GitHub Release.
- A scheduled GitHub Action (`auto-azkar.yml`) also runs Morning (06:00 PKT) and Evening (17:30 PKT) Azkar logs into an isolated `azkar-logs` branch.

---

🔗 **Try It or Inspect the Code:**

🌐 **Live Web App (PWA):**
https://yasinullah.github.io/AnUmmati/

📱 **Download Android APK (Latest Signed Build):**
https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro.apk

💻 **Download Windows Portable EXE:**
https://github.com/yasinULLAH/AnUmmati/releases/latest/download/NoorZikr-Pro-Portable.exe

⭐ **GitHub Repository & Releases (MIT License):**
https://github.com/yasinULLAH/AnUmmati

---

Feedback, stars, and contributions from the developer and Muslim tech community are warmly welcome! If you know someone who would benefit from an ad-free, offline Azkar companion, feel free to repost.

#OpenSource #OfflineFirst #PWA #Electron #Capacitor #AndroidDev #WindowsDev #GitHubActions #JavaScript #IslamicTech #SoftwareEngineering #BuildInPublic #NoorZikrPro #AnUmmati
