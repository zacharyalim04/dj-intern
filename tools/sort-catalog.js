#!/usr/bin/env node
// Checks data/albums.js and rewrites it sorted by genre (in DJ_GENRES order), then newest release first.
// Usage: node tools/sort-catalog.js          (check + sort)
//        node tools/sort-catalog.js --check  (check only, exit 1 on problems)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const file = path.join(__dirname, "..", "data", "albums.js");
const src = fs.readFileSync(file, "utf8");
const sandbox = { window: {} };
vm.runInNewContext(src, sandbox);
const { DJ_GENRES: genres, DJ_BINS: bins, DJ_ALBUMS: albums } = sandbox.window;

const binKeys = new Set(bins.map((b) => b.key));
const problems = [];
const ids = new Set();
for (const a of albums) {
  const tag = a.id || a.title;
  for (const f of ["id", "title", "artist", "releaseDate", "genre", "popularity", "history", "addedOn"]) {
    if (!a[f]) problems.push(`${tag}: missing ${f}`);
  }
  if (ids.has(a.id)) problems.push(`${tag}: duplicate id`);
  ids.add(a.id);
  if (!genres.includes(a.genre)) problems.push(`${tag}: unknown genre "${a.genre}"`);
  if (!binKeys.has(a.popularity)) problems.push(`${tag}: unknown popularity "${a.popularity}"`);
  if (!/^\d{4}(-\d{2}-\d{2})?$/.test(a.releaseDate)) problems.push(`${tag}: releaseDate must be YYYY-MM-DD or YYYY`);
}

const table = genres.map((g) => {
  const row = { genre: g };
  for (const b of bins) row[b.label] = albums.filter((a) => a.genre === g && a.popularity === b.key).length;
  row.total = albums.filter((a) => a.genre === g).length;
  return row;
});
console.table(table);
console.log(`Total: ${albums.length}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
if (process.argv.includes("--check")) process.exit(0);

albums.sort((a, b) =>
  genres.indexOf(a.genre) - genres.indexOf(b.genre) || b.releaseDate.localeCompare(a.releaseDate)
);
const start = src.indexOf("window.DJ_ALBUMS");
fs.writeFileSync(file, src.slice(0, start) + "window.DJ_ALBUMS = " + JSON.stringify(albums, null, 2) + ";\n");
console.log(`Sorted ${albums.length} albums.`);
