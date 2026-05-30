// TabRescue UI wiring. All work happens in the browser — no network calls.
import { parseOneTabText } from "./parse-onetab.js";
import { dedupeGroups } from "./dedupe.js";
import { toNetscapeHtml, toMarkdown, toCsv } from "./export.js";

const $ = (id) => document.getElementById(id);
const input = $("input");
const status = $("status");
const result = $("result");
const preview = $("preview");
const exports = $("exports");

let current = null; // last parsed { groups }

function setStatus(message, kind = "") {
  status.textContent = message;
  status.className = `status ${kind}`;
}

function countTabs(tabSet) {
  return tabSet.groups.reduce((n, g) => n + g.tabs.length, 0);
}

function renderPreview(tabSet) {
  preview.replaceChildren();
  tabSet.groups.forEach((group, index) => {
    const box = document.createElement("div");
    box.className = "group";

    const head = document.createElement("div");
    head.className = "ghead";
    head.textContent = `Group ${index + 1} · ${group.tabs.length} tab${group.tabs.length === 1 ? "" : "s"}`;
    box.appendChild(head);

    const ul = document.createElement("ul");
    for (const tab of group.tabs) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = tab.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = tab.title; // textContent → no HTML injection from pasted data
      li.appendChild(a);
      ul.appendChild(li);
    }
    box.appendChild(ul);
    preview.appendChild(box);
  });
}

function recover() {
  const raw = input.value;
  try {
    let tabSet = parseOneTabText(raw);
    if ($("dedupe").checked) tabSet = dedupeGroups(tabSet);

    const total = countTabs(tabSet);
    if (total === 0) {
      current = null;
      result.hidden = true;
      setStatus("No tabs found. Paste the full contents of OneTab's Export / Import URLs box.", "err");
      return;
    }

    current = tabSet;
    result.hidden = false;
    exports.classList.add("visible");
    renderPreview(tabSet);
    setStatus(`Recovered ${total} tab${total === 1 ? "" : "s"} in ${tabSet.groups.length} group${tabSet.groups.length === 1 ? "" : "s"}.`, "ok");
  } catch (err) {
    current = null;
    result.hidden = true;
    setStatus(`Could not parse that input: ${err.message}`, "err");
  }
}

function download(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

const EXPORTERS = {
  html: () => ["tabrescue-bookmarks.html", toNetscapeHtml(current), "text/html"],
  md: () => ["tabrescue.md", toMarkdown(current), "text/markdown"],
  csv: () => ["tabrescue.csv", toCsv(current), "text/csv"],
};

// --- events ---
$("parse").addEventListener("click", recover);

exports.addEventListener("click", (e) => {
  const kind = e.target.dataset?.export;
  if (!kind || !current) return;
  const [name, content, mime] = EXPORTERS[kind]();
  download(name, content, mime);
});

// File loading
$("pick-file").addEventListener("click", () => $("file").click());
$("file").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (file) readFile(file);
});

function readFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    input.value = String(reader.result ?? "");
    recover();
  };
  reader.onerror = () => setStatus("Could not read that file.", "err");
  reader.readAsText(file);
}

// Drag & drop onto the textarea
["dragover", "dragenter"].forEach((evt) =>
  input.addEventListener(evt, (e) => {
    e.preventDefault();
    input.classList.add("drag");
  })
);
["dragleave", "drop"].forEach((evt) =>
  input.addEventListener(evt, () => input.classList.remove("drag"))
);
input.addEventListener("drop", (e) => {
  e.preventDefault();
  const file = e.dataTransfer?.files?.[0];
  if (file) readFile(file);
});
