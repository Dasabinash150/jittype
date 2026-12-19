# JitType
A frontend-only typing practice website for **type.jitcoder.in**. React 19, Vite 6, Tailwind CSS 4 and custom responsive theme styles. No account, database, paid backend or API keys. Optional Google Analytics uses consent-based loading.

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
5. In the hosting dashboard, add custom domain `type.jitcoder.in`. Follow the provider's displayed DNS verification and CNAME instructions in your DNS dashboard. Do not modify existing root, app, backend or PDF subdomain records. Wait for HTTPS to become active.
6. Check the indexed URLs, sitemap.xml and robots.txt. Submit the sitemap in Google Search Console after verifying ownership.

Alternative: run `npm run build` and upload the contents of `dist/` to a static host supporting directory index files. For Vercel or other Git-connected static hosts use the same build command/output. Check host plan terms for commercial/advertising use before monetization; free allowances can change.

## Files
- src/main.jsx — React interface and test lifecycle
- src/engine.js — scoring, tracking, history
- src/engine.test.js — Node tests
- src/content.js — original practice text and code samples
- src/style.css — Tailwind import, responsive styles, theme
- scripts/static-pages.mjs — SEO entry pages, robots and sitemap
- public/favicon.svg — original keyboard-themed identity

## Update your existing deployed JitType project (Windows)

This is an updated copy of the original source, not a live deployment. Back up your current project before merging.

1. Extract the archive to a temporary folder. Copy the updated `src/`, `scripts/`, `package.json`, and `README.md` into your current project. Keep your existing `public/` directory, especially the genuine Google Search Console verification HTML file. Keep any other changes you made locally. Review the diff if you edited the source independently.
2. Remove any previous Google Analytics script from your project’s `index.html`; the updated `src/analytics.js` loads your GA4 property G-1WTWNDZ794 only after consent. Do not add another tag.
3. Set a verified public contact email in `src/pages.js` (CONTACT_EMAIL) when available; otherwise the Contact page directs visitors to the JitCoder main website. Verify that route provides a usable contact method.
4. Review the privacy and terms drafts for your actual practices, business identity, hosting, and applicable requirements. Google Analytics advertising signals are disabled in code. Review your GA property’s enhanced measurement and data retention settings; do not collect user-entered text or personal information.
5. In PowerShell:

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run build
npx.cmd wrangler pages deploy dist --project-name=jittype --branch=main
```

6. Visit https://type.jitcoder.in/ and use the new footer links. Verify all pages, then allow analytics and check Google Analytics Realtime. Test again after declining. Submit https://type.jitcoder.in/sitemap.xml in Search Console. Canonicals use the production domain; the progress page stays out of the sitemap.
7. Commit reviewed changes to GitHub if you maintain the repository there.

## Prepare for AdSense (ads not installed)

- Check that all pages are publicly accessible over HTTPS, offer real functionality, have clear navigation and a working contact channel, and contain useful content. Improve the main JitCoder website too.
- Sign in to https://adsense.google.com/ using your existing account, if you have one. For ordinary custom domains, the Sites list uses the registrable domain: `jitcoder.in`, not `type.jitcoder.in`. If the root is already approved, check the existing entry instead of adding a separate ordinary subdomain.
- In Sites, add the root if needed, follow the displayed verification instructions on the root site, and request review. The dashboard supplies the real publisher ID/code. Do not copy invented publisher IDs. Follow Google's actual ads.txt instructions (typically at the root domain).
- Before serving ads, update the privacy disclosure for third-party advertising cookies, identifiers, data usage and choices; configure appropriate consent controls, including a Google-certified CMP where required. This site's optional analytics preference is not an AdSense CMP.
- Use sensible ad placements away from typing controls, avoid accidental clicks, and never click your own ads. Review Google publisher policies and monitor the application's status. Approval is not guaranteed and no fixed page-count or traffic threshold ensures it.

Official resources:
- https://support.google.com/adsense/answer/12170421
- https://support.google.com/adsense/answer/12169212
- https://support.google.com/publisherpolicies/answer/10437794
- https://support.google.com/adsense/answer/13554116

## Added pages

- /about/, /contact/, /privacy-policy/, /terms/
- /1-minute-typing-test/, /5-minute-typing-test/, /english-paragraph-typing/, /beginner-typing-practice/
- /ssc-typing-practice/, /odisha-typing-practice/, /data-entry-typing-practice/, /python-typing-practice/

Every landing page uses the existing typing engine and a relevant initial configuration. Pages have distinct introductory text, contextual guidance, metadata and internal links. No DNS changes are required or performed.
