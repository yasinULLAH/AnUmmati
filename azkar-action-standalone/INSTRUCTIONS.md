# Auto Azkar — Standalone GitHub Action

Automatically performs **Morning (Subah)** and **Evening (Shaam)** azkar twice a day,
on behalf of a chosen person, and writes a full log to its own branch.

- **No app files needed.** All azkar text, translations and routines are bundled in `azkar/azkar-data.json`.
- **Your default branch is never modified.** All logs go to a separate `azkar-logs` branch, created automatically on the first run.
- **Self-healing schedule.** Each session has 2 retry crons and the runner is idempotent, so a dropped GitHub run is retried without creating duplicates.

---

## Install (3 steps)

### 1. Copy the bundle into the target repository

Copy **everything inside this folder** into the root of the other repo, so it ends up like this:

```
your-repo/
├── .github/
│   ├── scripts/run-azkar.mjs
│   └── workflows/auto-azkar.yml
├── azkar/
│   ├── azkar-data.json
│   └── config.json
└── INSTRUCTIONS.md          (optional)
```

> The two `.github/...` paths must be exact — GitHub only reads workflows from `.github/workflows/` at the repo root.

### 2. Commit and push to the default branch

Scheduled workflows only run from the default branch (`main` usually).

```bash
git add .github azkar INSTRUCTIONS.md
git commit -m "Add standalone auto-azkar action"
git push
```

### 3. Allow the action to push

Repo **Settings → Actions → General → Workflow permissions → Read and write permissions → Save**.

That is all. On the next schedule (or a manual run), the action creates the `azkar-logs` branch by itself.

---

## Test it now

**Actions → Auto Azkar Morning & Evening → Run workflow**

- `session: auto` → runs today's missing session (recommended)
- `session: morning` / `evening` → force that specific session
- `force: true` → run again even if already completed today

A successful run shows `sessionsExecuted: [...]` in the log and creates/updates the `azkar-logs` branch.

---

## Where the logs appear

Switch to the `azkar-logs` branch:

| File | Content |
|---|---|
| `README.md` | Overview + latest totals |
| `SUMMARY.md` | All-time totals, streaks, `Daily Log History` table |
| `daily/YYYY-MM-DD.md` | Full log of each session with Arabic, transliteration, Urdu, English |
| `data/summary.json` | Machine-readable state (source of truth) |

The app's `main` branch stays exactly as it was.

---

## Settings

Edit `azkar/config.json`:

```json
{
  "reciter": "Yasin Ullah",
  "timezone": "Asia/Karachi",
  "timezoneLabel": "PKT",
  "logsBranch": "azkar-logs"
}
```

| Key | Meaning |
|---|---|
| `reciter` | Person the azkar are performed on behalf of |
| `timezone` | IANA timezone used for dates/times (e.g. `Asia/Dubai`, `Europe/London`) |
| `timezoneLabel` | Short label shown in logs (`PKT`, `GST`, `GMT`, …) |
| `logsBranch` | Branch where logs are written; created automatically |

**Schedule times are in `.github/workflows/auto-azkar.yml` and are UTC.**
`PKT = UTC+5`. Primary times are 06:00 and 17:30 PKT, with retries 2h later.
If you change the timezone, adjust the cron lines accordingly.

---

## Notes

- **Runs do not stack.** If the primary run and a retry both fire, only one session is recorded (`force: true` overrides this).
- **GitHub cron is best-effort.** Runs can be delayed or skipped under load — the extra crons handle that.
- **Forks:** schedules are disabled by default; enable them in the fork's Actions tab.
- **Inactivity:** GitHub pauses scheduled workflows after 60 days without repository activity; open the Actions tab and click "Enable" to resume.
- **Private repos:** each run takes ~15 seconds, ~6 runs/day ≈ 45 Actions minutes/month.
- **No secrets or tokens needed.** The built-in `GITHUB_TOKEN` is used (`permissions: contents: write`).
