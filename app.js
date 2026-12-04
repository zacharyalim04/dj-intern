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
    covers:  "djintern.covers"     // { albumId: url | "" }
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
    filters: load(KEYS.filters, { genre: ANY, popularity: ANY }),
    covers: load(KEYS.covers, {})
  };

  const catalog = window.DJ_ALBUMS || [];
  const bins = window.DJ_BINS || [];
  const genres = window.DJ_GENRES || [];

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
  }

  // ---------- Cover art (iTunes Search, cached) ----------
  async function loadCover(album, holder) {
    const cached = state.covers[album.id];
    if (cached) return setCover(holder, cached);
    if (cached === "") return;
    try {
      const term = encodeURIComponent(`${album.artist} ${album.title}`);
      const res = await fetch(`https://itunes.apple.com/search?term=${term}&entity=album&limit=1`);
      const data = await res.json();
      const url = data.results?.[0]?.artworkUrl100?.replace("100x100", "600x600") || "";
      state.covers[album.id] = url;
      save(KEYS.covers, state.covers);
      if (url) setCover(holder, url);
    } catch { /* offline or blocked: keep the placeholder */ }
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
      if (review.liked) burst(likeLabel);
    });
    const likeLabel = el("label", { class: "like" }, likeBox, el("span", { class: "heart", "aria-hidden": "true" }, "♥"), "Like");

    target.append(el("article", { class: "card drop" },
      el("div", { class: "card-top" },
        sleeve,
        el("div", {},
          el("h3", {}, album.title),
          el("p", { class: "artist" }, album.artist),
          chips
        )
      ),
      el("p", { class: "history-text" }, album.history || "No history found yet."),
      album.source ? el("p", { class: "source" }, `Source: ${album.source}`) : null,
      el("div", { class: "review" },
        stars,
        notes,
        likeLabel
      )
    ));

    loadCover(album, placeholder);
  }

  // A little burst of hearts and notes when you like an album.
  function burst(anchor) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = anchor.getBoundingClientRect();
    const bits = ["♥", "♪", "♫", "★", "♥", "♬"];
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
    // Albums found on the web aren't in the catalog: keep a copy so the diary can show them.
    if (!catalog.some((a) => a.id === album.id)) {
      state.extra[album.id] = album;
      save(KEYS.extra, state.extra);
    }
  }

  // ---------- Dashboard ----------
  const genreSelect = $("#genre-select");
  const popSelect = $("#pop-select");

  genreSelect.append(el("option", { value: ANY }, "Any genre"));
  genres.forEach((g) => genreSelect.append(el("option", { value: g }, g)));
  popSelect.append(el("option", { value: ANY }, "Any popularity"));
  bins.forEach((b) => popSelect.append(el("option", { value: b.key }, `${b.label} (${b.range})`)));

  genreSelect.value = state.filters.genre;
  popSelect.value = state.filters.popularity;
  if (!genreSelect.value) genreSelect.value = ANY;
  if (!popSelect.value) popSelect.value = ANY;

  const filterKey = () => `${genreSelect.value}|${popSelect.value}`;

  function candidates() {
    return catalog.filter((a) =>
      (genreSelect.value === ANY || a.genre === genreSelect.value) &&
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
    return choices[Math.floor(Math.random() * choices.length)];
  }

  function showRecommendation(forceNew) {
    state.filters = { genre: genreSelect.value, popularity: popSelect.value };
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
        note.textContent = "That's the only album for these filters so far. More are on the way, or try another genre or popularity level.";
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
          popularity: popSelect.value
        });
        save(KEYS.current, state.current);
        save(KEYS.history, state.history);
      }
    }

    renderWeekly();
    const target = $("#rec-card");
    if (!album) {
      target.innerHTML = "";
      target.append(el("p", { class: "empty" }, "No albums match these filters yet. Try another genre or popularity level."));
      return;
    }
    renderAlbumCard(album, target);
  }

  genreSelect.addEventListener("change", () => showRecommendation(false));
  popSelect.addEventListener("change", () => showRecommendation(false));
  $("#new-rec").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    btn.classList.remove("spinning"); void btn.offsetWidth; btn.classList.add("spinning");
    showRecommendation(true);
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

    const list = el("div", { class: "list" });
    local.forEach((a) => list.append(resultRow(a)));
    results.append(list);

    if (local.length === 1) renderAlbumCard(local[0], $("#search-card"));
    if (local.length) return;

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

  // ---------- Diary ----------
  function renderDiary() {
    const list = $("#diary-list");
    list.innerHTML = "";
    const liked = Object.entries(state.reviews)
      .filter(([, r]) => r.liked)
      .sort((a, b) => (b[1].likedAt || "").localeCompare(a[1].likedAt || ""));
    if (!liked.length) {
      list.append(el("p", { class: "empty" }, "Nothing here yet. Tick \"Like\" on an album to add it."));
      return;
    }
    const wrap = el("div", { class: "list" });
    liked.forEach(([id, r]) => {
      const a = findAlbum(id);
      if (!a) return;
      wrap.append(el("div", { class: "row", onclick: () => openInSearch(a) },
        el("div", { class: "row-title" }, `${a.title} — ${a.artist}`),
        el("div", { class: "row-sub" }, `Liked ${r.likedAt ? fmtDate(r.likedAt) : ""} · `, el("span", { class: "row-stars" }, starText(r.rating))),
        r.notes ? el("div", { class: "row-notes" }, r.notes) : null
      ));
    });
    list.append(wrap);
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

  // ---------- Start ----------
  showRecommendation(false);
})();
