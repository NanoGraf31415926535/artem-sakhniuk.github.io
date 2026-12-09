// Blog sync: read posts from the public Telegram channel preview page.
//
// The bot API method getUpdates keeps channel posts for about 24 hours only.
// A weekly cron therefore lost every post made between the runs. The public
// page at https://t.me/s/<channel> is server-rendered and keeps the newest
// messages with their text, hashtags and timestamps, so we parse that page.
// No dependencies and no token: Node 20 fetch, fs and nothing else.

import { writeFileSync, existsSync, mkdirSync } from "fs";

const CHANNEL_USERNAME = "aswebdevelopment";
const CHANNEL_URL = `https://t.me/s/${CHANNEL_USERNAME}`;
const CONTENT_DIR = "src/content/blog";

// Posts published before this date are ignored. This stops the first run from
// flooding the blog and gives a hard floor for old channel history.
const SINCE = "2026-06-01";

// Telegram shows 20 messages per page. A weekly cron never needs more than a
// couple of pages, so this cap is only a safety net for long idle periods.
const MAX_PAGES = 3;

const USER_AGENT =
  "Mozilla/5.0 (compatible; artem-sakhniuk.github.io blog sync)";

const ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(text) {
  return text.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity.startsWith("#")) {
      const hex = entity[1] === "x" || entity[1] === "X";
      const code = parseInt(hex ? entity.slice(2) : entity.slice(1), hex ? 16 : 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    const value = ENTITIES[entity.toLowerCase()];
    return value === undefined ? match : value;
  });
}

// Turn the message text HTML into plain text: <br/> becomes a newline, links
// and other inline markup are dropped, entities are decoded.
function htmlToText(html) {
  const withoutTags = html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p\s*>/gi, "\n")
    .replace(/<[^>]+>/g, "");

  return decodeEntities(withoutTags)
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function escapeYaml(value) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

// Split the page into message blocks. Every message starts with
// class="tgme_widget_message..." data-post="<channel>/<id>", so the gap
// between two of them is one message. Service entries such as "Channel
// created" use the same marker plus a service_message class, and are skipped.
function parsePosts(html) {
  const marker = new RegExp(
    `class="(tgme_widget_message[^"]*)"[^>]*data-post="${CHANNEL_USERNAME}/(\\d+)"`,
    "g",
  );
  const marks = [];
  let match;

  while ((match = marker.exec(html)) !== null) {
    marks.push({ id: Number(match[2]), classes: match[1], start: match.index });
  }

  const posts = [];

  for (let i = 0; i < marks.length; i++) {
    if (/\bservice_message\b/.test(marks[i].classes)) continue;

    const block = html.slice(marks[i].start, marks[i + 1]?.start ?? html.length);

    const textMatch = block.match(
      /<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/,
    );
    if (!textMatch) continue;

    const dateMatch = block.match(/<time[^>]*datetime="([^"]+)"/);
    if (!dateMatch) continue;

    const text = htmlToText(textMatch[1]);
    if (!text) continue;

    posts.push({
      messageId: marks[i].id,
      text,
      date: new Date(dateMatch[1]),
    });
  }

  return posts;
}

async function fetchPage(url) {
  const response = await fetch(url, {
    headers: { "user-agent": USER_AGENT, accept: "text/html" },
  });

  if (!response.ok) {
    throw new Error(`${url}: ${response.status} ${response.statusText}`);
  }

  return response.text();
}

function toSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function renderMarkdown(post) {
  const lines = post.text.split("\n");
  const rawTitle = lines[0].trim();
  const body = lines.slice(1).join("\n").trim();

  let title = rawTitle;
  if (!body && rawTitle.length > 80) {
    title = rawTitle.slice(0, 80).trimEnd() + "...";
  }

  const slug = toSlug(title);
  if (!title || !slug) return null;

  const dateStr = post.date.toISOString().split("T")[0];
  const postBody = body || rawTitle;

  const tags = [
    ...new Set(
      (post.text.match(/#([\p{L}\p{N}_]+)/gu) || []).map((tag) =>
        tag.slice(1).toLowerCase(),
      ),
    ),
  ].sort();

  const frontmatter = `---\ntitle: "${escapeYaml(title)}"\npublishedDate: ${dateStr}\ntags: ${JSON.stringify(tags)}\ndescription: "${escapeYaml(title)}"\ndraft: false\n---\n\n${postBody}\n`;

  return { filename: `${CONTENT_DIR}/${dateStr}-${slug}.md`, frontmatter };
}

const pages = [];
let pageUrl = CHANNEL_URL;

for (let page = 0; page < MAX_PAGES; page++) {
  let html;
  try {
    html = await fetchPage(pageUrl);
  } catch (error) {
    console.error(`Telegram page fetch failed: ${error.message}`);
    process.exit(1);
  }

  const posts = parsePosts(html);
  if (posts.length === 0) break;

  pages.push(posts);

  const oldest = posts.reduce((a, b) => (a.messageId <= b.messageId ? a : b));
  const oldestDate = oldest.date.toISOString().split("T")[0];

  if (oldest.messageId <= 1 || oldestDate < SINCE) break;
  pageUrl = `${CHANNEL_URL}?before=${oldest.messageId}`;
}

const posts = pages
  .flat()
  .filter((post) => !Number.isNaN(post.date.getTime()))
  .filter((post) => post.date.toISOString().split("T")[0] >= SINCE)
  .sort((a, b) => a.date - b.date || a.messageId - b.messageId);

if (!existsSync(CONTENT_DIR)) {
  mkdirSync(CONTENT_DIR, { recursive: true });
}

let created = 0;
let skipped = 0;

for (const post of posts) {
  const rendered = renderMarkdown(post);
  if (!rendered) continue;

  if (existsSync(rendered.filename)) {
    console.log(`Skipped (already exists): ${rendered.filename}`);
    skipped++;
    continue;
  }

  writeFileSync(rendered.filename, rendered.frontmatter);
  console.log(`Created: ${rendered.filename}`);
  created++;
}

if (created === 0) {
  console.log(`No new posts found (${skipped} already in the blog).`);
} else {
  console.log(`Done: ${created} new post(s), ${skipped} already present.`);
}
