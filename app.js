// DJ INTERN — all state lives in the browser's localStorage.
(function () {
  "use strict";

  const ANY = "any";
  const NEW_RELEASE_DAYS = 60;
  const KEYS = {
    reviews: "djintern.reviews",   // { albumId: { rating, notes, liked, likedAt, updatedAt } }
    current: "djintern.current",   // { "genre|popularity": albumId }
    history: "djintern.history",   // [ { albumId, at, genre, popularity } ]
    extra:   "djintern.extra",     // albums found through web search: { id: album }
    filters: "djintern.filters",   // { genre, popularity }
    covers:  "djintern.covers",    // { albumId: url | "" }
    taste:   "djintern.taste",     // Spotify Wrapped / export data: { artists, genres, songs, known, minutes, sources }
    tasteOn: "djintern.tasteOn",   // use the taste profile on the dashboard
    boards:  "djintern.boards"     // [ { id, name, albums: [albumId, newest first], createdAt } ]
  };

  const load = (k, fallback) => {
    try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; }
  };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  const state = {
    reviews: load(KEYS.reviews, {}),
    current: load(KEYS.current, {}),
    history: load(KEYS.history, []),
    extra: load(KEYS.extra, {}),
    filters: { genre: ANY, sub: ANY, popularity: ANY, ...load(KEYS.filters, {}) },
    covers: load(KEYS.covers, {}),
    taste: load(KEYS.taste, null),
    tasteOn: load(KEYS.tasteOn, true),
    boards: load(KEYS.boards, [])
  };

  const catalog = window.DJ_ALBUMS || [];
  const bins = window.DJ_BINS || [];
  const genres = window.DJ_GENRES || [];
  const SUBS = window.DJ_SUBGENRES || [];
  const ALBUM_SUBS = window.DJ_ALBUM_SUBS || {};
  const subsOf = (a) => (ALBUM_SUBS[a.id] || []).map((i) => SUBS[i].name);

  const $ = (sel) => document.querySelector(sel);
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    for (const c of children) if (c != null) node.append(c);
    return node;
  };

  const findAlbum = (id) => catalog.find((a) => a.id === id) || state.extra[id];
  const binFor = (key) => bins.find((b) => b.key === key);
  const year = (a) => (a.releaseDate || "").slice(0, 4);
  const isNew = (a) => {
    if (!a.releaseDate) return false;
    const days = (Date.now() - new Date(a.releaseDate).getTime()) / 86400000;
    return days >= 0 && days <= NEW_RELEASE_DAYS;
  };
  const fmtDate = (iso) => new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  const starText = (n) => (n ? "★".repeat(n) + "☆".repeat(5 - n) : "Not rated");

  // ---------- Tabs ----------
  document.querySelectorAll(".tab").forEach((btn) =>
    btn.addEventListener("click", () => showTab(btn.dataset.tab))
  );
  function showTab(name) {
    document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
    document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === name));
    if (name === "diary") renderDiary();
    if (name === "history") renderHistory();
    if (name === "wrapped") renderWrapped();
  }

  // ---------- Cover art (iTunes Search, cached) ----------
  const coverJobs = new Map();
  function coverUrl(album) {
    const cached = state.covers[album.id];
    if (cached !== undefined) return Promise.resolve(cached);
    if (coverJobs.has(album.id)) return coverJobs.get(album.id);
    const job = (async () => {
      try {
        const term = encodeURIComponent(`${album.artist} ${album.title}`);
        const res = await fetch(`https://itunes.apple.com/search?term=${term}&entity=album&limit=1`);
        const data = await res.json();
        const url = data.results?.[0]?.artworkUrl100?.replace("100x100", "600x600") || "";
        state.covers[album.id] = url;
        save(KEYS.covers, state.covers);
        return url;
      } catch { return ""; } // offline or blocked: keep the placeholder (and try again next visit)
    })();
    coverJobs.set(album.id, job);
    return job;
  }
  async function loadCover(album, holder) {
    const url = await coverUrl(album);
    if (url) setCover(holder, url);
  }
  function setCover(holder, url) {
    const img = el("img", { class: "cover", src: url, alt: "" });
    img.addEventListener("error", () => img.replaceWith(holder));
    holder.replaceWith(img);
  }

  // ---------- Album card ----------
  function renderAlbumCard(album, target) {
    target.innerHTML = "";
    if (!album) return;

    const review = state.reviews[album.id] || { rating: 0, notes: "", liked: false };
    const bin = binFor(album.popularity);

    const placeholder = el("div", { class: "cover" }, album.title.charAt(0).toUpperCase());
    const sleeve = el("div", { class: "sleeve" }, el("div", { class: "vinyl", "aria-hidden": "true" }), placeholder);
    const chips = el("div", { class: "chips" },
      el("span", { class: "chip" }, album.genre || "Uncategorized"),
      el("span", { class: "chip", title: bin ? bin.range : "" }, bin ? `${bin.label} · ${bin.range}` : "Popularity unknown"),
      year(album) ? el("span", { class: "chip" }, year(album)) : null,
      isNew(album) ? el("span", { class: "chip new" }, "New release") : null
    );
    const subChips = subsOf(album);
    const subRow = subChips.length ? el("div", { class: "sub-chips" }, ...subChips.map((n) =>
      el("button", { type: "button", class: "sub-chip", title: `More ${n}`, onclick: () => runSearch(n) }, "#" + n.toLowerCase().replace(/[^a-z0-9]+/g, "")))) : null;

    const stars = el("div", { class: "stars", role: "radiogroup", "aria-label": "Star rating" });
    const drawStars = () => {
      stars.innerHTML = "";
      for (let i = 1; i <= 5; i++) {
        stars.append(el("button", {
          class: "star" + (i <= review.rating ? " on" : ""),
          type: "button",
          "aria-label": `${i} star${i > 1 ? "s" : ""}`,
          onclick: () => {
            review.rating = review.rating === i ? 0 : i; // click the same star again to clear
            saveReview(album, review);
            drawStars();
            if (review.rating) stars.children[review.rating - 1].classList.add("pop");
            if (review.rating >= 4) dogSay(pick(["noted. more like this coming up 📝", "ooh a " + review.rating + " ⭐ — learning that"]));
            else if (review.rating && review.rating <= 2) dogSay("got it, less of that 🙅");
          }
        }, "★"));
      }
    };
    drawStars();

    const notes = el("textarea", { placeholder: "Your notes on this album…" });
    notes.value = review.notes || "";
    notes.addEventListener("input", () => { review.notes = notes.value; saveReview(album, review); });

    const likeBox = el("input", { type: "checkbox" });
    likeBox.checked = !!review.liked;
    likeBox.addEventListener("change", () => {
      review.liked = likeBox.checked;
      review.likedAt = review.liked ? new Date().toISOString() : null;
      saveReview(album, review);
      if (review.liked) { burst(likeLabel); dogSay(pick(["ok this one slaps 🐾", "saving that to the diary 📓", "great taste honestly", "told u 😌"])); }
    });
    const likeLabel = el("label", { class: "like" }, likeBox, el("span", { class: "heart", "aria-hidden": "true" }, "♥"), "Like");
    const saveBtn = el("button", { type: "button", class: "save-btn", "aria-expanded": "false" });
    const picker = el("div", { class: "board-picker", hidden: "" });
    const drawSave = () => {
      const n = state.boards.filter((b) => b.albums.includes(album.id)).length;
      saveBtn.textContent = n ? `📌 Saved to ${n} board${n > 1 ? "s" : ""}` : "📌 Save to board";
      saveBtn.classList.toggle("saved", n > 0);
    };
    saveBtn.addEventListener("click", () => {
      picker.hidden = !picker.hidden;
      saveBtn.setAttribute("aria-expanded", String(!picker.hidden));
      if (!picker.hidden) drawPicker(album, picker, drawSave, saveBtn);
    });
    drawSave();

    target.append(el("article", { class: "card drop" },
      el("div", { class: "card-top" },
        sleeve,
        el("div", {},
          el("h3", {}, album.title),
          el("p", { class: "artist" }, album.artist),
          chips,
          subRow
        )
      ),
      el("p", { class: "history-text" }, album.history || "No history found yet."),
      album.source ? el("p", { class: "source" }, `Source: ${album.source}`) : null,
      el("div", { class: "review" },
        stars,
        notes,
        el("div", { class: "review-actions" }, likeLabel, saveBtn),
        picker
      )
    ));

    loadCover(album, placeholder);
  }

  // A little burst of hearts and notes when you like an album.
  function burst(anchor) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = anchor.getBoundingClientRect();
    const bits = ["♥", "●", "♪", "●", "♫", "♥"]; // hearts, notes and Dalmatian spots
    for (let i = 0; i < 14; i++) {
      const b = el("span", { class: "burst" }, bits[i % bits.length]);
      const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
      const dist = 50 + Math.random() * 50;
      b.style.left = `${r.left + 14}px`;
      b.style.top = `${r.top + r.height / 2}px`;
      b.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      b.style.setProperty("--dy", `${Math.sin(angle) * dist - 30}px`);
      document.body.append(b);
      b.addEventListener("animationend", () => b.remove());
    }
  }

  function saveReview(album, review) {
    review.updatedAt = new Date().toISOString();
    state.reviews[album.id] = review;
    save(KEYS.reviews, state.reviews);
    syncToggle(); // likes and stars count as taste too
    // Albums found on the web aren't in the catalog: keep a copy so the diary can show them.
    if (!catalog.some((a) => a.id === album.id)) {
      state.extra[album.id] = album;
      save(KEYS.extra, state.extra);
    }
  }

  // ---------- Dashboard ----------
  const genreSelect = $("#genre-select");
  const popSelect = $("#pop-select");
  const subSelect = $("#sub-select");

  genreSelect.append(el("option", { value: ANY }, "Any genre"));
  genres.forEach((g) => genreSelect.append(el("option", { value: g }, g)));
  popSelect.append(el("option", { value: ANY }, "Any popularity"));
  bins.forEach((b) => popSelect.append(el("option", { value: b.key }, `${b.label} (${b.range})`)));

  genreSelect.value = state.filters.genre;
  popSelect.value = state.filters.popularity;
  if (!genreSelect.value) genreSelect.value = ANY;
  if (!popSelect.value) popSelect.value = ANY;

  // Subgenres on offer follow the genre: only ones with a few albums in it, biggest first.
  function fillSubs(keep) {
    const counts = new Map();
    for (const a of catalog) {
      if (genreSelect.value !== ANY && a.genre !== genreSelect.value) continue;
      for (const n of subsOf(a)) counts.set(n, (counts.get(n) || 0) + 1);
    }
    subSelect.innerHTML = "";
    subSelect.append(el("option", { value: ANY }, "Any subgenre"));
    [...counts].filter(([, c]) => c >= 2).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .forEach(([n, c]) => subSelect.append(el("option", { value: n }, `${n} (${c})`)));
    subSelect.value = keep && counts.get(keep) >= 2 ? keep : ANY;
  }
  fillSubs(state.filters.sub);

  const filterKey = () => `${genreSelect.value}|${subSelect.value}|${popSelect.value}`;

  function candidates() {
    return catalog.filter((a) =>
      (genreSelect.value === ANY || a.genre === genreSelect.value) &&
      (subSelect.value === ANY || subsOf(a).includes(subSelect.value)) &&
      (popSelect.value === ANY || a.popularity === popSelect.value)
    );
  }

  function pickNew() {
    const pool = candidates();
    if (!pool.length) return null;
    const currentId = state.current[filterKey()];
    const shown = new Set(state.history.map((h) => h.albumId));
    let choices = pool.filter((a) => !shown.has(a.id) && a.id !== currentId); // never shown before
    if (!choices.length) choices = pool.filter((a) => a.id !== currentId);    // anything but the current one
    if (!choices.length) return currentId ? null : pool[0];                   // nothing else to offer
    if (tasteActive()) {
      const picked = Taste.pickWeighted(Taste.rank(choices, profile(), tasteCtx()));
      if (picked) return picked.album;
    }
    return choices[Math.floor(Math.random() * choices.length)];
  }

  function showRecommendation(forceNew) {
    state.filters = { genre: genreSelect.value, sub: subSelect.value, popularity: popSelect.value };
    save(KEYS.filters, state.filters);

    const key = filterKey();
    const note = $("#rec-note");
    note.textContent = "";
    let album = forceNew ? null : findAlbum(state.current[key]);
    if (!album) {
      album = pickNew();
      if (!album && forceNew && findAlbum(state.current[key])) {
        // Every album matching these filters is already showing: keep it and say so.
        album = findAlbum(state.current[key]);
        note.textContent = "That's the only album for these filters so far. More are on the way, or try another genre, subgenre or popularity level.";
        renderWeekly();
        renderAlbumCard(album, $("#rec-card"));
        return;
      }
      if (album) {
        state.current[key] = album.id;
        state.history.unshift({
          albumId: album.id,
          at: new Date().toISOString(),
          genre: genreSelect.value,
          sub: subSelect.value,
          popularity: popSelect.value
        });
        save(KEYS.current, state.current);
        save(KEYS.history, state.history);
      }
    }

    renderWeekly();
    showWhy(album);
    const target = $("#rec-card");
    if (!album) {
      target.innerHTML = "";
      target.append(el("p", { class: "empty" }, "No albums match these filters yet. Try another genre, subgenre or popularity level."));
      return;
    }
    renderAlbumCard(album, target);
  }

  genreSelect.addEventListener("change", () => { fillSubs(subSelect.value); showRecommendation(false); });
  subSelect.addEventListener("change", () => showRecommendation(false));
  popSelect.addEventListener("change", () => showRecommendation(false));
  $("#new-rec").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    btn.classList.remove("spinning"); void btn.offsetWidth; btn.classList.add("spinning");
    showRecommendation(true);
    dogFlip();
    const title = $("#rec-card h3")?.textContent;
    if (title) dogSay(pick([`now spinning: ${title} 💿`, `trust me on ${title}`, `ok put this on: ${title}`, `${title}. u can thank me later`]));
  });

  // ---------- Search ----------
  $("#search-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = $("#search-input").value.trim();
    const results = $("#search-results");
    $("#search-card").innerHTML = "";
    results.innerHTML = "";
    if (!q) return;

    const needle = q.toLowerCase();
    const local = [...catalog, ...Object.values(state.extra)].filter((a) =>
      `${a.title} ${a.artist}`.toLowerCase().includes(needle)
    );
    const vibe = interpretQuery(q);
    const strongVibe = vibe && (vibe.score >= 80 || (!local.length && vibe.score >= 45));

    const exactVibe = strongVibe && vibe.score >= 95;
    if (exactVibe) renderVibe(vibe, results);
    if (local.length) {
      const list = el("div", { class: "list" });
      local.forEach((a) => list.append(resultRow(a)));
      if (strongVibe) results.append(el("h3", { class: "result-head" }, exactVibe ? "Titles and artists that match" : "Albums and artists"));
      results.append(list);
      if (local.length === 1 && !strongVibe) renderAlbumCard(local[0], $("#search-card"));
    }
    if (strongVibe && !exactVibe) renderVibe(vibe, results);
    if (strongVibe || local.length) return;

    // Not in the catalog: look it up on Wikipedia.
    results.append(el("p", { class: "empty" }, "Not in the DJ INTERN catalog yet. Searching the web…"));
    try {
      const web = await searchWikipedia(q);
      results.innerHTML = "";
      if (!web.length) {
        results.append(el("p", { class: "empty" }, "No albums found. Try the album title and artist together."));
        return;
      }
      const webList = el("div", { class: "list" });
      web.forEach((r) => webList.append(el("div", {
        class: "row",
        onclick: async () => renderAlbumCard(await wikipediaAlbum(r.title), $("#search-card"))
      },
        el("div", { class: "row-title" }, r.title),
        el("div", { class: "row-sub" }, "From Wikipedia")
      )));
      results.append(webList);
    } catch {
      results.innerHTML = "";
      results.append(el("p", { class: "empty" }, "Couldn't reach the web search right now."));
    }
  });

  // ---------- Understanding typed genres ("90s shoegaze", "underground boom bap", "rnb") ----------
  const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
  const squash = (s) => fold(s).replace(/ /g, "");
  const GENRE_WORDS = {
    "Rock": ["rock", "rock music", "guitar music", "classic", "rock and roll"],
    "Pop": ["pop", "pop music", "top 40", "mainstream pop", "chart"],
    "Hip-Hop": ["hip hop", "hiphop", "rap", "rap music", "hip-hop", "rapper", "bars"],
    "R&B / Soul": ["r&b", "rnb", "r and b", "rhythm and blues", "soul", "soul music", "rb"],
    "Jazz": ["jazz", "jazz music", "jazzy"],
    "Electronic": ["electronic", "edm", "electronica", "dance music", "dance", "techno house", "club music", "electro"],
    "Indie / Alternative": ["indie", "alternative", "alt", "indie alternative"],
    "Country / Folk": ["country", "folk", "country folk", "americana", "country music", "folk music", "cowboy"],
    "Metal": ["metal", "heavy", "heavy music", "metalhead"],
    "Latin": ["latin", "latino", "latina", "spanish", "espanol", "musica latina", "latin music"]
  };
  const MATCHERS = [
    ...SUBS.map((sg) => ({ kind: "sub", name: sg.name, parent: sg.parent, keys: [sg.name, ...sg.alias] })),
    ...genres.map((g) => ({ kind: "genre", name: g, parent: g, keys: [g, ...(GENRE_WORDS[g] || [])] }))
  ].map((m) => ({ ...m, keys: [...new Set(m.keys.map(fold).filter(Boolean))] }));
  function editDistance(a, b) {
    if (Math.abs(a.length - b.length) > 3) return 99;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function keyScore(text, key) {
    const t = text, k = key, ts = t.replace(/ /g, ""), ks = k.replace(/ /g, "");
    if (!ts || !ks) return 0;
    if (t === k || ts === ks) return 100;
    if (k.length >= 3 && (" " + t + " ").includes(" " + k + " ")) return 70 + Math.min(k.length, 20);
    if (ts.length >= 4 && ks.startsWith(ts)) return 62 + Math.min(ts.length, 10);
    if (ks.length >= 4 && ts.includes(ks)) return 60 + Math.min(ks.length, 15);
    const d = editDistance(ts, ks);
    const allowed = ks.length >= 9 ? 3 : ks.length >= 6 ? 2 : ks.length >= 4 ? 1 : 0;
    if (d <= allowed) return 78 - d * 9;
    const tw = new Set(t.split(" ")), kw = k.split(" ");
    const shared = kw.filter((w) => w.length > 2 && tw.has(w)).length;
    return shared ? 40 * shared / Math.max(kw.length, tw.size) : 0;
  }
  function interpretQuery(raw) {
    let text = " " + fold(raw) + " ";
    let decade = null, pops = null;
    const dm = text.match(/ (?:(19|20)(\d)0s|(\d)0s|(19|20)(\d)0) /);
    if (dm) {
      decade = dm[1] ? +(dm[1] + dm[2] + "0") : dm[3] ? +((+dm[3] <= 2 ? "20" : "19") + dm[3] + "0") : +(dm[4] + dm[5] + "0");
      text = text.replace(dm[0], " ");
    }
    const POP_WORDS = [
      [/ (underground|obscure|hidden gems?|deep cuts?|niche|unknown|lesser known|small artists?) /, ["underground", "rising"]],
      [/ (popular|mainstream|hits|biggest|famous|essential|classics?) /, ["hit", "mega", "legendary"]],
      [/ (cult|cult classics?) /, ["cult"]]
    ];
    for (const [re, keys] of POP_WORDS) if (re.test(text)) { pops = keys; text = text.replace(re, " "); break; }
    text = text.replace(/ (music|albums?|songs?|records?|vibes?|stuff|some|give me|recommend|like|best|good|type|kind of|sound|genre) /g, " ")
      .replace(/ (music|albums?|songs?|vibes?|the) /g, " ").replace(/\s+/g, " ").trim();
    if (!text) return decade || pops ? { kind: "any", name: "Everything", parent: null, score: 90, decade, pops, alts: [] } : null;
    const scored = MATCHERS.map((m) => ({ m, s: Math.max(...m.keys.map((k) => keyScore(text, k))) + (m.kind === "genre" ? 2 : 1) }))
      .filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
    if (!scored.length) return null;
    const best = scored[0];
    const alts = scored.slice(1).filter((x) => x.s >= Math.max(40, best.s - 25)).slice(0, 4).map((x) => x.m);
    return { ...best.m, score: best.s, decade, pops, alts, text };
  }
  function vibeAlbums(v) {
    return catalog.filter((a) =>
      (v.kind === "any" || (v.kind === "genre" ? a.genre === v.name : subsOf(a).includes(v.name))) &&
      (!v.decade || (parseInt(a.releaseDate, 10) >= v.decade && parseInt(a.releaseDate, 10) < v.decade + 10)) &&
      (!v.pops || v.pops.includes(a.popularity)));
  }
  function renderVibe(v, box) {
    let albums = vibeAlbums(v);
    if (tasteActive()) albums = Taste.rank(albums, profile(), tasteCtx()).map((r) => r.album);
    else {
      const order = Object.fromEntries(bins.map((b, i) => [b.key, i]));
      albums.sort((a, b) => (order[b.popularity] - order[a.popularity]) || (a.releaseDate || "").localeCompare(b.releaseDate || ""));
    }
    const bits = [v.kind === "any" ? null : v.name, v.kind === "sub" ? v.parent : null, v.decade ? `${v.decade}s` : null,
      v.pops ? v.pops.map((k) => binFor(k)?.label || k).join(" + ") : null].filter(Boolean);
    const banner = el("div", { class: "vibe-banner" },
      el("div", { class: "vibe-title" }, "🎧 ", el("strong", {}, bits.join(" · ")), ` — ${albums.length} album${albums.length === 1 ? "" : "s"}`));
    if (v.score < 100 && v.kind !== "any" && v.text) banner.append(el("div", { class: "vibe-note" }, `Closest match for "${v.text}"`));
    if (v.alts.length) banner.append(el("div", { class: "vibe-alts" }, "Did you mean ",
      ...v.alts.map((m) => el("button", { type: "button", class: "sub-chip", onclick: () => runSearch([m.name, v.decade ? v.decade + "s" : ""].join(" ").trim()) }, m.name))));
    if (v.kind !== "any") banner.append(el("button", { type: "button", class: "vibe-dash", onclick: () => {
      genreSelect.value = v.kind === "genre" ? v.name : ANY; fillSubs(v.kind === "sub" ? v.name : ANY);
      if (v.pops && v.pops.length === 1) popSelect.value = v.pops[0];
      showTab("dashboard"); showRecommendation(true);
    } }, `🎲 Recommend me ${v.name}`));
    box.append(banner);
    if (!albums.length) { box.append(el("p", { class: "empty" }, "Nothing in the catalog matches all of that yet. Try dropping the decade or popularity.")); return; }
    const list = el("div", { class: "list" });
    const show = (n) => { list.innerHTML = ""; albums.slice(0, n).forEach((a) => list.append(resultRow(a))); };
    show(40);
    box.append(list);
    if (albums.length > 40) {
      const more = el("button", { type: "button", class: "more-btn", onclick: () => { show(albums.length); more.remove(); } }, `Show all ${albums.length}`);
      box.append(more);
    }
  }

  function resultRow(a) {
    return el("div", { class: "row", onclick: () => renderAlbumCard(a, $("#search-card")) },
      el("div", { class: "row-title" }, a.title),
      el("div", { class: "row-sub" }, `${a.artist}${year(a) ? " · " + year(a) : ""} · ${a.genre || "Uncategorized"}`)
    );
  }

  async function searchWikipedia(q) {
    const url = "https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=10&srsearch=" +
      encodeURIComponent(`${q} album`);
    const data = await (await fetch(url)).json();
    return (data.query?.search || []).filter((r) => /album/i.test(r.snippet + r.title)).slice(0, 6);
  }

  async function wikipediaAlbum(title) {
    const url = "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&redirects=1&format=json&origin=*&titles=" +
      encodeURIComponent(title);
    const data = await (await fetch(url)).json();
    const page = Object.values(data.query?.pages || {})[0] || {};
    const text = (page.extract || "").replace(/\s+/g, " ").trim();
    // "…is the debut album by American rapper Kendrick Lamar." -> "Kendrick Lamar"
    const byMatch = text.match(/album by (?:the )?([^.,(;]+?)(?:[.,(;]| released| and | that | on )/);
    const artist = byMatch
      ? byMatch[1].replace(/^(?:[A-Z][a-z]+(?:an|ish|ese|ch|ian) )*(?:[a-z-]+ )*/, "").trim()
      : "";
    const yearMatch = text.match(/\b(19|20)\d{2}\b/);
    const cleanTitle = title.replace(/\s*\((?:[^)]*album[^)]*)\)\s*$/i, "");
    return {
      id: "wiki-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: cleanTitle,
      artist: artist || "Unknown artist",
      releaseDate: yearMatch ? `${yearMatch[0]}-01-01` : "",
      genre: "",
      popularity: "",
      history: text || "No history found yet.",
      source: "Wikipedia"
    };
  }

  // ---------- Boards (Pinterest-style collections) ----------
  const BOARD_IDEAS = ["Late night drives", "Sunday morning", "Main character energy", "Rainy day", "Study session", "Pregame", "Heartbreak hotel", "Summer '26"];
  const saveBoards = () => save(KEYS.boards, state.boards);
  function createBoard(name) {
    name = name.trim().slice(0, 40);
    if (!name) return null;
    const existing = state.boards.find((b) => b.name.toLowerCase() === name.toLowerCase());
    if (existing) return existing;
    const board = { id: "b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, albums: [], createdAt: new Date().toISOString() };
    state.boards.unshift(board);
    saveBoards();
    return board;
  }
  function togglePin(board, album) {
    const i = board.albums.indexOf(album.id);
    if (i >= 0) board.albums.splice(i, 1);
    else {
      board.albums.unshift(album.id);
      // Albums found on the web aren't in the catalog: keep a copy so boards can show them.
      if (!catalog.some((a) => a.id === album.id)) { state.extra[album.id] = album; save(KEYS.extra, state.extra); }
    }
    saveBoards();
    return i < 0;
  }
  function drawPicker(album, picker, onChange, anchor) {
    picker.innerHTML = "";
    const list = el("div", { class: "board-options" });
    state.boards.forEach((b) => {
      const on = b.albums.includes(album.id);
      list.append(el("button", {
        type: "button", class: "board-option" + (on ? " on" : ""), "aria-pressed": String(on),
        onclick: () => {
          const added = togglePin(b, album);
          if (added) { burst(anchor); dogSay(pick([`pinned to ${b.name} 📌`, `${b.name} is getting good`, "curating era 🖼️"])); }
          drawPicker(album, picker, onChange, anchor); onChange();
        }
      }, el("span", { class: "board-dot" }, on ? "✓" : "+"), b.name, el("span", { class: "board-n" }, String(b.albums.length))));
    });
    const input = el("input", { type: "text", placeholder: "New board name", maxlength: "40", "aria-label": "New board name" });
    const add = (name) => {
      const b = createBoard(name);
      if (!b) return;
      if (!b.albums.includes(album.id)) togglePin(b, album);
      burst(anchor); dogSay(`new board: ${b.name} ✨`);
      drawPicker(album, picker, onChange, anchor); onChange();
    };
    const form = el("form", { class: "board-new", onsubmit: (e) => { e.preventDefault(); add(input.value); } },
      input, el("button", { type: "submit", class: "primary" }, "Create"));
    const ideas = BOARD_IDEAS.filter((n) => !state.boards.some((b) => b.name === n)).slice(0, 4);
    picker.append(
      el("p", { class: "picker-title" }, state.boards.length ? "Save to a board" : "Make your first board"),
      list, form,
      ideas.length ? el("div", { class: "board-ideas" }, ...ideas.map((n) => el("button", { type: "button", class: "idea", onclick: () => add(n) }, "+ " + n))) : null
    );
  }

  // A saved album as a record half out of its sleeve; the label is the album art.
  function vinylPin(album, extra) {
    const sleeve = el("div", { class: "pin-sleeve" }, album.title.charAt(0).toUpperCase());
    const label = el("span", { class: "pin-label" });
    const disc = el("div", { class: "pin-vinyl", "aria-hidden": "true" }, label);
    const art = el("div", { class: "pin-art" }, disc, sleeve);
    coverUrl(album).then((url) => {
      if (!url) return;
      const img = el("img", { class: "pin-sleeve", src: url, alt: `${album.title} cover` });
      img.addEventListener("load", () => { sleeve.replaceWith(img); label.style.backgroundImage = `url("${url}")`; });
    });
    return el("div", { class: "pin", tabindex: "0", role: "button", onclick: () => openInSearch(album), onkeydown: (e) => { if (e.key === "Enter") openInSearch(album); } },
      art,
      el("div", { class: "pin-title" }, album.title),
      el("div", { class: "pin-artist" }, album.artist),
      extra
    );
  }
  function boardTile(name, ids, onclick, sub) {
    const grid = el("div", { class: "tile-collage" });
    const shown = ids.slice(0, 3);
    for (let i = 0; i < 3; i++) {
      const a = findAlbum(shown[i]);
      const cell = el("div", { class: "tile-cell c" + i }, a ? a.title.charAt(0).toUpperCase() : "");
      grid.append(cell);
      if (a) coverUrl(a).then((url) => { if (url) { cell.textContent = ""; cell.style.backgroundImage = `url("${url}")`; } });
    }
    return el("button", { type: "button", class: "board-tile", onclick },
      grid, el("div", { class: "tile-name" }, name), el("div", { class: "tile-sub" }, sub ?? `${ids.length} album${ids.length === 1 ? "" : "s"}`));
  }

  // ---------- Diary ----------
  let openBoard = null; // board id, "liked", or null for the overview
  function renderDiary() {
    const list = $("#diary-list");
    list.innerHTML = "";
    const liked = Object.entries(state.reviews)
      .filter(([, r]) => r.liked)
      .sort((a, b) => (b[1].likedAt || "").localeCompare(a[1].likedAt || ""))
      .map(([id]) => id).filter((id) => findAlbum(id));
    const pinExtra = (id) => {
      const r = state.reviews[id];
      return r && (r.rating || r.notes) ? el("div", { class: "pin-meta" },
        r.rating ? el("div", { class: "row-stars" }, starText(r.rating)) : null,
        r.notes ? el("div", { class: "pin-notes" }, r.notes) : null) : null;
    };
    const pins = (ids) => {
      const wall = el("div", { class: "pins" });
      ids.forEach((id) => { const a = findAlbum(id); if (a) wall.append(vinylPin(a, pinExtra(id))); });
      return wall;
    };

    const board = state.boards.find((b) => b.id === openBoard);
    if (openBoard === "liked" || board) {
      const ids = board ? board.albums.filter((id) => findAlbum(id)) : liked;
      const head = el("div", { class: "board-head" },
        el("button", { type: "button", class: "back", onclick: () => { openBoard = null; renderDiary(); } }, "← All boards"),
        el("h3", { class: "board-title" }, board ? board.name : "♥ Liked"),
        el("span", { class: "tile-sub" }, `${ids.length} album${ids.length === 1 ? "" : "s"}`));
      if (board) head.append(el("div", { class: "board-tools" },
        el("button", { type: "button", onclick: () => {
          const name = prompt("Rename board", board.name);
          if (name && name.trim()) { board.name = name.trim().slice(0, 40); saveBoards(); renderDiary(); }
        } }, "Rename"),
        el("button", { type: "button", onclick: () => {
          if (confirm(`Delete the board "${board.name}"? The albums stay in the app.`)) { state.boards = state.boards.filter((b) => b !== board); saveBoards(); openBoard = null; renderDiary(); }
        } }, "Delete")));
      list.append(head, ids.length ? pins(ids) : el("p", { class: "empty" }, "No albums pinned yet. Open any album and tap \"📌 Save to board\"."));
      return;
    }
    openBoard = null;

    const tiles = el("div", { class: "board-grid" });
    tiles.append(boardTile("♥ Liked", liked, () => { openBoard = "liked"; renderDiary(); }));
    state.boards.forEach((b) => tiles.append(boardTile(b.name, b.albums.filter((id) => findAlbum(id)), () => { openBoard = b.id; renderDiary(); })));
    const nameIn = el("input", { type: "text", placeholder: "New board", maxlength: "40", "aria-label": "New board name" });
    tiles.append(el("form", { class: "board-tile new-tile", onsubmit: (e) => { e.preventDefault(); if (createBoard(nameIn.value)) renderDiary(); } },
      el("div", { class: "tile-plus", "aria-hidden": "true" }, "+"), nameIn, el("button", { type: "submit", class: "primary" }, "Create board")));
    list.append(el("h3", { class: "diary-sub" }, "Your boards"), tiles);

    list.append(el("h3", { class: "diary-sub" }, "Recently liked"));
    list.append(liked.length ? pins(liked.slice(0, 12)) : el("p", { class: "empty" }, "Nothing here yet. Tick \"Like\" on an album, or pin it to a board."));
  }

  // ---------- History ----------
  function renderHistory() {
    const list = $("#history-list");
    list.innerHTML = "";
    if (!state.history.length) {
      list.append(el("p", { class: "empty" }, "No recommendations yet."));
      return;
    }
    const wrap = el("div", { class: "list" });
    state.history.forEach((h) => {
      const a = findAlbum(h.albumId);
      if (!a) return;
      const r = state.reviews[a.id] || {};
      const genre = h.genre === ANY ? "Any genre" : h.genre;
      const pop = h.popularity === ANY ? "Any popularity" : (binFor(h.popularity)?.label || h.popularity);
      wrap.append(el("div", { class: "row", onclick: () => openInSearch(a) },
        el("div", { class: "row-title" }, `${a.title} — ${a.artist}${r.liked ? "  ♥" : ""}`),
        el("div", { class: "row-sub" }, `${fmtDate(h.at)} · ${genre} · ${pop}`)
      ));
    });
    list.append(wrap);
  }

  // ---------- Weekly tables (follow the genre dropdown) ----------
  function weekRange() {
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    const start = new Date(end);
    start.setDate(end.getDate() - 6);
    start.setHours(0, 0, 0, 0);
    return { start, end };
  }

  function table(headers, rows) {
    return el("table", {},
      el("thead", {}, el("tr", {}, ...headers.map((h) => el("th", {}, h)))),
      el("tbody", {}, ...rows)
    );
  }

  // Rows open the album's card; chart albums not in the catalog run a search instead.
  function tableRow(cells, album, query) {
    const open = album ? () => openInSearch(album) : query ? () => runSearch(query) : null;
    const tr = el("tr", open ? { class: "link", onclick: open } : {},
      ...cells.map((c) => (c instanceof Node ? c : el("td", {}, c))));
    return tr;
  }

  function renderWeekly() {
    const genre = genreSelect.value;
    const label = genre === ANY ? "" : ` in ${genre}`;
    const shortDate = (d) => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });

    // Top 5
    const weekly = window.DJ_WEEKLY_TOP || { charts: {} };
    const top = (weekly.charts?.[genre] || []).slice(0, 5);
    $("#top-title").textContent = `Top 5 this week${label}`;
    const chartName = weekly.chartNames?.[genre];
    $("#top-sub").textContent = weekly.weekOf
      ? [chartName && weekly.source && !chartName.startsWith(weekly.source) ? `${weekly.source} ${chartName}` : chartName || weekly.source,
         `chart dated ${fmtDate(weekly.weekOf + "T00:00:00")}`].filter(Boolean).join(" · ")
      : "";
    const topBox = $("#top-table");
    topBox.innerHTML = "";
    if (!top.length) {
      topBox.append(el("p", { class: "empty" }, weekly.notes?.[genre] || "This week's chart hasn't been added yet."));
    } else {
      topBox.append(table(["#", "Album", "Artist"], top.map((t, i) => {
        const a = t.albumId ? findAlbum(t.albumId) : null;
        return tableRow([el("td", { class: "rank" }, String(i + 1)), t.title, t.artist], a, `${t.title} ${t.artist}`);
      })));
    }

    // New this week (last 7 days, from the catalog)
    const { start, end } = weekRange();
    const fresh = catalog
      .filter((a) => genre === ANY || a.genre === genre)
      .filter((a) => {
        const d = new Date(a.releaseDate + "T12:00:00");
        return d >= start && d <= end;
      })
      .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
      .slice(0, 5);
    $("#new-title").textContent = `New this week${label}`;
    $("#new-sub").textContent = `Released ${shortDate(start)} – ${shortDate(end)}`;
    const newBox = $("#new-table");
    newBox.innerHTML = "";
    if (!fresh.length) {
      newBox.append(el("p", { class: "empty" }, "No new albums here this week yet."));
    } else {
      newBox.append(table(["Album", "Artist", "Released", "Popularity"], fresh.map((a) =>
        tableRow([a.title, a.artist, shortDate(new Date(a.releaseDate + "T12:00:00")), binFor(a.popularity)?.label || ""], a)
      )));
    }
  }

  function runSearch(query) {
    showTab("search");
    $("#search-input").value = query;
    $("#search-form").requestSubmit();
  }

  function openInSearch(album) {
    showTab("search");
    $("#search-results").innerHTML = "";
    $("#search-input").value = album.title;
    renderAlbumCard(album, $("#search-card"));
  }

  // ---------- Pepper, the DJ Dalmatian ----------
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function dogSay(text) {
    const b = $("#dog-says");
    b.textContent = text;
    b.classList.remove("pop-in"); void b.offsetWidth; b.classList.add("pop-in");
  }
  function dogFlip() {
    const dog = $("#dog");
    dog.classList.remove("flip"); void dog.getBoundingClientRect(); dog.classList.add("flip");
  }
  $("#dog").addEventListener("animationend", (e) => { if (e.animationName === "backflip") $("#dog").classList.remove("flip"); });
  $("#dog").addEventListener("click", () => {
    dogFlip();
    dogSay(pick(["backflip off the decks 🐾", "hey we're outside can u let us in", "u should upload ur Wrapped 👀", "no requests. ok fine one request", "this mix is for the girlies 💕", "spots: 47. bangers: infinite"]));
  });

  // ---------- Taste: Spotify Wrapped ----------
  const Taste = window.DJTaste;
  const tasteCtx = () => ({
    catalog, bins, reviews: state.reviews, findAlbum,
    shown: new Set(state.history.map((h) => h.albumId)),
    rated: new Set(Object.entries(state.reviews).filter(([, r]) => r.rating || r.liked).map(([id]) => id))
  });
  const hasTaste = () => !!(state.taste && (state.taste.artists.length || state.taste.genres.length));
  const hasSignal = () => hasTaste() || Object.values(state.reviews).some((r) => r.liked || r.rating);
  const tasteActive = () => hasSignal() && state.tasteOn;
  const profile = () => Taste.buildProfile(state.taste, tasteCtx());

  const toggle = $("#taste-toggle");
  function syncToggle() {
    $("#taste-toggle-wrap").hidden = !hasSignal();
    toggle.checked = !!state.tasteOn;
  }
  toggle.addEventListener("change", () => {
    state.tasteOn = toggle.checked;
    save(KEYS.tasteOn, state.tasteOn);
    showWhy(findAlbum(state.current[filterKey()]));
    dogSay(state.tasteOn ? "tuned to ur taste 🎛️" : "ok, going rogue. pure random 🎲");
  });
  function showWhy(album) {
    const why = $("#rec-why");
    if (!album || !tasteActive() || !catalog.includes(album)) { why.hidden = true; return; }
    const r = Taste.score(album, profile(), { ...tasteCtx(), shown: new Set(), rated: new Set() });
    why.hidden = !r.why.length;
    why.textContent = "Picked for you: " + r.why.join(" · ");
  }

  function saveTaste(add, source) {
    state.taste = Taste.mergeRaw(state.taste, add, source);
    save(KEYS.taste, state.taste);
    if (!load(KEYS.tasteOn, null)) { state.tasteOn = true; save(KEYS.tasteOn, true); }
    syncToggle();
    renderWrapped();
  }
  function setStatus(text) {
    const s = $("#wrapped-status");
    s.hidden = !text;
    s.textContent = text || "";
  }

  // Screenshots: read the text on the phone with Tesseract (loaded only when needed).
  let tesseractLoading = null;
  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    tesseractLoading ||= new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => { tesseractLoading = null; reject(new Error("Couldn't load the text reader. Check your connection and try again.")); };
      document.head.append(s);
    });
    return tesseractLoading;
  }
  // Wrapped cards are bold colors with light or dark text. Make them black-on-white and bigger so OCR reads them well.
  function prepareImage(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(2.5, Math.max(1, 1400 / img.width));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        const g = c.getContext("2d");
        g.drawImage(img, 0, 0, c.width, c.height);
        const d = g.getImageData(0, 0, c.width, c.height), px = d.data;
        let sum = 0;
        for (let i = 0; i < px.length; i += 4) sum += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
        const invert = sum / (px.length / 4) < 128;
        for (let i = 0; i < px.length; i += 4) {
          let y = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
          if (invert) y = 255 - y;
          y = Math.max(0, Math.min(255, (y - 128) * 1.6 + 128));
          px[i] = px[i + 1] = px[i + 2] = y;
        }
        g.putImageData(d, 0, 0);
        URL.revokeObjectURL(img.src);
        resolve(c);
      };
      img.onerror = () => reject(new Error("That file isn't an image I can open."));
      img.src = URL.createObjectURL(file);
    });
  }
  let lastOcrText = "";
  $("#wrapped-images").addEventListener("change", async (e) => {
    const files = [...e.target.files];
    e.target.value = "";
    if (!files.length) return;
    try {
      setStatus("Loading the text reader…");
      const T = await loadTesseract();
      const worker = await T.createWorker("eng");
      const texts = [];
      for (let i = 0; i < files.length; i++) {
        setStatus(`Reading screenshot ${i + 1} of ${files.length}…`);
        const canvas = await prepareImage(files[i]);
        const { data } = await worker.recognize(canvas);
        texts.push(Taste.columnize(data.words) || data.text);
      }
      await worker.terminate();
      lastOcrText = texts.join("\n\n");
      const found = Taste.parseWrappedText(lastOcrText, catalog);
      saveTaste(found, "Wrapped screenshots");
      const bits = [];
      if (found.artists.length) bits.push(`${found.artists.length} artist${found.artists.length > 1 ? "s" : ""}`);
      if (found.genres.length) bits.push(`${found.genres.length} genre${found.genres.length > 1 ? "s" : ""}`);
      if (found.minutes) bits.push(`${found.minutes.toLocaleString()} minutes`);
      setStatus(bits.length ? `Found ${bits.join(", ")}. Check the list below and fix anything I misread.` : "I couldn't find artists or genres in that one. Try the Top Artists or summary card, or add them by hand below.");
      dogSay(bits.length ? "ooh ok i see u 👀 picks are ready" : "hmm that screenshot was tricky 🤔");
    } catch (err) {
      setStatus(err.message || "Something went wrong reading that screenshot.");
    }
  });

  // Data export: StreamingHistory*.json or Streaming_History_Audio_*.json from Spotify.
  $("#wrapped-json").addEventListener("change", async (e) => {
    const files = [...e.target.files];
    e.target.value = "";
    if (!files.length) return;
    try {
      setStatus("Reading your listening history…");
      const parsed = [];
      for (const f of files) {
        try { parsed.push(JSON.parse(await f.text())); } catch { /* skip files that aren't JSON */ }
      }
      const found = Taste.parseSpotifyJson(parsed);
      if (!found.plays) {
        setStatus("Those files don't look like Spotify streaming history. Look for StreamingHistory_music or Streaming_History_Audio files in your Spotify download.");
        return;
      }
      saveTaste(found, "Spotify data export");
      setStatus(`Read ${found.plays.toLocaleString()} plays (${found.minutes.toLocaleString()} minutes) across ${found.artists.length} top artists.`);
      dogSay("ok wow u really listen to music huh 🎧");
    } catch (err) {
      setStatus(err.message || "Something went wrong reading those files.");
    }
  });

  function renderWrapped() {
    const box = $("#wrapped-profile"), picksBox = $("#wrapped-picks");
    box.innerHTML = ""; picksBox.innerHTML = "";
    const raw = state.taste || Taste.emptyRaw();
    const p = profile();

    const artistTags = el("div", { class: "tag-list" });
    raw.artists.forEach((a) => artistTags.append(el("span", { class: "tag" + (catalog.some((al) => Taste.splitArtists(al.artist).some((n) => Taste.norm(n) === Taste.norm(a.name))) ? "" : " missing"), title: "" },
      a.name, el("button", { type: "button", "aria-label": `Remove ${a.name}`, onclick: () => { raw.artists = raw.artists.filter((x) => x !== a); state.taste = raw; save(KEYS.taste, raw); syncToggle(); renderWrapped(); } }, "×"))));
    const genreTags = el("div", { class: "tag-list" });
    raw.genres.forEach((g) => genreTags.append(el("span", { class: "tag genre" }, g + (Taste.mapGenre(g) ? ` → ${Taste.mapGenre(g)}` : ""),
      el("button", { type: "button", "aria-label": `Remove ${g}`, onclick: () => { raw.genres = raw.genres.filter((x) => x !== g); state.taste = raw; save(KEYS.taste, raw); syncToggle(); renderWrapped(); } }, "×"))));

    const addInput = (placeholder, onAdd) => {
      const input = el("input", { type: "text", placeholder });
      const add = () => { const v = input.value.trim(); if (v) { onAdd(v); input.value = ""; } };
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); add(); } });
      return el("div", { class: "add-row" }, input, el("button", { type: "button", class: "btn-ghost", onclick: add }, "Add"));
    };

    const genreBars = el("div", { class: "bar-list" });
    Object.entries(p.genreW).filter(([, w]) => w > 0).sort((a, b) => b[1] - a[1]).slice(0, 6).forEach(([g, w]) =>
      genreBars.append(el("div", { class: "bar" }, el("span", {}, g), el("i", { style: `width:${Math.round(w * 100)}%` }), el("span", {}, `${Math.round(w * 100)}%`))));

    const popLabel = p.popTarget == null ? "—" : bins[Math.round(p.popTarget)]?.label || "—";
    const era = p.yearTarget == null ? "—" : `${Math.floor(p.yearTarget / 10) * 10}s`;
    const liked = Object.values(state.reviews).filter((r) => r.liked || r.rating).length;

    box.append(el("div", { class: "profile" },
      el("h3", {}, hasTaste() ? "Your taste, decoded" : "No Wrapped yet"),
      el("p", { class: "hint" }, hasTaste()
        ? `From ${raw.sources.join(" + ")}${liked ? ` and ${liked} album${liked > 1 ? "s" : ""} you've rated or liked here` : ""}. Every like and star keeps teaching it.`
        : "Upload a screenshot or your data export above, or just type in your top artists and genres."),
      el("div", { class: "stat-row" },
        el("div", { class: "stat" }, el("b", {}, raw.minutes ? raw.minutes.toLocaleString() : "—"), el("span", {}, "minutes listened")),
        el("div", { class: "stat" }, el("b", {}, popLabel), el("span", {}, "popularity sweet spot")),
        el("div", { class: "stat" }, el("b", {}, era), el("span", {}, "your era"))
      ),
      el("p", { class: "sub-label" }, "Top artists"), artistTags,
      addInput("Add an artist", (v) => saveTaste({ artists: [{ name: v, rank: raw.artists.length + 1 }] }, "added by hand")),
      el("p", { class: "sub-label" }, "Top genres"), genreTags,
      addInput("Add a genre, e.g. bedroom pop", (v) => saveTaste({ genres: [v] }, "added by hand")),
      genreBars.children.length ? el("p", { class: "sub-label" }, "Taste map") : null,
      genreBars.children.length ? genreBars : null,
      lastOcrText ? el("details", {}, el("summary", { class: "sub-label" }, "What I read from your screenshots"), el("div", { class: "ocr-text" }, lastOcrText)) : null,
      hasTaste() ? el("button", { type: "button", class: "btn-ghost", onclick: () => {
        if (!confirm("Clear your Wrapped data from this device?")) return;
        state.taste = null; localStorage.removeItem(KEYS.taste); lastOcrText = ""; syncToggle(); setStatus(""); renderWrapped();
      } }, "Clear Wrapped data") : null
    ));

    if (!hasSignal()) return;
    // New artists for you, in two sizes. An artist's size is their biggest album in the catalog:
    // medium = Cult Favorite at most (10M–100M listens), small = Rising or Underground (under 10M).
    const ranked = Taste.rank(catalog, p, tasteCtx());
    const yours = new Set((state.taste?.artists || []).map((a) => Taste.norm(a.name)));
    const binIdx = Object.fromEntries(bins.map((b, i) => [b.key, i]));
    const biggest = {};
    for (const a of catalog) {
      const k = Taste.norm(a.artist);
      biggest[k] = Math.max(biggest[k] ?? -1, binIdx[a.popularity] ?? 0);
    }
    const artists = new Map(); // artist -> { best ranked album, other albums }
    for (const r of ranked) {
      const k = Taste.norm(r.album.artist);
      if (Taste.splitArtists(r.album.artist).some((n) => yours.has(Taste.norm(n)))) continue; // you already know them
      if (p.disliked.has(k)) continue;
      if (!artists.has(k)) artists.set(k, { best: r, count: 0, size: biggest[k] });
      artists.get(k).count++;
    }
    const tier = (test) => [...artists.values()].filter((a) => test(a.size)).slice(0, 5);
    const medium = tier((i) => i === binIdx.cult);
    const small = tier((i) => i <= binIdx.rising);

    const artistList = (items) => {
      const list = el("div", { class: "list" });
      items.forEach(({ best: r, count }, i) => list.append(el("div", { class: "row artist-row", onclick: () => openInSearch(r.album) },
        el("div", { class: "row-title" }, el("span", { class: "artist-rank" }, `${i + 1}`), r.album.artist),
        el("div", { class: "row-sub" }, `${r.album.genre} · start with ${r.album.title} (${year(r.album)})${count > 1 ? ` · ${count} albums here` : ""}`),
        r.why.length ? el("span", { class: "pick-why" }, "↳ " + r.why.join(" · ")) : null
      )));
      return list;
    };
    const section = (title, sub, items) => el("div", { class: "picks" },
      el("h3", {}, title), el("p", { class: "hint" }, sub),
      items.length ? artistList(items) : el("p", { class: "empty" }, "No matches yet. Add more artists or genres above."));
    picksBox.append(
      section("Top 5 medium-popular artists for you", "Cult favorites: 10M–100M listens. Known, but not everywhere.", medium),
      section("Top 5 small artists for you", "Under 10M listens. Rising and underground finds before everyone else.", small)
    );
  }

  // ---------- Start ----------
  syncToggle();
  showRecommendation(false);
})();
