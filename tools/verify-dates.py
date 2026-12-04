#!/usr/bin/env python3
"""Checks catalog albums against Wikipedia: confirms the artist and sets the exact release date.

Usage: python3 tools/verify-dates.py
Looks up each album not checked yet ("Title (Artist album)", then "Title (album)", then "Title"),
reads the album infobox, and if its artist matches, takes the release date from it.
Results are remembered in tools/verified.json so albums are only looked up once.
"""
import json
import re
import time
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ALBUMS = ROOT / "data" / "albums.js"
STATE = ROOT / "tools" / "verified.json"
API = "https://en.wikipedia.org/w/api.php"
UA = "DJIntern/1.0 (album catalog date check)"
MONTHS = {m: i for i, m in enumerate(
    "january february march april may june july august september october november december".split(), 1)}


def norm(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = s.replace("&", "and")
    return re.sub(r"[^a-z0-9]+", "", re.sub(r"^the ", "", s))


def load():
    src = ALBUMS.read_text(encoding="utf-8")
    i = src.index("window.DJ_ALBUMS")
    body = src[i:].split("=", 1)[1].strip().rstrip(";")
    return src[:i], json.loads(body)


class RateLimited(Exception):
    """Wikipedia keeps refusing requests; stop and keep what was checked so far."""


def fetch(titles):
    params = {
        "action": "query", "format": "json", "formatversion": "2", "redirects": "1",
        "prop": "revisions", "rvprop": "content", "rvslots": "main", "rvsection": "0",
        "titles": "|".join(titles),
    }
    url = API + "?" + urllib.parse.urlencode(params)
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            data = json.load(urllib.request.urlopen(req, timeout=30))
            break
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            if attempt == 2:
                raise RateLimited()
            time.sleep(10 * (attempt + 1))
    q = data.get("query", {})
    # Map each requested title to its final page title through normalization and redirects.
    alias = {t: t for t in titles}
    for step in ("normalized", "redirects"):
        for r in q.get(step, []):
            for k, v in alias.items():
                if v == r["from"]:
                    alias[k] = r["to"]
    pages = {}
    for p in q.get("pages", []):
        if p.get("missing") or "revisions" not in p:
            continue
        pages[p["title"]] = p["revisions"][0]["slots"]["main"]["content"]
    return {t: (alias[t], pages.get(alias[t])) for t in titles}


def parse_infobox(text):
    if not text or not re.search(r"\{\{\s*infobox album", text, re.I):
        return None
    artist = re.search(r"\|\s*artist\s*=\s*([^\n]+)", text)
    released = re.search(r"\|\s*released\s*=\s*([^\n]+)", text)
    artist = artist.group(1) if artist else ""
    artist = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", artist)
    return {"artist": artist, "date": parse_date(released.group(1) if released else "")}


def parse_date(s):
    m = re.search(r"\{\{\s*(?:start|release|film) date[^|]*\|\s*(\d{4})\s*(?:\|\s*(\d{1,2})\s*)?(?:\|\s*(\d{1,2}))?", s, re.I)
    if m:
        y, mo, d = m.groups()
        return f"{y}-{int(mo):02d}-{int(d):02d}" if mo and d else y
    m = re.search(r"([A-Z][a-z]+)\s+(\d{1,2}),\s*(\d{4})", s)  # March 5, 1999
    if m and m.group(1).lower() in MONTHS:
        return f"{m.group(3)}-{MONTHS[m.group(1).lower()]:02d}-{int(m.group(2)):02d}"
    m = re.search(r"(\d{1,2})\s+([A-Z][a-z]+)\s+(\d{4})", s)  # 5 March 1999
    if m and m.group(2).lower() in MONTHS:
        return f"{m.group(3)}-{MONTHS[m.group(2).lower()]:02d}-{int(m.group(1)):02d}"
    m = re.search(r"\b(19|20)\d{2}\b", s)
    return m.group(0) if m else None


def artist_matches(ours, theirs):
    a, b = norm(ours), norm(theirs)
    return bool(a) and bool(b) and (a in b or b in a)


def main():
    head, albums = load()
    state = json.loads(STATE.read_text()) if STATE.exists() else {}
    todo = [a for a in albums if a["id"] not in state]
    print(f"{len(todo)} albums to check.")
    candidates = {a["id"]: [f'{a["title"]} ({a["artist"]} album)', f'{a["title"]} (album)', a["title"]] for a in todo}
    by_id = {a["id"]: a for a in albums}
    changed, mismatched = [], []

    try:
        check_all(candidates, by_id, state, changed, mismatched)
    except RateLimited:
        print("Wikipedia is rate-limiting this server. Saved progress; run again later for the rest.")
        candidates = {i: c for i, c in candidates.items() if i in state}
    save(head, albums, state, candidates, by_id, changed, mismatched)


def check_all(candidates, by_id, state, changed, mismatched):
    for round_ in range(3):
        pending = [i for i in candidates if i not in state]
        titles = {i: candidates[i][round_] for i in pending}
        ids = list(titles)
        for n in range(0, len(ids), 50):
            chunk = ids[n:n + 50]
            result = fetch(list({titles[i] for i in chunk}))
            for i in chunk:
                page_title, text = result[titles[i]]
                box = parse_infobox(text)
                a = by_id[i]
                if not box:
                    continue
                if not artist_matches(a["artist"], box["artist"]):
                    if round_ == 2:
                        mismatched.append(f'{a["title"]} – {a["artist"]} (Wikipedia says: {box["artist"].strip()})')
                    continue
                state[i] = page_title
                d = box["date"]
                if d and (len(d) == 10 or d != a["releaseDate"][:4]):
                    if d != a["releaseDate"]:
                        changed.append(f'{a["title"]} – {a["artist"]}: {a["releaseDate"]} -> {d}')
                        a["releaseDate"] = d
            time.sleep(1)


def save(head, albums, state, candidates, by_id, changed, mismatched):
    for i in candidates:
        state.setdefault(i, False)
    ALBUMS.write_text(head + "window.DJ_ALBUMS = " + json.dumps(albums, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")
    STATE.write_text(json.dumps(state, indent=0, sort_keys=True))
    found = sum(1 for i in candidates if state[i])
    print(f"Found on Wikipedia: {found}/{len(candidates)}. Dates changed: {len(changed)}.")
    for c in changed:
        print("  date:", c)
    for m in mismatched:
        print("  artist differs:", m)
    missing = [f'{by_id[i]["title"]} – {by_id[i]["artist"]}' for i in candidates if not state[i]]
    if missing:
        print(f"  not found ({len(missing)}): " + "; ".join(missing))


if __name__ == "__main__":
    main()
