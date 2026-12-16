# DevOps learning: how everything fits together

## Files in this folder
| File | What it is |
|---|---|
| `devops-streak-tracker.html` | The app. Double-click on your Mac. Lessons are built in. |
| `devops-learning-db.json` | Master lesson database (all sessions, appended weekly). Archive and source of truth for lessons. |
| `week1-sessions-4-7.json` | The Week 1 lesson batch (already included in the app and database). |
| `pwa/` | The same app packaged for the phone (installable, works offline). Host it on GitHub Pages. |
| `devops-learning-tracker.xlsx` | Optional spreadsheet tracker (dates, competency). |
| `00-MASTER-BACKUP.md` | Full history: brief, plan, decisions, results. Upload to a new chat to restore the tutor. |
| `PROJECT-INSTRUCTIONS.md` | Paste into a Claude Project so any chat can write the next week. |

## Where your data lives
- Lessons: inside the app (plus any weekly files you load, kept in the browser's IndexedDB and shared through the Gist).
- Progress (answers, notes, streak): browser storage on each device, kept in step by the sync Gist.
- Long-term record: your learning repo (`notes.md` per session) and Export backup files.

## Phone setup (once)
1. Create a GitHub repo, upload the six files from `pwa/` (not the backup or project files). Settings, Pages, deploy from the main branch, root. Free accounts publish from public repos, so keep personal or work detail out of it.
2. On the iPhone, open the Pages address in Safari while online. Share, Add to Home Screen. Open it from the home-screen icon once while online. After that it works offline.
3. Always open it from that icon, not from a Safari tab.

## Sync (once per device)
Create a fine-grained GitHub token with only Account permissions, Gists: Read and write (choose an expiry such as 6 months). In the app: Progress, Sync across devices. On the first device press Create a new gist and copy the Gist ID. On other devices paste the same token and Gist ID, then Save and sync. A secret gist is unlisted, not private. The token is stored only in that browser and never in backups.

## Weekly loop (laptop or phone)
1. App: Progress, Copy next-week request for Claude (it includes your progress report).
2. Paste into Claude (this chat or your Project). It returns a weekly JSON file.
3. App: Progress, Load .json file (or paste). With sync on, your other devices receive it automatically.
4. Occasionally ask for a rebuilt app so lessons are baked in, then re-upload `pwa/index.html` and `pwa/sw.js`.

## Notes while you work
Every hands-on task has its own notes box directly underneath it, followed by general notes for the session. Everything saves automatically and syncs with your progress. Each session becomes one Markdown file, `session-004.md`, with your task notes, general notes and quiz answers (reference answers only for questions you answered).
- On the session page: Copy as .md or Download .md. On the Progress tab: Download all notes (one file).
- Optional: push the files to a GitHub notes repo (Progress, Session notes files). Use a private repo and a fine-grained token limited to that repo with Contents read and write. Files go into one flat folder, `notes/session-NNN.md`, and are pushed when you complete a session or press Push. They are generated from the app each time, so edit notes in the app, not on GitHub. Keep your own code (Dockerfiles, scripts) in a separate folder.
- The notes token is stored separately from your sync token and is never included in backups.

## Reviewing
Review tab: everything you did, with your answers beside the references. Search covers lessons, your notes and your answers.

## If offline does not work on the phone
1. Open the app from the **home-screen icon** (Safari: Share, Add to Home Screen), not from a Safari tab or the Shortcuts app. It must be opened **online at least once** from that icon.
2. In the app go to Progress, then "App and offline status". It must say "RESULT: ready". If not: stay online, press Reset offline copy, wait 10 seconds, press Check again.
3. Check that all six files sit at the top level of your GitHub repo (index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png, apple-touch-icon.png), not inside a folder.
4. Then turn on Airplane mode and open the icon again.
5. Updates arrive on the launch after the next online one. The status panel shows the build id so you can tell which version you are running.

## Videos play inside the app
Sessions with a real, checked YouTube video or playlist link show a **Watch here** button. The video plays in a dock at the top of the page and keeps playing while you scroll, tick boxes or switch tabs (**Smaller** collapses it, **Close** removes it). **Mark watched** saves it on the session and syncs like your other progress. There are no YouTube links: if a session only has a search phrase, it is shown as plain text that you can copy. Watching here needs the web-app version (GitHub Pages or the home-screen app); YouTube refuses to play inside a page opened as a plain file, so in `devops-streak-tracker.html` the buttons are hidden and it says so. Nothing is loaded from YouTube until you tap Watch.

Sessions 1 to 7 (the authored ones) all have embedded videos: Docker (Abhishek Veeramalla's playlist, Christian Lempa, TechHut, TechWorld with Nana's course), image layers and the build cache, Linux permissions, Linux signals, and Docker networking with custom-bridge DNS. Later sessions only get a video when their lesson batch is authored, because each video has to be found and checked first; until then they show a plain-text search phrase. New lesson batches should carry verified video IDs so they embed (see `PROJECT-INSTRUCTIONS.md`).
