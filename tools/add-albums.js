#!/usr/bin/env node
// Merges compact album batches into data/albums.js, skipping duplicates, then validates and sorts.
// Usage: node tools/add-albums.js batch1.json [batch2.json ...]
// Batch format: { "genre": "Rock", "albums": [ ["Title", "Artist", "YYYY-MM-DD" or "YYYY", "popularityKey", "history"], ... ] }
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const file = path.join(__dirname, "..", "data", "albums.js");
const src = fs.readFileSync(file, "utf8");
const sandbox = { window: {} };
vm.runInNewContext(src, sandbox);
const albums = sandbox.window.DJ_ALBUMS;

const slug = (s) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const key = (title, artist) => slug(artist) + "|" + slug(title);

const ids = new Set(albums.map((a) => a.id));
const keys = new Set(albums.map((a) => key(a.title, a.artist)));
const today = new Date().toISOString().slice(0, 10);
let added = 0;
const skipped = [];

for (const batchFile of process.argv.slice(2)) {
  const batch = JSON.parse(fs.readFileSync(batchFile, "utf8"));
  for (const row of batch.albums) {
    const [title, artist, releaseDate, popularity, history] = row;
    if (keys.has(key(title, artist))) { skipped.push(`${title} – ${artist}`); continue; }
    let id = slug(artist + " " + title).slice(0, 80);
    while (ids.has(id)) id += "-x";
    albums.push({ id, title, artist, releaseDate, genre: batch.genre, popularity, addedOn: today, history });
    ids.add(id);
    keys.add(key(title, artist));
    added++;
  }
}

const start = src.indexOf("window.DJ_ALBUMS");
fs.writeFileSync(file, src.slice(0, start) + "window.DJ_ALBUMS = " + JSON.stringify(albums, null, 2) + ";\n");
console.log(`Added ${added}. Skipped ${skipped.length} duplicates${skipped.length ? ": " + skipped.join("; ") : ""}.`);
execFileSync("node", [path.join(__dirname, "sort-catalog.js")], { stdio: "inherit" });
