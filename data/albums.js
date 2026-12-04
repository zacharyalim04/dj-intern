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
    "id": "imagine-dragons-night-visions",
    "title": "Night Visions",
    "artist": "Imagine Dragons",
    "releaseDate": "2012-09-04",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Imagine Dragons spent years playing casinos and bars in Las Vegas before releasing Night Visions, their major-label debut, made with producer Alex da Kid. Singer Dan Reynolds grew up in a large Mormon family and has spoken openly about his struggles with depression, which run through songs like \"Demons.\" \"Radioactive,\" with its stomping beat and apocalyptic lyrics, became one of the longest-charting songs in Billboard Hot 100 history and won a Grammy. The album's mix of rock, electronic beats and arena-sized choruses became a template for 2010s pop rock."
  },
  {
    "id": "green-day-american-idiot",
    "title": "American Idiot",
    "artist": "Green Day",
    "releaseDate": "2004-09-21",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Green Day had been working on a different album when the master tapes were stolen from the studio. Instead of re-recording, they started over and made a punk rock opera. American Idiot follows the \"Jesus of Suburbia,\" a young man fleeing his small town, against the backdrop of the Iraq War and the Bush era, which the title track openly mocks. Inspired by The Who's rock operas, the band wrote long multi-part songs like \"Jesus of Suburbia.\" The album revived their career, won a Grammy, and was adapted into a Broadway musical in 2010."
  },
  {
    "id": "red-hot-chili-peppers-californication",
    "title": "Californication",
    "artist": "Red Hot Chili Peppers",
    "releaseDate": "1999-06-08",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Before Californication, the Red Hot Chili Peppers were struggling, and guitarist John Frusciante had nearly died from heroin addiction after leaving the band in 1992. Once he got clean, he returned, and his melodic, restrained playing changed the band's sound. Working with producer Rick Rubin, singer Anthony Kiedis wrote about addiction and recovery in \"Scar Tissue\" and \"Otherside,\" while the title track criticizes Hollywood's influence on the world. The album became the band's biggest seller, though fans later criticized how loud and compressed it was mastered."
  },
  {
    "id": "foo-fighters-the-colour-and-the-shape",
    "title": "The Colour and the Shape",
    "artist": "Foo Fighters",
    "releaseDate": "1997-05-20",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After Nirvana ended with Kurt Cobain's death, Dave Grohl recorded the first Foo Fighters album alone. The Colour and the Shape was meant to be a full-band record, but Grohl was unhappy with the drum tracks and re-recorded most of them himself, leading drummer William Goldsmith to quit. Much of the album was written as Grohl's first marriage was ending. \"Everlong,\" written quickly during that time, is about a new love and became the band's signature song."
  },
  {
    "id": "green-day-dookie",
    "title": "Dookie",
    "artist": "Green Day",
    "releaseDate": "1994-02-01",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Green Day came out of the East Bay punk scene around the all-ages club 924 Gilman Street, and when they signed to a major label for Dookie, many old fans called them sellouts. The album was full of bratty, catchy songs about boredom and anxiety: \"Longview\" is about lazing around with nothing to do, and \"Basket Case\" is about Billie Joe Armstrong's panic attacks. A mud fight with the crowd at Woodstock '94 became a famous TV moment. Dookie sold millions and helped bring pop punk to the mainstream."
  },
  {
    "id": "nirvana-nevermind",
    "title": "Nevermind",
    "artist": "Nirvana",
    "releaseDate": "1991-09-24",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Nirvana came from the logging town of Aberdeen, Washington, and Nevermind was their first major-label album, recorded with producer Butch Vig and new drummer Dave Grohl. The title \"Smells Like Teen Spirit\" came from a phrase that musician Kathleen Hanna spray-painted on Kurt Cobain's wall, unaware it was the name of a deodorant his girlfriend wore. Expected to sell modestly, the album exploded thanks to MTV and in January 1992 knocked Michael Jackson off the top of the charts. It pulled grunge and alternative rock into the mainstream, a fame Cobain struggled with until his death in 1994."
  },
  {
    "id": "guns-n-roses-appetite-for-destruction",
    "title": "Appetite for Destruction",
    "artist": "Guns N' Roses",
    "releaseDate": "1987-07-21",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Guns N' Roses wrote Appetite for Destruction while living rough on the Los Angeles Sunset Strip, crammed into a rehearsal space surrounded by drugs, fights and parties. The songs describe that life plainly, from \"Welcome to the Jungle\" to \"Paradise City.\" \"Sweet Child o' Mine\" began as a silly warm-up riff Slash was playing, which Axl Rose turned into a love song for his girlfriend Erin Everly. The album sold slowly at first, until MTV began playing the band's videos. It went on to become the best-selling debut album in American history."
  },
  {
    "id": "bon-jovi-slippery-when-wet",
    "title": "Slippery When Wet",
    "artist": "Bon Jovi",
    "releaseDate": "1986-08-18",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Bon Jovi were a New Jersey band that had not quite broken through when they teamed up with songwriter Desmond Child, who co-wrote \"You Give Love a Bad Name\" and \"Livin' on a Prayer.\" The second song tells the story of Tommy and Gina, a working-class couple holding on through hard times. To choose the songs, the band played demos to local teenagers and let their reactions decide the track list. The original cover showed a woman in a wet T-shirt, but it was swapped for a wet garbage bag with the title written on it. The album made them one of the biggest bands in the world."
  },
  {
    "id": "ac-dc-back-in-black",
    "title": "Back in Black",
    "artist": "AC/DC",
    "releaseDate": "1980-07-25",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "In February 1980, AC/DC singer Bon Scott died after a night of heavy drinking in London, and the band nearly quit. Encouraged by Scott's family to keep going, they hired Brian Johnson, a working-class singer from Newcastle, and flew to Compass Point Studios in the Bahamas to record with producer Mutt Lange. The all-black cover was a sign of mourning, and the album opens with the tolling of a bell in \"Hells Bells.\" Made just months after the loss, it became a celebration of Scott's spirit and one of the best-selling albums in history."
  },
  {
    "id": "pink-floyd-the-wall",
    "title": "The Wall",
    "artist": "Pink Floyd",
    "releaseDate": "1979-11-30",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "The idea for The Wall came after Roger Waters spat on a rowdy fan during a 1977 stadium show and was horrified by how alienated he had become from his audience. He wrote a rock opera about Pink, a rock star who builds a mental wall to shut out the world. Pink's story draws on Waters' own life, including his father's death in World War II when Roger was a baby, and on Syd Barrett's breakdown. \"Another Brick in the Wall, Part 2\" features a choir of London schoolchildren. The tour had a real wall built across the stage, and the album was made into a 1982 film."
  },
  {
    "id": "ac-dc-highway-to-hell",
    "title": "Highway to Hell",
    "artist": "AC/DC",
    "releaseDate": "1979-07-27",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Highway to Hell was AC/DC's breakthrough in America and the last album with singer Bon Scott. Producer Mutt Lange pushed the band toward tighter, catchier songs while keeping their raw power. The title came from the band's exhausting life on the road, endlessly touring with little rest. Its party-loving swagger also drew complaints from religious groups who saw it as satanic. Just seven months after its release, Scott died in London, making the album's devil-may-care spirit feel even more poignant."
  },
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
    "id": "eagles-hotel-california",
    "title": "Hotel California",
    "artist": "Eagles",
    "releaseDate": "1976-12-08",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Hotel California captures the Eagles at the height of their fame and at the edge of burnout in 1970s Los Angeles. The title song grew from a demo by guitarist Don Felder, and Don Henley and Glenn Frey turned it into a dark allegory about the excess and emptiness of the California dream and the music business. Joe Walsh had just joined, bringing a harder rock edge, and his twin-guitar duel with Felder closes the title track. The cover photo shows the Beverly Hills Hotel at sunset, and the album became one of the best-selling of all time."
  },
  {
    "id": "queen-a-night-at-the-opera",
    "title": "A Night at the Opera",
    "artist": "Queen",
    "releaseDate": "1975-11-21",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Queen were broke despite having hits, and they poured everything into A Night at the Opera, named after a Marx Brothers film. At the time it was reported to be the most expensive album ever made. The opening song, \"Death on Two Legs,\" is a furious attack on the band's former manager. The centerpiece, \"Bohemian Rhapsody,\" stitched together a ballad, a mock opera section built from layers of overdubbed vocals, and a hard rock finale. Executives doubted a six-minute single could work, but DJ Kenny Everett played it repeatedly on the radio and it topped the UK charts for nine weeks."
  },
  {
    "id": "pink-floyd-the-dark-side-of-the-moon",
    "title": "The Dark Side of the Moon",
    "artist": "Pink Floyd",
    "releaseDate": "1973-03-01",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Roger Waters built The Dark Side of the Moon around the pressures that drive people mad: time, money, conflict and death. The theme was personal, since founding member Syd Barrett had left the band after a mental breakdown. To add real voices, Waters asked studio staff and roadies questions written on cards, and their answers are scattered through the record. Session singer Clare Torry improvised the wordless wail on \"The Great Gig in the Sky\" in a single evening. With its famous prism cover, the album stayed on the Billboard 200 for more than 900 weeks."
  },
  {
    "id": "led-zeppelin-led-zeppelin-iv",
    "title": "Led Zeppelin IV",
    "artist": "Led Zeppelin",
    "releaseDate": "1971-11-08",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Stung by critics who said their success was all hype, Led Zeppelin released their fourth album with no title and no band name on the cover, just four hand-drawn symbols, one for each member. Much of it was recorded at Headley Grange, a crumbling former poorhouse in the English countryside, using the Rolling Stones' mobile studio truck. John Bonham's huge drum sound on \"When the Levee Breaks\" came from setting his kit up in the building's stairwell. \"The Battle of Evermore\" borrows from Tolkien and features folk singer Sandy Denny, and the album closes side one with \"Stairway to Heaven,\" which became the most requested song in rock radio history."
  },
  {
    "id": "the-beatles-abbey-road",
    "title": "Abbey Road",
    "artist": "The Beatles",
    "releaseDate": "1969-09-26",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Abbey Road was the last album the Beatles recorded together, made while the band was splitting over business disputes and creative tension. Producer George Martin agreed to return only if they worked the way they used to, and the result is polished and ambitious. Side two is a medley of song fragments stitched into one long suite. George Harrison stepped forward with \"Something\" and \"Here Comes the Sun,\" written in Eric Clapton's garden while skipping a business meeting. The cover photo of the four crossing the street outside the studio fueled the famous \"Paul is dead\" rumor."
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
