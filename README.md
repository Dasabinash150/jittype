# JitType
A frontend-only typing practice website for **typing.jitcoder.in**. React 19, Vite 6, Tailwind CSS 4 and custom responsive theme styles. No account, cookies, database, paid backend or API keys.

## Run on Windows (PowerShell / CMD)
1. Install Node.js 22 LTS or newer (Node 24 was used for verification).
2. Extract this ZIP and open the project folder in VS Code.
3. Run:
```sh
npm ci
npm run dev
```
4. Open the local address printed by Vite (usually http://localhost:5173).
5. Run `npm test` for scoring tests and `npm run build` for the static site. `npm run preview` serves the production output locally.

## What's included
- Words and paragraph tests; 15s, 30s, 1m, 2m, 5m and 10m sessions.
- Six touch-typing lessons, original government-recruitment-style passages, and five programming languages.
- Light/dark theme, live WPM, raw WPM on completion, accuracy, uncorrected characters, historical mistake counts, weak keys, session speed charts.
- Up to 200 completed sessions saved in browser localStorage; JSON export. No server-side sync. Private/incognito mode or clearing site data may remove results.
- Distinct HTML entry pages, title/description, canonical tags, static crawlable introductory text, sitemap and robots.txt. Progress page is noindex.

## Scoring
- WPM = correctly placed characters / 5 / elapsed minutes.
- Raw WPM = currently entered characters / 5 / elapsed minutes.
- Accuracy = (correct insertion attempts / all insertion attempts) × 100. Backspace does not erase historical mistakes.
- Errors = incorrect insertion attempts; uncorrected errors = mismatched characters remaining.
- Timer begins on the first typed character, ends at the selected duration or completion of the passage. Completing a short lesson/code sample early records actual elapsed time. The scoring is a practice convention, not a promise of matching official recruitment-specific scoring.
- Input is append/backspace oriented. Paste/drop are blocked, and Tab inserts four spaces in code mode. This is practice, not a tamper-proof proctored test.

## Deploy to Cloudflare Pages
1. Create a new GitHub repository (e.g. jittype), upload the extracted source, and commit `package-lock.json`.
2. In Cloudflare Pages, create a project using that Git repository. Use Vite/React as the framework preset if available.
3. Set build command to `npm run build` and build output directory to `dist`. Select a supported Node 22/24 runtime if needed. There are no environment variables.
4. Deploy and test the provider-generated URL.
5. In the hosting dashboard, add custom domain `typing.jitcoder.in`. Follow the provider's displayed DNS verification and CNAME instructions in your DNS dashboard. Do not modify existing root, app, backend or PDF subdomain records. Wait for HTTPS to become active.
6. Check the four indexed URLs, sitemap.xml and robots.txt. Submit the sitemap in Google Search Console after verifying ownership.

Alternative: run `npm run build` and upload the contents of `dist/` to a static host supporting directory index files. For Vercel or other Git-connected static hosts use the same build command/output. Check host plan terms for commercial/advertising use before monetization; free allowances can change.

## Files
- src/main.jsx — React interface and test lifecycle
- src/engine.js — scoring, tracking, history
- src/engine.test.js — Node tests
- src/content.js — original practice text and code samples
- src/style.css — Tailwind import, responsive styles, theme
- scripts/static-pages.mjs — SEO entry pages, robots and sitemap
- public/favicon.svg — original keyboard-themed identity

## Before commercial launch
Review the privacy statement and your actual data collection/advertising policies; add suitable privacy, terms and contact pages. This version does not include advertising or analytics trackers. Confirm your current exam notices before presenting any specific time or WPM requirement as official. The sample categories do not claim official affiliation.

Canonical and sitemap URLs are configured for typing.jitcoder.in. Change the hostname in scripts/static-pages.mjs and rebuild if using another production domain. No DNS changes are performed by this project.
"# jittype" 
