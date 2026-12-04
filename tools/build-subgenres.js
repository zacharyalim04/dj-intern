// Tags every album with up to 4 subgenres, from its artist's MusicBrainz tags (tools/artist-tags.json)
// plus style words in its history text. Writes data/subgenres.js for the app.
// usage: node tools/build-subgenres.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
eval(fs.readFileSync(path.join(root, "data/albums.js"), "utf8"));
const taxonomy = require("./subgenres-taxonomy.js");
const tags = JSON.parse(fs.readFileSync(path.join(__dirname, "artist-tags.json"), "utf8"));

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
// Words too common in ordinary sentences to count as a style when they appear in a history.
const RISKY = new Set(["house", "soul", "funk", "trap", "drill", "electro", "noise", "bass", "folk", "dub", "swing", "standards", "industrial",
  "dance", "club", "pop", "rock", "latin", "world", "progressive", "psychedelic", "acoustic", "blues", "hardcore", "garage", "chill", "sleep",
  "church", "christian", "cool", "death", "beats", "rave", "western", "banjo", "mexican", "cuban", "korean", "japanese", "brazilian", "brazil",
  "tropical", "festival", "minimal", "modal", "fusion", "doom", "stoner", "sludge", "glam", "goth", "gothic", "lounge", "breaks", "boogie",
  "emo", "punk", "jungle", "liquid", "global", "sad", "diy", "fusion", "vocalist", "bop", "r&b", "rnb", "80s", "oldies", "lyrical", "jazz"]);

const tagToSub = new Map(); // normalized MB tag -> subgenre index
const textRes = [];         // [regex, subgenre index]
taxonomy.forEach(([name, parent, mbTags, words], i) => {
  for (const t of mbTags) if (!tagToSub.has(norm(t))) tagToSub.set(norm(t), i);
  const phrases = new Set([name.toLowerCase(), ...mbTags, ...words].filter((w) => !RISKY.has(w.toLowerCase()) && w.length >= 4));
  for (const p of phrases) {
    const esc = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/[- ]/g, "[- ]?");
    textRes.push([new RegExp("(^|[^\\p{L}])" + esc + "($|[^\\p{L}])", "iu"), i]);
  }
});

const splitArtists = (n) => n.split(/\s+(?:&|and|with|x|feat\.?|featuring)\s+|,\s*/i).filter(Boolean);
const albumSubs = {};
const counts = taxonomy.map(() => 0);
let tagged = 0;
for (const al of window.DJ_ALBUMS) {
  const score = new Map();
  const add = (i, w) => score.set(i, (score.get(i) || 0) + w);
  let list = tags[al.artist];
  if (!list) for (const part of splitArtists(al.artist)) if (tags[part]) { list = tags[part]; break; }
  if (list) {
    const max = Math.max(1, ...list.map((t) => (Array.isArray(t) ? t[1] : 0)));
    const seen = new Set();
    for (const t of list) {
      const [name, n] = Array.isArray(t) ? t : [t, 0];
      const i = tagToSub.get(norm(name));
      if (i == null || seen.has(name)) continue;
      seen.add(name);
      add(i, n > 0 ? 0.55 + 0.45 * (n / max) : 0.3);
    }
  }
  const text = al.history || "";
  const hit = new Set();
  for (const [re, i] of textRes) if (!hit.has(i) && re.test(text)) { hit.add(i); add(i, 0.7); }
  // Light nudge toward subgenres of the album's own genre, so a rock band's "pop" tag doesn't outrank its rock styles.
  for (const [i, s] of score) if (taxonomy[i][1] === al.genre) score.set(i, s + 0.15);
  const ranked = [...score].filter(([, s]) => s >= 0.6).sort((a, b) => b[1] - a[1]);
  const top = ranked.length ? ranked[0][1] : 0;
  const picked = ranked.filter(([, s]) => s >= top * 0.5).slice(0, 4).map(([i]) => i);
  if (picked.length) { albumSubs[al.id] = picked; tagged++; picked.forEach((i) => counts[i]++); }
}

const out = {
  subgenres: taxonomy.map(([name, parent, mbTags, words]) => ({ name, parent, alias: [...new Set([...words, ...mbTags].map((w) => w.toLowerCase()))] })),
  albums: albumSubs
};
fs.writeFileSync(path.join(root, "data/subgenres.js"),
  "// Subgenres: built by tools/build-subgenres.js from MusicBrainz artist tags and album histories. Do not edit by hand.\n" +
  "window.DJ_SUBGENRES = " + JSON.stringify(out.subgenres) + ";\n" +
  "window.DJ_ALBUM_SUBS = " + JSON.stringify(out.albums) + ";\n");
console.log(`Tagged ${tagged} of ${window.DJ_ALBUMS.length} albums.`);
console.log(taxonomy.map((t, i) => `${t[0]}: ${counts[i]}`).join(" | "));
