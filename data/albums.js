// DJ INTERN album catalog.
// Each album: id, title, artist, releaseDate (YYYY-MM-DD), genre (one of DJ_GENRES),
// popularity (a key from DJ_BINS), history (one-paragraph summary), addedOn (YYYY-MM-DD).
// Keep entries sorted by genre, then newest release first (see tools/sort-catalog.js).

window.DJ_GENRES = [
  "Rock",
  "Pop",
  "Hip-Hop",
  "R&B / Soul",
  "Jazz",
  "Electronic",
  "Indie / Alternative",
  "Country / Folk",
  "Metal",
  "Latin"
];

// Popularity bins: approximate combined listens across Spotify, Apple Music,
// YouTube and Last.fm.
window.DJ_BINS = [
  { key: "underground", label: "Underground", range: "under 1M listens" },
  { key: "rising",      label: "Rising",      range: "1M – 10M listens" },
  { key: "cult",        label: "Cult Favorite", range: "10M – 100M listens" },
  { key: "hit",         label: "Hit",         range: "100M – 1B listens" },
  { key: "mega",        label: "Mega",        range: "1B – 5B listens" },
  { key: "legendary",   label: "Legendary",   range: "5B+ listens" }
];

window.DJ_ALBUMS = [
  {
    "id": "fleetwood-mac-rumours",
    "title": "Rumours",
    "artist": "Fleetwood Mac",
    "releaseDate": "1977-02-04",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-03",
    "history": "Rumours was made while the band was falling apart. John and Christine McVie were divorcing, Lindsey Buckingham and Stevie Nicks were ending their relationship, and Mick Fleetwood's own marriage was collapsing. The group recorded mostly at the Record Plant in Sausalito, and the songs turned into open letters between bandmates who still had to share a studio. Buckingham's \"Go Your Own Way\" is aimed at Nicks, while her \"Dreams\" works as a calmer reply. Despite the heartbreak, the album became one of the best-selling records ever made and won the Grammy for Album of the Year."
  },
  {
    "id": "kate-bush-hounds-of-love",
    "title": "Hounds of Love",
    "artist": "Kate Bush",
    "releaseDate": "1985-09-16",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-03",
    "history": "To make Hounds of Love without outside pressure, Kate Bush built her own studio next to her family home and took full control as producer. Side one holds the hits, while side two, \"The Ninth Wave,\" is a suite about a woman adrift in freezing water through the night, fighting to stay awake. \"Cloudbusting\" was inspired by Peter Reich's memoir A Book of Dreams, about his father, the psychoanalyst Wilhelm Reich, and the rain-making machine he built before his arrest. The album found a huge new audience in 2022, when \"Running Up That Hill\" was featured in Stranger Things and topped charts almost forty years after its release."
  },
  {
    "id": "kendrick-lamar-gkmc",
    "title": "good kid, m.A.A.d city",
    "artist": "Kendrick Lamar",
    "releaseDate": "2012-10-22",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-03",
    "history": "Billed on its cover as \"a short film by Kendrick Lamar,\" good kid, m.A.A.d city tells the story of one day in the life of a teenage Kendrick in Compton, held together by skits and voicemails from his parents. The story follows him chasing a girl named Sherane, getting pulled into gang life with friends, and finally finding faith after a friend is killed. The cover is a real Polaroid of a young Kendrick with his uncles. It was his major-label debut on Dr. Dre's Aftermath, and it made him one of the most important rappers of his generation."
  },
  {
    "id": "marvin-gaye-whats-going-on",
    "title": "What's Going On",
    "artist": "Marvin Gaye",
    "releaseDate": "1971-05-21",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-03",
    "history": "Marvin Gaye made What's Going On at a low point. His singing partner Tammi Terrell had died of a brain tumor, and his brother Frankie had come home from Vietnam with stories of war. The title song began with Renaldo \"Obie\" Benson of the Four Tops, who had seen police beat protesters in Berkeley in 1969. Motown boss Berry Gordy at first refused to release such a political record, but the single was a smash. Gaye then built a full album as one continuous cycle about war, poverty, drug addiction and the environment, told from the point of view of a returning veteran. It changed Motown, proving that soul artists could make personal, political albums."
  },
  {
    "id": "miles-davis-kind-of-blue",
    "title": "Kind of Blue",
    "artist": "Miles Davis",
    "releaseDate": "1959-08-17",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-03",
    "history": "Kind of Blue was recorded in just two sessions in 1959 at Columbia's 30th Street Studio in New York. Miles Davis brought only sketches of scales and melodies, so the band was largely improvising. This modal approach, built on scales rather than fast chord changes, gave soloists more space and became a turning point for jazz. The band included John Coltrane, Cannonball Adderley and pianist Bill Evans, who had already left the group but returned for the sessions. Evans also wrote the liner notes, comparing the music to a Japanese style of painting where the artist cannot go back and fix a stroke. It is the best-selling jazz album of all time."
  },
  {
    "id": "burial-untrue",
    "title": "Untrue",
    "artist": "Burial",
    "releaseDate": "2007-11-05",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-03",
    "history": "Burial was an anonymous South London producer when Untrue came out, and he built it in a basic sound-editing program instead of a full music studio. The album sounds like walking home alone through the city at night: it is full of crackle, rain, the distant thud of UK garage, and R&B vocals sped up or slowed down until they sound like ghosts. When it was nominated for the Mercury Prize in 2008, tabloid speculation about his identity pushed him to reveal himself as William Bevan. He has still rarely given interviews or played live, and Untrue went on to shape a generation of electronic music."
  },
  {
    "id": "neutral-milk-hotel-aeroplane",
    "title": "In the Aeroplane Over the Sea",
    "artist": "Neutral Milk Hotel",
    "releaseDate": "1998-02-10",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-03",
    "history": "Jeff Mangum wrote much of In the Aeroplane Over the Sea after reading The Diary of Anne Frank, and the album keeps returning to her, imagining love and rebirth for a girl lost in the Holocaust. It was recorded in Denver with Robert Schneider of the Elephant 6 collective, a group of friends from Ruston, Louisiana, who shared musicians and a homemade, psychedelic sound. The record features singing saw, brass and fuzzed-out acoustic guitar. It sold modestly at first, and Mangum, uneasy with growing attention, largely withdrew from music. In his absence the album became one of indie rock's most beloved cult classics."
  },
  {
    "id": "bon-iver-for-emma",
    "title": "For Emma, Forever Ago",
    "artist": "Bon Iver",
    "releaseDate": "2007-07-08",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-03",
    "history": "After his band and a relationship both fell apart, and after a long illness, Justin Vernon retreated to his father's hunting cabin in northern Wisconsin for the winter. Alone there, he recorded the songs that became For Emma, Forever Ago, stacking his own falsetto into a ghostly choir. The name Bon Iver comes from a misspelling of the French \"bon hiver,\" meaning good winter, a greeting he heard on the TV show Northern Exposure. He first self-released the album in 2007, and its reissue by Jagjaguwar in 2008 made the cabin story a modern folk legend."
  },
  {
    "id": "black-sabbath-paranoid",
    "title": "Paranoid",
    "artist": "Black Sabbath",
    "releaseDate": "1970-09-18",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-03",
    "history": "Black Sabbath came from working-class Birmingham, England, and their heavy sound owes a lot to a factory accident. As a teenager, guitarist Tony Iommi lost the tips of two fingers on a sheet-metal press, so he made homemade fingertip caps and loosened his strings, which helped create the dark, sludgy tone that defined metal. The album was going to be called War Pigs, after its anti-war opener about generals sending the poor to die, but the label changed it, reportedly to avoid controversy during the Vietnam War. The title track was written quickly in the studio to fill space and became the band's biggest hit."
  },
  {
    "id": "bad-bunny-dtmf",
    "title": "Debí Tirar Más Fotos",
    "artist": "Bad Bunny",
    "releaseDate": "2025-01-05",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-03",
    "history": "Debí Tirar Más Fotos (\"I Should Have Taken More Photos\") is Bad Bunny's love letter to Puerto Rico. He mixes reggaeton with traditional island styles like salsa, plena and bomba, and works with young local musicians. The album deals with nostalgia and loss, both personal and national, including gentrification, displacement and Puerto Rico's colonial status. \"Lo Que Le Pasó a Hawaii\" warns that the island could follow Hawaii's path. It came with a short film starring the veteran Puerto Rican filmmaker Jacobo Morales and was followed in 2025 by a long residency of shows in San Juan."
  }
];
