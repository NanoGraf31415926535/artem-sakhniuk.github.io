// Removes the tag list that many posts repeat at the end of the text.
// The tags already show above the post, so the list is noise in the body.

const HASHTAG = /#[^\s#]+/g;

function textOf(node) {
  if (typeof node.value === "string") return node.value;
  if (Array.isArray(node.children)) return node.children.map(textOf).join("");
  return "";
}

function tagsOf(text) {
  return text.match(HASHTAG) ?? [];
}

function isOnlyTags(text) {
  if (!text.includes("#")) return false;
  if (text.replace(HASHTAG, "").trim() !== "") return false;
  return true;
}

/**
 * @param {string} text
 * @param {Set<string>} known
 * @returns {string | null} the text without its trailing tag run, or null if nothing to cut
 */
function trimTrailingTags(text, known) {
  const match = text.match(/(?:\s*#[^\s#]+)+\s*$/);
  if (!match) return null;

  const tags = tagsOf(match[0]).map((tag) => tag.toLowerCase());
  const allKnown = known.size > 0 && tags.every((tag) => known.has(tag));
  const afterTags = known.size === 0 || allKnown;
  if (!afterTags) return null;

  const cut = text.slice(0, match.index);
  // keep a lone tag inside a sentence
  if (tags.length === 1 && !/\s$/.test(cut) && cut.trim() !== "") return null;
  return cut;
}

export default function remarkStripTrailingHashtags() {
  return (tree, file) => {
    const known = new Set(
      (file?.data?.astro?.frontmatter?.tags ?? []).map((tag) => `#${String(tag).toLowerCase()}`),
    );
    const blocks = tree.children;

    // Whole paragraphs that hold nothing but tags.
    while (blocks.length > 0) {
      const last = blocks[blocks.length - 1];
      if (last.type !== "paragraph") break;

      const text = textOf(last).trim();
      if (!isOnlyTags(text)) break;

      const tags = tagsOf(text).map((tag) => tag.toLowerCase());
      if (known.size > 0 && !tags.every((tag) => known.has(tag))) break;

      blocks.pop();
    }

    // A tag run at the end of the last paragraph, on its own line or after a space.
    const para = blocks[blocks.length - 1];
    if (!para || para.type !== "paragraph") return;

    const inner = para.children;
    const index = inner.length - 1;

    while (index >= 0 && inner[index].type === "text") {
      const trimmed = trimTrailingTags(inner[index].value, known);
      if (trimmed === null) break;

      if (trimmed === "") {
        inner.splice(index, 1);
      } else {
        inner[index].value = trimmed.replace(/\s+$/, "");
      }
      if (index > 0 && inner[index - 1].type === "break") inner.splice(index - 1, 1);
      break;
    }
  };
}
