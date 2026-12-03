# DJ INTERN

Album recommendations, each with a one-paragraph history: the artist's life and personality, what was happening around the record, and the people and events it references.

## Use it

Open `index.html` in a browser. Nothing needs installing, and your ratings, notes, likes and history are saved in that browser.

- **Dashboard:** pick a genre (or "Any genre") and a popularity level. Each combination keeps its current album until you press **New recommendation**.
- **This week:** under the recommendation, two tables follow the genre dropdown: the week's top 5 albums, and up to 5 albums released in the last 7 days.
- **Search:** look up an album or artist. Albums not in the catalog are looked up on Wikipedia.
- **Diary:** every album you tick **Like** on, with your star rating and notes.
- **History:** every album the dashboard has recommended.

## Popularity levels

Approximate combined listens across Spotify, Apple Music, YouTube and Last.fm.

| Level | Listens |
|---|---|
| Underground | under 1M |
| Rising | 1M – 10M |
| Cult Favorite | 10M – 100M |
| Hit | 100M – 1B |
| Mega | 1B – 5B |
| Legendary | 5B+ |

## Adding albums

Albums live in `data/albums.js`. After adding some, run `node tools/sort-catalog.js` to check them and sort the file by genre, newest release first.

The weekly top 5 comes from Billboard's weekly album charts. To refresh it, run `python3 tools/update-weekly.py` (needs `pip install beautifulsoup4`). It writes `data/weekly.js`.

| Genre | Billboard chart |
|---|---|
| Any genre | Billboard 200 |
| Rock | Top Rock Albums |
| Pop | none (Billboard has no pop albums chart) |
| Hip-Hop | Top Rap Albums |
| R&B / Soul | Top R&B Albums |
| Jazz | Jazz Albums |
| Electronic | Top Dance/Electronic Albums |
| Indie / Alternative | Top Alternative Albums |
| Country / Folk | Top Country Albums |
| Metal | Top Hard Rock Albums (Billboard has no metal chart) |
| Latin | Top Latin Albums |

Chart albums that are also in the catalog link to their card; the rest run a search when clicked. "New this week" is worked out from the release dates in `data/albums.js`.
