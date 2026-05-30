import { test } from "node:test";
import assert from "node:assert/strict";
import { parseOneTabText } from "../src/parse-onetab.js";
import { dedupeGroups } from "../src/dedupe.js";
import { toNetscapeHtml, toMarkdown, toCsv } from "../src/export.js";

const SAMPLE = [
  "https://example.com | Example Domain",
  "https://news.ycombinator.com | Hacker News",
  "",
  "https://github.com | GitHub",
  "https://example.com | Example Domain", // duplicate across groups
].join("\n");

test("parseOneTabText splits groups on blank lines", () => {
  const { groups } = parseOneTabText(SAMPLE);
  assert.equal(groups.length, 2);
  assert.equal(groups[0].tabs.length, 2);
  assert.deepEqual(groups[0].tabs[0], { url: "https://example.com", title: "Example Domain" });
});

test("parseOneTabText handles url-only lines (title falls back to url)", () => {
  const { groups } = parseOneTabText("https://example.org");
  assert.equal(groups[0].tabs[0].title, "https://example.org");
});

test("parseOneTabText drops non-http lines and blank noise", () => {
  const { groups } = parseOneTabText("not a url\n\n  \nftp://x.com\nhttps://ok.com | OK");
  const urls = groups.flatMap((g) => g.tabs.map((t) => t.url));
  assert.deepEqual(urls, ["https://ok.com"]);
});

test("parseOneTabText rejects non-string input", () => {
  assert.throws(() => parseOneTabText(null), TypeError);
});

test("dedupeGroups removes duplicate urls across groups, first wins", () => {
  const deduped = dedupeGroups(parseOneTabText(SAMPLE));
  const urls = deduped.groups.flatMap((g) => g.tabs.map((t) => t.url));
  assert.equal(urls.filter((u) => u === "https://example.com").length, 1);
  assert.equal(urls.length, 3);
});

test("dedupeGroups does not mutate its input", () => {
  const parsed = parseOneTabText(SAMPLE);
  const before = JSON.stringify(parsed);
  dedupeGroups(parsed);
  assert.equal(JSON.stringify(parsed), before);
});

test("toNetscapeHtml emits an importable bookmark document", () => {
  const html = toNetscapeHtml(parseOneTabText(SAMPLE));
  assert.match(html, /^<!DOCTYPE NETSCAPE-Bookmark-file-1>/);
  assert.match(html, /<A HREF="https:\/\/github\.com">GitHub<\/A>/);
});

test("toNetscapeHtml escapes html-significant characters", () => {
  const html = toNetscapeHtml(parseOneTabText("https://x.com?a=1&b=2 | A & B <tag>"));
  assert.match(html, /A &amp; B &lt;tag&gt;/);
  assert.ok(!/A & B <tag>/.test(html));
});

test("toMarkdown groups links under headers", () => {
  const md = toMarkdown(parseOneTabText(SAMPLE));
  assert.match(md, /## Group 1/);
  assert.match(md, /- \[GitHub\]\(https:\/\/github\.com\)/);
});

test("toCsv escapes commas and quotes", () => {
  const csv = toCsv(parseOneTabText('https://x.com | a, "b"'));
  assert.match(csv, /1,https:\/\/x\.com,"a, ""b"""/);
});
