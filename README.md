# TabRescue

**Recover, de-duplicate, and export your lost OneTab tabs** — to browser bookmarks (HTML), Markdown, or CSV. **100% client-side: nothing is uploaded.**

Built 2026-05-30 as the validated pick from a multi-agent "what do people actually want" discovery run.

## What it solves

"OneTab lost all my tabs" after a browser update / profile reset is a documented, recurring crisis (OneTab has millions of installs). Existing fixes are Python/Go CLIs or console snippets that only emit JSON — there is **no friendly web tool for non-coders** that recovers + de-dupes + exports to portable formats. TabRescue is that tool.

## Status: v1 shipped & verified

- Core parse/dedupe/export logic: **pure functions, 10/10 unit tests passing** (`npm test`).
- UI verified end-to-end in a real browser (paste → recover → preview → export).
- Zero dependencies, zero backend, zero paid APIs.

## Use it

```bash
npm test        # run the unit tests (Node built-in runner, no install)
npm run serve   # local preview at http://localhost:5173
```

In OneTab: menu → **Export / Import URLs** → copy the box → paste into TabRescue → **Recover tabs** → export.

## Deploy (free, $0 forever)

It's a static site — just publish the folder:
- **Cloudflare Pages / Netlify / GitHub Pages** free tier. No build step required (plain ES modules).
- A static site has no per-request cost, so it never breaks under traffic.

## How it finds users (no audience needed)

The reason this idea won the discovery run is a **non-circular cold-start path**:
1. Publish the repo under the GitHub `onetab` topic (affected users browse there for fixes).
2. Answer the recurring "OneTab lost my tabs / export with starred state" threads on Reddit, Quora, and the Mozilla/Microsoft/Google support forums with a direct, genuinely-helpful link.
3. Target long-tail queries incumbents ignore: *"OneTab export to HTML bookmark file"*, *"recover OneTab tabs after update"*, *"convert OneTab to Markdown"*.
4. A Chrome Web Store listing captures direct store-search intent.

## Honest read (no hype)

- This is a **reputation / traffic / portfolio asset, not a revenue machine.** Usage is one-time-per-crisis and the norm is free. Do **not** plan a subscription.
- **Risk:** OneTab's official encrypted backup/sync is listed as "coming soon" — if it ships, the backup half of the value shrinks. Ship fast.
- The niche is small and the wedge (one friendly web tool combining recover + dedupe + starred/locked + multi-format) is narrow and copyable.

## Roadmap

- **v1.1** — starred/locked-preserving path: a copy-paste browser-console snippet that dumps OneTab's IndexedDB object stores to JSON, parsed fully client-side to keep starred/locked flags + timestamps the text export drops.
- **v1.2** — one-click migration to other managers (Toby / Workona / SessionBuddy / NiceTab).

## Tech

`src/parse-onetab.js` · `src/dedupe.js` · `src/export.js` (pure, tested) · `src/main.js` (UI) · `index.html` · `server.mjs` (local dev only). Node v24, ES modules, MIT.
