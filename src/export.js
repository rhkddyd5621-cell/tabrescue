// Convert parsed tab groups into portable export formats:
//   - Netscape bookmark HTML (importable by every major browser)
//   - Markdown (grouped link lists)
//   - CSV (group,url,title)

/** @typedef {import("./parse-onetab.js").TabSet} TabSet */

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * @param {TabSet} parsed
 * @param {{ folderPrefix?: string }} [options]
 * @returns {string}
 */
export function toNetscapeHtml(parsed, { folderPrefix = "OneTab Group" } = {}) {
  const groups = parsed?.groups ?? [];
  const lines = [
    "<!DOCTYPE NETSCAPE-Bookmark-file-1>",
    '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    "<TITLE>Bookmarks</TITLE>",
    "<H1>Bookmarks</H1>",
    "<DL><p>",
  ];

  groups.forEach((group, index) => {
    lines.push(`    <DT><H3>${escapeHtml(`${folderPrefix} ${index + 1}`)}</H3>`);
    lines.push("    <DL><p>");
    for (const tab of group.tabs) {
      lines.push(`        <DT><A HREF="${escapeHtml(tab.url)}">${escapeHtml(tab.title)}</A>`);
    }
    lines.push("    </DL><p>");
  });

  lines.push("</DL><p>");
  return lines.join("\n") + "\n";
}

/**
 * @param {TabSet} parsed
 * @param {{ folderPrefix?: string }} [options]
 * @returns {string}
 */
export function toMarkdown(parsed, { folderPrefix = "Group" } = {}) {
  const groups = parsed?.groups ?? [];
  return (
    groups
      .map((group, index) => {
        const header = `## ${folderPrefix} ${index + 1}`;
        const items = group.tabs
          .map((tab) => `- [${tab.title.replace(/\]/g, "\\]")}](${tab.url})`)
          .join("\n");
        return `${header}\n${items}`;
      })
      .join("\n\n") + "\n"
  );
}

function escapeCsv(value) {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

/**
 * @param {TabSet} parsed
 * @returns {string}
 */
export function toCsv(parsed) {
  const groups = parsed?.groups ?? [];
  const rows = ["group,url,title"];
  groups.forEach((group, index) => {
    for (const tab of group.tabs) {
      rows.push(`${index + 1},${escapeCsv(tab.url)},${escapeCsv(tab.title)}`);
    }
  });
  return rows.join("\n") + "\n";
}
