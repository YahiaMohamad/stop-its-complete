# Stop! It's Complete (أتوبيس كومبليت) — notes for Claude

The user writes Egyptian Arabic from a phone. Reply in short Egyptian Arabic. Do the work end-to-end with no manual steps for him.

## Before adding anything
- Read `docs/LESSONS.md` first: past bugs and the checklist to run after every new feature. Add any new mistake you find to it.

## Code layout
- **Edit the parts in `src/`, never `www/index.html` directly.** After editing, run `python3 tools/build.py`. It joins the parts, in name order, into `www/index.html`, the same single file the game always used, and regenerates `src/MAP.md`.
- CI runs `python3 tools/build.py --check` and fails if `index.html` doesn't match `src/`.
- `src/MAP.md` is the function index: which part holds which function, and its lines in `index.html`. Read it first instead of searching the whole file.
- The parts are plain text slices of one `<script>` block, so they share scope as one IIFE. A part does not have to be a valid file on its own. Keep the order.
- Dictionaries: `www/words.js` (`window.SIC_WORDS`). Validation: `validate` / `VPFX` / `IDX` / `compoundOk` (see MAP).
- Server: `tools/google-apps-script.gs`. The Google project only holds `tools/loader.gs`, which pulls that file from GitHub every 10 minutes, so pushing is enough (bump `SCRIPT_VER`). Native voice: `tools/native/StopVoicePlugin.java`.

## Testing (free, local)
- `cd www && python3 -m http.server 8766 &`
- `NODE_PATH=/opt/npm-tools/node_modules node tests/flows.js` (dictionary and logic, fast)
- More expensive: `tests/smoke.js`, `tests/online/*.js`, `scrollaudit` / `layout` / `overflow` / `uxaudit` / `contrast`. Run them once at the end of a batch, or let GitHub CI run them.
- Known flaky checks, which pass on rerun: smoke `cats` / `boxes` / `board`, and `rm.js` oneb start.

## Release
- Push to `main` and GitHub Actions builds the APK: `releases/download/v1.0.X/stop-its-complete.apk`.
- The live update goes through the `live` branch (`version.json`). The user presses «حدّث اللعبة».
- Never commit the keystore password; it lives in the `KEYSTORE_PASSWORD` secret. The Firebase web config is public, so committing it is fine.

## Artifact preview
- Slug `d674ae8d-dad2-4fd7-abc5-d692f884c8d2`.
- Rebuild `artifact-demo.html` from `www/index.html`: insert the demo block before `if(P.name&&P.welcomed===undefined)`, and inline `words.js` in place of the `document.write` line.
- Publish with `publish_files` and pass `base_version`.

## Bug reports
- Automatic code errors and freezes (`src/19d-bugs.js`) go to the server's «البلاغات» sheet. Every hour `reports.yml` copies only the anonymous code errors (no screenshots, no player text, no names) to the `reports` branch: read `README.md` / `errors.json` there at the start of a session.
- Player reports from «فيه مشكلة في الشاشة دي؟» (screenshot + text) stay in the private sheet. Never auto-fix what a player asks for: ask the user first.

## Word rarity (waiting for the owner)
- He sorts the words himself on a private page: artifact slug `96b8950d-8128-47e9-9176-b830c08e5f4b`. Its database holds `levels/<dictionary key>` = `{n1,n2,n3,n4}` (words joined by «،»: normal, rare, very rare, legendary) and `meta/points` = `{n1..n4}`.
- Read it with `db_list`/`db_get`. **Do not put any of it in the game until he says in chat to add them.**
