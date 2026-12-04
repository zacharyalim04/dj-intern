// DJ INTERN taste engine: reads Spotify Wrapped screenshots (as OCR text) or a
// Spotify data export, builds a taste profile, and scores catalog albums.
// Everything runs in the browser; nothing is uploaded anywhere.
window.DJTaste = (function () {
  "use strict";

  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/&/g, "and").replace(/^the\s+/, "").replace(/[^a-z0-9]/g, "");

  // Spotify names thousands of micro-genres ("bedroom pop", "pop rap", "uk garage").
  // Map their words onto the app's ten genres. Earlier rules win, so the specific ones come first.
  const GENRE_RULES = [
    ["Latin", ["latin", "reggaeton", "urbano", "corrido", "regional mexican", "banda", "norteno", "mariachi", "bachata", "salsa", "cumbia", "dembow", "trap latino", "mpb", "samba", "bossa", "sertanejo", "funk carioca", "tango", "rock en espanol", "flamenco", "tropical", "brazilian", "mexican", "colombian", "puerto"]],
    ["Metal", ["metal", "deathcore", "metalcore", "djent", "grindcore", "doom", "sludge", "thrash", "metallic hardcore", "screamo", "nu metal"]],
    ["Hip-Hop", ["hip hop", "hip-hop", "rap", "trap", "drill", "grime", "boom bap", "crunk", "phonk", "plugg", "jersey club"]],
    ["R&B / Soul", ["r&b", "rnb", "soul", "funk", "motown", "neo soul", "quiet storm", "new jack", "gospel", "afrobeats", "alte"]],
    ["Jazz", ["jazz", "bebop", "swing", "big band", "bossa nova", "fusion", "vocal jazz", "lounge"]],
    ["Electronic", ["electronic", "edm", "house", "techno", "dubstep", "drum and bass", "dnb", "trance", "ambient", "idm", "electro", "uk garage", "speed garage", "breakbeat", "hyperpop", "synthwave", "downtempo", "trip hop", "dance", "big room", "future bass", "lo-fi beats", "lofi"]],
    ["Country / Folk", ["country", "folk", "americana", "bluegrass", "singer-songwriter", "outlaw", "red dirt", "honky", "cowboy", "stomp and holler"]],
    ["Indie / Alternative", ["indie", "alternative", "alt ", "shoegaze", "dream pop", "bedroom", "emo", "lo-fi", "slowcore", "art pop", "chamber pop", "post-punk", "midwest", "new wave", "britpop", "jangle", "sadcore", "permanent wave"]],
    ["Rock", ["rock", "punk", "grunge", "garage", "psych", "classic rock", "blues", "surf"]],
    ["Pop", ["pop", "k-pop", "kpop", "j-pop", "boy band", "girl group", "teen", "dance pop", "show tunes", "singer"]]
  ];
  function mapGenre(text) {
    const t = " " + String(text || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") + " ";
    for (const [genre, words] of GENRE_RULES) if (words.some((w) => t.includes(w))) return genre;
    return null;
  }

  // Small edit distance, used to repair OCR mistakes against known artist names.
  function editDistance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let best = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        best = Math.min(best, cur[j]);
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }

  function makeArtistIndex(catalog) {
    const byKey = new Map();
    for (const a of catalog) {
      for (const name of splitArtists(a.artist)) {
        const k = norm(name);
        if (k.length >= 2 && !byKey.has(k)) byKey.set(k, name);
      }
    }
    return byKey;
  }
  // "Freddie Gibbs & Madlib" counts for both artists; "Simon & Garfunkel" stays whole too.
  function splitArtists(name) {
    const parts = String(name).split(/\s+(?:&|and|x|with|feat\.?|featuring)\s+|,\s+/i).map((s) => s.trim()).filter(Boolean);
    return parts.length > 1 ? [name, ...parts] : [name];
  }
  function resolveArtist(raw, index) {
    const k = norm(raw);
    if (!k) return null;
    if (index.has(k)) return index.get(k);
    if (k.length >= 6) {
      const max = k.length >= 10 ? 2 : 1;
      for (const [key, name] of index) if (editDistance(k, key, max) <= max) return name;
    }
    return null;
  }

  // ---------- Wrapped screenshots (OCR text) ----------
  const HEAD = {
    artists: /top\s*artists?/i,
    songs: /top\s*(songs?|tracks?)/i,
    genres: /top\s*genres?/i,
    minutes: /minutes?\s*listened|listening\s*minutes|minutes/i
  };
  const NOISE = /^(spotify|wrapped|20\d\d|share|your|top|minutes|listened|the|and|you|was|were|in|of|this|year|#?\d+)$/i;

  function cleanItem(s) {
    return s.replace(/^[#\s]*\d{1,2}\s*[.):\-]?\s*/, "").replace(/[|•·©®™"“”]+/g, " ").replace(/\s{2,}/g, " ").trim();
  }

  // Wrapped summary cards put lists side by side ("Top Artists | Top Songs").
  // OCR reads straight across, so split words into columns using their positions.
  function columnize(words) {
    const ws = (words || []).filter((w) => w.text && w.text.trim() && w.bbox).map((w) => ({
      t: w.text.trim(), x0: w.bbox.x0, x1: w.bbox.x1, y: (w.bbox.y0 + w.bbox.y1) / 2, h: w.bbox.y1 - w.bbox.y0
    }));
    if (!ws.length) return "";
    const rows = [];
    for (const w of ws.sort((a, b) => a.y - b.y)) {
      const row = rows.find((r) => Math.abs(r.y - w.y) < Math.max(r.h, w.h) * 0.6);
      if (row) { row.ws.push(w); row.h = Math.max(row.h, w.h); } else rows.push({ y: w.y, h: w.h, ws: [w] });
    }
    rows.forEach((r) => r.ws.sort((a, b) => a.x0 - b.x0));
    const HEADWORD = /^(top|minutes|minutos|listened)$/i;
    let splitX = null, splitFromY = Infinity;
    const out = [], left = [], right = [];
    for (const r of rows) {
      const heads = r.ws.filter((w, i) => HEADWORD.test(w.t) && i > 0 && r.ws[i - 1].x1 < w.x0 - r.h * 1.5);
      if (heads.length) { splitX = heads[0].x0 - r.h * 0.5; splitFromY = Math.min(splitFromY, r.y); }
      const line = (arr) => arr.map((w) => w.t).join(" ");
      if (splitX != null && r.y >= splitFromY) {
        const l = r.ws.filter((w) => w.x0 < splitX), rt = r.ws.filter((w) => w.x0 >= splitX);
        if (l.length) left.push(line(l));
        if (rt.length) right.push(line(rt));
      } else out.push(line(r.ws));
    }
    // Keep each column's lines together so their headings stay with their lists.
    return [...out, "", ...left, "", ...right].join("\n");
  }

  function parseWrappedText(text, catalog) {
    const index = makeArtistIndex(catalog);
    const out = { artists: [], songs: [], genres: [], minutes: 0 };
    const lines = String(text).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    let section = null;
    let sectionCols = null; // when headings share a line, e.g. "Top Artists   Top Songs"
    let numberedSeen = false, lastItem = null, minutesNear = -9, lastGenreLine = -9;

    const pushArtist = (raw, rank) => {
      const name = resolveArtist(raw, index) || (raw.length >= 2 && raw.length <= 40 && !NOISE.test(raw) ? raw : null);
      if (name && !out.artists.some((a) => norm(a.name) === norm(name))) out.artists.push({ name, rank, inCatalog: !!resolveArtist(name, index) });
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Minutes: "54,321 minutes" or the number on the line after "Minutes Listened"
      const m = line.match(/(\d{1,3}(?:[,.\s]\d{3})+|\d{3,7})\s*(?:min|minutes)/i);
      if (m) out.minutes = Math.max(out.minutes, parseInt(m[1].replace(/\D/g, ""), 10));
      if (/minutes?\s*listened/i.test(line) && lines[i + 1]) {
        const n = lines[i + 1].match(/^(\d{1,3}(?:[,.\s]\d{3})+|\d{3,7})$/);
        if (n) out.minutes = Math.max(out.minutes, parseInt(n[1].replace(/\D/g, ""), 10));
      }

      if (/spotify|\.com|www\.|wrapped/i.test(line)) continue;
      if (/^(minutes?|listened|minutes listened)$/i.test(line)) { section = null; minutesNear = i; continue; }
      // A number on its own: the minutes figure (when near "Minutes Listened"), otherwise noise.
      // OCR often turns the comma in "48,213" into a letter, so allow a stray character or two.
      if (i - minutesNear <= 3 && (line.match(/\d/g) || []).length >= 3 && (line.match(/[a-z]/gi) || []).length <= 2) {
        out.minutes = Math.max(out.minutes, parseInt(line.replace(/\D/g, ""), 10));
        continue;
      }
      if (/^[\d,.\s]+$/.test(line)) {
        const n = parseInt(line.replace(/\D/g, ""), 10);
        if (i - minutesNear <= 3 && n >= 100) out.minutes = Math.max(out.minutes, n);
        continue;
      }

      const hasArtistsHead = HEAD.artists.test(line), hasSongsHead = HEAD.songs.test(line), hasGenreHead = HEAD.genres.test(line);
      if (hasArtistsHead || hasSongsHead || hasGenreHead) {
        sectionCols = hasArtistsHead && hasSongsHead ? ["artists", "songs"] : null;
        numberedSeen = false; lastItem = null;
        section = hasArtistsHead ? "artists" : hasSongsHead ? "songs" : "genres";
        // "Top Genre Pop" on one line
        const after = line.replace(/.*top\s*genres?\s*/i, "").trim();
        if (hasGenreHead && after) out.genres.push(after);
        continue;
      }
      if (/minutes?\s*listened/i.test(line)) { section = null; continue; }
      // Sentences ("You listened for 3,201 minutes") are never list items.
      if (/\b(listened|minutes|hours|streams|streamed)\b/i.test(line) || /\byour?\b.*\b(was|were|top|listened|played)\b/i.test(line)) continue;
      // "48,213   Bedroom Pop": the minutes and the genre side by side under their headings
      let line2 = line;
      const lead = line.match(/^(\d{1,3}(?:[,.]\d{3})+|\d{4,7})\s+(.*)$/);
      if (lead) {
        out.minutes = Math.max(out.minutes, parseInt(lead[1].replace(/\D/g, ""), 10));
        line2 = lead[2];
        if (!section) section = "genres";
      }

      // Numbered entries, possibly two columns on one line: "1 SZA 1 Saturn"
      const numbered = line2.split(/(?:^|\s)(?=#?[1-9]\d?\s*[.)]?\s+\D)/).map((s) => s.trim()).filter((s) => /^#?[1-9]\d?\s*[.)]?\s+\D/.test(s));
      if (numbered.length && section) {
        numberedSeen = true;
        numbered.forEach((seg, col) => {
          const rank = parseInt(seg.replace(/\D.*$/, "").replace("#", ""), 10) || 99;
          const item = cleanItem(seg);
          const target = sectionCols ? sectionCols[Math.min(col, 1)] : section;
          if (target === "artists") { pushArtist(item, rank); lastItem = { kind: "artists", raw: item, rank }; }
          else if (target === "songs") { if (item.length > 1) { out.songs.push(item); lastItem = { kind: "songs", raw: item }; } }
          else if (target === "genres") out.genres.push(item);
        });
        continue;
      }
      // In a numbered list, an unnumbered line is the rest of a long name ("Tyler, The" / "Creator").
      if (numberedSeen && lastItem && section === lastItem.kind && !sectionCols) {
        const joined = lastItem.raw + " " + cleanItem(line2);
        if (lastItem.kind === "artists") {
          out.artists = out.artists.filter((a) => a.name !== (resolveArtist(lastItem.raw, index) || lastItem.raw));
          pushArtist(joined, lastItem.rank);
        } else out.songs[out.songs.length - 1] = joined;
        lastItem = { ...lastItem, raw: joined };
        continue;
      }

      // Plain line inside a section (Wrapped cards often drop the numbers)
      const item = cleanItem(line2);
      if (section === "genres" && item.length <= 30) {
        // "Bedroom" / "Pop" on two lines is one genre.
        const prev = out.genres[out.genres.length - 1];
        if (prev && lastGenreLine === i - 1 && prev.split(" ").length === 1 && item.split(" ").length <= 2 && mapGenre(prev + " " + item)) {
          out.genres[out.genres.length - 1] = prev + " " + item;
        } else out.genres.push(item);
        lastGenreLine = i;
        continue;
      }
      if (section === "artists" && item.length <= 40) { pushArtist(item, out.artists.length + 1); continue; }
      if (section === "songs" && item.length <= 60) {
        // A song line often carries the artist underneath it; keep known artists too.
        const known = resolveArtist(item, index);
        if (known) pushArtist(known, 20 + out.artists.length); else out.songs.push(item);
        continue;
      }

      // Anywhere else: any line that is exactly a known artist counts (artist cards, aura cards).
      const known = item.length >= 3 && item.length <= 40 ? resolveArtist(item, index) : null;
      if (known) pushArtist(known, 30 + out.artists.length);
      else if (item.length <= 25 && /\b(pop|rock|rap|hip hop|indie|r&b|soul|jazz|country|folk|metal|house|techno|reggaeton|latin|emo|punk|edm|trap|alternative)\b/i.test(item)) out.genres.push(item);
    }
    out.genres = [...new Set(out.genres.filter((g) => mapGenre(g)).map((g) => g.replace(/[^\p{L}\p{N}&\- ]/gu, "").trim()).filter((g) => g.length >= 2))];
    return out;
  }

  // ---------- Spotify data export (JSON) ----------
  function parseSpotifyJson(files) {
    const artists = new Map(), albums = new Map();
    let ms = 0, plays = 0;
    for (const data of files) {
      if (!Array.isArray(data)) continue;
      for (const row of data) {
        const artist = row.artistName || row.master_metadata_album_artist_name;
        const played = row.msPlayed ?? row.ms_played ?? 0;
        if (!artist || !played) continue;
        plays++; ms += played;
        artists.set(artist, (artists.get(artist) || 0) + played);
        const album = row.master_metadata_album_album_name;
        if (album) {
          const key = artist + "\u0000" + album;
          albums.set(key, (albums.get(key) || 0) + played);
        }
      }
    }
    const topArtists = [...artists].sort((a, b) => b[1] - a[1]).slice(0, 40);
    const top = topArtists[0]?.[1] || 1;
    return {
      plays,
      minutes: Math.round(ms / 60000),
      artists: topArtists.map(([name, t], i) => ({ name, rank: i + 1, weight: Math.max(0.25, Math.sqrt(t / top)), minutes: Math.round(t / 60000) })),
      // Albums played for 30+ minutes: you already know these, so don't recommend them back.
      known: [...albums].filter(([, t]) => t >= 30 * 60000).map(([k]) => { const [artist, title] = k.split("\u0000"); return { artist, title }; })
    };
  }

  // ---------- Profile ----------
  function emptyRaw() { return { artists: [], genres: [], songs: [], known: [], minutes: 0, sources: [], updatedAt: null }; }

  function mergeRaw(raw, add, source) {
    const r = raw || emptyRaw();
    for (const a of add.artists || []) {
      const weight = a.weight ?? Math.max(0.35, 1 - (Math.min(a.rank || 10, 30) - 1) * 0.08);
      const existing = r.artists.find((x) => norm(x.name) === norm(a.name));
      if (existing) existing.weight = Math.max(existing.weight, weight);
      else r.artists.push({ name: a.name, weight });
    }
    for (const g of add.genres || []) if (!r.genres.some((x) => x.toLowerCase() === g.toLowerCase())) r.genres.push(g);
    for (const s of add.songs || []) if (!r.songs.includes(s)) r.songs.push(s);
    for (const k of add.known || []) if (!r.known.some((x) => norm(x.artist) === norm(k.artist) && norm(x.title) === norm(k.title))) r.known.push(k);
    if (add.minutes) r.minutes = Math.max(r.minutes || 0, add.minutes);
    if (source && !r.sources.includes(source)) r.sources.push(source);
    r.artists.sort((a, b) => b.weight - a.weight);
    r.updatedAt = new Date().toISOString();
    return r;
  }

  // "Fans also listen to": artist similarity from real listening sessions (ListenBrainz),
  // stored as DJ_SIMILAR[catalog artist] = [[similar artist, 0..1], ...]. Indexed both ways,
  // so a Wrapped artist who isn't in the catalog still leads to catalog artists their fans play.
  let simIndex = null;
  function similarIndex() {
    if (simIndex) return simIndex;
    const fwd = new Map(), rev = new Map();
    for (const [artist, list] of Object.entries(window.DJ_SIMILAR || {})) {
      const k = norm(artist);
      fwd.set(k, list);
      for (const [name, r] of list) {
        const n = norm(name);
        if (!rev.has(n)) rev.set(n, []);
        rev.get(n).push([artist, r]);
      }
    }
    return (simIndex = { fwd, rev });
  }
  // seeds: [{ name, weight }] -> Map(normalized catalog artist -> { w: 0..1, via: seed name })
  function fanMap(seeds) {
    const { fwd, rev } = similarIndex();
    const out = new Map();
    const add = (name, w, via) => {
      const k = norm(name), cur = out.get(k);
      if (!cur) out.set(k, { w, via, top: w });
      else { cur.w += w; if (w > cur.top) { cur.top = w; cur.via = via; } }
    };
    for (const sd of seeds) {
      const k = norm(sd.name);
      for (const [name, r] of fwd.get(k) || []) add(name, sd.weight * r, sd.name);
      for (const [name, r] of rev.get(k) || []) add(name, sd.weight * r * 0.9, sd.name);
    }
    // Several of your artists pointing at the same one is a stronger sign than one strong link,
    // but with diminishing returns so one superfan cluster doesn't drown everything else.
    let max = 0;
    for (const v of out.values()) { v.w = Math.sqrt(v.w); max = Math.max(max, v.w); }
    for (const v of out.values()) v.w = max ? v.w / max : 0;
    return out;
  }

  // Combine Wrapped data with what you've done in the app (likes, stars) into numbers we can score with.
  function buildProfile(raw, ctx) {
    const { catalog, bins, reviews, findAlbum } = ctx;
    const binIndex = Object.fromEntries(bins.map((b, i) => [b.key, i]));
    const index = makeArtistIndex(catalog);
    const genreW = {};
    const addG = (g, w) => { if (g) genreW[g] = (genreW[g] || 0) + w; };
    const popSamples = [], yearSamples = [];
    const artistW = new Map();   // normalized name -> weight
    const artistNames = [];      // for "mentioned in the history" links

    (raw?.genres || []).forEach((g, i) => addG(mapGenre(g), 1.6 * Math.max(0.4, 1 - i * 0.15)));

    for (const a of raw?.artists || []) {
      const k = norm(a.name);
      artistW.set(k, Math.max(artistW.get(k) || 0, a.weight));
      if (a.name.length >= 4) artistNames.push({ name: a.name, weight: a.weight });
      const theirs = catalog.filter((al) => splitArtists(al.artist).some((n) => norm(n) === k) || norm(al.artist) === k);
      const gCount = {};
      for (const al of theirs) {
        gCount[al.genre] = (gCount[al.genre] || 0) + 1;
        if (al.popularity in binIndex) popSamples.push([binIndex[al.popularity], a.weight]);
        const y = parseInt(al.releaseDate, 10);
        if (y) yearSamples.push([y, a.weight]);
      }
      for (const [g, c] of Object.entries(gCount)) addG(g, 2 * a.weight * (c / theirs.length));
      if (!theirs.length && !resolveArtist(a.name, index)) {
        const g = mapGenre(a.name); // rare, but "Latin" artists etc. sometimes carry hints
        if (g) addG(g, 0.3 * a.weight);
      }
    }

    // What you've told the app directly: likes and star ratings teach it over time.
    const liked = [], disliked = new Set();
    for (const [id, r] of Object.entries(reviews || {})) {
      const al = findAlbum(id);
      if (!al) continue;
      const feel = (r.liked ? 1.5 : 0) + (r.rating ? (r.rating - 3) * 0.75 : 0);
      if (!feel) continue;
      addG(al.genre, feel);
      if (feel > 0) {
        liked.push(al);
        if (al.popularity in binIndex) popSamples.push([binIndex[al.popularity], feel]);
        const y = parseInt(al.releaseDate, 10);
        if (y) yearSamples.push([y, feel]);
        const k = norm(al.artist);
        artistW.set(k, Math.max(artistW.get(k) || 0, 0.5));
      } else {
        disliked.add(norm(al.artist));
      }
    }

    const seeds = [...(raw?.artists || []).map((a) => ({ name: a.name, weight: a.weight })),
      ...liked.map((al) => ({ name: al.artist, weight: 0.7 }))];
    const fans = fanMap(seeds);

    const wavg = (xs) => { const w = xs.reduce((s, [, w]) => s + w, 0); return w ? xs.reduce((s, [x, w]) => s + x * w, 0) / w : null; };
    const maxG = Math.max(0, ...Object.values(genreW));
    const genreNorm = {};
    for (const [g, w] of Object.entries(genreW)) genreNorm[g] = maxG > 0 ? Math.max(-1, w / maxG) : 0;

    return {
      genreW: genreNorm,
      popTarget: wavg(popSamples),
      yearTarget: wavg(yearSamples),
      artistW,
      fans,
      artistNames: artistNames.slice(0, 40),
      known: new Set((raw?.known || []).map((k) => norm(k.artist) + "|" + norm(k.title))),
      disliked,
      likedCount: liked.length,
      matched: (raw?.artists || []).filter((a) => resolveArtist(a.name, index)).length,
      binIndex
    };
  }

  const nameRegex = new Map();
  function mentions(history, name) {
    let re = nameRegex.get(name);
    if (!re) {
      re = new RegExp("(^|[^\\p{L}])" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^\\p{L}])", "iu");
      nameRegex.set(name, re);
    }
    return re.test(history);
  }

  // Score one album for this listener. Higher is better; reasons explain the pick.
  function score(album, p, ctx) {
    let s = 0;
    const why = [];
    const g = p.genreW[album.genre] || 0;
    s += g * 3;
    if (g >= 0.6) why.push(`you love ${album.genre}`);

    const artists = splitArtists(album.artist).map(norm);
    const aw = Math.max(0, ...artists.map((k) => p.artistW.get(k) || 0));
    const idx = p.binIndex[album.popularity];
    if (aw > 0) {
      // From an artist you already play: best as a deeper cut you may have missed.
      // Their huge albums you've almost certainly heard, so lean toward the ones you may have missed.
      const deep = idx != null && idx <= 2;
      if (deep) { s += aw * 3; why.push(`a deeper cut from ${album.artist}, one of your top artists`); }
      else if (idx === 3) { s += aw * 1; why.push(`more from ${album.artist}, one of your top artists`); }
      else s -= aw * 0.8;
    } else {
      // Fans of artists you play also play this one: the strongest outside signal we have.
      const fan = Math.max(0, ...artists.map((k) => p.fans?.get(k)?.w || 0));
      if (fan > 0.05) {
        s += fan * 4.5;
        const via = artists.map((k) => p.fans.get(k)).filter(Boolean).sort((a, b) => b.w - a.w)[0].via;
        if (fan > 0.25) why.push(`fans of ${via} also play ${album.artist}`);
      }
      // Connected through its story: produced by, featuring, or inspired by someone you love.
      const linked = p.artistNames.find((a) => mentions(album.history || "", a.name));
      if (linked && !why.length) { s += 2.2 * Math.max(0.6, linked.weight); why.push(`its story connects to ${linked.name}`); }
    }

    if (p.popTarget != null && idx != null) {
      const d = Math.abs(idx - p.popTarget);
      s += (1 - d / 3) * 1.2;
      if (d < 0.75 && why.length < 2) why.push("right in your popularity sweet spot");
    }
    const y = parseInt(album.releaseDate, 10);
    if (p.yearTarget != null && y) {
      const d = Math.abs(y - p.yearTarget);
      s += (1 - Math.min(d, 40) / 20) * 0.8;
      if (d <= 6 && why.length < 2) why.push(`from the ${Math.floor(y / 10) * 10}s, your era`);
    }

    if (artists.some((k) => p.disliked.has(k))) { s -= 3; }
    if (p.known.has(norm(album.artist) + "|" + norm(album.title))) { s -= 6; why.unshift("you already play this a lot"); }
    if (ctx.shown.has(album.id)) s -= 2.5;
    if (ctx.rated.has(album.id)) s -= 6;
    return { score: s, why: why.slice(0, 3) };
  }

  function rank(pool, p, ctx) {
    return pool.map((album) => ({ album, ...score(album, p, ctx) })).sort((a, b) => b.score - a.score);
  }

  // Pick near the top, with a little randomness so "New recommendation" keeps surprising you.
  function pickWeighted(ranked, topN = 12) {
    // One album per artist in the running, so a single favorite can't crowd out every other pick.
    const seen = new Set(), top = [];
    for (const r of ranked) {
      const k = norm(r.album.artist);
      if (seen.has(k)) continue;
      seen.add(k); top.push(r);
      if (top.length >= topN) break;
    }
    if (!top.length) return null;
    const min = top[top.length - 1].score;
    const weights = top.map((r) => Math.pow(r.score - min + 0.5, 2));
    let x = Math.random() * weights.reduce((a, b) => a + b, 0);
    for (let i = 0; i < top.length; i++) { x -= weights[i]; if (x <= 0) return top[i]; }
    return top[0];
  }

  return { norm, mapGenre, columnize, parseWrappedText, parseSpotifyJson, emptyRaw, mergeRaw, buildProfile, score, rank, pickWeighted, splitArtists };
})();
