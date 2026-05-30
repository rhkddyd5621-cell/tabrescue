// Parse a OneTab text export into structured tab groups.
//
// OneTab's "Export / Import URLs" text format separates groups with a blank
// line; each line within a group is `url | title` (the title is optional).
// We are deliberately tolerant: blank lines, stray whitespace, and any line
// that is not an http(s) URL are dropped rather than throwing.

/** @typedef {{ url: string, title: string }} Tab */
/** @typedef {{ tabs: Tab[] }} Group */
/** @typedef {{ groups: Group[] }} TabSet */

const SEPARATOR = " | ";

function isHttpUrl(value) {
  return /^https?:\/\//i.test(value);
}

function parseLine(line) {
  const sepIndex = line.indexOf(SEPARATOR);
  const url = (sepIndex === -1 ? line : line.slice(0, sepIndex)).trim();
  if (!isHttpUrl(url)) return null;
  const title = sepIndex === -1 ? "" : line.slice(sepIndex + SEPARATOR.length).trim();
  return { url, title: title || url };
}

/**
 * @param {string} raw - text pasted from OneTab's export box
 * @returns {TabSet} a new, frozen structure (input is never mutated)
 */
export function parseOneTabText(raw) {
  if (typeof raw !== "string") {
    throw new TypeError("parseOneTabText: expected a string");
  }

  const groups = raw
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((block) => ({
      tabs: block
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .map(parseLine)
        .filter((tab) => tab !== null),
    }))
    .filter((group) => group.tabs.length > 0);

  return Object.freeze({ groups });
}
