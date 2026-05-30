# TabRescue — Launch & Distribution Kit

The product builds itself; distribution is the one thing that needs a human. This kit makes that
human step as small and non-spammy as possible. **The cold-start path is non-circular**: you answer
people who are *already asking* for exactly this, instead of building an audience from scratch.

---

## 0. Deploy (one-time)

- **GitHub Pages (recommended):** run `gh auth login`, then push this repo and enable Pages on the `main` branch root. Static site, no build step. (Claude can do repo-create + push + Pages enable once you're logged in.)
- **Netlify Drop (no account needed to test):** drag the `tabrescue` folder onto `https://app.netlify.com/drop` → instant live URL.
- **LIVE:** https://rhkddyd5621-cell.github.io/tabrescue/ · repo: https://github.com/rhkddyd5621-cell/tabrescue (og:url/canonical/homepage already set).

---

## 1. Distribution ethics (so accounts don't get shadowbanned)

1. **Help first, link second.** Give a real answer; mention the tool as "a free, open-source thing I made that does X" — never a bare link.
2. **On-topic only.** Post the link only where someone is *actually* asking how to recover/export OneTab tabs.
3. **No copy-paste spray.** Vary each reply; respect each subreddit's self-promotion rule (many enforce ~9 helpful : 1 promo).
4. **Disclose ownership.** "Full disclosure, I built this." Honesty is both ethical and ban-proofing.
5. **It's free + private + open source** — lead with that; it removes the "this is an ad" reflex.

---

## 2. Target long-tail queries (incumbents don't own these)

- `onetab export to html bookmark file`
- `recover onetab tabs after browser update`
- `onetab lost all my tabs how to get them back`
- `convert onetab to markdown`
- `onetab export to csv`
- `export onetab keep groups`

> Make a short SEO article per query later (each funnels to the tool). AdSense needs ~20–30 real pages + domain age, so treat content as the long game.

---

## 3. Reply templates (helpful-first, disclosed — edit per thread)

**A. "OneTab deleted all my tabs after an update" (Reddit/forum)**
> That's brutal — first, don't reinstall OneTab or clear browsing data, that can wipe what's left. Open OneTab → menu → *Export / Import URLs*; if your tabs still show in that box, copy everything. You can paste it into a free open-source tool I built, TabRescue (https://rhkddyd5621-cell.github.io/tabrescue/), which de-dupes them and exports a browser-bookmark `.html` you can import as a permanent backup (it runs 100% in your browser, nothing is uploaded). Full disclosure, it's mine — happy to help if the export box is empty too.

**B. "How do I export OneTab with my groups intact?" (Quora/forum)**
> OneTab's text export keeps your groups (they're separated by blank lines). If you want them as real browser bookmark folders, paste that export into TabRescue (https://rhkddyd5621-cell.github.io/tabrescue/) and export the `.html` — each OneTab group becomes a bookmark folder importable by Chrome/Edge/Firefox/Safari. Free, open source, client-side. (I made it.)

**C. "Is there a way to turn OneTab into Markdown / a list?" (Reddit r/Notion, r/ObsidianMD)**
> Yeah — paste your OneTab export into TabRescue (https://rhkddyd5621-cell.github.io/tabrescue/) and hit export → Markdown; you get grouped `- [title](url)` lists you can drop straight into Notion/Obsidian. CSV too. Runs locally, nothing uploaded. (Disclosure: it's my free tool.)

**D. GitHub issue/discussion on OneTab-related repos**
> For anyone landing here after losing tabs: TabRescue ([URL] / repo) recovers + de-dupes a OneTab export into HTML bookmarks / Markdown / CSV, fully client-side. Open source, contributions welcome.

---

## 4. GitHub repo metadata

- **Description:** `Recover, de-duplicate & export your lost OneTab tabs to browser bookmarks, Markdown, or CSV. 100% client-side.`
- **Topics:** `onetab`, `bookmarks`, `tab-management`, `browser-extension`, `export`, `productivity`, `recovery`
- **Website field:** the live URL.
- Pin a clear README (done) with a screenshot and the "I lost my tabs" walkthrough.

---

## 5. Chrome Web Store / Product Hunt (later, optional)

- A thin extension wrapper could capture Web Store search intent ("onetab export", "onetab backup"). Defer until the web tool validates demand.
- Product Hunt: launch only once the tool is polished + has the v1.1 starred/locked path; a weak launch is wasted.

---

## 6. First-week checklist

- [ ] Deploy → live URL
- [ ] Set og:url/canonical + repo website field
- [ ] Publish repo under `onetab` topic
- [ ] Find 5–10 *currently-open* threads asking this exact question; reply helpfully (templates above), 1–2/day, varied
- [ ] Write 1 SEO article targeting the top query
- [ ] Watch: which entry query/thread actually brought visitors → double down there
