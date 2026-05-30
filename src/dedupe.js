// Remove duplicate URLs across all groups (first occurrence wins) and drop any
// group left empty. Returns a new, frozen structure; the input is not mutated.

/** @typedef {import("./parse-onetab.js").TabSet} TabSet */

/**
 * @param {TabSet} parsed
 * @returns {TabSet}
 */
export function dedupeGroups(parsed) {
  if (!parsed || !Array.isArray(parsed.groups)) {
    throw new TypeError("dedupeGroups: expected { groups: [...] }");
  }

  const seen = new Set();
  const groups = parsed.groups
    .map((group) => ({
      tabs: group.tabs.filter((tab) => {
        if (seen.has(tab.url)) return false;
        seen.add(tab.url);
        return true;
      }),
    }))
    .filter((group) => group.tabs.length > 0);

  return Object.freeze({ groups });
}
