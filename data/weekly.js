// This week's top 5 albums, overall ("any") and per genre.
// Updated weekly. Each entry: { title, artist, albumId? } — albumId links to an album in data/albums.js.
// "New this week" is not stored here: the app works it out from release dates in data/albums.js.

window.DJ_WEEKLY_TOP = {
  weekOf: "",   // YYYY-MM-DD, the Monday of the chart week
  source: "",   // where the ranking came from
  charts: {
    "any": [],
    "Rock": [],
    "Pop": [],
    "Hip-Hop": [],
    "R&B / Soul": [],
    "Jazz": [],
    "Electronic": [],
    "Indie / Alternative": [],
    "Country / Folk": [],
    "Metal": [],
    "Latin": []
  }
};
