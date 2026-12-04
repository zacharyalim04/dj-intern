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
    "id": "turnstile-never-enough",
    "title": "Never Enough",
    "artist": "Turnstile",
    "releaseDate": "2025-06-06",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Turnstile grew out of the Baltimore hardcore punk scene and became one of its biggest crossover acts after their 2021 album Glow On. On Never Enough, singer Brendan Yates also produced the album, and the band pushed hardcore toward dreamy synths, saxophone and pop hooks. The album came with a feature-length film. It showed how far a hardcore band could stretch while keeping its energy."
  },
  {
    "id": "turnstile-glow-on",
    "title": "Glow On",
    "artist": "Turnstile",
    "releaseDate": "2021-08-27",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Turnstile are a hardcore punk band from Baltimore who broke out of the hardcore scene by adding dreamy melodies, synths and R&B. Glow On features Blood Orange on two songs. It made many year-end lists and earned Grammy nominations, rare for a hardcore band."
  },
  {
    "id": "mdou-moctar-afrique-victime",
    "title": "Afrique Victime",
    "artist": "Mdou Moctar",
    "releaseDate": "2021-05-21",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mdou Moctar is a Tuareg guitarist from Niger who learned to play on a homemade guitar strung with bicycle brake cables. He starred in a Tuareg remake of Prince's film Purple Rain. Afrique Victime, released on Matador, combines desert blues with fiery psychedelic solos and lyrics about colonialism."
  },
  {
    "id": "fontaines-d-c-dogrel",
    "title": "Dogrel",
    "artist": "Fontaines D.C.",
    "releaseDate": "2019-04-12",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Fontaines D.C. met at music college in Dublin and bonded over poetry, publishing their own poetry collections before forming the band. Dogrel is a raw post-punk portrait of Dublin, sung by Grian Chatten in his thick accent. It was nominated for the Mercury Prize, and the band became one of the biggest in Ireland."
  },
  {
    "id": "idles-joy-as-an-act-of-resistance",
    "title": "Joy as an Act of Resistance.",
    "artist": "IDLES",
    "releaseDate": "2018-08-31",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "IDLES are a Bristol band whose singer Joe Talbot writes about toxic masculinity, immigration and kindness. On Joy as an Act of Resistance., the song \"June\" is about the stillbirth of his daughter. The album's mix of rage and compassion made them one of the most talked-about British bands."
  },
  {
    "id": "imagine-dragons-evolve",
    "title": "Evolve",
    "artist": "Imagine Dragons",
    "releaseDate": "2017-06-23",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After their darker second album, Imagine Dragons wanted something brighter. Singer Dan Reynolds had battled depression and ankylosing spondylitis, a painful autoimmune condition, and Evolve was written as he began to feel better. \"Believer\" is about turning pain into strength, while \"Thunder\" is about his childhood dreams of escaping his ordinary life. Built on electronic beats and huge choruses, the album produced three massive hits, including \"Whatever It Takes.\""
  },
  {
    "id": "king-gizzard-and-the-lizard-wizard-nonagon-infinity",
    "title": "Nonagon Infinity",
    "artist": "King Gizzard & the Lizard Wizard",
    "releaseDate": "2016-04-29",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "King Gizzard & the Lizard Wizard are a Melbourne band known for releasing albums at a dizzying pace, including five in 2017 alone. Nonagon Infinity is a nonstop psychedelic garage rock album designed to loop forever: the last song flows seamlessly back into the first."
  },
  {
    "id": "david-bowie-blackstar",
    "title": "Blackstar",
    "artist": "David Bowie",
    "releaseDate": "2016-01-08",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "David Bowie recorded Blackstar with a group of New York jazz musicians led by saxophonist Donny McCaslin. It was released on his 69th birthday, and two days later he died of liver cancer, which he had kept secret from the public. Songs like \"Lazarus\" were then understood as a deliberate farewell."
  },
  {
    "id": "protomartyr-the-agent-intellect",
    "title": "The Agent Intellect",
    "artist": "Protomartyr",
    "releaseDate": "2015-10-09",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Protomartyr are a post-punk band from Detroit, fronted by Joe Casey, who sings in a dry, deadpan voice. The Agent Intellect was shaped by his father's death and his mother's struggle with Alzheimer's disease. It is a dark, literary album about memory, faith and decay."
  },
  {
    "id": "twenty-one-pilots-blurryface",
    "title": "Blurryface",
    "artist": "Twenty One Pilots",
    "releaseDate": "2015-05-17",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Twenty One Pilots are a duo from Columbus, Ohio: Tyler Joseph and drummer Josh Dun. Blurryface is named after a character representing Joseph's insecurities, and he painted his hands and neck black on stage to portray him. \"Stressed Out\" and \"Ride\" became huge hits, and every song on the album was later certified gold or higher in the US."
  },
  {
    "id": "queens-of-the-stone-age-like-clockwork",
    "title": "...Like Clockwork",
    "artist": "Queens of the Stone Age",
    "releaseDate": "2013-06-03",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "In 2010, Josh Homme nearly died from complications during knee surgery and was bedridden for months, falling into depression. ...Like Clockwork is a darker, more personal album about mortality, with guests including Elton John, Dave Grohl and Trent Reznor. It became the band's first number one album in the US."
  },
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
    "id": "japandroids-celebration-rock",
    "title": "Celebration Rock",
    "artist": "Japandroids",
    "releaseDate": "2012-06-05",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Japandroids were a guitar-and-drums duo from Vancouver who nearly broke up before their first album took off. Celebration Rock is a loud, joyful album about youth, friendship and nights out, bookended by the sound of fireworks. It became an indie favorite."
  },
  {
    "id": "parquet-courts-light-up-gold",
    "title": "Light Up Gold",
    "artist": "Parquet Courts",
    "releaseDate": "2012",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Parquet Courts were Texans living in Brooklyn who played fast, wordy punk rock. Light Up Gold was first released on their own small label and spread through word of mouth, then reissued more widely. \"Stoned and Starving\" became a favorite."
  },
  {
    "id": "the-black-keys-el-camino",
    "title": "El Camino",
    "artist": "The Black Keys",
    "releaseDate": "2011-12-06",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Black Keys started as a duo in Akron, Ohio, recording in a basement. For El Camino they teamed up with producer Danger Mouse and aimed for fast, catchy rock inspired by glam and rockabilly. \"Lonely Boy\" became a hit thanks to a low-budget video of one man, Derrick T. Tuggle, dancing and lip-syncing in a single take. In a joke typical of the band, the cover shows a minivan, not a Chevrolet El Camino."
  },
  {
    "id": "tinariwen-tassili",
    "title": "Tassili",
    "artist": "Tinariwen",
    "releaseDate": "2011-08-30",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Tinariwen are a group of Tuareg musicians from northern Mali, formed in rebel camps in Libya in the 1980s. Tassili was recorded outdoors in the Algerian desert with acoustic guitars, with guests including members of TV on the Radio and Wilco's Nels Cline. It won the Grammy for Best World Music Album."
  },
  {
    "id": "foo-fighters-wasting-light",
    "title": "Wasting Light",
    "artist": "Foo Fighters",
    "releaseDate": "2011-04-12",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Foo Fighters recorded Wasting Light on analog tape in Dave Grohl's garage in California, with Nevermind producer Butch Vig, refusing to use computers. Nirvana bassist Krist Novoselic plays on one song. It won the Grammy for Best Rock Album and includes \"Walk\" and \"These Days.\""
  },
  {
    "id": "pj-harvey-let-england-shake",
    "title": "Let England Shake",
    "artist": "PJ Harvey",
    "releaseDate": "2011-02-14",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Let England Shake is about war and English identity, with many songs about the World War I battle of Gallipoli. PJ Harvey played autoharp and researched historical accounts of soldiers. It won the Mercury Prize, making her the only artist to win the award twice."
  },
  {
    "id": "the-black-keys-brothers",
    "title": "Brothers",
    "artist": "The Black Keys",
    "releaseDate": "2010-05-18",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Black Keys were Dan Auerbach and Patrick Carney, childhood neighbors from Akron, Ohio. They recorded most of Brothers at the legendary Muscle Shoals Sound Studio in Alabama. \"Tighten Up,\" produced by Danger Mouse, became their breakthrough hit, and the album won three Grammys."
  },
  {
    "id": "death-for-the-whole-world-to-see",
    "title": "...For the Whole World to See",
    "artist": "Death",
    "releaseDate": "2009-02-17",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Death were three brothers, David, Bobby and Dannis Hackney, who played fierce punk rock in Detroit in the early 1970s, before punk had a name. Record labels wanted them to change their name, and they refused, so their 1974 recordings sat unreleased. Decades later, record collectors and Bobby's own sons rediscovered the music, and Drag City released the recordings in 2009. The story was told in the documentary A Band Called Death."
  },
  {
    "id": "kings-of-leon-only-by-the-night",
    "title": "Only by the Night",
    "artist": "Kings of Leon",
    "releaseDate": "2008-09-19",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kings of Leon are three brothers and a cousin from the Followill family, raised traveling through the American South with their father, a Pentecostal preacher. After years as a cult band known for scruffy Southern rock, Only by the Night made them stadium stars. \"Use Somebody\" won the Grammy for Record of the Year, and \"Sex on Fire\" topped the UK charts. Some early fans felt the band had gone too polished."
  },
  {
    "id": "coldplay-viva-la-vida-or-death-and-all-his-friends",
    "title": "Viva la Vida or Death and All His Friends",
    "artist": "Coldplay",
    "releaseDate": "2008-06-12",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "For their fourth album, Coldplay wanted to reinvent themselves and worked with producer Brian Eno, who pushed them to experiment. The title comes from a painting by Mexican artist Frida Kahlo, and the cover is Eugène Delacroix's painting Liberty Leading the People, celebrating the French Revolution of 1830. The title track, sung from the point of view of a fallen king, is built on strings and timpani instead of guitars. It won the Grammy for Song of the Year."
  },
  {
    "id": "paramore-riot",
    "title": "Riot!",
    "artist": "Paramore",
    "releaseDate": "2007-06-12",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Hayley Williams moved to Franklin, Tennessee, as a teenager and was signed to a label at 14, but she insisted on forming a band rather than going solo. Riot!, Paramore's second album, includes \"Misery Business\" and made them one of the biggest pop punk bands. Williams later stopped performing \"Misery Business\" for a time because of lyrics she regretted."
  },
  {
    "id": "my-chemical-romance-the-black-parade",
    "title": "The Black Parade",
    "artist": "My Chemical Romance",
    "releaseDate": "2006-10-23",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Gerard Way started My Chemical Romance after witnessing the September 11 attacks in New York. The Black Parade is a concept album about a man dying of cancer, called the Patient, who imagines death arriving as a parade. With its Queen-like theatrics and marching band uniforms, \"Welcome to the Black Parade\" became an anthem for emo fans."
  },
  {
    "id": "the-hold-steady-boys-and-girls-in-america",
    "title": "Boys and Girls in America",
    "artist": "The Hold Steady",
    "releaseDate": "2006-10-03",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Hold Steady formed in Brooklyn, led by Craig Finn, originally from Minneapolis, who half-sings, half-speaks stories about parties, religion and young people in trouble. The album's title comes from a line in Jack Kerouac's On the Road. It mixes Springsteen-style rock with literary lyrics."
  },
  {
    "id": "muse-black-holes-and-revelations",
    "title": "Black Holes and Revelations",
    "artist": "Muse",
    "releaseDate": "2006-07-03",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Muse's fourth album reflects singer Matt Bellamy's interest in politics, conspiracy theories and space. It mixes their bombastic rock with dance beats, Italian Western soundtracks and funk. \"Knights of Cydonia\" is named after a region of Mars, and \"Supermassive Black Hole\" became famous after it appeared in the film Twilight. \"Starlight\" turned into one of the band's most loved sing-alongs."
  },
  {
    "id": "panic-at-the-disco-a-fever-you-can-t-sweat-out",
    "title": "A Fever You Can't Sweat Out",
    "artist": "Panic! at the Disco",
    "releaseDate": "2005-09-27",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Panic! at the Disco were teenagers from the Las Vegas suburbs when Pete Wentz of Fall Out Boy signed them after hearing their songs online. Their debut mixes pop punk with cabaret and electronic sounds. \"I Write Sins Not Tragedies,\" with its circus-themed wedding video, became a huge hit."
  },
  {
    "id": "fall-out-boy-from-under-the-cork-tree",
    "title": "From Under the Cork Tree",
    "artist": "Fall Out Boy",
    "releaseDate": "2005-05-03",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Fall Out Boy formed in the Chicago suburbs from the hardcore punk scene. Bassist Pete Wentz wrote most of the lyrics, with long, witty song titles, while Patrick Stump wrote the melodies. From Under the Cork Tree, named after a line in the children's book The Story of Ferdinand, includes \"Sugar, We're Goin Down\" and made them stars."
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
    "id": "comets-on-fire-blue-cathedral",
    "title": "Blue Cathedral",
    "artist": "Comets on Fire",
    "releaseDate": "2004-08-17",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Comets on Fire were a Santa Cruz band who played loud, explosive psychedelic rock, with singer Ethan Miller's voice fed through an Echoplex tape delay. Blue Cathedral, released on Sub Pop, combines heavy jams with moments of beauty. Guitarist Ben Chasny also leads the folk project Six Organs of Admittance."
  },
  {
    "id": "muse-absolution",
    "title": "Absolution",
    "artist": "Muse",
    "releaseDate": "2003-09-15",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Muse formed in Teignmouth, a small seaside town in Devon, England. Absolution is a grand, apocalyptic album with themes of war and the end of the world, mixing heavy guitars, classical piano and Matt Bellamy's soaring falsetto. \"Hysteria\" and \"Time Is Running Out\" became fan favorites."
  },
  {
    "id": "the-white-stripes-elephant",
    "title": "Elephant",
    "artist": "The White Stripes",
    "releaseDate": "2003-04-01",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Jack and Meg White, from Detroit, recorded Elephant in two weeks at a London studio using only equipment made before 1963. \"Seven Nation Army\" was built on a riff Jack played on a guitar through a pitch shifter to sound like a bass. He said he was saving it in case he ever got asked to do a James Bond theme. The riff became a chant at football stadiums around the world."
  },
  {
    "id": "queens-of-the-stone-age-songs-for-the-deaf",
    "title": "Songs for the Deaf",
    "artist": "Queens of the Stone Age",
    "releaseDate": "2002-08-27",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Songs for the Deaf is loosely structured as a drive across the Southern California desert from Los Angeles to Joshua Tree, with fake radio station DJs between songs. Dave Grohl of the Foo Fighters played drums, and singer Mark Lanegan joined Josh Homme and Nick Oliveri on vocals. \"No One Knows\" became the band's breakout hit. The album grew from Homme's \"desert sessions,\" jam sessions held at a studio in the desert."
  },
  {
    "id": "coldplay-a-rush-of-blood-to-the-head",
    "title": "A Rush of Blood to the Head",
    "artist": "Coldplay",
    "releaseDate": "2002-08-26",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After the success of their debut, Coldplay felt huge pressure on their second album and nearly scrapped it. Chris Martin wrote \"The Scientist\" while trying to learn George Harrison's song \"Isn't It a Pity\" on piano. \"Clocks\" came together late in the sessions and almost was saved for the next record, but became one of the band's defining songs and won a Grammy for Record of the Year. The album's darker, bolder sound made Coldplay one of the biggest bands in the world."
  },
  {
    "id": "red-hot-chili-peppers-by-the-way",
    "title": "By the Way",
    "artist": "Red Hot Chili Peppers",
    "releaseDate": "2002-07-09",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "By the Way is the album where guitarist John Frusciante's love of melody and vocal harmonies took over the Red Hot Chili Peppers' sound. Inspired by 1960s pop and doo-wop, he stacked backing vocals throughout, and the band's funk edge mostly faded. Anthony Kiedis wrote about new love and memories of Los Angeles. Bassist Flea later admitted he felt sidelined during the sessions, but the album's softer songs, like \"The Zephyr Song\" and \"Can't Stop,\" became fan favorites."
  },
  {
    "id": "mclusky-mclusky-do-dallas",
    "title": "Mclusky Do Dallas",
    "artist": "Mclusky",
    "releaseDate": "2002-05-06",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Mclusky were a trio from Cardiff, Wales, who played loud, wiry punk rock with absurd, hilarious lyrics. Mclusky Do Dallas was recorded by Steve Albini and includes \"To Hell with Good Intentions.\" The band broke up in 2005, but the album became a cult favorite for its humor and energy."
  },
  {
    "id": "rocket-from-the-tombs-the-day-the-earth-met-the-rocket-from-the-tombs",
    "title": "The Day the Earth Met the Rocket from the Tombs",
    "artist": "Rocket from the Tombs",
    "releaseDate": "2002",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Rocket from the Tombs existed for only about a year in Cleveland in 1974 and 1975. When they split, members formed two influential bands: Pere Ubu and the Dead Boys. Their songs, including \"Sonic Reducer\" and \"Final Solution,\" were later famous in those bands' versions. This collection of rough rehearsal and live tapes was released in 2002, revealing a missing link in punk history."
  },
  {
    "id": "les-rallizes-denudes-heavier-than-a-death-in-the-family",
    "title": "Heavier Than a Death in the Family",
    "artist": "Les Rallizes Dénudés",
    "releaseDate": "2002",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Les Rallizes Dénudés were a mysterious Japanese band led by Takashi Mizutani, who played extremely loud, feedback-drenched psychedelic rock and avoided official releases. Their original bassist, Moriaki Wakabayashi, took part in the 1970 hijacking of a Japan Airlines flight to North Korea. This collection of live recordings from the 1970s, released as a bootleg, became the band's best-known record."
  },
  {
    "id": "the-white-stripes-white-blood-cells",
    "title": "White Blood Cells",
    "artist": "The White Stripes",
    "releaseDate": "2001-07-03",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The White Stripes were Jack White on guitar and Meg White on drums, who presented themselves as siblings but had actually been married. White Blood Cells, recorded in about four days, brought their raw garage rock to a wide audience. The video for \"Fell in Love with a Girl,\" directed by Michel Gondry, was made with Lego bricks."
  },
  {
    "id": "parson-sound-parson-sound",
    "title": "Pärson Sound",
    "artist": "Pärson Sound",
    "releaseDate": "2001",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Pärson Sound were a Swedish collective led by Bo Anders Persson, who were inspired by minimalist composer Terry Riley after he visited Stockholm in 1967. They played long, droning, hypnotic jams in museums and parks. Their recordings from 1967 and 1968 were not released until 2001. The band later evolved into International Harvester and Träd, Gräs och Stenar, key names in Swedish experimental rock."
  },
  {
    "id": "coldplay-parachutes",
    "title": "Parachutes",
    "artist": "Coldplay",
    "releaseDate": "2000-07-10",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Coldplay formed at University College London, and Parachutes was their quiet, heartfelt debut. \"Yellow\" was written at Rockfield Studios in Wales, where Chris Martin went outside and looked up at the stars, and the first melody came to him while doing an impression of Neil Young. The video was shot in one take on a rainy beach. The album won the Grammy for Best Alternative Music Album and introduced a softer, sincere style of British rock."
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
    "id": "blink-182-enema-of-the-state",
    "title": "Enema of the State",
    "artist": "blink-182",
    "releaseDate": "1999-06-01",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "blink-182 formed in the suburbs of San Diego and were known for juvenile humor and catchy pop punk. Enema of the State was their first album with drummer Travis Barker. The video for \"All the Small Things\" parodied boy bands and pop stars, and \"What's My Age Again?\" showed them running naked through the streets."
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
    "id": "sleater-kinney-dig-me-out",
    "title": "Dig Me Out",
    "artist": "Sleater-Kinney",
    "releaseDate": "1997-04-08",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sleater-Kinney formed in Olympia, Washington, from the riot grrrl movement. They played without a bassist, with Corin Tucker's powerful voice and Carrie Brownstein's guitar. Dig Me Out was their first album with drummer Janet Weiss and made them indie rock heroes. Brownstein later co-created the TV show Portlandia."
  },
  {
    "id": "nick-cave-and-the-bad-seeds-the-boatman-s-call",
    "title": "The Boatman's Call",
    "artist": "Nick Cave and the Bad Seeds",
    "releaseDate": "1997-03-03",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Nick Cave was known for violent, dark songs, but The Boatman's Call is a quiet album of piano ballads written after the end of relationships with Brazilian journalist Viviane Carneiro and with PJ Harvey. \"Into My Arms\" is a love song that begins by doubting God's existence. He sang it at the funeral of his friend Michael Hutchence."
  },
  {
    "id": "oasis-what-s-the-story-morning-glory",
    "title": "(What's the Story) Morning Glory?",
    "artist": "Oasis",
    "releaseDate": "1995-10-02",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Brothers Noel and Liam Gallagher grew up on a council estate in Manchester, and Oasis made their working-class confidence part of the act. Noel wrote the songs, including \"Wonderwall,\" named after George Harrison's 1968 album Wonderwall Music, and \"Don't Look Back in Anger.\" The album arrived in the middle of the media-fueled \"Battle of Britpop\" with rivals Blur, and the cover shows a street in London's Soho. In 1996 Oasis played to around 250,000 people over two nights at Knebworth."
  },
  {
    "id": "foo-fighters-foo-fighters",
    "title": "Foo Fighters",
    "artist": "Foo Fighters",
    "releaseDate": "1995-07-04",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After Kurt Cobain's death, Nirvana drummer Dave Grohl recorded a set of songs alone in a week in Seattle, playing almost every instrument himself. He released them under the name Foo Fighters, borrowed from a World War II term for UFOs. The tape got so much attention that he formed a full band and became one of rock's biggest stars."
  },
  {
    "id": "yo-la-tengo-electr-o-pura",
    "title": "Electr-O-Pura",
    "artist": "Yo La Tengo",
    "releaseDate": "1995-05-02",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Yo La Tengo were formed in Hoboken, New Jersey, by the married couple Ira Kaplan and Georgia Hubley, later joined by bassist James McNew. Their name means \"I've got it\" in Spanish, from a baseball story. Electr-O-Pura mixes gentle pop songs with noisy guitar jams. The band became beloved for their decades-long consistency."
  },
  {
    "id": "nirvana-mtv-unplugged-in-new-york",
    "title": "MTV Unplugged in New York",
    "artist": "Nirvana",
    "releaseDate": "1994-11-01",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Nirvana recorded an acoustic concert for MTV in November 1993, on a stage decorated with lilies and black candles that made it look like a funeral. Instead of playing their hits, they performed lesser-known songs and covers, ending with a haunting version of Lead Belly's \"Where Did You Sleep Last Night.\" It was released after Cobain's death."
  },
  {
    "id": "tom-petty-wildflowers",
    "title": "Wildflowers",
    "artist": "Tom Petty",
    "releaseDate": "1994-11-01",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tom Petty made Wildflowers with producer Rick Rubin as his marriage was ending. It is a warm, mostly acoustic album, and he called it the most personal record he ever made. \"You Don't Know How It Feels\" became a hit, though its reference to rolling a joint was censored on some radio and TV."
  },
  {
    "id": "shellac-at-action-park",
    "title": "At Action Park",
    "artist": "Shellac",
    "releaseDate": "1994-10-24",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Shellac were a trio led by Steve Albini, the engineer who recorded Nirvana's In Utero and hundreds of other albums. At Action Park, their debut, is dry, precise and loud, with sharp, angular guitars and sarcastic lyrics. Albini refused royalties from the bands he recorded, charging a flat fee. He died in 2024."
  },
  {
    "id": "jeff-buckley-grace",
    "title": "Grace",
    "artist": "Jeff Buckley",
    "releaseDate": "1994-08-23",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jeff Buckley was the son of folk singer Tim Buckley, whom he barely knew. He built his reputation singing at a small café in New York's East Village. Grace, his only completed album, includes his famous version of Leonard Cohen's \"Hallelujah.\" In 1997, he drowned while swimming in the Mississippi River at 30."
  },
  {
    "id": "hole-live-through-this",
    "title": "Live Through This",
    "artist": "Hole",
    "releaseDate": "1994-04-12",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Hole were led by Courtney Love. Live Through This was released one week after the death of her husband, Kurt Cobain, and two months later bassist Kristen Pfaff died of an overdose. Its songs about beauty, motherhood and violence, like \"Doll Parts\" and \"Violet,\" made it one of the defining albums of the 1990s."
  },
  {
    "id": "the-offspring-smash",
    "title": "Smash",
    "artist": "The Offspring",
    "releaseDate": "1994-04-08",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Offspring formed in Orange County, California. Smash, released on the independent label Epitaph, became one of the best-selling independent albums of all time, with hits like \"Come Out and Play\" and \"Self Esteem.\" Singer Dexter Holland was a graduate student in molecular biology and later earned a PhD."
  },
  {
    "id": "rodan-rusty",
    "title": "Rusty",
    "artist": "Rodan",
    "releaseDate": "1994-04-04",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Rodan were a band from Louisville, Kentucky, whose songs shifted between quiet, tense passages and explosions of noise. Rusty, their only album, became a key record of post-rock and math rock. After they split, members formed June of 44, Rachel's and the Shipping News."
  },
  {
    "id": "soundgarden-superunknown",
    "title": "Superunknown",
    "artist": "Soundgarden",
    "releaseDate": "1994-03-08",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Superunknown was Soundgarden's commercial breakthrough, a heavy and experimental album drawing on Beatles psychedelia and Black Sabbath. Chris Cornell wrote \"Black Hole Sun\" in about 15 minutes, inspired by a TV newscaster's words he misheard. The lyrics often deal with depression and isolation. The album debuted at number one, won two Grammys, and helped Seattle grunge reach a wider audience."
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
    "id": "alice-in-chains-jar-of-flies",
    "title": "Jar of Flies",
    "artist": "Alice in Chains",
    "releaseDate": "1994-01-25",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Alice in Chains wrote and recorded Jar of Flies in about a week. Unlike their heavy albums, it is an acoustic EP with strings and gentle melodies, including \"No Excuses\" and \"Nutshell.\" It became the first EP ever to debut at number one on the Billboard 200. Singer Layne Staley died of an overdose in 2002."
  },
  {
    "id": "drive-like-jehu-yank-crime",
    "title": "Yank Crime",
    "artist": "Drive Like Jehu",
    "releaseDate": "1994",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Drive Like Jehu were a San Diego band with Rick Froberg and John Reis, who also led Rocket from the Crypt. Yank Crime is tense and intricate, with long songs built from interlocking guitars. It influenced many post-hardcore bands, and Froberg died in 2023."
  },
  {
    "id": "pearl-jam-vs",
    "title": "Vs.",
    "artist": "Pearl Jam",
    "releaseDate": "1993-10-19",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Vs. sold nearly a million copies in its first week, a record at the time, even though Pearl Jam refused to make music videos for it. The band was uneasy with fame and fought against Ticketmaster's high fees. Songs like \"Daughter\" and \"Rearviewmirror\" became fan favorites."
  },
  {
    "id": "nirvana-in-utero",
    "title": "In Utero",
    "artist": "Nirvana",
    "releaseDate": "1993-09-21",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After the huge success of Nevermind, Nirvana chose Steve Albini, known for raw, abrasive recordings, to produce In Utero. Their label worried it was too harsh, and some songs were remixed. Songs like \"Heart-Shaped Box\" and \"Serve the Servants\" deal with fame, family and illness. It was Kurt Cobain's last studio album before his death in 1994."
  },
  {
    "id": "pj-harvey-rid-of-me",
    "title": "Rid of Me",
    "artist": "PJ Harvey",
    "releaseDate": "1993-05-04",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "PJ Harvey grew up on a farm in Dorset, England. Rid of Me, recorded by Steve Albini, is raw and violent, with songs that swing from whispers to screams. Its lyrics are about obsession, gender and power, including \"50ft Queenie.\" It made Harvey one of the most acclaimed artists of the 1990s."
  },
  {
    "id": "stone-temple-pilots-core",
    "title": "Core",
    "artist": "Stone Temple Pilots",
    "releaseDate": "1992-09-29",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Stone Temple Pilots came from San Diego and were dismissed by many critics as copycats of Seattle grunge bands when Core came out. Fans did not care: \"Plush,\" with Scott Weiland's deep croon, won a Grammy, and \"Sex Type Thing\" and \"Creep\" became radio hits. Weiland later admitted he struggled with the critics' scorn, as he battled the addiction that would shadow the rest of his life."
  },
  {
    "id": "alice-in-chains-dirt",
    "title": "Dirt",
    "artist": "Alice in Chains",
    "releaseDate": "1992-09-29",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Dirt is one of the darkest albums of the grunge era. Singer Layne Staley was addicted to heroin, and many songs, like \"Junkhead\" and \"God Smack,\" describe it bluntly. Guitarist Jerry Cantrell wrote \"Rooster\" about his father, who served in the Vietnam War and was nicknamed Rooster as a boy. The heavy, harmonized vocals of Staley and Cantrell made the band's sound unmistakable. Staley died of an overdose in 2002."
  },
  {
    "id": "u2-achtung-baby",
    "title": "Achtung Baby",
    "artist": "U2",
    "releaseDate": "1991-11-18",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "U2 went to Berlin to record at Hansa Studios just after the fall of the Berlin Wall, but the sessions were tense and the band nearly broke up. The song \"One\" emerged from a jam and helped bring them back together. Achtung Baby replaced their earnest image with irony, distorted guitars and dance beats."
  },
  {
    "id": "soundgarden-badmotorfinger",
    "title": "Badmotorfinger",
    "artist": "Soundgarden",
    "releaseDate": "1991-10-08",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Soundgarden were one of the first Seattle bands to sign with a major label. Badmotorfinger, released weeks after Nirvana's Nevermind, is heavy and complex, with odd time signatures. \"Outshined\" and \"Rusty Cage\" became hits, and Johnny Cash later recorded a version of \"Rusty Cage.\""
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
    "id": "red-hot-chili-peppers-blood-sugar-sex-magik",
    "title": "Blood Sugar Sex Magik",
    "artist": "Red Hot Chili Peppers",
    "releaseDate": "1991-09-24",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Red Hot Chili Peppers recorded Blood Sugar Sex Magik with producer Rick Rubin in a Los Angeles mansion said to be haunted, with some members living there during recording. \"Under the Bridge,\" a poem about Anthony Kiedis's loneliness and drug addiction, became their biggest hit. Guitarist John Frusciante quit during the tour that followed."
  },
  {
    "id": "talk-talk-laughing-stock",
    "title": "Laughing Stock",
    "artist": "Talk Talk",
    "releaseDate": "1991-09-16",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Laughing Stock, Talk Talk's last album, was recorded at Wessex Studios in London under strict conditions: the windows were blacked out and musicians played in darkness, lit only by oil lamps. Hours of improvisation were edited down to six songs full of silence and space. Mark Hollis made one solo album and then retired from music entirely."
  },
  {
    "id": "pearl-jam-ten",
    "title": "Ten",
    "artist": "Pearl Jam",
    "releaseDate": "1991-08-27",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Pearl Jam grew out of the death of Andrew Wood, singer of Seattle band Mother Love Bone. His bandmates Stone Gossard and Jeff Ament sent instrumental demos to Eddie Vedder, a San Diego surfer working at a gas station, who wrote lyrics and flew up to join them. \"Alive\" turns Vedder's discovery that his father was really his stepfather into song, and \"Jeremy\" tells the true story of a Texas teenager's suicide in his classroom."
  },
  {
    "id": "the-jesus-lizard-goat",
    "title": "Goat",
    "artist": "The Jesus Lizard",
    "releaseDate": "1991-03-15",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Jesus Lizard were a band from Chicago, originally from Texas, led by singer David Yow, who was famous for diving into crowds and stripping on stage. Goat, recorded by Steve Albini, has tight, menacing grooves and Yow's unhinged vocals. It is considered a cornerstone of 1990s noise rock."
  },
  {
    "id": "the-electric-eels-god-says-fuck-you",
    "title": "God Says Fuck You",
    "artist": "The Electric Eels",
    "releaseDate": "1991",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "The Electric Eels were a Cleveland band in the mid-1970s whose shows often ended in fights or arrests. They played only a handful of concerts and wore rat traps and safety pins before punk fashion existed. This collection of their rough recordings, released years after they split, revealed them as one of America's first punk bands."
  },
  {
    "id": "fugazi-repeater",
    "title": "Repeater",
    "artist": "Fugazi",
    "releaseDate": "1990-04-19",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Fugazi were a band from Washington, D.C., led by Ian MacKaye, who had founded the hardcore band Minor Threat and the label Dischord. They charged only five dollars for shows, insisted on all-ages concerts, and refused to sell merchandise. Repeater, their first full album, mixes tense, angular guitars with lyrics criticizing consumerism and violence."
  },
  {
    "id": "the-gories-i-know-you-fine-but-how-you-doin",
    "title": "I Know You Fine, But How You Doin'",
    "artist": "The Gories",
    "releaseDate": "1990",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "The Gories were a Detroit garage rock trio with no bass player, led by Mick Collins. They played raw, primitive rhythm and blues with cheap equipment. Though they had little success, Jack White of the White Stripes was a fan, and their stripped-down style helped inspire the garage rock revival of the early 2000s."
  },
  {
    "id": "nirvana-bleach",
    "title": "Bleach",
    "artist": "Nirvana",
    "releaseDate": "1989-06-15",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Nirvana recorded their debut album in Seattle with producer Jack Endino for about $600. Released on the independent label Sub Pop, Bleach is heavy and sludgy, but \"About a Girl\" revealed Kurt Cobain's gift for pop melody. After the success of Nevermind, Bleach became one of the best-selling independent records."
  },
  {
    "id": "tom-petty-full-moon-fever",
    "title": "Full Moon Fever",
    "artist": "Tom Petty",
    "releaseDate": "1989-04-24",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Tom Petty's first solo album was made in guitarist Mike Campbell's garage with producer Jeff Lynne of ELO, his bandmate in the Traveling Wilburys. \"Free Fallin'\" was written on the spot after Petty sang a line just to amuse Lynne. His record label first rejected the album, saying it had no hits, but it became his best-selling record with \"Free Fallin',\" \"I Won't Back Down\" and \"Runnin' Down a Dream.\""
  },
  {
    "id": "simply-saucer-cyborgs-revisited",
    "title": "Cyborgs Revisited",
    "artist": "Simply Saucer",
    "releaseDate": "1989",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Simply Saucer came from Hamilton, Ontario, and in the mid-1970s played a mix of space rock and proto-punk, influenced by the Velvet Underground and the Stooges. They could barely find gigs and never released an album while active. In 1989, a small label released their old studio and live recordings as Cyborgs Revisited, and the band was rediscovered as Canadian punk pioneers."
  },
  {
    "id": "mudhoney-superfuzz-bigmuff",
    "title": "Superfuzz Bigmuff",
    "artist": "Mudhoney",
    "releaseDate": "1988-10-01",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mudhoney formed in Seattle from the ashes of Green River, whose other members went on to form Pearl Jam. Named after two guitar pedals, Superfuzz Bigmuff is dirty, sludgy garage punk that helped define the early grunge sound on the Sub Pop label. Kurt Cobain admired them deeply."
  },
  {
    "id": "talk-talk-spirit-of-eden",
    "title": "Spirit of Eden",
    "artist": "Talk Talk",
    "releaseDate": "1988-09-12",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Talk Talk began as a synth-pop band with hits like \"It's My Life,\" but by Spirit of Eden, Mark Hollis wanted to make something completely different. They spent months improvising with dozens of musicians in a darkened church studio and edited the results into slow, quiet pieces. The label was horrified and sued the band, but it later became a foundation of post-rock."
  },
  {
    "id": "dead-moon-in-the-graveyard",
    "title": "In the Graveyard",
    "artist": "Dead Moon",
    "releaseDate": "1988",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Dead Moon were Fred and Toody Cole, a married couple from Portland, Oregon, with drummer Andrew Loomis. They ran everything themselves, recording on old equipment and cutting their own records on a lathe that had once been used to master the Kingsmen's \"Louie Louie.\" Their raw garage punk and fierce independence made them heroes of the underground."
  },
  {
    "id": "dinosaur-jr-you-re-living-all-over-me",
    "title": "You're Living All Over Me",
    "artist": "Dinosaur Jr.",
    "releaseDate": "1987-12-14",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Dinosaur Jr. formed in Amherst, Massachusetts, led by guitarist J Mascis, who mixed loud, distorted guitar solos with lazy, mumbled vocals. You're Living All Over Me, released by SST Records, combined hardcore noise with classic rock melodies and influenced the grunge and alternative bands of the 1990s."
  },
  {
    "id": "def-leppard-hysteria",
    "title": "Hysteria",
    "artist": "Def Leppard",
    "releaseDate": "1987-08-03",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "On New Year's Eve 1984, Def Leppard drummer Rick Allen lost his left arm in a car crash. Rather than replace him, the band waited while he learned to play a custom electronic kit, using his feet to trigger the sounds his arm used to play. Producer Mutt Lange spent years perfecting the album, aiming for a record where every song could be a hit single. It worked: seven singles charted in the US, including \"Pour Some Sugar on Me,\" and Hysteria sold more than 20 million copies."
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
    "id": "u2-the-joshua-tree",
    "title": "The Joshua Tree",
    "artist": "U2",
    "releaseDate": "1987-03-09",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "U2 made The Joshua Tree while fascinated by America, its music, landscapes and politics. Working with producers Brian Eno and Daniel Lanois, they created wide, open sounds to match the desert. \"Where the Streets Have No Name\" was partly inspired by Bono's realization that in Belfast you could tell someone's religion and income by the street they lived on. \"Bullet the Blue Sky\" protests US involvement in Central America. The title comes from a tree native to the Mojave Desert."
  },
  {
    "id": "big-black-songs-about-fucking",
    "title": "Songs About Fucking",
    "artist": "Big Black",
    "releaseDate": "1987",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Big Black were Steve Albini's first band, using a drum machine named Roland instead of a drummer. Songs About Fucking is harsh and abrasive, with metallic guitars and disturbing lyrics about violence and human cruelty. The band broke up before it was even released, and it became one of the defining records of noise rock."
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
    "id": "the-fall-this-nation-s-saving-grace",
    "title": "This Nation's Saving Grace",
    "artist": "The Fall",
    "releaseDate": "1985-09-23",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Fall were led by Mark E. Smith, who changed band members dozens of times over 40 years, and whose rambling, sarcastic delivery was unique. This Nation's Saving Grace, with American guitarist Brix Smith, his wife at the time, is one of their most accessible albums."
  },
  {
    "id": "the-replacements-tim",
    "title": "Tim",
    "artist": "The Replacements",
    "releaseDate": "1985-09-18",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Replacements were a Minneapolis band famous for drunken, chaotic concerts. Tim was their first album on a major label and features some of Paul Westerberg's finest songs, including \"Bastards of Young\" and \"Left of the Dial,\" about college radio. Guitarist Bob Stinson was fired soon after due to his drinking."
  },
  {
    "id": "dire-straits-brothers-in-arms",
    "title": "Brothers in Arms",
    "artist": "Dire Straits",
    "releaseDate": "1985-05-17",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Brothers in Arms was one of the first albums recorded digitally and one of the first to sell more on CD than on vinyl. \"Money for Nothing,\" which features Sting, was inspired by a delivery man Mark Knopfler overheard in a store mocking the musicians on MTV, and its video became an MTV hit itself. The title track was inspired by the Falklands War. The album sold more than 30 million copies."
  },
  {
    "id": "husker-du-new-day-rising",
    "title": "New Day Rising",
    "artist": "Hüsker Dü",
    "releaseDate": "1985",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Hüsker Dü were a Minneapolis hardcore trio whose two songwriters, Bob Mould and Grant Hart, increasingly mixed fury with melody. New Day Rising, recorded at speed with buzzing walls of guitar, showed that punk could carry pop hooks. It influenced Nirvana, the Pixies and many alternative bands."
  },
  {
    "id": "rites-of-spring-rites-of-spring",
    "title": "Rites of Spring",
    "artist": "Rites of Spring",
    "releaseDate": "1985",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Rites of Spring were a Washington, D.C., band led by Guy Picciotto, with drummer Brendan Canty. Their only album mixed hardcore punk with raw emotional lyrics, and it is often called the start of emo. Picciotto and Canty later joined Ian MacKaye in Fugazi."
  },
  {
    "id": "squirrel-bait-squirrel-bait",
    "title": "Squirrel Bait",
    "artist": "Squirrel Bait",
    "releaseDate": "1985",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Squirrel Bait were teenagers from Louisville, Kentucky, who played melodic, noisy punk influenced by Hüsker Dü. Their debut was released while some members were still in high school. Members later formed influential bands including Slint and Bastro."
  },
  {
    "id": "the-replacements-let-it-be",
    "title": "Let It Be",
    "artist": "The Replacements",
    "releaseDate": "1984-10-02",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Replacements were a scrappy Minneapolis band known for drunken, chaotic concerts. Their album Let It Be cheekily borrowed its title from the Beatles. Paul Westerberg's songs mix punk with heartfelt ballads, including \"Unsatisfied\" and \"Androgynous.\" Peter Buck of R.E.M. played guitar on \"I Will Dare.\" It is regarded as one of the great albums of 1980s American indie rock."
  },
  {
    "id": "bruce-springsteen-born-in-the-u-s-a",
    "title": "Born in the U.S.A.",
    "artist": "Bruce Springsteen",
    "releaseDate": "1984-06-04",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Born in the U.S.A. turned Bruce Springsteen into a superstar. Its title track is a bitter song about a Vietnam veteran coming home to no work and no help, but its booming chorus was often mistaken for patriotic flag-waving, including by Ronald Reagan, who praised Springsteen during his 1984 campaign. The album produced seven Top 10 singles, including \"Dancing in the Dark.\" The cover, photographed by Annie Leibovitz, shows Springsteen from behind in front of an American flag."
  },
  {
    "id": "van-halen-1984",
    "title": "1984",
    "artist": "Van Halen",
    "releaseDate": "1984-01-09",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Eddie Van Halen built his own studio, 5150, behind his house so he could experiment freely. On 1984 he added synthesizers to his guitar sound, a choice that worried his bandmates. \"Jump,\" built on an Oberheim synthesizer riff, became the band's only US number one. The album also includes \"Panama\" and \"Hot for Teacher.\" It was singer David Lee Roth's last album with the band until 2012."
  },
  {
    "id": "husker-du-zen-arcade",
    "title": "Zen Arcade",
    "artist": "Hüsker Dü",
    "releaseDate": "1984",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Hüsker Dü were a Minneapolis hardcore punk trio who broke the rules of hardcore with Zen Arcade, a double album concept record about a boy who runs away from a troubled home, only to find the world outside just as hard. Recorded in about 85 hours and mostly in first takes, it mixes fast punk with acoustic songs, piano and psychedelia. It showed that punk bands could make ambitious albums."
  },
  {
    "id": "minutemen-double-nickels-on-the-dime",
    "title": "Double Nickels on the Dime",
    "artist": "Minutemen",
    "releaseDate": "1984",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Minutemen were from San Pedro, California, and their songs were short, jazzy and political. Double Nickels on the Dime is a sprawling 45-song double album; the title mocks Sammy Hagar's song \"I Can't Drive 55\" by promising to drive at exactly 55 miles per hour. The songs mix punk, funk and folk, plus a song about the band's own van. Singer-guitarist D. Boon died in a van accident in 1985."
  },
  {
    "id": "meat-puppets-meat-puppets-ii",
    "title": "Meat Puppets II",
    "artist": "Meat Puppets",
    "releaseDate": "1984",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Meat Puppets were brothers Curt and Cris Kirkwood from Phoenix, who started as a hardcore punk band. Meat Puppets II surprised fans with country, psychedelia and desert imagery. Kurt Cobain loved it, and Nirvana invited the Kirkwood brothers to play three of its songs on MTV Unplugged in New York."
  },
  {
    "id": "the-police-synchronicity",
    "title": "Synchronicity",
    "artist": "The Police",
    "releaseDate": "1983-06-17",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Police were barely speaking to each other while making Synchronicity, recording their parts in separate rooms on the Caribbean island of Montserrat. The title comes from psychologist Carl Jung's idea of meaningful coincidences. \"Every Breath You Take,\" which sounds like a love song, was written by Sting during the breakdown of his marriage and is really about obsession and control. It was the band's last studio album."
  },
  {
    "id": "zz-top-eliminator",
    "title": "Eliminator",
    "artist": "ZZ Top",
    "releaseDate": "1983-03-23",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "ZZ Top were a Texas blues-rock trio whose two long-bearded members became famous images, while their drummer, ironically named Frank Beard, was clean-shaven. Eliminator added synthesizers and drum machines to their boogie rock. Its videos, featuring a red 1933 Ford hot rod, made them MTV stars."
  },
  {
    "id": "mission-of-burma-vs",
    "title": "Vs.",
    "artist": "Mission of Burma",
    "releaseDate": "1982-10-11",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mission of Burma were a Boston post-punk band known for incredibly loud concerts and complex songs, with tape loops manipulated live by their sound engineer. Vs. was their only full studio album of their first era. Guitarist Roger Miller developed severe tinnitus from the volume, which forced the band to break up in 1983. They reunited in 2002."
  },
  {
    "id": "bruce-springsteen-nebraska",
    "title": "Nebraska",
    "artist": "Bruce Springsteen",
    "releaseDate": "1982-09-30",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bruce Springsteen recorded demos for Nebraska alone in his bedroom on a four-track cassette recorder. When he tried recording the songs with the E Street Band, he felt they lost their power, so he released the home recordings. The songs are bleak stories about killers, desperate workers and broken families in America."
  },
  {
    "id": "roxy-music-avalon",
    "title": "Avalon",
    "artist": "Roxy Music",
    "releaseDate": "1982-05-28",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Avalon was Roxy Music's final album, a smooth and atmospheric record far from their wild early sound. Bryan Ferry, inspired by the legend of King Arthur, created a lush, romantic mood. \"More Than This\" became a classic, later famously sung by Bill Murray in the film Lost in Translation."
  },
  {
    "id": "the-clash-combat-rock",
    "title": "Combat Rock",
    "artist": "The Clash",
    "releaseDate": "1982-05-14",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Combat Rock was the Clash's biggest commercial success and the last album with their classic lineup. \"Rock the Casbah\" was inspired by reports that Iran had banned Western music after its 1979 revolution, and drummer Topper Headon wrote most of its music. Soon after, Headon was fired because of his heroin addiction. \"Should I Stay or Should I Go\" later became a UK number one in 1991 after appearing in a Levi's jeans advert."
  },
  {
    "id": "toto-toto-iv",
    "title": "Toto IV",
    "artist": "Toto",
    "releaseDate": "1982-04-08",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Toto were top Los Angeles session musicians who had played on records by stars like Boz Scaggs and Steely Dan. Toto IV was their comeback after two disappointing albums. Keyboardist David Paich wrote \"Africa\" about a man romanticizing a place he had never visited, inspired by documentaries he had seen. \"Rosanna\" was a hit too, and the album won the Grammy for Album of the Year. \"Africa\" later became a beloved internet meme and a staple of karaoke nights."
  },
  {
    "id": "bad-brains-bad-brains",
    "title": "Bad Brains",
    "artist": "Bad Brains",
    "releaseDate": "1982-02-05",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Bad Brains started as a jazz fusion band in Washington, D.C., before discovering punk and becoming one of the fastest bands in the world. They also played reggae, inspired by their Rastafarian faith. After being banned from many D.C. clubs, they wrote \"Banned in D.C.\" Their debut album was first released only on cassette and became a hardcore landmark."
  },
  {
    "id": "journey-escape",
    "title": "Escape",
    "artist": "Journey",
    "releaseDate": "1981-07-20",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Escape was Journey's first album with keyboardist Jonathan Cain, who came from the band the Babys. Cain kept a notebook of song ideas, and one phrase his father told him when he was struggling as a young musician in Los Angeles, \"don't stop believin',\" became the band's signature song. Escape topped the Billboard 200. Decades later, \"Don't Stop Believin'\" found new generations of fans through the final scene of The Sopranos in 2007 and the TV show Glee."
  },
  {
    "id": "siouxsie-and-the-banshees-juju",
    "title": "Juju",
    "artist": "Siouxsie and the Banshees",
    "releaseDate": "1981-06-19",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Siouxsie and the Banshees formed in London's punk scene, with Siouxsie Sioux becoming an icon with her dramatic makeup. Juju, with John McGeoch's inventive guitar, is dark and atmospheric, with songs like \"Spellbound\" and \"Arabian Knights.\" It is considered a foundation of gothic rock."
  },
  {
    "id": "rush-moving-pictures",
    "title": "Moving Pictures",
    "artist": "Rush",
    "releaseDate": "1981-02-12",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Rush were a Toronto trio known for long, complex songs, and Moving Pictures tightened them into radio-friendly form without losing their musicianship. Drummer Neil Peart wrote \"Limelight\" about how uncomfortable he felt with fame and fans. \"Tom Sawyer\" was co-written with poet Pye Dubois. The cover is a triple pun: movers carry paintings, onlookers are emotionally moved, and a film crew shoots the scene."
  },
  {
    "id": "the-gun-club-fire-of-love",
    "title": "Fire of Love",
    "artist": "The Gun Club",
    "releaseDate": "1981",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Gun Club's singer Jeffrey Lee Pierce was a Los Angeles punk who was also obsessed with Delta blues and reggae. Fire of Love mixes punk speed with dark blues stories of voodoo and murder, including a version of Robert Johnson's \"Preaching the Blues.\" The album influenced later bands like the White Stripes. Pierce died in 1996 at age 37."
  },
  {
    "id": "black-flag-damaged",
    "title": "Damaged",
    "artist": "Black Flag",
    "releaseDate": "1981",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Black Flag were a hardcore punk band from Hermosa Beach, California, led by guitarist Greg Ginn. Damaged was their first album with singer Henry Rollins, a former ice cream shop manager from Washington, D.C. The distributor MCA refused to release it, calling it \"anti-parent,\" which led to legal trouble for the band's label, SST."
  },
  {
    "id": "television-personalities-and-don-t-the-kids-just-love-it",
    "title": "...And Don't the Kids Just Love It",
    "artist": "Television Personalities",
    "releaseDate": "1981",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Television Personalities were a London band led by Dan Treacy, who made fragile, homemade-sounding pop songs inspired by 1960s mod culture. Their debut album includes \"I Know Where Syd Barrett Lives,\" a song about the reclusive former Pink Floyd singer. They influenced indie pop bands for decades, though Treacy struggled with mental illness and homelessness."
  },
  {
    "id": "talking-heads-remain-in-light",
    "title": "Remain in Light",
    "artist": "Talking Heads",
    "releaseDate": "1980-10-08",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "For Remain in Light, Talking Heads and producer Brian Eno built songs from long jams and looped grooves, inspired by Nigerian Afrobeat musician Fela Kuti. David Byrne improvised his vocals over the music, and for \"Once in a Lifetime\" he drew on the rhythm of radio preachers. The album expanded the band to include extra musicians, and its polyrhythmic sound influenced decades of indie and dance music."
  },
  {
    "id": "dead-kennedys-fresh-fruit-for-rotting-vegetables",
    "title": "Fresh Fruit for Rotting Vegetables",
    "artist": "Dead Kennedys",
    "releaseDate": "1980-09-02",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Dead Kennedys were a San Francisco punk band led by Jello Biafra, who ran for mayor of San Francisco in 1979 and finished fourth. Fresh Fruit for Rotting Vegetables is full of sharp political satire, including \"California Über Alles,\" which mocks Governor Jerry Brown, and \"Holiday in Cambodia,\" about privileged Westerners."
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
    "id": "joy-division-closer",
    "title": "Closer",
    "artist": "Joy Division",
    "releaseDate": "1980-07-18",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Joy Division recorded Closer in London in early 1980. Two months before its release, singer Ian Curtis died by suicide on the eve of the band's first American tour. Its funereal cover, a photo of a tomb in an Italian cemetery chosen before his death, took on a painful meaning. The remaining members went on to form New Order."
  },
  {
    "id": "queen-the-game",
    "title": "The Game",
    "artist": "Queen",
    "releaseDate": "1980-06-30",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Recorded mostly in Munich, The Game was the first Queen album to use synthesizers, which the band had proudly avoided for years. Freddie Mercury wrote \"Crazy Little Thing Called Love,\" a tribute to Elvis-style rockabilly, in just a few minutes. Bassist John Deacon wrote \"Another One Bites the Dust\" after hanging out with the funk band Chic, and its bass line echoes their hit \"Good Times.\" Encouraged by Michael Jackson, the band released it as a single, and it topped the US charts."
  },
  {
    "id": "x-los-angeles",
    "title": "Los Angeles",
    "artist": "X",
    "releaseDate": "1980-04-26",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "X were a Los Angeles punk band whose singers John Doe and Exene Cervenka wrote poetic songs about the city's seedy underside and harmonized in an unusual, clashing way. Their debut was produced by Ray Manzarek of the Doors, who also played organ and helped them cover the Doors' \"Soul Kitchen.\" Guitarist Billy Zoom brought rockabilly into their punk sound."
  },
  {
    "id": "the-feelies-crazy-rhythms",
    "title": "Crazy Rhythms",
    "artist": "The Feelies",
    "releaseDate": "1980",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Feelies came from Haledon, New Jersey, and played nervous, jittery guitar pop built on fast strumming and multiple percussionists. Their debut, Crazy Rhythms, includes a cover of the Beatles' \"Everybody's Got Something to Hide Except Me and My Monkey.\" It sold little, but bands like R.E.M. and Yo La Tengo were inspired by it. The band only played a few gigs a year, often on holidays."
  },
  {
    "id": "wipers-is-this-real",
    "title": "Is This Real?",
    "artist": "Wipers",
    "releaseDate": "1980",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Wipers came from Portland, Oregon, led by guitarist Greg Sage, who refused to tour much or play the music business game. Is This Real? is raw, fast and full of anxious songs about alienation. The band was little known outside the Northwest, but Kurt Cobain counted them among his favorites and Nirvana covered two of their songs, bringing new attention to Sage's music."
  },
  {
    "id": "pretenders-pretenders",
    "title": "Pretenders",
    "artist": "Pretenders",
    "releaseDate": "1980",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Chrissie Hynde grew up in Akron, Ohio, moved to London, and wrote for the music paper NME before forming the Pretenders. Their debut mixes punk energy with pop melodies and includes \"Brass in Pocket.\" In 1982 and 1983, guitarist James Honeyman-Scott and bassist Pete Farndon both died from drug overdoses."
  },
  {
    "id": "the-cramps-songs-the-lord-taught-us",
    "title": "Songs the Lord Taught Us",
    "artist": "The Cramps",
    "releaseDate": "1980",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Cramps were Lux Interior and Poison Ivy, a married couple who mixed 1950s rockabilly with horror movies and punk, creating psychobilly. Their debut was recorded in Memphis with producer Alex Chilton of Big Star. Their wild live shows included a famous concert at a California psychiatric hospital."
  },
  {
    "id": "pylon-gyrate",
    "title": "Gyrate",
    "artist": "Pylon",
    "releaseDate": "1980",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Pylon were art students from Athens, Georgia, who started the band almost as an art project. Their danceable, minimal post-punk was led by Vanessa Briscoe's shouted vocals. R.E.M. called them the best band in Athens, but Pylon never achieved wide success."
  },
  {
    "id": "bobb-trimble-iron-curtain-innocence",
    "title": "Iron Curtain Innocence",
    "artist": "Bobb Trimble",
    "releaseDate": "1980",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Bobb Trimble was a teenager from Massachusetts who self-released his dreamy psychedelic pop albums. Iron Curtain Innocence was recorded with local musicians and pressed in small numbers. It went almost unheard at the time, but collectors rediscovered it decades later and it was reissued."
  },
  {
    "id": "the-clash-london-calling",
    "title": "London Calling",
    "artist": "The Clash",
    "releaseDate": "1979-12-14",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "London Calling was the Clash's leap beyond punk, mixing reggae, rockabilly, ska, jazz and pop into a double album sold for the price of a single LP. The title track was inspired by fears of nuclear accidents and the River Thames flooding London. The cover photo shows bassist Paul Simonon smashing his bass onstage in New York, framed by lettering copied from Elvis Presley's debut album. \"Train in Vain,\" added so late it was left off the track list, became their first US hit."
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
    "id": "tom-petty-and-the-heartbreakers-damn-the-torpedoes",
    "title": "Damn the Torpedoes",
    "artist": "Tom Petty and the Heartbreakers",
    "releaseDate": "1979-10-19",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "When their label was sold, Tom Petty refused to be treated like property and declared bankruptcy to fight his contract. The battle shaped Damn the Torpedoes, named after a quote attributed to Admiral David Farragut, meaning push ahead whatever the danger. Songs like \"Refugee\" and \"Even the Losers\" have the defiance of someone with nothing to lose. It became the band's breakthrough."
  },
  {
    "id": "fleetwood-mac-tusk",
    "title": "Tusk",
    "artist": "Fleetwood Mac",
    "releaseDate": "1979-10-12",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After the huge success of Rumours, Lindsey Buckingham pushed Fleetwood Mac to make something stranger, influenced by punk and new wave. Tusk was a sprawling double album that cost over a million dollars to make. Its title track features the USC Trojan Marching Band. It sold less than Rumours but is now admired for its daring."
  },
  {
    "id": "gang-of-four-entertainment",
    "title": "Entertainment!",
    "artist": "Gang of Four",
    "releaseDate": "1979-09-25",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Gang of Four formed at the University of Leeds, and their lyrics were influenced by Marxist theory and critiques of consumer culture. Entertainment! combines jagged, choppy guitar with funky bass and drums. It influenced bands from Red Hot Chili Peppers to Franz Ferdinand, and Kurt Cobain listed it among his favorite albums."
  },
  {
    "id": "talking-heads-fear-of-music",
    "title": "Fear of Music",
    "artist": "Talking Heads",
    "releaseDate": "1979-08-03",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Fear of Music was Talking Heads' second album with producer Brian Eno. Its songs are about anxiety in modern life, from \"Life During Wartime\" to \"Animals.\" The opener, \"I Zimbra,\" sets a nonsense poem by the Dada artist Hugo Ball to African-influenced rhythms, pointing toward Remain in Light."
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
    "id": "neil-young-and-crazy-horse-rust-never-sleeps",
    "title": "Rust Never Sleeps",
    "artist": "Neil Young & Crazy Horse",
    "releaseDate": "1979-06-22",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Rust Never Sleeps splits into a quiet acoustic side and a roaring electric side with Crazy Horse. The title came from a slogan for a rust-proofing product, suggested by the art-punk band Devo, and Young took it as a warning about artists growing stale. \"Hey Hey, My My\" mentions Johnny Rotten of the Sex Pistols, whose punk energy Young admired. Its line \"it's better to burn out than to fade away\" was later quoted in Kurt Cobain's suicide note."
  },
  {
    "id": "joy-division-unknown-pleasures",
    "title": "Unknown Pleasures",
    "artist": "Joy Division",
    "releaseDate": "1979-06-15",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Joy Division formed in Salford, near Manchester, after seeing the Sex Pistols. Producer Martin Hannett gave Unknown Pleasures a cold, spacious sound. Its cover, designed by Peter Saville, shows radio waves from a pulsar, taken from an astronomy encyclopedia, and became one of the most famous images in rock. Singer Ian Curtis suffered from epilepsy and depression."
  },
  {
    "id": "the-pop-group-y",
    "title": "Y",
    "artist": "The Pop Group",
    "releaseDate": "1979-04-20",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Pop Group were a Bristol band who were still teenagers when they recorded Y. Produced by reggae musician Dennis Bovell, it mixes punk with funk, free jazz and heavy dub effects, and Mark Stewart's lyrics are angry political statements. It influenced Bristol's later trip-hop scene."
  },
  {
    "id": "supertramp-breakfast-in-america",
    "title": "Breakfast in America",
    "artist": "Supertramp",
    "releaseDate": "1979-03-29",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Supertramp were a British band who had moved to Los Angeles. Breakfast in America reflects their mixed feelings about America, with \"The Logical Song\" and \"Goodbye Stranger.\" Its cover shows a waitress posing like the Statue of Liberty in front of a New York skyline made of breakfast items. It became their best-selling album by far."
  },
  {
    "id": "swell-maps-a-trip-to-marineville",
    "title": "A Trip to Marineville",
    "artist": "Swell Maps",
    "releaseDate": "1979",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Swell Maps were a group of friends from Solihull, near Birmingham, including brothers Nikki Sudden and Epic Soundtracks. They recorded noisy, playful post-punk at home and in cheap studios, mixing pop songs with long experimental pieces. A Trip to Marineville was praised by critics but sold little. It later influenced bands like Sonic Youth and Pavement."
  },
  {
    "id": "chrome-half-machine-lip-moves",
    "title": "Half Machine Lip Moves",
    "artist": "Chrome",
    "releaseDate": "1979",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Chrome were a San Francisco band led by Damon Edge and guitarist Helios Creed. Half Machine Lip Moves mixes distorted punk guitars with sci-fi tape effects, radio static and electronics. It sounds like rock music from a broken spaceship, and it influenced industrial music and noise rock, although the band stayed largely unknown."
  },
  {
    "id": "the-raincoats-the-raincoats",
    "title": "The Raincoats",
    "artist": "The Raincoats",
    "releaseDate": "1979",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Raincoats were a London punk band, mostly women, who could barely play their instruments when they started, and turned that into a strength. Their debut includes a scratchy cover of the Kinks' \"Lola.\" Kurt Cobain loved the album so much that he tracked down a copy in London and wrote the liner notes for its 1993 reissue."
  },
  {
    "id": "this-heat-this-heat",
    "title": "This Heat",
    "artist": "This Heat",
    "releaseDate": "1979",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "This Heat were a London trio who recorded in a former meat locker they called Cold Storage. Their debut album mixes noise, tape loops, rock and silence, and their lyrics often dealt with the fear of nuclear war. They influenced post-rock and experimental bands for decades."
  },
  {
    "id": "cheap-trick-cheap-trick-at-budokan",
    "title": "Cheap Trick at Budokan",
    "artist": "Cheap Trick",
    "releaseDate": "1978-10-08",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Cheap Trick were from Rockford, Illinois, and were far more popular in Japan than at home. Their concert at the Nippon Budokan in Tokyo, filled with screaming fans, was released as a live album meant only for Japan. Imports sold so well in the US that it was released there, and the live \"I Want You to Want Me\" became a hit."
  },
  {
    "id": "blondie-parallel-lines",
    "title": "Parallel Lines",
    "artist": "Blondie",
    "releaseDate": "1978-09-23",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Blondie formed in New York's punk scene around singer Debbie Harry and guitarist Chris Stein. Producer Mike Chapman pushed them to make tight, polished pop on Parallel Lines. \"Heart of Glass,\" a disco-flavored song, angered some punk fans but became a number one hit around the world."
  },
  {
    "id": "the-who-who-are-you",
    "title": "Who Are You",
    "artist": "The Who",
    "releaseDate": "1978-08-18",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Who Are You was the last album the Who made with drummer Keith Moon, who died of an overdose less than a month after its release. On the cover, he sits in a chair marked \"Not to Be Taken Away.\" The title track was inspired by Pete Townshend's night out with members of the Sex Pistols, and it later became the theme of the TV show CSI."
  },
  {
    "id": "the-rolling-stones-some-girls",
    "title": "Some Girls",
    "artist": "The Rolling Stones",
    "releaseDate": "1978-06-09",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Some Girls was the Rolling Stones' response to the punk and disco of 1970s New York. \"Miss You\" brought a disco groove into their music and became a number one hit. It was made while Keith Richards faced serious heroin charges in Toronto, and it became one of their best-selling albums."
  },
  {
    "id": "the-cars-the-cars",
    "title": "The Cars",
    "artist": "The Cars",
    "releaseDate": "1978-06-06",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Cars came from Boston and were led by singer-songwriter Ric Ocasek. Their debut mixed punk energy with sleek synthesizers and pop hooks, and almost every song, including \"Just What I Needed\" and \"My Best Friend's Girl,\" became a radio staple. It stayed on the Billboard chart for over two years."
  },
  {
    "id": "bruce-springsteen-darkness-on-the-edge-of-town",
    "title": "Darkness on the Edge of Town",
    "artist": "Bruce Springsteen",
    "releaseDate": "1978-06-02",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After Born to Run, a legal battle with his former manager kept Bruce Springsteen out of the studio for about a year. Darkness on the Edge of Town is tougher and bleaker, with songs about working people struggling with disappointment, like \"Badlands\" and \"The Promised Land.\" He wrote dozens of songs and left many off the album."
  },
  {
    "id": "elvis-costello-and-the-attractions-this-year-s-model",
    "title": "This Year's Model",
    "artist": "Elvis Costello and the Attractions",
    "releaseDate": "1978-03-17",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Elvis Costello, born Declan MacManus, worked as a computer operator before his music career took off. This Year's Model was his first album with the Attractions, full of angry, witty songs. On Saturday Night Live, he stopped a song mid-performance and launched into \"Radio Radio,\" which got him banned from the show for years."
  },
  {
    "id": "buzzcocks-another-music-in-a-different-kitchen",
    "title": "Another Music in a Different Kitchen",
    "artist": "Buzzcocks",
    "releaseDate": "1978-03-10",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Buzzcocks were from Manchester and organized the Sex Pistols' first concert in the city in 1976, a show that inspired many future bands. Their debut album, led by Pete Shelley's catchy songs about love and frustration, showed how punk could be melodic and witty."
  },
  {
    "id": "patti-smith-group-easter",
    "title": "Easter",
    "artist": "Patti Smith Group",
    "releaseDate": "1978-03-02",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "In 1977, Patti Smith fell from a stage in Tampa and broke vertebrae in her neck, and she spent months recovering. Easter was her comeback. It includes \"Because the Night,\" co-written with Bruce Springsteen, which became her only big hit. The cover shows her with visible underarm hair, which shocked some people."
  },
  {
    "id": "van-halen-van-halen",
    "title": "Van Halen",
    "artist": "Van Halen",
    "releaseDate": "1978-02-10",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Van Halen were a party band from Pasadena when Gene Simmons of Kiss paid for their demo. Their debut, recorded in just a few weeks, introduced Eddie Van Halen's two-handed tapping technique on the instrumental \"Eruption.\" He built his guitars from spare parts and painted them with stripes. The album also includes a high-energy cover of the Kinks' \"You Really Got Me\" and \"Runnin' with the Devil.\""
  },
  {
    "id": "pere-ubu-the-modern-dance",
    "title": "The Modern Dance",
    "artist": "Pere Ubu",
    "releaseDate": "1978",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Pere Ubu came from Cleveland, Ohio, and took their name from Alfred Jarry's absurdist play Ubu Roi. Their debut album mixes garage rock with factory noises, synthesizer squeals and David Thomas's yelping vocals, capturing the feel of the decaying industrial city. They called their style \"avant-garage.\" The Modern Dance sold poorly but influenced post-punk bands across Britain and America."
  },
  {
    "id": "big-star-third-sister-lovers",
    "title": "Third/Sister Lovers",
    "artist": "Big Star",
    "releaseDate": "1978",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Big Star's third album was recorded in 1974 in Memphis as the band fell apart, with Alex Chilton working with producer Jim Dickinson and his girlfriend Lesa Aldridge. The songs are fragile and broken, like \"Holocaust\" and \"Kangaroo,\" alongside the sweet \"Thirteen\"-style ballad \"Blue Moon.\" It was shelved for four years, then released to small acclaim, and later became a cult favorite."
  },
  {
    "id": "queen-news-of-the-world",
    "title": "News of the World",
    "artist": "Queen",
    "releaseDate": "1977-10-28",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Queen made News of the World as punk was sweeping Britain and critics were calling bands like them bloated. After a crowd sang along so loudly at a 1977 concert that it moved the band, Brian May and Freddie Mercury wrote songs designed for audiences to join in. The result was \"We Will Rock You,\" built on stomps and claps, and \"We Are the Champions,\" now played at sporting events worldwide. The cover's giant robot was painted by science fiction artist Frank Kelly Freas, adapted from his 1950s magazine illustration."
  },
  {
    "id": "sex-pistols-never-mind-the-bollocks-here-s-the-sex-pistols",
    "title": "Never Mind the Bollocks, Here's the Sex Pistols",
    "artist": "Sex Pistols",
    "releaseDate": "1977-10-28",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Sex Pistols' only studio album arrived after a year of scandals, including swearing on live TV and being dropped by two record labels. \"God Save the Queen\" was released during Queen Elizabeth's Silver Jubilee in 1977 and was banned by the BBC. Manager Malcolm McLaren used shock as a marketing tool. Bassist Sid Vicious barely played on the album, so guitarist Steve Jones covered most bass parts. Its rude title led to an obscenity trial that the band won."
  },
  {
    "id": "david-bowie-heroes",
    "title": "\"Heroes\"",
    "artist": "David Bowie",
    "releaseDate": "1977-10-14",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "\"Heroes\" is the only album of Bowie's Berlin trilogy recorded entirely in Berlin, at Hansa Studios near the Berlin Wall. Robert Fripp played the soaring guitar parts. The title song was inspired by seeing producer Tony Visconti kiss a woman by the Wall. Bowie sang it in English, German and French. In 1987 he performed it near the Wall, and fans gathered on the eastern side to listen."
  },
  {
    "id": "steely-dan-aja",
    "title": "Aja",
    "artist": "Steely Dan",
    "releaseDate": "1977-09-23",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Steely Dan's Walter Becker and Donald Fagen stopped touring and treated the studio as their band, hiring top jazz and session players. They would record the same song with different musicians until it was perfect. The title track features drummer Steve Gadd and saxophonist Wayne Shorter. Aja's smooth, jazz-influenced sound made it the band's best-selling album and a favorite of audiophiles."
  },
  {
    "id": "iggy-pop-lust-for-life",
    "title": "Lust for Life",
    "artist": "Iggy Pop",
    "releaseDate": "1977-08-29",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After his time with the Stooges, Iggy Pop moved to Berlin with David Bowie to escape drug addiction. Lust for Life, made with Bowie, includes the pounding title track, which was later used in the film Trainspotting, and \"The Passenger,\" inspired by rides through Berlin."
  },
  {
    "id": "dead-boys-young-loud-and-snotty",
    "title": "Young, Loud and Snotty",
    "artist": "Dead Boys",
    "releaseDate": "1977-08-27",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Dead Boys formed in Cleveland from the remains of Rocket from the Tombs, then moved to New York to play at CBGB. Singer Stiv Bators was known for wild, dangerous stage antics. Their debut includes \"Sonic Reducer,\" a punk anthem later covered by Pearl Jam and Guns N' Roses."
  },
  {
    "id": "the-clash-the-clash",
    "title": "The Clash",
    "artist": "The Clash",
    "releaseDate": "1977-04-08",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Clash were a London punk band who mixed politics with punk energy. Their debut was recorded over three weekends and includes \"White Riot,\" \"London's Burning\" and \"Career Opportunities.\" Their American label thought it was too crude and delayed its US release for two years, but imports sold well."
  },
  {
    "id": "television-marquee-moon",
    "title": "Marquee Moon",
    "artist": "Television",
    "releaseDate": "1977-02-08",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Television were regulars at CBGB, the New York club where punk was born, but they sounded nothing like the three-chord bands around them. Guitarists Tom Verlaine and Richard Lloyd wove intricate, interlocking lines inspired by jazz and the poetry of French symbolists. The ten-minute title track stretches into long improvised solos. Marquee Moon sold modestly but became one of the most influential guitar records of the punk era."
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
    "id": "pink-floyd-animals",
    "title": "Animals",
    "artist": "Pink Floyd",
    "releaseDate": "1977-01-21",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Roger Waters based Animals loosely on George Orwell's Animal Farm, dividing society into dogs, pigs and sheep. For the cover photo, the band flew a giant inflatable pig over Battersea Power Station in London, but it broke loose and drifted into the flight path of Heathrow Airport, causing a scare."
  },
  {
    "id": "david-bowie-low",
    "title": "Low",
    "artist": "David Bowie",
    "releaseDate": "1977-01-14",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After a period of heavy cocaine use in Los Angeles, David Bowie moved to Europe to recover. Low, made with Brian Eno and producer Tony Visconti, has short, fragmented songs on one side and moody electronic instrumentals on the other. It was the first of his \"Berlin Trilogy\" and influenced post-punk and electronic music."
  },
  {
    "id": "the-saints-i-m-stranded",
    "title": "(I'm) Stranded",
    "artist": "The Saints",
    "releaseDate": "1977",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Saints came from Brisbane, Australia, and recorded their raw debut single \"(I'm) Stranded\" in 1976, around the same time as the Sex Pistols' first record. They released it on their own label, and a British magazine called it the single of the week, which got them a record deal. The album has a furious, distorted sound and captures their sense of being stuck in a conservative, isolated city."
  },
  {
    "id": "wire-pink-flag",
    "title": "Pink Flag",
    "artist": "Wire",
    "releaseDate": "1977",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Wire were art school students in London who joined the punk scene but stripped it down even further. Pink Flag has 21 songs in about 35 minutes, some lasting less than a minute and ending abruptly. Its minimal, clever approach influenced hardcore punk and indie rock, with bands like Minor Threat and R.E.M. covering their songs."
  },
  {
    "id": "electric-light-orchestra-out-of-the-blue",
    "title": "Out of the Blue",
    "artist": "Electric Light Orchestra",
    "releaseDate": "1977",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jeff Lynne wrote Out of the Blue in a rented chalet in Switzerland during weeks of rainy weather. According to Lynne, \"Mr. Blue Sky\" came to him when the sun finally came out. The double album blends Beatles-style pop with orchestral strings and spaceship imagery, and it became ELO's biggest success."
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
    "id": "boston-boston",
    "title": "Boston",
    "artist": "Boston",
    "releaseDate": "1976-08-25",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Tom Scholz was an MIT-trained engineer working at Polaroid who spent years recording songs in his basement studio. Those demos, polished with homemade gear, became most of Boston's debut album. Singer Brad Delp's soaring voice and Scholz's layered guitars made \"More Than a Feeling\" a classic rock radio staple. At the time it was the best-selling debut album in American history, though Scholz's perfectionism meant fans had to wait years for each follow-up."
  },
  {
    "id": "aerosmith-rocks",
    "title": "Rocks",
    "artist": "Aerosmith",
    "releaseDate": "1976-05-13",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Aerosmith recorded Rocks at a warehouse in Waltham, Massachusetts, at the peak of their success and their drug use. It is raw, heavy and swaggering, with \"Back in the Saddle\" and \"Last Child.\" Slash of Guns N' Roses and Kurt Cobain later named it one of the albums that shaped them."
  },
  {
    "id": "ramones-ramones",
    "title": "Ramones",
    "artist": "Ramones",
    "releaseDate": "1976-04-23",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Four misfits from Forest Hills, Queens, all took the surname Ramone and played songs that rarely lasted more than two and a half minutes. Their debut cost about $6,400 to make and stripped rock down to fast, loud chords and catchy melodies inspired by 1960s girl groups. \"Blitzkrieg Bop\" opens with the famous chant \"Hey! Ho! Let's go!\" Though it sold poorly at first, it lit the fuse for punk in New York and London."
  },
  {
    "id": "rush-2112",
    "title": "2112",
    "artist": "Rush",
    "releaseDate": "1976-04-01",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Rush were a Canadian trio who were under pressure from their label to make more commercial music after a poorly selling album. Instead, they made 2112, whose title track is a 20-minute science fiction story about a future without music, inspired by Ayn Rand's novella Anthem. It became their breakthrough."
  },
  {
    "id": "thin-lizzy-jailbreak",
    "title": "Jailbreak",
    "artist": "Thin Lizzy",
    "releaseDate": "1976-03-26",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Thin Lizzy were led by Phil Lynott, a Black Irish singer and bassist who grew up in Dublin. Jailbreak, with its twin lead guitars played by Scott Gorham and Brian Robertson, gave the band their breakthrough. \"The Boys Are Back in Town\" became a worldwide hit and a rock anthem. Lynott died in 1986."
  },
  {
    "id": "kiss-destroyer",
    "title": "Destroyer",
    "artist": "Kiss",
    "releaseDate": "1976-03-15",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After their live album made Kiss stars, they hired producer Bob Ezrin, who treated the band like students, giving them lessons in music theory and adding orchestras and sound effects. \"Detroit Rock City\" was inspired by a fan who died in a car crash on the way to a Kiss concert. Drummer Peter Criss sang the ballad \"Beth,\" which became the band's biggest hit. The cover painting shows the masked band leaping over a burning city."
  },
  {
    "id": "david-bowie-station-to-station",
    "title": "Station to Station",
    "artist": "David Bowie",
    "releaseDate": "1976-01-23",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "David Bowie recorded Station to Station in Los Angeles at the height of his cocaine addiction, and later said he could barely remember making it. It introduced his cold, elegant persona the Thin White Duke. The album mixes funk, soul and the German electronic music he loved, including \"Golden Years.\""
  },
  {
    "id": "the-modern-lovers-the-modern-lovers",
    "title": "The Modern Lovers",
    "artist": "The Modern Lovers",
    "releaseDate": "1976",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jonathan Richman was a teenager from Massachusetts obsessed with the Velvet Underground. His band the Modern Lovers recorded demos in 1971 and 1972, some produced by John Cale, but they were only released in 1976, after the band had split. \"Roadrunner\" celebrates driving around Boston's Route 128 at night with the radio on. Two members went on to famous bands: Jerry Harrison joined Talking Heads and David Robinson joined the Cars."
  },
  {
    "id": "flamin-groovies-shake-some-action",
    "title": "Shake Some Action",
    "artist": "Flamin' Groovies",
    "releaseDate": "1976",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Flamin' Groovies came from San Francisco but loved British Invasion bands and 1950s rock and roll rather than psychedelia. Recorded in Wales with producer Dave Edmunds, Shake Some Action is full of jangly guitars and Beatles-style harmonies. The title track became a power pop classic. The band never had a hit, but they are now seen as a missing link between 1960s pop and 1970s punk."
  },
  {
    "id": "patti-smith-horses",
    "title": "Horses",
    "artist": "Patti Smith",
    "releaseDate": "1975-12-13",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Patti Smith was a poet in New York's downtown scene before she started setting her words to music. Horses was produced by John Cale of the Velvet Underground. It opens with a radical version of \"Gloria\" that begins with the line \"Jesus died for somebody's sins but not mine.\" The cover photo was taken by her close friend Robert Mapplethorpe. Horses blended poetry with garage rock and became a key influence on punk and on generations of women in rock."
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
    "id": "pink-floyd-wish-you-were-here",
    "title": "Wish You Were Here",
    "artist": "Pink Floyd",
    "releaseDate": "1975-09-12",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Wish You Were Here is a tribute to Syd Barrett, Pink Floyd's founding member, who left the band in 1968 after a mental breakdown. During the recording of \"Shine On You Crazy Diamond,\" a song about him, Barrett unexpectedly appeared at the studio, so changed that the band did not recognize him at first. The album also criticizes the music industry."
  },
  {
    "id": "bruce-springsteen-born-to-run",
    "title": "Born to Run",
    "artist": "Bruce Springsteen",
    "releaseDate": "1975-08-25",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Bruce Springsteen's first two albums had not sold well, and Born to Run was his last chance with Columbia Records. He spent months on the title track alone, chasing the huge \"wall of sound\" of Phil Spector's 1960s productions. The songs are about young people trying to escape dead-end New Jersey towns. Critic Jon Landau, who had written that he had seen \"rock and roll future\" in Springsteen, became his co-producer. Born to Run made him a star, and he appeared on the covers of Time and Newsweek the same week."
  },
  {
    "id": "aerosmith-toys-in-the-attic",
    "title": "Toys in the Attic",
    "artist": "Aerosmith",
    "releaseDate": "1975-04-08",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Toys in the Attic was Aerosmith's breakthrough, written by a band from Boston that partied as hard as it rocked. The band named \"Walk This Way\" after a gag in Mel Brooks' film Young Frankenstein, which they had seen during the sessions. Steven Tyler wrote the lyrics on a stairwell wall after losing his first draft. In 1986, Run-DMC remade the song with Aerosmith, revived the band's career and helped bring hip-hop to rock radio."
  },
  {
    "id": "led-zeppelin-physical-graffiti",
    "title": "Physical Graffiti",
    "artist": "Led Zeppelin",
    "releaseDate": "1975-02-24",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Physical Graffiti is a double album combining new songs recorded at Headley Grange, an old house in England, with leftover tracks from earlier sessions. It includes \"Kashmir,\" which Robert Plant wrote while driving through the Moroccan desert. The cover shows a New York apartment building with cut-out windows that reveal different pictures."
  },
  {
    "id": "queen-sheer-heart-attack",
    "title": "Sheer Heart Attack",
    "artist": "Queen",
    "releaseDate": "1974-11-08",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Queen made Sheer Heart Attack while guitarist Brian May was seriously ill with hepatitis and an ulcer, so the others had to record without him for a time. The album mixes hard rock, music hall and pop, and \"Killer Queen,\" Freddie Mercury's witty song about a high-class call girl, became their first big international hit."
  },
  {
    "id": "king-crimson-red",
    "title": "Red",
    "artist": "King Crimson",
    "releaseDate": "1974-10-07",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "King Crimson recorded Red as a trio just as Robert Fripp was preparing to break up the band. It is one of their heaviest albums, with crushing riffs that later inspired grunge and metal bands; Kurt Cobain was a fan. The closing song, \"Starless,\" builds slowly into a dramatic climax. Fripp disbanded the group shortly before the album came out."
  },
  {
    "id": "robert-wyatt-rock-bottom",
    "title": "Rock Bottom",
    "artist": "Robert Wyatt",
    "releaseDate": "1974-07-26",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Robert Wyatt was the drummer of the band Soft Machine. In 1973, he fell from a fourth-floor window at a party and was left paralyzed from the waist down. He wrote Rock Bottom partly before and partly after the fall, and its dreamlike songs are about love and the sea, dedicated to his partner Alfreda Benge. It was produced by Pink Floyd's Nick Mason."
  },
  {
    "id": "big-star-radio-city",
    "title": "Radio City",
    "artist": "Big Star",
    "releaseDate": "1974",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "After Chris Bell left Big Star, Alex Chilton led the band on its second album, which is rougher and more personal than the first. \"September Gurls\" became one of the most famous power pop songs ever, later covered by the Bangles. Like #1 Record, Radio City was poorly distributed and sold very little at the time. Its influence came later, as bands of the 1980s and '90s discovered it."
  },
  {
    "id": "brian-eno-here-come-the-warm-jets",
    "title": "Here Come the Warm Jets",
    "artist": "Brian Eno",
    "releaseDate": "1974",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "After leaving Roxy Music, Brian Eno made his first solo album by inviting musicians, including members of Roxy Music and King Crimson's Robert Fripp, and directing them with unusual instructions. Eno couldn't really play an instrument in the usual way and called himself a \"non-musician.\" The result is a strange, catchy art-rock record that influenced punk and new wave."
  },
  {
    "id": "the-who-quadrophenia",
    "title": "Quadrophenia",
    "artist": "The Who",
    "releaseDate": "1973-10-26",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Quadrophenia is Pete Townshend's second rock opera, about Jimmy, a young mod in 1960s Britain whose four-sided personality reflects the four members of the band. It is set partly in Brighton, where mods and rockers fought. In 1979 it was made into a film starring Phil Daniels."
  },
  {
    "id": "genesis-selling-england-by-the-pound",
    "title": "Selling England by the Pound",
    "artist": "Genesis",
    "releaseDate": "1973-10-12",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Genesis were led by Peter Gabriel, who wore elaborate costumes on stage. Selling England by the Pound takes its title from a Labour Party slogan and is about the loss of English identity to commercialism. It includes \"Firth of Fifth\" and \"I Know What I Like (In Your Wardrobe),\" their first UK hit."
  },
  {
    "id": "lynyrd-skynyrd-pronounced-leh-nerd-skin-nerd",
    "title": "(Pronounced 'Lĕh-'nérd 'Skin-'nérd)",
    "artist": "Lynyrd Skynyrd",
    "releaseDate": "1973-08-13",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lynyrd Skynyrd came from Jacksonville, Florida, and named themselves after Leonard Skinner, a gym teacher who punished students for having long hair. Their debut was produced by Al Kooper, who discovered them playing in an Atlanta bar. It includes \"Simple Man\" and \"Free Bird,\" which grew into a long guitar epic and was later dedicated to Duane Allman of the Allman Brothers Band. The album helped define Southern rock."
  },
  {
    "id": "led-zeppelin-houses-of-the-holy",
    "title": "Houses of the Holy",
    "artist": "Led Zeppelin",
    "releaseDate": "1973-03-28",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Houses of the Holy saw Led Zeppelin branching out into funk, reggae and lush ballads. Its cover, by the design group Hipgnosis, shows naked children climbing the Giant's Causeway in Northern Ireland. Oddly, the song \"Houses of the Holy\" was left off the album and released two years later on Physical Graffiti."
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
    "id": "faust-faust-iv",
    "title": "Faust IV",
    "artist": "Faust",
    "releaseDate": "1973",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Faust were a German band signed to Polydor with a large budget and given a converted schoolhouse in Wümme to live and record in. Faust IV, recorded in England, includes \"Krautrock,\" a 12-minute track named after the term the British press used for German experimental bands. Faust were known for chaotic concerts using pinball machines and jackhammers."
  },
  {
    "id": "lou-reed-berlin",
    "title": "Berlin",
    "artist": "Lou Reed",
    "releaseDate": "1973",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Berlin is a dark concept album about a doomed couple in Berlin, dealing with drug addiction, abuse and the loss of their children. Produced by Bob Ezrin with orchestral arrangements, it was panned by critics after the success of Transformer. Decades later, Reed finally performed it live in 2006."
  },
  {
    "id": "roxy-music-for-your-pleasure",
    "title": "For Your Pleasure",
    "artist": "Roxy Music",
    "releaseDate": "1973",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Roxy Music blended glam rock with art-school experimentation, led by suave singer Bryan Ferry and synth player Brian Eno. For Your Pleasure was Eno's last album with them before he left to go solo. It includes \"In Every Dream Home a Heartache,\" a creepy song about a man in love with an inflatable doll."
  },
  {
    "id": "lou-reed-transformer",
    "title": "Transformer",
    "artist": "Lou Reed",
    "releaseDate": "1972-11-08",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After leaving the Velvet Underground, Lou Reed struggled until David Bowie and Mick Ronson offered to produce his second solo album. \"Walk on the Wild Side\" describes real people from Andy Warhol's Factory scene, including transgender actresses Holly Woodlawn and Candy Darling, and somehow became a radio hit despite its subject matter. \"Perfect Day\" later found new fame in the film Trainspotting."
  },
  {
    "id": "yes-close-to-the-edge",
    "title": "Close to the Edge",
    "artist": "Yes",
    "releaseDate": "1972-09-13",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Yes were a British progressive rock band known for long, complex songs. The title track of Close to the Edge lasts nearly 19 minutes and was inspired by Hermann Hesse's novel Siddhartha. Drummer Bill Bruford left the band right after recording it. The album's artwork was designed by Roger Dean."
  },
  {
    "id": "david-bowie-the-rise-and-fall-of-ziggy-stardust-and-the-spiders-from-mars",
    "title": "The Rise and Fall of Ziggy Stardust and the Spiders from Mars",
    "artist": "David Bowie",
    "releaseDate": "1972-06-16",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "David Bowie invented Ziggy Stardust, a bisexual alien rock star sent to Earth during its final five years, and then became him onstage. The character was inspired partly by cult rocker Vince Taylor and by Iggy Pop. Bowie's performance of \"Starman\" on the British TV show Top of the Pops, with his arm draped around guitarist Mick Ronson, became a defining moment for a generation of young fans. In 1973 he retired Ziggy onstage in London."
  },
  {
    "id": "the-rolling-stones-exile-on-main-st",
    "title": "Exile on Main St.",
    "artist": "The Rolling Stones",
    "releaseDate": "1972-05-12",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Facing huge British tax bills, the Rolling Stones left England in 1971. Much of Exile on Main St. was recorded in the hot, damp basement of Nellcôte, a mansion Keith Richards rented on the French Riviera, with musicians and hangers-on drifting through at all hours. The messy, sprawling double album mixes rock, blues, country and gospel. Critics were lukewarm at first, but it is now often ranked as the Stones' greatest record."
  },
  {
    "id": "deep-purple-machine-head",
    "title": "Machine Head",
    "artist": "Deep Purple",
    "releaseDate": "1972-03-25",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Deep Purple planned to record Machine Head in a casino in Montreux, Switzerland, but during a Frank Zappa concert there, a fan fired a flare gun and the building burned down. The band watched smoke drift over Lake Geneva, and bassist Roger Glover turned it into the lyrics of \"Smoke on the Water,\" whose riff became one of the most famous in rock. They finished the album in a nearby empty hotel using the Rolling Stones' mobile studio."
  },
  {
    "id": "neil-young-harvest",
    "title": "Harvest",
    "artist": "Neil Young",
    "releaseDate": "1972-02-15",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Neil Young made Harvest while suffering from a back injury that left him unable to play electric guitar for long, so he leaned into gentle acoustic songs. Much of it was recorded in Nashville with local session players he called the Stray Gators. \"Heart of Gold\" became his only US number one single, and \"Old Man\" was written about the caretaker of the California ranch he had just bought. \"The Needle and the Damage Done\" mourns friends lost to heroin, including Crazy Horse guitarist Danny Whitten."
  },
  {
    "id": "big-star-1-record",
    "title": "#1 Record",
    "artist": "Big Star",
    "releaseDate": "1972",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Big Star formed in Memphis around Alex Chilton, who had sung the hit \"The Letter\" as a teenager with the Box Tops, and songwriter Chris Bell. Inspired by the Beatles, they made a record of bright guitar pop. Despite great reviews, poor distribution by Stax Records meant almost no one could buy it. Bell left the band soon after. Decades later, bands like R.E.M. and the Replacements helped make Big Star a cult legend."
  },
  {
    "id": "neu-neu",
    "title": "Neu!",
    "artist": "Neu!",
    "releaseDate": "1972",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Michael Rother and Klaus Dinger had briefly played in an early version of Kraftwerk before forming Neu! in Düsseldorf. Their debut album is built on Dinger's steady, driving drumbeat, later called \"motorik,\" which feels like driving endlessly down a highway. They had little success at the time, but David Bowie, Brian Eno and countless post-punk bands cited them as an influence."
  },
  {
    "id": "can-ege-bamyasi",
    "title": "Ege Bamyasi",
    "artist": "Can",
    "releaseDate": "1972",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ege Bamyasi, named after a can of Turkish okra, is Can's most accessible album. Its tight, funky grooves were partly shaped by drummer Jaki Liebezeit's precise rhythms. \"Spoon\" was used as the theme for a German TV thriller and became a hit in Germany, bringing the band unexpected money. Kanye West later sampled \"Sing Swan Song.\""
  },
  {
    "id": "david-bowie-hunky-dory",
    "title": "Hunky Dory",
    "artist": "David Bowie",
    "releaseDate": "1971-12-17",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Hunky Dory was written mostly on piano while Bowie was becoming a father. \"Kooks\" is addressed to his newborn son, and \"Changes\" is about restlessly reinventing yourself. \"Life on Mars?\" was written after Bowie's own lyrics for a French song were rejected and the song was turned into Frank Sinatra's \"My Way.\" He also paid tribute to his heroes Andy Warhol, Bob Dylan and the Velvet Underground."
  },
  {
    "id": "yes-fragile",
    "title": "Fragile",
    "artist": "Yes",
    "releaseDate": "1971-11-12",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Fragile was the first Yes album with keyboardist Rick Wakeman, whose flashy playing pushed the band's progressive rock further. Each member got a short solo piece, alongside long group songs like \"Roundabout,\" inspired by a road trip through the Scottish countryside. It was also the first Yes album with artwork by Roger Dean, whose fantasy landscapes became the band's visual identity."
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
    "id": "pink-floyd-meddle",
    "title": "Meddle",
    "artist": "Pink Floyd",
    "releaseDate": "1971-10-30",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Meddle marked Pink Floyd finding their own voice after Syd Barrett's departure. Its second side is \"Echoes,\" a 23-minute piece that begins with a piano note played through a rotating Leslie speaker, sounding like sonar. The band performed it in the empty ruins of Pompeii for the film Live at Pompeii."
  },
  {
    "id": "t-rex-electric-warrior",
    "title": "Electric Warrior",
    "artist": "T. Rex",
    "releaseDate": "1971-09-24",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Marc Bolan started T. Rex as a hippie folk duo, then plugged in, added glitter to his cheeks, and helped launch glam rock. Electric Warrior, produced by Tony Visconti, is full of short, sexy boogie songs. \"Get It On\" was a UK number one and, retitled \"Bang a Gong (Get It On),\" his only big US hit. Teen fans in Britain screamed for Bolan the way they once had for the Beatles, a craze the press called T. Rextasy."
  },
  {
    "id": "the-who-who-s-next",
    "title": "Who's Next",
    "artist": "The Who",
    "releaseDate": "1971-08-14",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Who's Next grew out of Lifehouse, an ambitious science fiction rock opera Pete Townshend abandoned after it became too complicated. He salvaged the best songs. \"Baba O'Riley\" is named after his spiritual teacher Meher Baba and minimalist composer Terry Riley, whose repeating patterns inspired its pulsing keyboard. \"Won't Get Fooled Again\" warns that new revolutionaries are no better than the old bosses. The cover photo, showing the band near a concrete slab, mocks 2001: A Space Odyssey."
  },
  {
    "id": "the-allman-brothers-band-at-fillmore-east",
    "title": "At Fillmore East",
    "artist": "The Allman Brothers Band",
    "releaseDate": "1971-07-06",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "At Fillmore East was recorded over two nights in March 1971 at Bill Graham's New York concert hall, and it shows why the Allman Brothers Band were famous for their live shows. Dual guitarists Duane Allman and Dickey Betts trade long solos, and \"Whipping Post\" stretches to 23 minutes. The album made them stars, but Duane Allman was killed in a motorcycle crash just months after its release."
  },
  {
    "id": "the-rolling-stones-sticky-fingers",
    "title": "Sticky Fingers",
    "artist": "The Rolling Stones",
    "releaseDate": "1971-04-23",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Sticky Fingers was the first album on the Rolling Stones' own record label, and introduced their famous tongue-and-lips logo, designed by John Pasche. Andy Warhol came up with the cover idea: a photo of a man's jeans with a real working zipper. The album includes \"Brown Sugar,\" \"Wild Horses\" and \"Sister Morphine,\" co-written with Marianne Faithfull. Its themes of drugs and excess captured the band's mood as the hopeful 1960s gave way to the 1970s."
  },
  {
    "id": "the-doors-l-a-woman",
    "title": "L.A. Woman",
    "artist": "The Doors",
    "releaseDate": "1971-04-19",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Doors recorded L.A. Woman in their own rehearsal space after their usual producer quit, calling the songs dull. It returned to their blues roots, and includes \"Riders on the Storm.\" It was their last album with Jim Morrison, who moved to Paris and died there three months after its release, at 27."
  },
  {
    "id": "flower-travellin-band-satori",
    "title": "Satori",
    "artist": "Flower Travellin' Band",
    "releaseDate": "1971-04-05",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Flower Travellin' Band were a Japanese hard rock band featuring singer Joe Yamanaka. Satori, meaning \"enlightenment\" in Zen Buddhism, mixes heavy Black Sabbath-style riffs with Middle Eastern and Indian scales. The band spent time in Canada trying to break into the Western market. Satori is now considered a classic of Japanese rock."
  },
  {
    "id": "jethro-tull-aqualung",
    "title": "Aqualung",
    "artist": "Jethro Tull",
    "releaseDate": "1971-03-19",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ian Anderson, Jethro Tull's flute-playing frontman, built Aqualung around two themes: the lives of the poor, and organized religion, which he felt had lost touch with God. The title character, a homeless man, was inspired by photos Anderson's wife Jennie took of people sleeping rough along London's Thames Embankment. The album's riff-driven title track and \"Locomotive Breath\" became classic rock staples."
  },
  {
    "id": "can-tago-mago",
    "title": "Tago Mago",
    "artist": "Can",
    "releaseDate": "1971",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Can were a band from Cologne whose members had studied with avant-garde composer Karlheinz Stockhausen. Their singer Damo Suzuki was a Japanese traveler they found busking on the street in Munich and invited to sing that night. Tago Mago, recorded in a castle, mixes hypnotic grooves with long, wild experiments, and it became a cornerstone of krautrock."
  },
  {
    "id": "led-zeppelin-led-zeppelin-iii",
    "title": "Led Zeppelin III",
    "artist": "Led Zeppelin",
    "releaseDate": "1970-10-05",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jimmy Page and Robert Plant wrote much of Led Zeppelin III at Bron-Yr-Aur, a cottage in Wales with no electricity. The album is more acoustic and folk-influenced than their earlier records, surprising critics. It opens with \"Immigrant Song,\" inspired by a trip to Iceland, and its cover includes a rotating paper wheel."
  },
  {
    "id": "santana-abraxas",
    "title": "Abraxas",
    "artist": "Santana",
    "releaseDate": "1970-09-23",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Carlos Santana grew up in Mexico before moving to San Francisco, where his band blended Latin percussion with blues rock. After a breakout performance at Woodstock, they recorded Abraxas, named after a passage in Hermann Hesse's novel Demian. It includes \"Black Magic Woman,\" originally by Fleetwood Mac's Peter Green, and Tito Puente's \"Oye Como Va.\" The cover is a painting by German artist Mati Klarwein."
  },
  {
    "id": "neil-young-after-the-gold-rush",
    "title": "After the Gold Rush",
    "artist": "Neil Young",
    "releaseDate": "1970-08-31",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Neil Young was 24 when he made After the Gold Rush, partly inspired by a screenplay by actor Dean Stockwell. It mixes gentle piano ballads with raw rock. \"Southern Man,\" about racism in the South, provoked Lynyrd Skynyrd to answer with \"Sweet Home Alabama,\" though the two later became friends."
  },
  {
    "id": "creedence-clearwater-revival-cosmo-s-factory",
    "title": "Cosmo's Factory",
    "artist": "Creedence Clearwater Revival",
    "releaseDate": "1970-07-16",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Creedence Clearwater Revival rehearsed in a warehouse in Berkeley, California, that drummer Doug \"Cosmo\" Clifford called \"the factory,\" because singer John Fogerty made the band practice almost every day. Cosmo's Factory was released at the peak of their success and is packed with hits, including \"Up Around the Bend,\" \"Run Through the Jungle\" and \"Lookin' Out My Back Door.\" Though they came from California, their swampy sound evoked the American South."
  },
  {
    "id": "the-stooges-fun-house",
    "title": "Fun House",
    "artist": "The Stooges",
    "releaseDate": "1970-07-07",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Stooges came from Ann Arbor, Michigan, and singer Iggy Pop was famous for throwing himself into crowds and cutting himself onstage. For Fun House, producer Don Gallucci set the band up to play live in the studio, just as they did in concert. Saxophonist Steve Mackay adds free-jazz chaos to the final tracks. It flopped on release, but its raw energy became a major influence on punk."
  },
  {
    "id": "the-beatles-let-it-be",
    "title": "Let It Be",
    "artist": "The Beatles",
    "releaseDate": "1970-05-08",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Let It Be began in early 1969 as a back-to-basics project filmed for a documentary, but tensions in the band were high. The sessions ended with their famous final concert on the rooftop of their Apple office in London. Producer Phil Spector later added strings and choirs, which annoyed Paul McCartney. It came out after McCartney announced he had left the band."
  },
  {
    "id": "crosby-stills-nash-and-young-deja-vu",
    "title": "Déjà Vu",
    "artist": "Crosby, Stills, Nash & Young",
    "releaseDate": "1970-03-11",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Crosby, Stills & Nash were joined by Neil Young for Déjà Vu, which took hundreds of hours of studio time amid tension between the members. Graham Nash wrote \"Our House\" about his life with Joni Mitchell, and the band recorded her song \"Woodstock.\" It became one of the best-selling albums of 1970."
  },
  {
    "id": "sir-lord-baltimore-kingdom-come",
    "title": "Kingdom Come",
    "artist": "Sir Lord Baltimore",
    "releaseDate": "1970",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Sir Lord Baltimore were a trio from Brooklyn whose debut is one of the earliest records to be called \"heavy metal\" in print, in a 1971 review in Creem magazine. Kingdom Come features drummer John Garner singing and pounding at the same time, with fuzzed-out, chaotic guitars. The band never found a wide audience, but collectors of early hard rock rediscovered them decades later."
  },
  {
    "id": "the-rolling-stones-let-it-bleed",
    "title": "Let It Bleed",
    "artist": "The Rolling Stones",
    "releaseDate": "1969-12-05",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "During the making of Let It Bleed, the Rolling Stones fired founding guitarist Brian Jones, who drowned in his swimming pool weeks later. Mick Taylor replaced him. \"Gimme Shelter\" features a searing guest vocal by gospel singer Merry Clayton, whose voice cracks during the song. The title parodies the Beatles' upcoming Let It Be."
  },
  {
    "id": "pink-floyd-ummagumma",
    "title": "Ummagumma",
    "artist": "Pink Floyd",
    "releaseDate": "1969-11-07",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ummagumma is a double album: one disc of live recordings of Pink Floyd's early psychedelic jams, and one disc where each of the four members recorded his own solo piece. Roger Waters' piece features animal noises made with his own voice. The band later dismissed the album as a failed experiment, but it captures their early experimental side after Syd Barrett's departure."
  },
  {
    "id": "led-zeppelin-led-zeppelin-ii",
    "title": "Led Zeppelin II",
    "artist": "Led Zeppelin",
    "releaseDate": "1969-10-22",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Led Zeppelin recorded their second album on the run during constant touring in 1969, grabbing studio time in London, New York and Los Angeles. Its opener, \"Whole Lotta Love,\" borrowed lyrics from Willie Dixon's blues song \"You Need Love,\" which led to a lawsuit settled in 1985. \"Ramble On\" nods to The Lord of the Rings, and \"Moby Dick\" showcases John Bonham's drum solo. Its heavy riffs made it a blueprint for hard rock and metal."
  },
  {
    "id": "king-crimson-in-the-court-of-the-crimson-king",
    "title": "In the Court of the Crimson King",
    "artist": "King Crimson",
    "releaseDate": "1969-10-10",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "King Crimson's debut opens with the snarling \"21st Century Schizoid Man\" and moves into grand Mellotron ballads, helping invent progressive rock. Peter Sinfield wrote the lyrics and ran the band's lights. The screaming face on the cover was painted by Barry Godber, a computer programmer who died in 1970, shortly after the album's release. It was the only album cover he ever painted."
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
    "id": "the-band-the-band",
    "title": "The Band",
    "artist": "The Band",
    "releaseDate": "1969-09-22",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Band were four Canadians and one Arkansan who had backed Bob Dylan. They recorded their second album in a pool house in Los Angeles that had belonged to Sammy Davis Jr. Its songs, like \"The Night They Drove Old Dixie Down\" and \"Up on Cripple Creek,\" paint a rich picture of old rural America."
  },
  {
    "id": "the-stooges-the-stooges",
    "title": "The Stooges",
    "artist": "The Stooges",
    "releaseDate": "1969-08-05",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Stooges were from Ann Arbor, Michigan, led by Iggy Pop, who threw himself into the crowd and cut himself on stage. Their debut was produced by John Cale of the Velvet Underground and includes \"I Wanna Be Your Dog\" and \"No Fun.\" It sold little at the time but is considered one of the foundations of punk rock."
  },
  {
    "id": "creedence-clearwater-revival-green-river",
    "title": "Green River",
    "artist": "Creedence Clearwater Revival",
    "releaseDate": "1969-08-03",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "John Fogerty grew up in El Cerrito, California, but wrote songs full of images of the American South and swamps. Green River, whose title song recalls a creek where he spent childhood summers, includes \"Bad Moon Rising.\" Creedence released three albums in 1969 alone, becoming one of the most popular bands in the US."
  },
  {
    "id": "captain-beefheart-and-his-magic-band-trout-mask-replica",
    "title": "Trout Mask Replica",
    "artist": "Captain Beefheart & His Magic Band",
    "releaseDate": "1969-06-16",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Don Van Vliet, known as Captain Beefheart, was a childhood friend of Frank Zappa, who produced this album. Beefheart wrote the songs on piano, which he could not really play, and drilled the band in a small house for months, sometimes in cult-like conditions. The result is a clashing mix of blues, free jazz and surreal poetry that baffles and fascinates listeners."
  },
  {
    "id": "the-who-tommy",
    "title": "Tommy",
    "artist": "The Who",
    "releaseDate": "1969-05-19",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Pete Townshend wrote Tommy as a \"rock opera\" about a boy who becomes deaf, mute and blind after witnessing a murder, then becomes a pinball champion and a religious leader. Townshend was inspired by the teachings of the Indian spiritual master Meher Baba. Tommy was later adapted into a 1975 film and a Broadway musical."
  },
  {
    "id": "skip-spence-oar",
    "title": "Oar",
    "artist": "Skip Spence",
    "releaseDate": "1969-05-19",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Alexander \"Skip\" Spence played with Jefferson Airplane and Moby Grape before a breakdown in 1968 sent him to New York's Bellevue Hospital. After his release, he rode a motorcycle to Nashville and recorded Oar alone, playing every instrument. The songs are haunting, ragged folk and blues. It was one of Columbia Records' worst-selling releases, but later musicians recorded a tribute album to it."
  },
  {
    "id": "mc5-kick-out-the-jams",
    "title": "Kick Out the Jams",
    "artist": "MC5",
    "releaseDate": "1969-02-22",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The MC5 were Detroit's loudest band, linked to the radical White Panther Party led by their manager John Sinclair. Their debut was recorded live at Detroit's Grande Ballroom. The title track's swear-word opening led a Detroit department store to refuse to stock it, and the band took out a newspaper ad insulting the store, which got them dropped by their label. Its raw energy made it a key influence on punk."
  },
  {
    "id": "led-zeppelin-led-zeppelin",
    "title": "Led Zeppelin",
    "artist": "Led Zeppelin",
    "releaseDate": "1969-01-12",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Guitarist Jimmy Page formed Led Zeppelin after the Yardbirds split, recruiting singer Robert Plant, drummer John Bonham and bassist John Paul Jones. Their name came from a joke that the band would go down like a \"lead balloon.\" The debut album was recorded in about 36 hours of studio time, and its heavy blues sound helped lay the foundations of hard rock."
  },
  {
    "id": "the-shaggs-philosophy-of-the-world",
    "title": "Philosophy of the World",
    "artist": "The Shaggs",
    "releaseDate": "1969",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Shaggs were three sisters from Fremont, New Hampshire, whose father believed a fortune teller had predicted they would become famous. He made them practice and paid for them to record. Their songs are odd and out of sync, with drums, guitars and singing that seem to follow different rules. Frank Zappa reportedly praised them, and NRBQ reissued the album, making it a famous cult curiosity."
  },
  {
    "id": "the-velvet-underground-the-velvet-underground",
    "title": "The Velvet Underground",
    "artist": "The Velvet Underground",
    "releaseDate": "1969",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After John Cale left the Velvet Underground, Lou Reed led the band in a quieter, more intimate direction. Their third album was recorded in Los Angeles and is full of gentle songs about faith, love and loneliness, like \"Pale Blue Eyes\" and \"Candy Says,\" written about Warhol actress Candy Darling. Drummer Moe Tucker sings the closing \"After Hours.\""
  },
  {
    "id": "the-rolling-stones-beggars-banquet",
    "title": "Beggars Banquet",
    "artist": "The Rolling Stones",
    "releaseDate": "1968-12-06",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After a detour into psychedelia, the Rolling Stones returned to blues and country roots on Beggars Banquet. \"Sympathy for the Devil\" was inspired by Mikhail Bulgakov's novel The Master and Margarita. The band's original cover, a photo of a graffiti-covered toilet wall, was rejected by their label."
  },
  {
    "id": "the-beatles-the-beatles-white-album",
    "title": "The Beatles (White Album)",
    "artist": "The Beatles",
    "releaseDate": "1968-11-22",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Most of the White Album was written in Rishikesh, India, where the Beatles went to study meditation with the Maharishi Mahesh Yogi. \"Dear Prudence\" was written for Mia Farrow's sister Prudence, who would not come out of her room. Back in London, the sessions were tense: the band often recorded separately, and Ringo Starr briefly quit. The result is a sprawling double album that jumps from folk to hard rock to avant-garde sound collage. Artist Richard Hamilton designed the plain white cover, with early copies individually numbered like limited art prints."
  },
  {
    "id": "the-kinks-the-kinks-are-the-village-green-preservation-society",
    "title": "The Kinks Are the Village Green Preservation Society",
    "artist": "The Kinks",
    "releaseDate": "1968-11-22",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ray Davies wrote the songs on this album as gentle, nostalgic portraits of a disappearing English village life, with steam trains, old friends and photograph albums. Released the same day as the Beatles' White Album, it sold poorly and was out of step with psychedelic rock. It is now seen as one of the Kinks' finest works."
  },
  {
    "id": "the-jimi-hendrix-experience-electric-ladyland",
    "title": "Electric Ladyland",
    "artist": "The Jimi Hendrix Experience",
    "releaseDate": "1968-10-16",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Electric Ladyland was the last album by the Jimi Hendrix Experience and the first Hendrix produced himself. He often filled the studio with friends and guests, and long jams turned into tracks like the 15-minute \"Voodoo Chile.\" His version of Bob Dylan's \"All Along the Watchtower\" was so powerful that Dylan began playing the song Hendrix's way. Recording took months and frustrated bassist Noel Redding, who soon left."
  },
  {
    "id": "the-byrds-sweetheart-of-the-rodeo",
    "title": "Sweetheart of the Rodeo",
    "artist": "The Byrds",
    "releaseDate": "1968-08-30",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Byrds were famous for folk rock when new member Gram Parsons steered them toward traditional country music. Sweetheart of the Rodeo was recorded partly in Nashville, and when the band played the Grand Ole Opry, the conservative audience jeered them as long-haired hippies. Parsons left soon after, but the album helped invent country rock."
  },
  {
    "id": "the-band-music-from-big-pink",
    "title": "Music from Big Pink",
    "artist": "The Band",
    "releaseDate": "1968-07-01",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Music from Big Pink is named after a pink house in West Saugerties, New York, where the Band rehearsed and jammed with Bob Dylan after his motorcycle accident. Its earthy sound was a contrast to psychedelia. \"The Weight\" became a classic, and Eric Clapton said hearing the album made him want to leave Cream."
  },
  {
    "id": "the-zombies-odessey-and-oracle",
    "title": "Odessey and Oracle",
    "artist": "The Zombies",
    "releaseDate": "1968-04-19",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Zombies recorded Odessey and Oracle at Abbey Road just after the Beatles finished Sgt. Pepper, using some of the same equipment. The title's misspelling came from the cover artist, Terry Quirk. The band broke up before the album came out. A year later, musician Al Kooper persuaded the label to push \"Time of the Season,\" which became a US hit, but by then the Zombies no longer existed."
  },
  {
    "id": "the-velvet-underground-white-light-white-heat",
    "title": "White Light/White Heat",
    "artist": "The Velvet Underground",
    "releaseDate": "1968-01-30",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Velvet Underground recorded White Light/White Heat in about two days, playing at extreme volume. It ends with \"Sister Ray,\" a 17-minute song recorded in one take, during which the engineer reportedly walked out. It sold poorly, but its noise and feedback influenced punk and noise rock."
  },
  {
    "id": "the-united-states-of-america-the-united-states-of-america",
    "title": "The United States of America",
    "artist": "The United States of America",
    "releaseDate": "1968",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The United States of America were a Los Angeles band led by composer Joseph Byrd, a radical with avant-garde training. They used no guitars, instead combining electric violin, early electronic oscillators and Dorothy Moskowitz's cool vocals. Their only album mixes psychedelic pop with political satire and sound collage. The band broke up soon after, but the record is now a cult favorite."
  },
  {
    "id": "silver-apples-silver-apples",
    "title": "Silver Apples",
    "artist": "Silver Apples",
    "releaseDate": "1968",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Silver Apples were a New York duo: Simeon Coxe played a towering homemade set of oscillators he called \"the Simeon,\" and Danny Taylor played hypnotic, repetitive drums. Their debut has no guitars and sounds decades ahead of its time, foreshadowing krautrock and electronic music. Legal trouble after a stunt on their second album's cover, involving a Pan Am jet, helped end the band."
  },
  {
    "id": "van-morrison-astral-weeks",
    "title": "Astral Weeks",
    "artist": "Van Morrison",
    "releaseDate": "1968",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After his hit \"Brown Eyed Girl,\" Van Morrison was stuck in a bad contract and broke, living in Boston. He recorded Astral Weeks in New York in a couple of sessions with jazz musicians who had never heard the songs before, including bassist Richard Davis. The songs drift through memories of his childhood in Belfast. It sold poorly at first but is now considered a masterpiece."
  },
  {
    "id": "fifty-foot-hose-cauldron",
    "title": "Cauldron",
    "artist": "Fifty Foot Hose",
    "releaseDate": "1968",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Fifty Foot Hose formed in San Francisco around Cork Marcheschi, an artist who built homemade electronic instruments and noise makers. Their only album, Cauldron, mixes psychedelic rock songs with experimental electronic collages, years before synthesizers became common in rock. It sold little at the time, but collectors later rediscovered it as an early link between psychedelia and electronic music."
  },
  {
    "id": "the-jimi-hendrix-experience-axis-bold-as-love",
    "title": "Axis: Bold as Love",
    "artist": "The Jimi Hendrix Experience",
    "releaseDate": "1967-12-01",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jimi Hendrix released Axis: Bold as Love just seven months after his debut. Shortly before the deadline, he left the master tape of side one in a taxi, and the band had to remix it overnight. It includes the gentle \"Little Wing,\" and its cover shows the band in the style of a Hindu religious painting."
  },
  {
    "id": "the-beatles-magical-mystery-tour",
    "title": "Magical Mystery Tour",
    "artist": "The Beatles",
    "releaseDate": "1967-11-27",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Magical Mystery Tour began as a TV film about a bus trip, which was poorly received when the BBC broadcast it on Boxing Day. In the US, its songs were combined with recent singles into a full album, including \"Strawberry Fields Forever,\" \"Penny Lane\" and \"I Am the Walrus,\" making it one of their richest collections."
  },
  {
    "id": "cream-disraeli-gears",
    "title": "Disraeli Gears",
    "artist": "Cream",
    "releaseDate": "1967-11-02",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Cream were rock's first supergroup: Eric Clapton, Jack Bruce and Ginger Baker. The title came from a roadie who mixed up a racing bike's derailleur gears with the name of the British prime minister Benjamin Disraeli. Recorded in New York, the album includes \"Sunshine of Your Love,\" built on a riff Bruce wrote after watching Jimi Hendrix. The colorful psychedelic cover was made by Australian artist Martin Sharp."
  },
  {
    "id": "pink-floyd-the-piper-at-the-gates-of-dawn",
    "title": "The Piper at the Gates of Dawn",
    "artist": "Pink Floyd",
    "releaseDate": "1967-08-04",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pink Floyd's debut was led by Syd Barrett, who wrote most of its playful, psychedelic songs about gnomes, bicycles and space. It was recorded at Abbey Road while the Beatles were making Sgt. Pepper next door. The title comes from a chapter of The Wind in the Willows. Barrett left the band within a year."
  },
  {
    "id": "the-beatles-sgt-pepper-s-lonely-hearts-club-band",
    "title": "Sgt. Pepper's Lonely Hearts Club Band",
    "artist": "The Beatles",
    "releaseDate": "1967-05-26",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After quitting touring in 1966, worn down by screaming crowds that drowned out their playing, the Beatles devoted themselves to the studio. Paul McCartney suggested they record as an imaginary alter-ego band, freeing them to experiment. \"A Day in the Life\" ends with a 40-piece orchestra climbing to a chaotic crescendo, and \"Lucy in the Sky with Diamonds\" was inspired by a drawing by John Lennon's young son Julian. The famous cover, designed by Peter Blake and Jann Haworth, surrounds the band with cut-outs of their heroes. Released just before the Summer of Love, it became a symbol of 1967."
  },
  {
    "id": "the-jimi-hendrix-experience-are-you-experienced",
    "title": "Are You Experienced",
    "artist": "The Jimi Hendrix Experience",
    "releaseDate": "1967-05-12",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Jimi Hendrix was a little-known backing guitarist in the US when Chas Chandler of the Animals brought him to London in 1966. Within months, the Experience was a sensation, and stars like Eric Clapton and Pete Townshend came to watch him. Their debut album introduced his wild feedback, distortion and blues-rooted inventiveness on songs like \"Purple Haze\" and \"Foxy Lady.\" The US version added \"Hey Joe\" and \"The Wind Cries Mary.\" It changed what people thought an electric guitar could do."
  },
  {
    "id": "the-velvet-underground-the-velvet-underground-and-nico",
    "title": "The Velvet Underground & Nico",
    "artist": "The Velvet Underground",
    "releaseDate": "1967-03-12",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Velvet Underground were managed by Andy Warhol, who added German singer Nico to the band and designed the banana cover. Lou Reed wrote frankly about drug addiction in \"Heroin\" and \"I'm Waiting for the Man,\" while John Cale's droning viola added an avant-garde edge. It sold poorly, but musician Brian Eno later said that nearly everyone who bought one of those early copies started a band."
  },
  {
    "id": "the-doors-the-doors",
    "title": "The Doors",
    "artist": "The Doors",
    "releaseDate": "1967-01-04",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Doors formed in Los Angeles after film students Jim Morrison and Ray Manzarek met on Venice Beach, where Morrison recited poems he had written. Their debut album, recorded in about a week, had no bass player, so Manzarek played bass lines on a keyboard with his left hand. \"Light My Fire,\" mostly written by guitarist Robby Krieger, topped the charts. The closing \"The End\" is an 11-minute Oedipal nightmare that got the band fired from the Whisky a Go Go club."
  },
  {
    "id": "love-forever-changes",
    "title": "Forever Changes",
    "artist": "Love",
    "releaseDate": "1967",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Love were a racially integrated Los Angeles band led by Arthur Lee, one of the few Black frontmen in 1960s rock. Forever Changes pairs acoustic guitars with orchestral strings and horns, but its beautiful sound hides dread: Lee was convinced he was going to die soon and wrote about violence, war and paranoia in the city around him. It sold poorly in America, but it is now regarded as one of the masterpieces of the psychedelic era."
  },
  {
    "id": "the-beatles-revolver",
    "title": "Revolver",
    "artist": "The Beatles",
    "releaseDate": "1966-08-05",
    "genre": "Rock",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Revolver is where the Beatles turned the recording studio into an instrument. For \"Tomorrow Never Knows,\" John Lennon asked for his voice to sound like the Dalai Lama chanting from a mountaintop, and the band layered tape loops into a swirling, psychedelic sound. George Harrison brought Indian music to the front on \"Love You To\" and complained about Britain's punishing tax rates on \"Taxman.\" The line-drawing and collage cover was made by Klaus Voormann, an old friend from their early days playing clubs in Hamburg."
  },
  {
    "id": "bob-dylan-blonde-on-blonde",
    "title": "Blonde on Blonde",
    "artist": "Bob Dylan",
    "releaseDate": "1966-06-20",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bob Dylan recorded Blonde on Blonde largely in Nashville with skilled country session musicians. It was one of the first rock double albums. \"Sad Eyed Lady of the Lowlands,\" written for his wife Sara, fills an entire side, and \"Visions of Johanna\" is often cited as one of his greatest songs."
  },
  {
    "id": "13th-floor-elevators-the-psychedelic-sounds-of-the-13th-floor-elevators",
    "title": "The Psychedelic Sounds of the 13th Floor Elevators",
    "artist": "13th Floor Elevators",
    "releaseDate": "1966",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The 13th Floor Elevators came from Austin, Texas, and may have been the first band to call their music psychedelic. Singer Roky Erickson's howl and Tommy Hall's electric jug, which made an eerie bubbling sound, set them apart. \"You're Gonna Miss Me\" became a regional hit. Texas police harassed the band over drug use, and Erickson was later committed to a psychiatric hospital, becoming a cult figure for later rock musicians."
  },
  {
    "id": "the-monks-black-monk-time",
    "title": "Black Monk Time",
    "artist": "The Monks",
    "releaseDate": "1966",
    "genre": "Rock",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Monks were five American soldiers stationed in West Germany who stayed after their service and reinvented their beat band as something strange. They shaved monk-style tonsures, wore black habits with nooses as ties, and played repetitive, pounding songs with a banjo and feedback-heavy organ. Black Monk Time flopped at the time, but its minimal, abrasive sound is now seen as a forerunner of punk and krautrock."
  },
  {
    "id": "the-music-machine-turn-on-the-music-machine",
    "title": "(Turn On) The Music Machine",
    "artist": "The Music Machine",
    "releaseDate": "1966",
    "genre": "Rock",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "The Music Machine were a Los Angeles garage band led by Sean Bonniwell. They dressed all in black, dyed their hair black and each wore a single black glove. Their hit \"Talk Talk\" is a short, fuzzy, angry song about alienation. They are now seen as forerunners of punk."
  },
  {
    "id": "the-beatles-rubber-soul",
    "title": "Rubber Soul",
    "artist": "The Beatles",
    "releaseDate": "1965-12-03",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Rubber Soul marked the Beatles' move from pop hits toward more personal, adventurous songwriting, influenced by Bob Dylan and folk rock. George Harrison played sitar on \"Norwegian Wood,\" one of the first uses of the instrument in Western pop. The title is a pun on \"plastic soul,\" a phrase used to mock white British singers imitating American soul music."
  },
  {
    "id": "bob-dylan-highway-61-revisited",
    "title": "Highway 61 Revisited",
    "artist": "Bob Dylan",
    "releaseDate": "1965-08-30",
    "genre": "Rock",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Highway 61 Revisited was Bob Dylan's first full album with an electric band, recorded just after he shocked folk fans by going electric at the Newport Folk Festival. It opens with \"Like a Rolling Stone,\" a six-minute song that broke radio rules. Al Kooper, who was not supposed to play, improvised its famous organ part."
  },
  {
    "id": "the-beatles-help",
    "title": "Help!",
    "artist": "The Beatles",
    "releaseDate": "1965-08-06",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Help! was the soundtrack to the Beatles' second film. John Lennon later said the title song was a real cry for help as fame overwhelmed him. The album includes \"Yesterday,\" whose melody Paul McCartney said came to him in a dream; its working title was \"Scrambled Eggs,\" and he recorded it with only a string quartet, without the rest of the band."
  },
  {
    "id": "the-sonics-here-are-the-sonics",
    "title": "Here Are the Sonics!!!",
    "artist": "The Sonics",
    "releaseDate": "1965",
    "genre": "Rock",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Sonics came from Tacoma, Washington, and played louder and harder than almost any band of the mid-1960s. They recorded their debut on a two-track machine with one microphone for the whole drum kit, which gave it a raw, distorted sound. Gerry Roslie's screaming vocals on songs like \"Strychnine\" and \"Psycho\" made them a garage rock legend, and a key ancestor of punk."
  },
  {
    "id": "the-beatles-a-hard-day-s-night",
    "title": "A Hard Day's Night",
    "artist": "The Beatles",
    "releaseDate": "1964-07-10",
    "genre": "Rock",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "A Hard Day's Night was the soundtrack to the Beatles' first film, a comedy about a day in their hectic lives. It was their first album made up entirely of songs by John Lennon and Paul McCartney. The title came from a phrase Ringo Starr used after a long day, and the album's opening chord is one of the most famous sounds in rock."
  },
  {
    "id": "taylor-swift-the-life-of-a-showgirl",
    "title": "The Life of a Showgirl",
    "artist": "Taylor Swift",
    "releaseDate": "2025-10-03",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Taylor Swift wrote The Life of a Showgirl in Sweden during the European leg of the Eras Tour, reuniting with producers Max Martin and Shellback for the first time in years. She announced it on her fiancé Travis Kelce's podcast New Heights. The songs look at fame and performance from behind the curtain, and \"The Fate of Ophelia\" draws on Shakespeare's Hamlet. It arrived soon after the couple announced their engagement."
  },
  {
    "id": "sabrina-carpenter-man-s-best-friend",
    "title": "Man's Best Friend",
    "artist": "Sabrina Carpenter",
    "releaseDate": "2025-08-29",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Sabrina Carpenter released Man's Best Friend just a year after Short n' Sweet. Its cover, showing her on all fours with a man holding her hair, caused heated debate online, and she defended it as satire. The album continues her funny, flirty songwriting about frustrating men, led by the single \"Manchild.\" She made it with longtime collaborators Jack Antonoff, John Ryan and Amy Allen."
  },
  {
    "id": "lady-gaga-mayhem",
    "title": "Mayhem",
    "artist": "Lady Gaga",
    "releaseDate": "2025-03-07",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After years of jazz, film and acoustic projects, Lady Gaga returned to dark, dramatic dance-pop on Mayhem, which she described as embracing the chaos of her younger years. It includes \"Abracadabra\" and her Bruno Mars duet \"Die with a Smile.\" She made it while engaged to Michael Polansky. In May 2025 she played a free concert on Rio de Janeiro's Copacabana Beach to a crowd reported at more than two million people."
  },
  {
    "id": "sabrina-carpenter-short-n-sweet",
    "title": "Short n' Sweet",
    "artist": "Sabrina Carpenter",
    "releaseDate": "2024-08-23",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Sabrina Carpenter was a former Disney Channel actor whose career exploded with \"Espresso\" in the spring of 2024. Short n' Sweet, a playful title that also nods to her height, mixes cheeky, witty lyrics about bad boyfriends with retro pop and country touches. \"Please Please Please\" was produced by Jack Antonoff. The album won the Grammy for Best Pop Vocal Album and made her one of pop's biggest stars."
  },
  {
    "id": "magdalena-bay-imaginal-disk",
    "title": "Imaginal Disk",
    "artist": "Magdalena Bay",
    "releaseDate": "2024-08-23",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Magdalena Bay are Mica Tenenbaum and Matthew Lewin, who met as teenagers in Miami playing in a prog rock band. They built a following with homemade videos online. Imaginal Disk is a concept album about a character who receives a disk that promises a better version of herself, and its sparkling, shape-shifting pop drew wide critical praise."
  },
  {
    "id": "gracie-abrams-the-secret-of-us",
    "title": "The Secret of Us",
    "artist": "Gracie Abrams",
    "releaseDate": "2024-06-21",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Gracie Abrams, daughter of filmmaker J.J. Abrams, built a following with intimate, diary-like songs. She opened for Taylor Swift on the Eras Tour, and Swift sings with her on \"Us.\" The Secret of Us, made with Aaron Dessner, became her breakthrough, and the deluxe track \"That's So True\" grew into a major hit."
  },
  {
    "id": "billie-eilish-hit-me-hard-and-soft",
    "title": "Hit Me Hard and Soft",
    "artist": "Billie Eilish",
    "releaseDate": "2024-05-17",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Billie Eilish and her brother Finneas made Hit Me Hard and Soft without releasing any singles ahead of time, asking fans to hear it as a whole. The songs explore love, queerness and identity, and \"Lunch\" became an anthem for queer fans. \"Birds of a Feather,\" a tender love song, became one of the biggest songs of 2024. The album was made in the same intimate way as her earlier records."
  },
  {
    "id": "dua-lipa-radical-optimism",
    "title": "Radical Optimism",
    "artist": "Dua Lipa",
    "releaseDate": "2024-05-03",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Dua Lipa worked with Kevin Parker of Tame Impala on Radical Optimism, which draws on psychedelia and British dance music. The album is about facing heartbreak with optimism. \"Houdini\" and \"Training Season\" became hits."
  },
  {
    "id": "taylor-swift-the-tortured-poets-department",
    "title": "The Tortured Poets Department",
    "artist": "Taylor Swift",
    "releaseDate": "2024-04-19",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Taylor Swift announced The Tortured Poets Department while accepting a Grammy in February 2024, in the middle of her record-breaking Eras Tour. She wrote much of it after the end of a long relationship, and its songs are raw, wordy and literary. Two hours after release, she surprised fans with a second set of songs, turning it into a 31-track anthology. Post Malone and Florence Welch appear as guests."
  },
  {
    "id": "benson-boone-fireworks-and-rollerblades",
    "title": "Fireworks & Rollerblades",
    "artist": "Benson Boone",
    "releaseDate": "2024-04-05",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Benson Boone grew up in Monroe, Washington, and auditioned for American Idol before quitting the show to pursue his own path. He built a following on TikTok, and \"Beautiful Things,\" a song about fearing to lose the good things in his life, became a worldwide hit. His acrobatic backflips on stage became a trademark."
  },
  {
    "id": "ariana-grande-eternal-sunshine",
    "title": "Eternal Sunshine",
    "artist": "Ariana Grande",
    "releaseDate": "2024-03-08",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ariana Grande named Eternal Sunshine after the film Eternal Sunshine of the Spotless Mind, in which a couple erases their memories of each other. She made it after her divorce, and the songs look at the end of a marriage and the public scrutiny of a new relationship. \"Yes, And?\" answers critics of her personal life, and \"We Can't Be Friends\" became a hit."
  },
  {
    "id": "taylor-swift-1989-taylor-s-version",
    "title": "1989 (Taylor's Version)",
    "artist": "Taylor Swift",
    "releaseDate": "2023-10-27",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "1989 (Taylor's Version) is Taylor Swift's re-recording of her 2014 pop album, part of her project to own her master recordings. It added five unreleased \"vault\" songs, including \"Is It Over Now?\" It broke Spotify records on release and became one of the biggest albums of 2023."
  },
  {
    "id": "troye-sivan-something-to-give-each-other",
    "title": "Something to Give Each Other",
    "artist": "Troye Sivan",
    "releaseDate": "2023-10-13",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Troye Sivan made Something to Give Each Other after moving back to Melbourne. It celebrates queer joy, dancing and casual romance, inspired by club nights. \"Rush\" became a hit with its sweaty, energetic video, and the album was praised as his most confident work."
  },
  {
    "id": "chappell-roan-the-rise-and-fall-of-a-midwest-princess",
    "title": "The Rise and Fall of a Midwest Princess",
    "artist": "Chappell Roan",
    "releaseDate": "2023-09-22",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Chappell Roan grew up in Willard, Missouri, and was dropped by her first label in 2020, working at a doughnut shop and as a nanny while she kept writing. Her debut album, made with Dan Nigro, celebrates queer freedom and campy fun, inspired by drag performers. After she opened for Olivia Rodrigo, songs like \"Good Luck, Babe!\" and \"Pink Pony Club\" exploded, and she won the Grammy for Best New Artist."
  },
  {
    "id": "olivia-rodrigo-guts",
    "title": "GUTS",
    "artist": "Olivia Rodrigo",
    "releaseDate": "2023-09-08",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After the huge success of SOUR, Olivia Rodrigo wrote GUTS about growing up in public and the confusing years after turning 18. \"Vampire\" is about a manipulative older man, and \"Get Him Back!\" shows her funny side. Made again with Dan Nigro, the album leans more into punk and rock than her debut. She took it on a world arena tour in 2024."
  },
  {
    "id": "miley-cyrus-endless-summer-vacation",
    "title": "Endless Summer Vacation",
    "artist": "Miley Cyrus",
    "releaseDate": "2023-03-10",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Miley Cyrus released Endless Summer Vacation after her divorce from actor Liam Hemsworth. \"Flowers,\" an empowering song about loving yourself after a breakup, broke Spotify's record for most streams in a week. The song earned her first Grammy awards, more than 15 years after she became famous as Hannah Montana."
  },
  {
    "id": "gracie-abrams-good-riddance",
    "title": "Good Riddance",
    "artist": "Gracie Abrams",
    "releaseDate": "2023-02-24",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Gracie Abrams is the daughter of film director J.J. Abrams. Good Riddance, produced by Aaron Dessner of the National, is a quiet, intimate album about heartbreak and self-doubt. Her career grew when she opened for Taylor Swift's Eras Tour."
  },
  {
    "id": "taylor-swift-midnights",
    "title": "Midnights",
    "artist": "Taylor Swift",
    "releaseDate": "2022-10-21",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Taylor Swift described Midnights as the stories of 13 sleepless nights scattered through her life. Made with Jack Antonoff, it has a moody, synth-heavy sound. \"Anti-Hero\" is a blunt look at her own insecurities. She announced the album on stage at the MTV Video Music Awards, and on release it broke Spotify's record for the most-streamed album in a single day. It won the Grammy for Album of the Year, her record fourth win."
  },
  {
    "id": "sabrina-carpenter-emails-i-can-t-send",
    "title": "Emails I Can't Send",
    "artist": "Sabrina Carpenter",
    "releaseDate": "2022-07-15",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "In 2021, Sabrina Carpenter was pulled into tabloid speculation about a love triangle, and her song \"Skin\" led to harassment online. Emails I Can't Send was her response: songs written as letters she never sent. \"Because I Liked a Boy\" is about the death threats she received. \"Nonsense,\" with its improvised rhyming outros, became a live favorite."
  },
  {
    "id": "lizzo-special",
    "title": "Special",
    "artist": "Lizzo",
    "releaseDate": "2022-07-15",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Special continued Lizzo's celebration of confidence and joy. Its lead single, \"About Damn Time,\" a disco-flavored song about feeling good again after hard times, became a number one hit and won the Grammy for Record of the Year."
  },
  {
    "id": "muna-muna",
    "title": "MUNA",
    "artist": "MUNA",
    "releaseDate": "2022-06-24",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "MUNA are a trio of queer musicians who met as students at the University of Southern California. After being dropped by a major label, they signed with Phoebe Bridgers's label, Saddest Factory. Their self-titled album includes \"Silk Chiffon,\" a joyful queer love song featuring Bridgers, which became a hit on social media."
  },
  {
    "id": "harry-styles-harry-s-house",
    "title": "Harry's House",
    "artist": "Harry Styles",
    "releaseDate": "2022-05-20",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Harry's House took its title from Hosono House, a 1973 album by Japanese musician Haruomi Hosono. Harry Styles wrote it mostly during the COVID-19 pandemic, and it is about the comforts and loneliness of home. \"As It Was,\" a bittersweet song about change, spent 15 weeks at number one in the US. The album won the Grammy for Album of the Year in 2023."
  },
  {
    "id": "adele-30",
    "title": "30",
    "artist": "Adele",
    "releaseDate": "2021-11-19",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "30 is Adele's divorce album, written to explain to her young son, Angelo, why she and his father separated. It includes recordings of her conversations with him and a voice note she recorded while drunk and lonely. She asked Spotify to turn off the default shuffle button for albums so listeners would hear the songs in order, and Spotify agreed."
  },
  {
    "id": "taylor-swift-red-taylor-s-version",
    "title": "Red (Taylor's Version)",
    "artist": "Taylor Swift",
    "releaseDate": "2021-11-12",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After the master recordings of her early albums were sold without her consent, Taylor Swift began re-recording them so she would own new versions. Red (Taylor's Version) included \"All Too Well (10 Minute Version),\" an extended cut of a fan-favorite breakup song, which became the longest song ever to top the Billboard Hot 100. She also released a short film to go with it."
  },
  {
    "id": "coldplay-music-of-the-spheres",
    "title": "Music of the Spheres",
    "artist": "Coldplay",
    "releaseDate": "2021-10-15",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Music of the Spheres is a concept album set in an imaginary solar system, produced by Max Martin. \"My Universe,\" a collaboration with the Korean group BTS, became Coldplay's first song to debut at number one in the US. Its tour was planned to reduce environmental impact."
  },
  {
    "id": "billie-eilish-happier-than-ever",
    "title": "Happier Than Ever",
    "artist": "Billie Eilish",
    "releaseDate": "2021-07-30",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Happier Than Ever is about the dark side of growing up famous: losing privacy, being judged for her body, and the abuse of power by older men. Billie Eilish and Finneas made it during the pandemic. The title track begins as a gentle ukulele song before exploding into a furious rock climax, which became a highlight of her concerts."
  },
  {
    "id": "doja-cat-planet-her",
    "title": "Planet Her",
    "artist": "Doja Cat",
    "releaseDate": "2021-06-25",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Doja Cat grew up partly in an ashram in California and first gained fame through a viral, joking song called \"Mooo!\" Planet Her imagines an alien world where she rules, mixing pop, R&B, rap and Afrobeats. \"Kiss Me More,\" with SZA, won a Grammy, and \"Woman\" celebrates femininity. It made her one of the biggest stars of the decade."
  },
  {
    "id": "olivia-rodrigo-sour",
    "title": "SOUR",
    "artist": "Olivia Rodrigo",
    "releaseDate": "2021-05-21",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Olivia Rodrigo was a Disney actor when she released \"drivers license,\" a ballad about heartbreak written as she learned to drive, and it broke Spotify's records for daily streams. SOUR, made with producer Dan Nigro, mixes pop-punk anger with piano ballads about first love and jealousy. Her love of Taylor Swift and Paramore shows: songwriting credits were later added for both. She won three Grammys, including Best New Artist."
  },
  {
    "id": "justin-bieber-justice",
    "title": "Justice",
    "artist": "Justin Bieber",
    "releaseDate": "2021-03-19",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Justin Bieber released Justice after years of struggles with fame and mental health, and after marrying Hailey Baldwin. The album is about love, faith and personal growth, and includes the hits \"Peaches\" and \"Ghost.\" Its use of speeches by Martin Luther King Jr. was criticized by some as out of place."
  },
  {
    "id": "kylie-minogue-disco",
    "title": "Disco",
    "artist": "Kylie Minogue",
    "releaseDate": "2020-11-06",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kylie Minogue recorded much of Disco at home during the COVID-19 lockdown, learning to record and engineer her own vocals. It is a joyful tribute to 1970s and 1980s disco, with \"Say Something\" and \"Magic.\" It made her the first woman to have a number one album in the UK in five consecutive decades."
  },
  {
    "id": "ariana-grande-positions",
    "title": "Positions",
    "artist": "Ariana Grande",
    "releaseDate": "2020-10-30",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ariana Grande recorded Positions at home during the COVID-19 lockdown. Its songs are playful, romantic R&B-pop about her new relationship with Dalton Gomez, whom she married the following year. The title track's video shows her as US president, and \"34+35\" is a cheeky song built on a math joke."
  },
  {
    "id": "jessie-ware-what-s-your-pleasure",
    "title": "What's Your Pleasure?",
    "artist": "Jessie Ware",
    "releaseDate": "2020-06-26",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jessie Ware is a London singer who had made soulful pop and hosted a popular cooking podcast with her mother called Table Manners. What's Your Pleasure? is a joyful return to disco and dance music, inspired by the clubs of the 1970s and 1980s. It came out during the pandemic, when clubs were closed, and fans danced to it at home."
  },
  {
    "id": "kate-nv-room-for-the-moon",
    "title": "Room for the Moon",
    "artist": "Kate NV",
    "releaseDate": "2020-05-29",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Kate NV is Kate Shilonosova, a musician from Moscow who also played in a post-punk band. Room for the Moon was inspired by Soviet pop music and 1980s Japanese pop. It blends playful synths, saxophone and her soft vocals in Russian, Japanese and English, and was released on the US label RVNG Intl."
  },
  {
    "id": "lady-gaga-chromatica",
    "title": "Chromatica",
    "artist": "Lady Gaga",
    "releaseDate": "2020-05-29",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Chromatica is set on an imaginary planet and was Lady Gaga's return to dance music. Its songs are about mental health, trauma and healing. \"Rain on Me,\" a duet with Ariana Grande, became a number one hit and won a Grammy. Its release was delayed by the COVID-19 pandemic."
  },
  {
    "id": "charli-xcx-how-i-m-feeling-now",
    "title": "how i'm feeling now",
    "artist": "Charli XCX",
    "releaseDate": "2020-05-15",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "When the COVID-19 lockdown began in 2020, Charli XCX announced she would make a full album in six weeks from her home in Los Angeles. She shared her progress with fans through video calls and live streams, asking for their ideas on lyrics and cover art. The result is a raw, intimate collection of hyperpop songs about love and isolation in quarantine."
  },
  {
    "id": "rina-sawayama-sawayama",
    "title": "SAWAYAMA",
    "artist": "Rina Sawayama",
    "releaseDate": "2020-04-17",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Rina Sawayama was born in Japan and grew up in London, studying politics at Cambridge University. Her debut mixes 2000s pop and R&B with nu-metal guitars, in songs about her family, her identity and consumerism. Because she was not a British citizen, she was ineligible for the UK's main music awards, and her campaign led the rules to change."
  },
  {
    "id": "dua-lipa-future-nostalgia",
    "title": "Future Nostalgia",
    "artist": "Dua Lipa",
    "releaseDate": "2020-03-27",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Dua Lipa was born in London to parents from Kosovo, and Future Nostalgia was her bid to make a timeless dance record inspired by disco and 1980s pop. She moved its release up after it leaked, and it came out just as the world went into COVID-19 lockdowns. Its songs of escape on the dance floor became a soundtrack for people dancing alone at home. \"Levitating\" and \"Don't Start Now\" became huge hits."
  },
  {
    "id": "conan-gray-kid-krow",
    "title": "Kid Krow",
    "artist": "Conan Gray",
    "releaseDate": "2020-03-20",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Conan Gray grew up in Texas with a Japanese mother and moved often as a child. He became popular as a YouTube vlogger before releasing music. Kid Krow, his debut, is full of songs about teenage heartbreak and loneliness, including \"Heather,\" which became a viral hit."
  },
  {
    "id": "harry-styles-fine-line",
    "title": "Fine Line",
    "artist": "Harry Styles",
    "releaseDate": "2019-12-13",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Harry Styles wrote much of Fine Line at the Shangri-La studio in Malibu after a breakup, experimenting with psychedelic rock and soft 1970s pop. He has said the album is about sadness, sex and feeling good about yourself. \"Watermelon Sugar\" became his first US number one, and \"Adore You\" and \"Golden\" built on his growing reputation as a solo artist far removed from his days in One Direction."
  },
  {
    "id": "hannah-diamond-reflections",
    "title": "Reflections",
    "artist": "Hannah Diamond",
    "releaseDate": "2019-11-22",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Hannah Diamond is a London singer and photographer associated with PC Music, the label founded by producer A.G. Cook. Reflections, her debut album, is glossy, emotional pop about heartbreak, with her voice processed to sound almost digital. It was one of the defining albums of the hyperpop sound."
  },
  {
    "id": "doja-cat-hot-pink",
    "title": "Hot Pink",
    "artist": "Doja Cat",
    "releaseDate": "2019-11-07",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Hot Pink mixes pop, rap and R&B, and \"Say So,\" a disco-inspired song, became a hit after a TikTok dance went viral. A remix with Nicki Minaj gave Doja Cat her first number one. Her playful, internet-savvy persona helped make her one of the biggest pop stars of the decade."
  },
  {
    "id": "caroline-polachek-pang",
    "title": "Pang",
    "artist": "Caroline Polachek",
    "releaseDate": "2019-10-18",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Caroline Polachek was the singer of the indie band Chairlift before going solo. Pang, made largely with producer Danny L Harle, is named after a sudden pang of emotion, and its songs move between sleek pop and dreamy ballads, showcasing her agile, yodel-like voice. \"So Hot You're Hurting My Feelings\" went viral on TikTok a year later and made her a cult pop star."
  },
  {
    "id": "taylor-swift-lover",
    "title": "Lover",
    "artist": "Taylor Swift",
    "releaseDate": "2019-08-23",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Lover was Taylor Swift's first album after leaving her original label, and the first whose master recordings she owned. Its bright, romantic songs came during a happy period in her life. Soon after, a public fight over the sale of her old recordings led her to start re-recording them. \"Cruel Summer\" was never an official single, but fans kept it alive, and it became a number one hit four years later during the Eras Tour."
  },
  {
    "id": "dorian-electra-flamboyant",
    "title": "Flamboyant",
    "artist": "Dorian Electra",
    "releaseDate": "2019-07-17",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Dorian Electra is a genderfluid artist from Houston who first became known for educational music videos about economics and history. Flamboyant is a theatrical hyperpop album that pokes fun at stereotypes of masculinity, from businessmen to gamers. Their wild costumes and painted-on mustache made the videos stand out online."
  },
  {
    "id": "jonas-brothers-happiness-begins",
    "title": "Happiness Begins",
    "artist": "Jonas Brothers",
    "releaseDate": "2019-06-07",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Jonas Brothers were teen stars on the Disney Channel before splitting in 2013. Six years later, they reunited with \"Sucker,\" which debuted at number one. Happiness Begins celebrates the brothers' reconciliation and their marriages, with its video featuring their wives."
  },
  {
    "id": "lewis-capaldi-divinely-uninspired-to-a-hellish-extent",
    "title": "Divinely Uninspired to a Hellish Extent",
    "artist": "Lewis Capaldi",
    "releaseDate": "2019-05-17",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Lewis Capaldi grew up in Bathgate, Scotland, and became known as much for his self-mocking humor online as for his huge voice. His debut includes \"Someone You Loved,\" a piano ballad that became one of the most-streamed songs in the world. The album was the UK's best-selling album of both 2019 and 2020. He later revealed he had Tourette's syndrome."
  },
  {
    "id": "carly-rae-jepsen-dedicated",
    "title": "Dedicated",
    "artist": "Carly Rae Jepsen",
    "releaseDate": "2019-05-17",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "After \"Call Me Maybe\" made her famous and Emotion made her a critics' favorite, Carly Rae Jepsen wrote around 200 songs for Dedicated. The album is softer and more disco-inspired, about falling in and out of love. Her devoted fan base, especially among LGBTQ listeners, made her a cult pop icon."
  },
  {
    "id": "lizzo-cuz-i-love-you",
    "title": "Cuz I Love You",
    "artist": "Lizzo",
    "releaseDate": "2019-04-19",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lizzo grew up in Houston and studied classical flute, and she struggled for years, at one point living in her car. Her 2017 song \"Truth Hurts\" went viral two years later, becoming a number one hit. Cuz I Love You is a joyful mix of soul, funk and rap about self-love and body positivity."
  },
  {
    "id": "billie-eilish-when-we-all-fall-asleep-where-do-we-go",
    "title": "When We All Fall Asleep, Where Do We Go?",
    "artist": "Billie Eilish",
    "releaseDate": "2019-03-29",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Billie Eilish made her debut album with her brother Finneas in his small bedroom at their parents' house in Los Angeles. Many songs draw on her night terrors and sleep paralysis, and her whispered vocals and dark, playful beats sounded unlike anything else in pop. \"Bad Guy\" became a number one hit. At 18, she won all four major Grammy awards, the youngest person and first woman to do so."
  },
  {
    "id": "ariana-grande-thank-u-next",
    "title": "Thank U, Next",
    "artist": "Ariana Grande",
    "releaseDate": "2019-02-08",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Ariana Grande made Thank U, Next in a rush of grief and change. In 2017 a bomb attack at her concert in Manchester killed 22 people; in 2018 her ex-boyfriend Mac Miller died and her engagement to Pete Davidson ended. She recorded the album quickly with close friends. The title track thanks her exes, and \"7 rings\" borrows \"My Favorite Things\" from The Sound of Music."
  },
  {
    "id": "sabrina-carpenter-singular-act-i",
    "title": "Singular: Act I",
    "artist": "Sabrina Carpenter",
    "releaseDate": "2018-11-09",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Sabrina Carpenter grew up in Pennsylvania and starred on the Disney Channel's Girl Meets World. Singular: Act I marked her move to a more grown-up pop sound, with \"Sue Me\" and \"Paris.\" Years later, she became one of the biggest pop stars in the world."
  },
  {
    "id": "robyn-honey",
    "title": "Honey",
    "artist": "Robyn",
    "releaseDate": "2018-10-26",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Robyn spent eight years between albums after Body Talk, a period marked by the death of her close friend and collaborator Christian Falk and a breakup. She went into therapy and slowly found her way back through dance music. Honey is softer and more hypnotic than her earlier work, using the club as a place for healing."
  },
  {
    "id": "ariana-grande-sweetener",
    "title": "Sweetener",
    "artist": "Ariana Grande",
    "releaseDate": "2018-08-17",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Sweetener was Ariana Grande's first album after the Manchester bombing, and she has described it as being about healing and finding light after darkness. She worked with Pharrell Williams on several quirky, minimalist songs. \"No Tears Left to Cry\" was her first single after the attack. The album won the Grammy for Best Pop Vocal Album."
  },
  {
    "id": "tirzah-devotion",
    "title": "Devotion",
    "artist": "Tirzah",
    "releaseDate": "2018-08-10",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Tirzah Mastin is a London singer who has worked with her childhood friend, composer Mica Levi, since they met as teenagers at music school. Devotion is a minimal, intimate album of love songs, with her murmured voice over slow piano and broken beats. Critics praised its simplicity, and it became a cult favorite."
  },
  {
    "id": "camila-cabello-camila",
    "title": "Camila",
    "artist": "Camila Cabello",
    "releaseDate": "2018-01-12",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Camila Cabello was born in Havana, Cuba, and moved to Miami as a child. After leaving the girl group Fifth Harmony, she released her debut solo album, inspired by her Cuban and Mexican heritage. \"Havana,\" with Young Thug, mixes Latin rhythms with pop and became a number one hit."
  },
  {
    "id": "taylor-swift-reputation",
    "title": "reputation",
    "artist": "Taylor Swift",
    "releaseDate": "2017-11-10",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After a public feud with Kanye West and Kim Kardashian in 2016, Taylor Swift was mocked online with snake emojis and disappeared from public view. She returned with reputation, a dark, electronic album that turned the snake into a symbol of her comeback. She gave no interviews to promote it, letting the songs speak, and its love songs hinted at a new private relationship."
  },
  {
    "id": "niall-horan-flicker",
    "title": "Flicker",
    "artist": "Niall Horan",
    "releaseDate": "2017-10-20",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Niall Horan grew up in Mullingar, Ireland, and became famous as a member of One Direction. Flicker, his first solo album, is a gentle folk-pop record influenced by the Eagles and Fleetwood Mac. \"This Town\" and \"Slow Hands\" became hits."
  },
  {
    "id": "billie-eilish-don-t-smile-at-me",
    "title": "Don't Smile at Me",
    "artist": "Billie Eilish",
    "releaseDate": "2017-08-11",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Billie Eilish was 13 when she and her brother Finneas recorded \"Ocean Eyes\" for her dance teacher and uploaded it to SoundCloud, where it went viral. Don't Smile at Me, her debut EP, includes \"Bellyache\" and \"idontwannabeyouanymore,\" and introduced her whispery, moody style."
  },
  {
    "id": "dua-lipa-dua-lipa",
    "title": "Dua Lipa",
    "artist": "Dua Lipa",
    "releaseDate": "2017-06-02",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Dua Lipa was born in London to Kosovar Albanian parents who had fled the war in Yugoslavia. Her family returned to Kosovo, but at 15 she moved back to London alone to pursue music. Her debut album includes \"New Rules,\" a breakup song about rules for avoiding an ex, which became a global hit. She won the Grammy for Best New Artist."
  },
  {
    "id": "harry-styles-harry-styles",
    "title": "Harry Styles",
    "artist": "Harry Styles",
    "releaseDate": "2017-05-12",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Harry Styles became famous in One Direction, and his first solo album came out during the band's hiatus. He recorded much of it in Jamaica and drew on 1970s rock and the songwriting of Fleetwood Mac and David Bowie. Its first single, \"Sign of the Times,\" a nearly six-minute piano ballad, surprised fans expecting boy band pop."
  },
  {
    "id": "ed-sheeran-divide",
    "title": "÷ (Divide)",
    "artist": "Ed Sheeran",
    "releaseDate": "2017-03-03",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Before making ÷, Ed Sheeran took a year off, gave up his phone and traveled the world. The album mixes pop, folk and Irish music. \"Castle on the Hill\" is about growing up in Framlingham, a small town in Suffolk, England, and \"Galway Girl\" was inspired by Irish folk bands. \"Shape of You\" was first imagined for Rihanna, but Sheeran kept it, and it became one of the most-streamed songs in history."
  },
  {
    "id": "bruno-mars-24k-magic",
    "title": "24K Magic",
    "artist": "Bruno Mars",
    "releaseDate": "2016-11-18",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Bruno Mars made 24K Magic as a tribute to the R&B and New Jack Swing he grew up on in the late 1980s and early 1990s. Songs like \"That's What I Like\" and \"Finesse\" bring back the sound of Babyface and Bobby Brown. The album swept the Grammys, winning all six awards it was nominated for, including Album of the Year."
  },
  {
    "id": "kero-kero-bonito-bonito-generation",
    "title": "Bonito Generation",
    "artist": "Kero Kero Bonito",
    "releaseDate": "2016-10-21",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Kero Kero Bonito formed in London when producers Gus Lobban and Jamie Bulled met Sarah Midori Perry through an online ad for Japanese speakers. Perry, who is half-Japanese, raps and sings in English and Japanese. Bonito Generation is bright, playful pop inspired by video game music and J-pop, with lyrics about everyday life like graduating and waking up."
  },
  {
    "id": "lady-gaga-joanne",
    "title": "Joanne",
    "artist": "Lady Gaga",
    "releaseDate": "2016-10-21",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Joanne is named after Lady Gaga's aunt, who died of lupus at 19, years before Gaga was born. The album is a stripped-down mix of country, rock and soft pop, far from her earlier dance hits. \"Million Reasons\" became one of its best-known songs, and a documentary followed its making."
  },
  {
    "id": "shawn-mendes-illuminate",
    "title": "Illuminate",
    "artist": "Shawn Mendes",
    "releaseDate": "2016-09-23",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Shawn Mendes grew up in Pickering, Ontario, and became famous at 15 by posting short cover songs on the app Vine. Illuminate, his second album, has a more mature, guitar-driven sound inspired by John Mayer. \"Treat You Better\" and \"Mercy\" became hits, and he became one of the most popular young singers of the decade."
  },
  {
    "id": "ariana-grande-dangerous-woman",
    "title": "Dangerous Woman",
    "artist": "Ariana Grande",
    "releaseDate": "2016-05-20",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ariana Grande began as an actress on Nickelodeon before becoming a pop star with a huge vocal range. Dangerous Woman, with its cover of her in a black latex bunny mask, was more mature and confident, with hits like \"Side to Side\" featuring Nicki Minaj. In 2017, a bombing at her concert in Manchester killed 22 people, and she organized the One Love Manchester benefit concert weeks later."
  },
  {
    "id": "sia-this-is-acting",
    "title": "This Is Acting",
    "artist": "Sia",
    "releaseDate": "2016-01-29",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Sia wrote many of the songs on This Is Acting for other pop stars, who turned them down, so she recorded them herself, imagining she was playing a role. \"Cheap Thrills\" became a number one hit after a remix with Sean Paul. She continued to perform with her face hidden."
  },
  {
    "id": "troye-sivan-blue-neighbourhood",
    "title": "Blue Neighbourhood",
    "artist": "Troye Sivan",
    "releaseDate": "2015-12-04",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Troye Sivan was born in South Africa and grew up in Perth, Australia, first finding fame as a child actor and YouTuber. He came out as gay in a YouTube video in 2013. Blue Neighbourhood includes \"Youth,\" and a trilogy of music videos told the story of a romance between two boys, one of whom faces rejection from his family."
  },
  {
    "id": "adele-25",
    "title": "25",
    "artist": "Adele",
    "releaseDate": "2015-11-20",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Adele took several years off after 21 to raise her son, and 25 is about looking back on her past and making peace with it. \"Hello,\" a phone call to an old flame, broke records on YouTube and radio. The album sold 3.38 million copies in its first week in the US, a record at the time. She refused to put it on streaming services at first."
  },
  {
    "id": "justin-bieber-purpose",
    "title": "Purpose",
    "artist": "Justin Bieber",
    "releaseDate": "2015-11-13",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After a run of public scandals, Justin Bieber used Purpose to rebuild his image. He worked with electronic producers Skrillex and Diplo, and the album's tropical house sound produced three US number ones: \"What Do You Mean?,\" \"Sorry\" and \"Love Yourself,\" which Ed Sheeran co-wrote. Bieber said the album was about being honest about his mistakes and his faith."
  },
  {
    "id": "demi-lovato-confident",
    "title": "Confident",
    "artist": "Demi Lovato",
    "releaseDate": "2015-10-16",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Demi Lovato starred in Disney's Camp Rock before going through public struggles with addiction and mental health, including a bipolar diagnosis. Confident is about strength and independence, with \"Cool for the Summer\" and the title track. It earned her first Grammy nomination."
  },
  {
    "id": "selena-gomez-revival",
    "title": "Revival",
    "artist": "Selena Gomez",
    "releaseDate": "2015-10-09",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Selena Gomez starred in the Disney series Wizards of Waverly Place before focusing on music. Revival was made after her lupus diagnosis and a period away from the spotlight. \"Hands to Myself\" and \"Same Old Love,\" co-written by Charli XCX, became hits."
  },
  {
    "id": "halsey-badlands",
    "title": "Badlands",
    "artist": "Halsey",
    "releaseDate": "2015-08-28",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Halsey is Ashley Frangipane from New Jersey, whose stage name is an anagram of Ashley and a reference to Halsey Street in Brooklyn. She has spoken openly about having bipolar disorder. Badlands is a concept album set in a dystopian wasteland, and its moody pop made her a star."
  },
  {
    "id": "carly-rae-jepsen-emotion",
    "title": "Emotion",
    "artist": "Carly Rae Jepsen",
    "releaseDate": "2015-06-24",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After the global smash \"Call Me Maybe,\" Carly Rae Jepsen was in danger of being remembered as a one-hit wonder. She reportedly wrote more than 200 songs for Emotion, working with indie and pop producers to make a record inspired by 1980s pop. It sold modestly in the US but built a devoted cult following, and opener \"Run Away with Me\" became a fan favorite."
  },
  {
    "id": "shawn-mendes-handwritten",
    "title": "Handwritten",
    "artist": "Shawn Mendes",
    "releaseDate": "2015-04-14",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Handwritten, Shawn Mendes's debut, came out when he was 16, after he became famous covering songs on Vine. \"Stitches,\" a song about heartbreak, became a worldwide hit. The album debuted at number one in the US."
  },
  {
    "id": "jessica-pratt-on-your-own-love-again",
    "title": "On Your Own Love Again",
    "artist": "Jessica Pratt",
    "releaseDate": "2015-01-27",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Jessica Pratt is a singer-songwriter from San Francisco, later based in Los Angeles. On Your Own Love Again was recorded on a four-track tape machine, mostly at home, with soft vocals and acoustic guitar that sound like a lost 1960s record. Her hushed style earned her a devoted following."
  },
  {
    "id": "molly-nilsson-zenith",
    "title": "Zenith",
    "artist": "Molly Nilsson",
    "releaseDate": "2015",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Molly Nilsson is a Swedish singer living in Berlin who writes, records and releases her own music on her label, Dark Skies Association. Her songs mix deadpan vocals with cheap synths and drum machines, and her lyrics are witty and sad. Zenith is one of her most loved albums."
  },
  {
    "id": "charli-xcx-sucker",
    "title": "Sucker",
    "artist": "Charli XCX",
    "releaseDate": "2014-12-15",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Charli XCX grew up in Essex, England, and began performing at raves as a teenager. She co-wrote Icona Pop's \"I Love It\" and sang on Iggy Azalea's \"Fancy.\" Sucker is a bratty, punk-influenced pop album, and \"Boom Clap,\" from the film The Fault in Our Stars, became a hit."
  },
  {
    "id": "one-direction-four",
    "title": "Four",
    "artist": "One Direction",
    "releaseDate": "2014-11-17",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Four was One Direction's last album with Zayn Malik, who left the band months later. It has a more mature rock-influenced sound, with \"Steal My Girl\" and \"Night Changes.\" The band went on hiatus after their next album."
  },
  {
    "id": "taylor-swift-1989",
    "title": "1989",
    "artist": "Taylor Swift",
    "releaseDate": "2014-10-27",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "1989 was Taylor Swift's official move from country to pop. Named after the year she was born, it was inspired by the synth-pop of the late 1980s and made with producers Max Martin and Shellback. Swift had just moved to New York City, celebrated in \"Welcome to New York.\" \"Shake It Off\" answers media gossip about her love life, and \"Blank Space\" mocks her portrayal as a serial dater. It won the Grammy for Album of the Year."
  },
  {
    "id": "maroon-5-v",
    "title": "V",
    "artist": "Maroon 5",
    "releaseDate": "2014-08-29",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "V was Maroon 5's fifth album, made with pop producers including Max Martin. \"Sugar\" became a hit with a video in which the band surprised couples by playing at their weddings in Los Angeles. \"Maps\" was also a hit."
  },
  {
    "id": "ariana-grande-my-everything",
    "title": "My Everything",
    "artist": "Ariana Grande",
    "releaseDate": "2014-08-22",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "My Everything was the album that made Ariana Grande a global star. It moved from the retro R&B of her debut toward big pop and EDM, with \"Problem\" featuring Iggy Azalea, \"Break Free\" produced by Zedd, and \"Bang Bang\" with Jessie J and Nicki Minaj. Its songs were written partly with Swedish hitmaker Max Martin."
  },
  {
    "id": "sia-1000-forms-of-fear",
    "title": "1000 Forms of Fear",
    "artist": "Sia",
    "releaseDate": "2014-07-04",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After struggling with addiction and depression, Australian singer Sia stepped back from performing and wrote hits for other stars. When she returned with 1000 Forms of Fear, she hid her face behind a large two-colored wig to protect her privacy. \"Chandelier,\" about a party girl falling apart, featured young dancer Maddie Ziegler in a famous video."
  },
  {
    "id": "ed-sheeran-x",
    "title": "x",
    "artist": "Ed Sheeran",
    "releaseDate": "2014-06-20",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Ed Sheeran's second album, pronounced \"multiply,\" was made with producers including Rick Rubin and Pharrell Williams, who worked on the funky \"Sing.\" \"Thinking Out Loud,\" a slow wedding-dance favorite, won the Grammy for Song of the Year. \"Photograph\" was written about long-distance love while touring. The album made him one of the biggest stars in the world."
  },
  {
    "id": "sam-smith-in-the-lonely-hour",
    "title": "In the Lonely Hour",
    "artist": "Sam Smith",
    "releaseDate": "2014-05-26",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Sam Smith first became known singing on Disclosure's \"Latch.\" In the Lonely Hour is about unrequited love for a man. \"Stay with Me,\" a gospel-tinged ballad, became a worldwide hit, and the album won four Grammys, including Best New Artist."
  },
  {
    "id": "one-direction-midnight-memories",
    "title": "Midnight Memories",
    "artist": "One Direction",
    "releaseDate": "2013-11-25",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "One Direction were formed in 2010 on the British TV talent show The X Factor, where five boys who had auditioned as solo singers were grouped into a band. Midnight Memories has a rockier sound, influenced by 1980s bands like Def Leppard. \"Story of My Life\" and \"Best Song Ever\" were hits, and it became the best-selling album worldwide in 2013."
  },
  {
    "id": "katy-perry-prism",
    "title": "Prism",
    "artist": "Katy Perry",
    "releaseDate": "2013-10-18",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Katy Perry grew up in a strict Christian family in California and first released a gospel album under her real name, Katy Hudson. Prism followed her divorce from Russell Brand and includes the empowerment anthem \"Roar\" and \"Dark Horse\" with Juicy J. A lawsuit claimed \"Dark Horse\" copied a Christian rap song, but the verdict was later overturned."
  },
  {
    "id": "ariana-grande-yours-truly",
    "title": "Yours Truly",
    "artist": "Ariana Grande",
    "releaseDate": "2013-08-30",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ariana Grande grew up in Boca Raton, Florida, and appeared on Broadway in the musical 13 before starring on Nickelodeon's Victorious. Her debut album, Yours Truly, is a tribute to 1990s R&B, and her vocals drew comparisons to Mariah Carey. \"The Way,\" featuring Mac Miller, became a hit."
  },
  {
    "id": "ellie-goulding-halcyon",
    "title": "Halcyon",
    "artist": "Ellie Goulding",
    "releaseDate": "2012-10-05",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ellie Goulding grew up near Hereford, England, and mixed folk songwriting with electronic beats. Halcyon is about the end of a relationship, with \"Anything Could Happen.\" Its reissue, Halcyon Days, added \"Burn,\" which became her biggest hit. She had sung at the reception of Prince William's wedding in 2011."
  },
  {
    "id": "kelly-clarkson-stronger",
    "title": "Stronger",
    "artist": "Kelly Clarkson",
    "releaseDate": "2011-10-24",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kelly Clarkson's fifth album includes \"Stronger (What Doesn't Kill You),\" whose title borrows a famous line from the philosopher Friedrich Nietzsche. The song became an empowerment anthem, with fans making videos of themselves dancing to it. The album won the Grammy for Best Pop Vocal Album."
  },
  {
    "id": "ed-sheeran",
    "title": "+",
    "artist": "Ed Sheeran",
    "releaseDate": "2011-09-09",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ed Sheeran grew up in Suffolk, England, and moved to London as a teenager, sleeping on friends' sofas and playing hundreds of small gigs. \"The A Team,\" the first single from his debut album, was inspired by meeting people at a homeless shelter, and tells the story of a young woman addicted to drugs. Built on acoustic guitar and loop pedal, + launched his career."
  },
  {
    "id": "lady-gaga-born-this-way",
    "title": "Born This Way",
    "artist": "Lady Gaga",
    "releaseDate": "2011-05-23",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lady Gaga wrote Born This Way as an anthem of self-acceptance for LGBTQ people and outsiders, inspired by her gay fans and the culture of the clubs she grew up in. The title track was compared to Madonna's \"Express Yourself,\" which stirred debate. Mixing electro-pop, heavy metal guitars and saxophone from Clarence Clemons of the E Street Band, it sold more than a million copies in its first week."
  },
  {
    "id": "adele-21",
    "title": "21",
    "artist": "Adele",
    "releaseDate": "2011-01-24",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Adele named her albums after her age, and 21 was written after a painful breakup. She walked into the studio angry, and \"Rolling in the Deep,\" made with producer Paul Epworth, poured out in an afternoon. \"Someone Like You,\" written with Dan Wilson, became the heartbreak ballad of a generation. Months after release, she needed surgery on her vocal cords. 21 won six Grammys and became one of the best-selling albums of the century."
  },
  {
    "id": "shintaro-sakamoto-how-to-live-with-a-phantom",
    "title": "How to Live with a Phantom",
    "artist": "Shintaro Sakamoto",
    "releaseDate": "2011",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Shintaro Sakamoto was the singer of the Japanese psychedelic band Yura Yura Teikoku, which broke up in 2010. His first solo album, How to Live with a Phantom, is mellow, funny and strange, with soft bass grooves, steel guitar and falsetto vocals. He released it on his own label, zelone records."
  },
  {
    "id": "robyn-body-talk",
    "title": "Body Talk",
    "artist": "Robyn",
    "releaseDate": "2010-11-22",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Swedish singer Robyn had been a teen pop star in the 1990s before starting her own label to make the music she wanted. Body Talk was first released in three parts across 2010, then collected into one album. \"Dancing On My Own,\" about watching the person you love with someone else on the dance floor, became one of the most beloved sad dance songs ever."
  },
  {
    "id": "rihanna-loud",
    "title": "Loud",
    "artist": "Rihanna",
    "releaseDate": "2010-11-12",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Rihanna's previous album, Rated R, was dark, made after she was assaulted by her boyfriend Chris Brown. With Loud, she wanted to return to fun, colorful pop, dyeing her hair bright red. The album includes \"Only Girl (In the World),\" \"What's My Name?\" with Drake, and \"S&M,\" whose provocative video was banned in several countries."
  },
  {
    "id": "taylor-swift-speak-now",
    "title": "Speak Now",
    "artist": "Taylor Swift",
    "releaseDate": "2010-10-25",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After critics questioned whether Taylor Swift really wrote her own songs, she wrote every song on Speak Now entirely by herself. The album is built around things she wished she had said to people in her life. \"Dear John\" is aimed at an older ex, and \"Mean\" answers a critic of her live singing. \"Mean\" won two Grammys."
  },
  {
    "id": "bruno-mars-doo-wops-and-hooligans",
    "title": "Doo-Wops & Hooligans",
    "artist": "Bruno Mars",
    "releaseDate": "2010-10-04",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Bruno Mars grew up in Honolulu in a family of musicians and performed as a child Elvis impersonator. He moved to Los Angeles as a teenager and wrote hits for others before his debut album. Doo-Wops & Hooligans mixes pop, reggae and soul, and includes \"Just the Way You Are\" and \"Grenade,\" both number one hits."
  },
  {
    "id": "katy-perry-teenage-dream",
    "title": "Teenage Dream",
    "artist": "Katy Perry",
    "releaseDate": "2010-08-24",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Katy Perry grew up singing gospel music in a strict Christian household before switching to pop. Teenage Dream was a candy-colored celebration of youth and fun, packed with hits like \"California Gurls\" with Snoop Dogg and \"Firework.\" It became the first album by a woman to produce five number one singles on the Billboard Hot 100, matching Michael Jackson's Bad."
  },
  {
    "id": "justin-bieber-my-world-2-0",
    "title": "My World 2.0",
    "artist": "Justin Bieber",
    "releaseDate": "2010-03-19",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Justin Bieber was a boy from Stratford, Ontario, whose mother posted videos of him singing on YouTube. Manager Scooter Braun discovered him and introduced him to Usher. My World 2.0 includes \"Baby,\" featuring Ludacris, which made him a teen idol; its video became one of the most-watched, and most-disliked, videos on YouTube at the time."
  },
  {
    "id": "kesha-animal",
    "title": "Animal",
    "artist": "Kesha",
    "releaseDate": "2010-01-01",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kesha grew up in Nashville, the daughter of songwriter Pebe Sebert. Her debut, Animal, made her famous for brash, glittery party anthems, especially \"TiK ToK,\" with her name spelled with a dollar sign. Years later, she sued her producer Dr. Luke, accusing him of abuse, and her legal fight became a major story in the music industry."
  },
  {
    "id": "rihanna-rated-r",
    "title": "Rated R",
    "artist": "Rihanna",
    "releaseDate": "2009-11-20",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Rated R was released months after Rihanna was assaulted by her then-boyfriend Chris Brown. The album is dark and aggressive, with rock guitars and themes of anger and survival. \"Russian Roulette\" and \"Rude Boy\" were hits, and the album marked a turn to a tougher image."
  },
  {
    "id": "lady-gaga-the-fame-monster",
    "title": "The Fame Monster",
    "artist": "Lady Gaga",
    "releaseDate": "2009-11-18",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Fame Monster was first planned as a reissue of Lady Gaga's debut, but became its own set of eight new songs, each about a different fear, from love to death. \"Bad Romance\" and \"Telephone,\" with Beyoncé, were huge hits with elaborate videos. Her outrageous fashion, including a famous meat dress, made her the most talked-about star of the era."
  },
  {
    "id": "beyonce-i-am-sasha-fierce",
    "title": "I Am... Sasha Fierce",
    "artist": "Beyoncé",
    "releaseDate": "2008-11-12",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Beyoncé split I Am... Sasha Fierce into two halves: ballads showing her private self, and upbeat songs performed by her fierce stage alter ego, Sasha Fierce. \"Single Ladies (Put a Ring on It)\" became a phenomenon with its simple black-and-white dance video. At the 2009 VMAs, Kanye West interrupted Taylor Swift to say that video deserved the award."
  },
  {
    "id": "arthur-russell-love-is-overtaking-me",
    "title": "Love Is Overtaking Me",
    "artist": "Arthur Russell",
    "releaseDate": "2008-10-21",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Arthur Russell was a cellist from Iowa who became part of New York's avant-garde and disco scenes. He recorded hundreds of songs but released few, and died of AIDS-related illness in 1992. Love Is Overtaking Me collects his gentle pop, country and folk songs, showing a side of him few knew about."
  },
  {
    "id": "lady-gaga-the-fame",
    "title": "The Fame",
    "artist": "Lady Gaga",
    "releaseDate": "2008-08-19",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Stefani Germanotta performed in Lower East Side clubs in New York and wrote songs for other artists before reinventing herself as Lady Gaga. The Fame is about the hunger for celebrity, which she treated as a performance art project. \"Just Dance\" was written with producer RedOne in about ten minutes, and \"Poker Face\" became a worldwide hit. Her outrageous outfits made every appearance an event."
  },
  {
    "id": "katy-perry-one-of-the-boys",
    "title": "One of the Boys",
    "artist": "Katy Perry",
    "releaseDate": "2008-06-17",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After her gospel album failed and several label deals fell apart, Katy Perry broke through with One of the Boys. \"I Kissed a Girl\" became a number one hit and caused controversy for its playful treatment of same-sex attraction. \"Hot n Cold\" followed, making her a star."
  },
  {
    "id": "adele-19",
    "title": "19",
    "artist": "Adele",
    "releaseDate": "2008-01-28",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Adele grew up in Tottenham, London, and studied at the BRIT School. A friend posted her demo on MySpace, and a record label contacted her. 19, named after her age when writing it, includes \"Chasing Pavements\" and a cover of Bob Dylan's \"Make You Feel My Love.\" She won the Grammy for Best New Artist."
  },
  {
    "id": "onerepublic-dreaming-out-loud",
    "title": "Dreaming Out Loud",
    "artist": "OneRepublic",
    "releaseDate": "2007-11-20",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "OneRepublic were led by Ryan Tedder, who grew up in Colorado and Oklahoma. The band became popular on MySpace before signing with Timbaland's label. \"Apologize,\" especially Timbaland's remix, became one of the biggest songs of its year, and Tedder went on to write hits for Beyoncé and Adele."
  },
  {
    "id": "britney-spears-blackout",
    "title": "Blackout",
    "artist": "Britney Spears",
    "releaseDate": "2007-10-25",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Britney Spears made Blackout during the most turbulent period of her life, as tabloids chased her through a divorce, custody battle and public breakdown. Producers like Danja built a dark, glitchy electro-pop sound that was ahead of its time. She barely promoted the album, and her performance of \"Gimme More\" at the MTV awards was widely mocked, but Blackout is now seen as one of her most influential records."
  },
  {
    "id": "jens-lekman-night-falls-over-kortedala",
    "title": "Night Falls Over Kortedala",
    "artist": "Jens Lekman",
    "releaseDate": "2007-09-12",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Jens Lekman is a Swedish songwriter from Gothenburg, and Kortedala is the suburb where he lived. His songs are funny, heartfelt short stories, sung in a gentle croon over samples of old pop and orchestra records. \"A Postcard to Nina\" tells the true story of pretending to be a friend's boyfriend to fool her father."
  },
  {
    "id": "rihanna-good-girl-gone-bad",
    "title": "Good Girl Gone Bad",
    "artist": "Rihanna",
    "releaseDate": "2007-05-31",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Rihanna grew up in Barbados and was signed by Jay-Z as a teenager. For Good Girl Gone Bad, she cut her hair short and took on an edgier image. \"Umbrella,\" written by The-Dream and Tricky Stewart and reportedly offered first to Britney Spears, topped charts worldwide and won a Grammy. The album made her a global superstar."
  },
  {
    "id": "taylor-swift-taylor-swift",
    "title": "Taylor Swift",
    "artist": "Taylor Swift",
    "releaseDate": "2006-10-24",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Taylor Swift's family moved from Pennsylvania to Hendersonville, Tennessee, when she was 14 so she could pursue music. She was the first artist signed to Big Machine Records, and she wrote her debut album's songs while in high school. \"Tim McGraw\" and \"Teardrops on My Guitar\" made her a teen country star."
  },
  {
    "id": "justin-timberlake-futuresex-lovesounds",
    "title": "FutureSex/LoveSounds",
    "artist": "Justin Timberlake",
    "releaseDate": "2006-09-08",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "For FutureSex/LoveSounds, Justin Timberlake worked mainly with Timbaland to create a futuristic mix of pop, funk and electronic music inspired by Prince and David Bowie. \"SexyBack,\" \"My Love\" and \"What Goes Around... Comes Around\" all became number one hits."
  },
  {
    "id": "kelly-clarkson-breakaway",
    "title": "Breakaway",
    "artist": "Kelly Clarkson",
    "releaseDate": "2004-11-30",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kelly Clarkson won the first season of American Idol in 2002. On Breakaway she pushed toward pop-rock, and \"Since U Been Gone,\" produced by Max Martin and Dr. Luke, became a defining song of the decade. The album won two Grammys and proved that a talent show winner could have a lasting career."
  },
  {
    "id": "gwen-stefani-love-angel-music-baby",
    "title": "Love. Angel. Music. Baby.",
    "artist": "Gwen Stefani",
    "releaseDate": "2004-11-12",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Gwen Stefani was the singer of the ska-punk band No Doubt before making her first solo album, a tribute to 1980s pop and dance music. \"Hollaback Girl,\" produced by the Neptunes, became the first song to sell a million digital downloads in the US. Her use of four Japanese dancers called the Harajuku Girls drew criticism."
  },
  {
    "id": "justin-timberlake-justified",
    "title": "Justified",
    "artist": "Justin Timberlake",
    "releaseDate": "2002-11-05",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Justified was Justin Timberlake's first solo album after *NSYNC, made with the Neptunes and Timbaland. \"Cry Me a River\" was widely understood to be about his breakup with Britney Spears, and its video featured a lookalike. The album helped him become a credible adult R&B and pop star."
  },
  {
    "id": "christina-aguilera-stripped",
    "title": "Stripped",
    "artist": "Christina Aguilera",
    "releaseDate": "2002-10-22",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After her teen-pop debut, Christina Aguilera wanted to show who she really was. Stripped mixes R&B, rock and ballads with frank songs about her abusive father and her sexuality. The provocative \"Dirrty\" shocked many, but \"Beautiful,\" written by Linda Perry, became an anthem of self-acceptance, especially for LGBTQ fans."
  },
  {
    "id": "maroon-5-songs-about-jane",
    "title": "Songs About Jane",
    "artist": "Maroon 5",
    "releaseDate": "2002-06-25",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Maroon 5 grew out of Kara's Flowers, a teenage band from Los Angeles that had flopped. Singer Adam Levine wrote Songs About Jane about his breakup with an ex-girlfriend named Jane. The album sold slowly for two years before \"This Love\" and \"She Will Be Loved\" made it a huge hit and won them the Grammy for Best New Artist."
  },
  {
    "id": "avril-lavigne-let-go",
    "title": "Let Go",
    "artist": "Avril Lavigne",
    "releaseDate": "2002-06-04",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Avril Lavigne grew up in Napanee, a small town in Ontario, and was signed to a record deal at 16. Let Go mixed pop with punk-rock attitude, and her skater style of baggy pants and neckties became iconic. \"Complicated\" and \"Sk8er Boi\" became huge hits, making her a voice for teenagers who did not fit in."
  },
  {
    "id": "shakira-laundry-service",
    "title": "Laundry Service",
    "artist": "Shakira",
    "releaseDate": "2001-11-13",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Laundry Service was Shakira's first English-language album, made after she spent time studying English so she could write her own lyrics, with help from Gloria Estefan. \"Whenever, Wherever\" blends pop with Andean pan flutes and charango, and \"Underneath Your Clothes\" became a hit ballad. The album made her a global star."
  },
  {
    "id": "kylie-minogue-fever",
    "title": "Fever",
    "artist": "Kylie Minogue",
    "releaseDate": "2001-10-01",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kylie Minogue began as an actress on the Australian soap opera Neighbours before becoming a pop star. Fever is a sleek, disco-influenced album that includes \"Can't Get You Out of My Head,\" whose hypnotic \"la la la\" hook made it one of the biggest songs of the 2000s. It became her first album to chart high in the US."
  },
  {
    "id": "bjork-vespertine",
    "title": "Vespertine",
    "artist": "Björk",
    "releaseDate": "2001-08-27",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Vespertine is a quiet, intimate album built from music boxes, harps, choirs and tiny clicking beats made with the duo Matmos. Björk made it around the time she starred in Lars von Trier's film Dancer in the Dark. She famously wore a swan dress to the 2001 Oscars."
  },
  {
    "id": "robbie-williams-sing-when-you-re-winning",
    "title": "Sing When You're Winning",
    "artist": "Robbie Williams",
    "releaseDate": "2000-08-28",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Robbie Williams left the boy band Take That in 1995 and became one of Britain's biggest solo stars. Sing When You're Winning, named after a football chant, includes \"Rock DJ,\" whose video, in which he peels off his skin and muscles, was banned in some places."
  },
  {
    "id": "britney-spears-oops-i-did-it-again",
    "title": "Oops!... I Did It Again",
    "artist": "Britney Spears",
    "releaseDate": "2000-05-16",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Britney Spears released her second album at 18, and it sold over 1.3 million copies in its first week, a record for a female artist at the time. The title track's video, in which she wears a red latex catsuit on Mars, became iconic. It was largely written and produced by Max Martin."
  },
  {
    "id": "nsync-no-strings-attached",
    "title": "No Strings Attached",
    "artist": "*NSYNC",
    "releaseDate": "2000-03-21",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "*NSYNC, featuring Justin Timberlake, fought a legal battle to escape their manager Lou Pearlman, who was later convicted of fraud. The album's title and puppet-string cover refer to their newfound freedom. It sold 2.4 million copies in its first week in the US, a record that stood for 15 years until Adele's 25."
  },
  {
    "id": "christina-aguilera-christina-aguilera",
    "title": "Christina Aguilera",
    "artist": "Christina Aguilera",
    "releaseDate": "1999-08-24",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Christina Aguilera was a child performer on The Mickey Mouse Club alongside Britney Spears and Justin Timberlake. Her recording of \"Reflection\" for the Disney film Mulan helped her land a record deal. Her debut includes \"Genie in a Bottle,\" and she won the Grammy for Best New Artist."
  },
  {
    "id": "backstreet-boys-millennium",
    "title": "Millennium",
    "artist": "Backstreet Boys",
    "releaseDate": "1999-05-18",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Backstreet Boys formed in Orlando, Florida, in 1993. Millennium includes \"I Want It That Way,\" written by Swedish songwriters Max Martin and Andreas Carlsson, whose lyrics famously don't quite make sense, partly because English was not their first language. It sold over a million copies in its first week in the US."
  },
  {
    "id": "britney-spears-baby-one-more-time",
    "title": "...Baby One More Time",
    "artist": "Britney Spears",
    "releaseDate": "1999-01-12",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Britney Spears grew up in Kentwood, Louisiana, and was a Mickey Mouse Club cast member as a child. Her debut's title song was written by Max Martin and had been turned down by TLC. Spears herself came up with the idea of dressing in a school uniform for the video. The album made her the biggest new pop star of the late 1990s."
  },
  {
    "id": "madonna-ray-of-light",
    "title": "Ray of Light",
    "artist": "Madonna",
    "releaseDate": "1998-02-22",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ray of Light was Madonna's first album after the birth of her daughter Lourdes, and she was studying Kabbalah, yoga and Eastern spirituality. Working with electronic producer William Orbit, she made a reflective album of trance, ambient and techno. Her voice had grown stronger after vocal training for the film Evita. It won four Grammys and is often called her best work."
  },
  {
    "id": "bjork-homogenic",
    "title": "Homogenic",
    "artist": "Björk",
    "releaseDate": "1997-09-22",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Björk recorded Homogenic partly in Spain after a disturbing incident in which an obsessed fan mailed a bomb to her London home, which was intercepted. The album combines strings with harsh electronic beats, inspired by Iceland's volcanic landscape. \"Jóga\" and \"Bachelorette\" are among her most celebrated songs."
  },
  {
    "id": "pizzicato-five-happy-end-of-the-world",
    "title": "Happy End of the World",
    "artist": "Pizzicato Five",
    "releaseDate": "1997",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Pizzicato Five were a Tokyo group led by songwriter Yasuharu Konishi and singer Maki Nomiya. They were leaders of Shibuya-kei, a style that mixed 1960s lounge, French pop, bossa nova and samples. Happy End of the World was released in the US by Matador Records, and their stylish retro look made them cult figures abroad."
  },
  {
    "id": "cornelius-fantasma",
    "title": "Fantasma",
    "artist": "Cornelius",
    "releaseDate": "1997",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Cornelius is Keigo Oyamada, a Tokyo musician named after a character from the film Planet of the Apes. Fantasma is a playful collage of pop, rock, noise and samples, built with endless studio tricks. Its US release introduced Shibuya-kei to new fans, and Oyamada later remixed Beck and composed music for TV and games."
  },
  {
    "id": "spice-girls-spice",
    "title": "Spice",
    "artist": "Spice Girls",
    "releaseDate": "1996-11-04",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Spice Girls were brought together through an advertisement in a British entertainment newspaper seeking singers for a girl group. They broke away from their original managers and became huge on their own terms, each with a nickname such as Posh, Scary and Baby. Their debut single \"Wannabe\" reached number one in dozens of countries."
  },
  {
    "id": "the-cardigans-first-band-on-the-moon",
    "title": "First Band on the Moon",
    "artist": "The Cardigans",
    "releaseDate": "1996-08-26",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Cardigans were a Swedish band led by singer Nina Persson. First Band on the Moon includes \"Lovefool,\" a sweet, catchy song that became a worldwide hit after it was used in Baz Luhrmann's film Romeo + Juliet. The album also includes a lounge cover of Black Sabbath's \"Iron Man.\""
  },
  {
    "id": "bjork-debut",
    "title": "Debut",
    "artist": "Björk",
    "releaseDate": "1993-07-05",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Björk was a child star in Iceland and sang with the band the Sugarcubes before moving to London. Debut, produced with Nellee Hooper, mixes club music, jazz and pop with her extraordinary voice. The video for \"Human Behaviour,\" directed by Michel Gondry, began a long creative partnership."
  },
  {
    "id": "janet-jackson-janet",
    "title": "janet.",
    "artist": "Janet Jackson",
    "releaseDate": "1993-05-18",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "janet. was Janet Jackson's first album after leaving her father's influence, exploring sensuality and intimacy. Its Rolling Stone cover photo, showing her topless with her husband's hands covering her chest, became famous. \"That's the Way Love Goes\" spent eight weeks at number one."
  },
  {
    "id": "annie-lennox-diva",
    "title": "Diva",
    "artist": "Annie Lennox",
    "releaseDate": "1992-04-06",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After a decade with Eurythmics, Annie Lennox made her first solo album, Diva, after the stillbirth of her first child. It includes \"Why,\" a delicate ballad about miscommunication, and \"Walking on Broken Glass.\" The cover shows her in elaborate costume and makeup."
  },
  {
    "id": "michael-jackson-dangerous",
    "title": "Dangerous",
    "artist": "Michael Jackson",
    "releaseDate": "1991-11-26",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "For Dangerous, Michael Jackson worked with producer Teddy Riley, a creator of new jack swing, mixing R&B with hip-hop beats. \"Black or White\" premiered with a video featuring face-morphing effects, watched by an enormous TV audience. In 1993, Jackson performed at the Super Bowl halftime show, which helped make the halftime show a major event."
  },
  {
    "id": "saint-etienne-foxbase-alpha",
    "title": "Foxbase Alpha",
    "artist": "Saint Etienne",
    "releaseDate": "1991-09-16",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Saint Etienne were music journalists Bob Stanley and Pete Wiggs, joined by singer Sarah Cracknell. Named after a French football club, their debut mixes 1960s pop, dance music and samples from old films. \"Only Love Can Break Your Heart\" turned a Neil Young song into a house track. It captured a playful, nostalgic London in the early 1990s."
  },
  {
    "id": "george-michael-listen-without-prejudice-vol-1",
    "title": "Listen Without Prejudice Vol. 1",
    "artist": "George Michael",
    "releaseDate": "1990-09-03",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Listen Without Prejudice Vol. 1 was George Michael's attempt to be taken seriously as a songwriter. He refused to appear in the videos, and the video for \"Freedom! '90\" featured top supermodels lip-syncing instead. He later sued his label, Sony, over his contract."
  },
  {
    "id": "mariah-carey-mariah-carey",
    "title": "Mariah Carey",
    "artist": "Mariah Carey",
    "releaseDate": "1990-06-12",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Mariah Carey grew up on Long Island and worked as a waitress and backup singer while trying to break into music. Her demo tape reached Sony executive Tommy Mottola at a party. Her debut showcased her five-octave range and whistle notes, produced four number one singles, and won her the Grammy for Best New Artist."
  },
  {
    "id": "the-blue-nile-hats",
    "title": "Hats",
    "artist": "The Blue Nile",
    "releaseDate": "1989-10-16",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Blue Nile were three Glasgow friends whose first records were released by Linn, a Scottish company that made expensive hi-fi equipment. They worked famously slowly, taking five years to make Hats. Its seven songs are late-night city ballads built on synthesizers and Paul Buchanan's aching voice. They became a quiet influence on many later songwriters."
  },
  {
    "id": "kate-bush-the-sensual-world",
    "title": "The Sensual World",
    "artist": "Kate Bush",
    "releaseDate": "1989-10-16",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The title song of The Sensual World was inspired by Molly Bloom's soliloquy in James Joyce's novel Ulysses, but Joyce's estate refused permission to use the text, so Kate Bush wrote her own lyrics. In 2011, permission was finally granted and she re-recorded it. The album features the Bulgarian vocal group Trio Bulgarka."
  },
  {
    "id": "madonna-like-a-prayer",
    "title": "Like a Prayer",
    "artist": "Madonna",
    "releaseDate": "1989-03-21",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Like a Prayer is Madonna's most personal album, touching on her Catholic upbringing, her mother's death when she was five, and her divorce from Sean Penn. The title track's video, featuring burning crosses and a Black saint, caused outrage, and Pepsi cancelled an advertising deal with her."
  },
  {
    "id": "roxette-look-sharp",
    "title": "Look Sharp!",
    "artist": "Roxette",
    "releaseDate": "1988-10-21",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Roxette were Swedish duo Per Gessle and Marie Fredriksson. Their American breakthrough came when an exchange student brought Look Sharp! home to Minneapolis and persuaded a radio station to play \"The Look,\" which then became a US number one. Fredriksson died in 2019 after a long illness."
  },
  {
    "id": "the-go-betweens-16-lovers-lane",
    "title": "16 Lovers Lane",
    "artist": "The Go-Betweens",
    "releaseDate": "1988-08-29",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Go-Betweens were formed in Brisbane, Australia, by songwriters Robert Forster and Grant McLennan. 16 Lovers Lane is their most melodic album, with gentle love songs like \"Streets of Your Town.\" Despite critical acclaim, it did not sell well and the band split soon after. A bridge in Brisbane was later named after them."
  },
  {
    "id": "george-michael-faith",
    "title": "Faith",
    "artist": "George Michael",
    "releaseDate": "1987-10-30",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "George Michael had been half of the pop duo Wham!, and Faith was his first solo album. He wrote, arranged and produced it himself, mixing pop, funk and soul. \"I Want Your Sex\" was banned by many radio stations, while \"Faith\" and \"Father Figure\" became hits. It won the Grammy for Album of the Year."
  },
  {
    "id": "michael-jackson-bad",
    "title": "Bad",
    "artist": "Michael Jackson",
    "releaseDate": "1987-08-31",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Following Thriller was an impossible task, and Michael Jackson spent years working on Bad, his last album with Quincy Jones. The video for the title track was directed by Martin Scorsese. \"Man in the Mirror\" became an anthem of personal change. Bad was the first album to produce five US number one singles, and its world tour was the biggest of its time."
  },
  {
    "id": "whitney-houston-whitney",
    "title": "Whitney",
    "artist": "Whitney Houston",
    "releaseDate": "1987-06-02",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Whitney Houston's second album made her the first female artist to debut at number one on the Billboard 200. It includes \"I Wanna Dance with Somebody (Who Loves Me)\" and gave her a run of number one singles. Her success helped open doors for Black women in mainstream pop."
  },
  {
    "id": "fleetwood-mac-tango-in-the-night",
    "title": "Tango in the Night",
    "artist": "Fleetwood Mac",
    "releaseDate": "1987-04-13",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Tango in the Night began as a Lindsey Buckingham solo project before becoming a Fleetwood Mac album, recorded largely in his home studio. Christine McVie's \"Everywhere\" and \"Little Lies\" became hits. The band was in turmoil, and Buckingham quit shortly before the tour."
  },
  {
    "id": "xtc-skylarking",
    "title": "Skylarking",
    "artist": "XTC",
    "releaseDate": "1986-10-27",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "XTC were a band from Swindon, England, whose leader Andy Partridge stopped touring because of stage fright. For Skylarking, their label paired them with producer Todd Rundgren, and the sessions were full of clashes. The album flows like a single day, from morning to night. \"Dear God,\" a song questioning religion, was first a B-side but became a hit on American college radio."
  },
  {
    "id": "cyndi-lauper-true-colors",
    "title": "True Colors",
    "artist": "Cyndi Lauper",
    "releaseDate": "1986-09-15",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "True Colors was Cyndi Lauper's second album. Its title song, written by Billy Steinberg and Tom Kelly, is a gentle ballad about accepting someone as they are, and it became an anthem for the LGBTQ community. Lauper later founded a charity for homeless LGBTQ youth called the True Colors Fund."
  },
  {
    "id": "paul-simon-graceland",
    "title": "Graceland",
    "artist": "Paul Simon",
    "releaseDate": "1986-08-25",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After his career stalled, Paul Simon became fascinated by a cassette of South African township music and traveled to Johannesburg to record with local musicians, including the choir Ladysmith Black Mambazo. Because he broke a cultural boycott against apartheid South Africa, he was heavily criticized. But Graceland introduced the world to South African music, sold millions and won the Grammy for Album of the Year."
  },
  {
    "id": "madonna-true-blue",
    "title": "True Blue",
    "artist": "Madonna",
    "releaseDate": "1986-06-30",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Madonna dedicated True Blue to her new husband, actor Sean Penn. \"Papa Don't Preach,\" about a pregnant teenager who decides to keep her baby, sparked debate between anti-abortion groups and family planning advocates. \"La Isla Bonita\" added Latin influences to her pop, and the album topped charts in many countries."
  },
  {
    "id": "peter-gabriel-so",
    "title": "So",
    "artist": "Peter Gabriel",
    "releaseDate": "1986-05-19",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Peter Gabriel left Genesis in 1975 and made experimental solo albums before So. Its video for \"Sledgehammer,\" made with stop-motion animation, became one of the most-played videos in MTV history. \"In Your Eyes\" was famously used in the film Say Anything, and \"Don't Give Up\" is a duet with Kate Bush."
  },
  {
    "id": "talk-talk-the-colour-of-spring",
    "title": "The Colour of Spring",
    "artist": "Talk Talk",
    "releaseDate": "1986-02-17",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Colour of Spring was Talk Talk's move away from synth-pop toward organic instruments, with organ, piano and acoustic sounds. \"Life's What You Make It\" became a hit. It was their best-selling album and gave Mark Hollis the freedom to make the experimental Spirit of Eden."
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
    "id": "prefab-sprout-steve-mcqueen",
    "title": "Steve McQueen",
    "artist": "Prefab Sprout",
    "releaseDate": "1985-06-10",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Prefab Sprout came from County Durham, England, led by songwriter Paddy McAloon. Steve McQueen, produced by Thomas Dolby, is full of clever, romantic pop songs with jazz chords. In the US it had to be renamed Two Wheels Good after the actor's estate objected. It became a cult classic of sophisticated 1980s pop."
  },
  {
    "id": "a-ha-hunting-high-and-low",
    "title": "Hunting High and Low",
    "artist": "a-ha",
    "releaseDate": "1985-06-01",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "a-ha were three Norwegians who moved to London to make it in music. \"Take On Me\" flopped twice before its third release, accompanied by a video that mixed live action with pencil-sketch animation. The video made it a worldwide number one, and it remains one of the most-watched 1980s videos."
  },
  {
    "id": "tears-for-fears-songs-from-the-big-chair",
    "title": "Songs from the Big Chair",
    "artist": "Tears for Fears",
    "releaseDate": "1985-02-25",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Tears for Fears were Roland Orzabal and Curt Smith from Bath, England, who named themselves after a concept from psychologist Arthur Janov's primal therapy. Songs from the Big Chair includes \"Everybody Wants to Rule the World\" and \"Shout.\" The title comes from the TV film Sybil."
  },
  {
    "id": "whitney-houston-whitney-houston",
    "title": "Whitney Houston",
    "artist": "Whitney Houston",
    "releaseDate": "1985-02-14",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Whitney Houston grew up in New Jersey, the daughter of gospel singer Cissy Houston and cousin of Dionne Warwick. Label boss Clive Davis spent two years carefully developing her debut. It includes \"Saving All My Love for You\" and \"Greatest Love of All,\" and it became the best-selling debut album by a female artist at the time."
  },
  {
    "id": "phil-collins-no-jacket-required",
    "title": "No Jacket Required",
    "artist": "Phil Collins",
    "releaseDate": "1985-01-25",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Phil Collins was the drummer and later singer of Genesis. The title of No Jacket Required came from an incident when he was refused entry to a restaurant because his jacket did not meet the dress code. The album includes \"Sussudio\" and \"One More Night,\" and it won the Grammy for Album of the Year."
  },
  {
    "id": "madonna-like-a-virgin",
    "title": "Like a Virgin",
    "artist": "Madonna",
    "releaseDate": "1984-11-12",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "For her second album, Madonna worked with Nile Rodgers of Chic, who gave it a sleek dance-pop sound. The title track was written by songwriters Billy Steinberg and Tom Kelly. Madonna's performance of it at the first MTV Video Music Awards, rolling on the stage in a wedding dress, shocked viewers and made her a star. \"Material Girl\" became an anthem of 1980s excess."
  },
  {
    "id": "wham-make-it-big",
    "title": "Make It Big",
    "artist": "Wham!",
    "releaseDate": "1984-10-23",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Wham! were George Michael and Andrew Ridgeley, friends since school. \"Wake Me Up Before You Go-Go\" was inspired by a note Ridgeley left for his parents. Make It Big also includes \"Careless Whisper,\" which Michael wrote as a teenager while riding a bus."
  },
  {
    "id": "lloyd-cole-and-the-commotions-rattlesnakes",
    "title": "Rattlesnakes",
    "artist": "Lloyd Cole and the Commotions",
    "releaseDate": "1984-10-12",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Lloyd Cole formed the Commotions while studying at the University of Glasgow. Rattlesnakes is full of literary references, name-checking writers like Simone de Beauvoir and Norman Mailer and film stars like Eva Marie Saint. Its jangly guitar pop and witty lyrics made it a favorite among students and influenced later indie pop."
  },
  {
    "id": "alphaville-forever-young",
    "title": "Forever Young",
    "artist": "Alphaville",
    "releaseDate": "1984-09-27",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Alphaville were a German synth-pop band from Münster, named after a film by Jean-Luc Godard. Their debut album includes \"Big in Japan\" and the title song \"Forever Young,\" a wistful ballad about living for the moment under the threat of nuclear war. The song became a prom and graduation favorite and has been covered many times."
  },
  {
    "id": "prince-and-the-revolution-purple-rain",
    "title": "Purple Rain",
    "artist": "Prince and the Revolution",
    "releaseDate": "1984-06-25",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Purple Rain is the soundtrack to the semi-autobiographical film Prince made about a young musician from Minneapolis fighting his bandmates, his abusive father and his own ego. Several songs, including the title track, were recorded live at Minneapolis's First Avenue nightclub. Prince removed the bass line from \"When Doves Cry\" at the last minute, making it sound unlike anything else on radio. The album spent 24 weeks at number one."
  },
  {
    "id": "mariya-takeuchi-variety",
    "title": "Variety",
    "artist": "Mariya Takeuchi",
    "releaseDate": "1984-04-25",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Mariya Takeuchi was a Japanese singer-songwriter, and Variety, produced by her husband Tatsuro Yamashita, was her comeback after a break from music. It includes \"Plastic Love,\" a song about a woman who goes dancing to escape heartbreak. In 2017, an unofficial upload of the song spread through YouTube's recommendations, sparking a worldwide revival of Japanese city pop."
  },
  {
    "id": "anri-timely",
    "title": "Timely!!",
    "artist": "Anri",
    "releaseDate": "1983-12-05",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Anri is a Japanese singer who became known for the theme song of the anime Cat's Eye. Timely!!, produced with songwriter Toshiki Kadomatsu, is full of sunny, glossy songs about summer love and city life. It was one of her best-selling albums and is one of the defining records of city pop."
  },
  {
    "id": "cyndi-lauper-she-s-so-unusual",
    "title": "She's So Unusual",
    "artist": "Cyndi Lauper",
    "releaseDate": "1983-10-14",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Cyndi Lauper grew up in Queens, New York, and was known for her colorful thrift-store style and unusual voice. \"Girls Just Want to Have Fun\" was originally written by Robert Hazard from a man's point of view; Lauper rewrote it as a feminist anthem about women's freedom. She became the first woman to have four top-five hits from a debut album."
  },
  {
    "id": "lewis-l-amour",
    "title": "L'Amour",
    "artist": "Lewis",
    "releaseDate": "1983",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Lewis was a mysterious singer who released a privately pressed album of hushed, romantic synth ballads in 1983. Decades later, a record collector found a copy at a flea market in Edmonton, and Light in the Attic reissued it in 2014. The search for the singer, Randall Wulff, became a story in itself before he was found living in Canada."
  },
  {
    "id": "michael-jackson-thriller",
    "title": "Thriller",
    "artist": "Michael Jackson",
    "releaseDate": "1982-11-29",
    "genre": "Pop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After the success of Off the Wall, Michael Jackson and producer Quincy Jones set out to make an album where every song could be a hit. Thriller crossed every boundary: Eddie Van Halen played the guitar solo on \"Beat It,\" and horror film star Vincent Price recorded a spooky rap for the title track. Its videos, especially \"Billie Jean\" and the 14-minute \"Thriller\" short film, broke MTV's color barrier at a time when the channel rarely played Black artists. It became the best-selling album of all time."
  },
  {
    "id": "prince-1999",
    "title": "1999",
    "artist": "Prince",
    "releaseDate": "1982-10-27",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Prince wrote the title track of 1999 about partying in the face of nuclear anxiety. The double album combines synthesizers, drum machines and funk in what became known as the Minneapolis sound. \"Little Red Corvette\" became one of the first videos by a Black artist to get heavy play on MTV."
  },
  {
    "id": "kate-bush-the-dreaming",
    "title": "The Dreaming",
    "artist": "Kate Bush",
    "releaseDate": "1982-09-13",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Dreaming was the first album Kate Bush produced herself, and it is one of her strangest. She experimented with the Fairlight synthesizer and multitrack vocals. The title song is about the destruction of Aboriginal land in Australia, and \"Pull Out the Pin\" was inspired by a documentary about the Vietnam War. It sold less than her earlier albums but is now celebrated as a bold artistic leap."
  },
  {
    "id": "the-associates-sulk",
    "title": "Sulk",
    "artist": "The Associates",
    "releaseDate": "1982-05-14",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Associates were a Scottish duo, singer Billy Mackenzie and multi-instrumentalist Alan Rankine. Mackenzie had a dramatic, operatic voice, and Sulk is a lush, strange synth-pop album full of odd sounds. Mackenzie turned down major-label opportunities and struggled with depression. He died in 1997."
  },
  {
    "id": "duran-duran-rio",
    "title": "Rio",
    "artist": "Duran Duran",
    "releaseDate": "1982-05-10",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Duran Duran formed in Birmingham, England, and became leaders of the New Romantic movement. Rio became a huge hit in the US thanks to MTV and its glamorous videos, especially \"Rio,\" filmed on a yacht in Antigua. The band were mobbed by fans like the Beatles."
  },
  {
    "id": "tatsuro-yamashita-for-you",
    "title": "For You",
    "artist": "Tatsuro Yamashita",
    "releaseDate": "1982-01-21",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Tatsuro Yamashita is one of the founders of Japanese city pop, inspired by American soul, doo-wop and the Beach Boys. He is a perfectionist who often records his own layered backing vocals. For You, with its sunny cover illustration by Eizin Suzuki, is a bright album of summer songs that became a favorite of crate-diggers worldwide."
  },
  {
    "id": "japan-tin-drum",
    "title": "Tin Drum",
    "artist": "Japan",
    "releaseDate": "1981-11-13",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Japan were a British band led by David Sylvian, known for elegant, androgynous style. Tin Drum, influenced by Chinese music and culture, uses unusual rhythms and fretless bass by Mick Karn. \"Ghosts,\" a sparse, haunting song, became their biggest hit. The band broke up soon after."
  },
  {
    "id": "miki-matsubara-pocket-park",
    "title": "Pocket Park",
    "artist": "Miki Matsubara",
    "releaseDate": "1980-01-21",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Miki Matsubara was still a teenager when she released her debut single \"Mayonaka no Door (Stay with Me),\" a song about longing for a lost love. Pocket Park, her first album, built on its success. Four decades later, the song went viral on TikTok and topped Spotify's global viral chart, though Matsubara had died of cancer in 2004."
  },
  {
    "id": "michael-jackson-off-the-wall",
    "title": "Off the Wall",
    "artist": "Michael Jackson",
    "releaseDate": "1979-08-10",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Off the Wall was Michael Jackson's first album with producer Quincy Jones, made when he was 21 and stepping out from the Jackson 5. It blends disco, funk and soul, and \"Don't Stop 'Til You Get Enough\" was the first song he wrote himself to become a hit. Jackson was hurt when it won only one Grammy, which drove him to make Thriller even bigger."
  },
  {
    "id": "bee-gees-spirits-having-flown",
    "title": "Spirits Having Flown",
    "artist": "Bee Gees",
    "releaseDate": "1979-02-05",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Bee Gees were brothers Barry, Robin and Maurice Gibb. After the huge success of the Saturday Night Fever soundtrack, Spirits Having Flown continued their falsetto disco sound with \"Tragedy\" and \"Too Much Heaven,\" whose royalties they donated to UNICEF. All three singles reached number one."
  },
  {
    "id": "kate-bush-the-kick-inside",
    "title": "The Kick Inside",
    "artist": "Kate Bush",
    "releaseDate": "1978-02-17",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kate Bush was discovered as a teenager by Pink Floyd's David Gilmour, who paid for her demos. Her debut includes \"Wuthering Heights,\" which she wrote at 18 after watching a TV adaptation of Emily Brontë's novel. It made her the first woman to reach number one in the UK with a song she had written herself. Her high, unusual voice and dramatic style were unlike anything else in pop."
  },
  {
    "id": "billy-joel-the-stranger",
    "title": "The Stranger",
    "artist": "Billy Joel",
    "releaseDate": "1977-09-29",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Billy Joel grew up in Hicksville, Long Island, and nearly gave up after his early albums struggled. The Stranger, produced by Phil Ramone, made him a star. He wrote \"Just the Way You Are\" for his wife Elizabeth but disliked it, and almost left it off until Linda Ronstadt and Phoebe Snow convinced him to keep it. It won two Grammys."
  },
  {
    "id": "taeko-onuki-sunshower",
    "title": "Sunshower",
    "artist": "Taeko Onuki",
    "releaseDate": "1977-07-25",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Taeko Onuki was a member of the Japanese band Sugar Babe with Tatsuro Yamashita. Sunshower, her second solo album, features arrangements by Ryuichi Sakamoto, who later co-founded Yellow Magic Orchestra. It mixes pop with jazz fusion and funk, and is now considered a classic of Japanese city pop."
  },
  {
    "id": "abba-arrival",
    "title": "Arrival",
    "artist": "ABBA",
    "releaseDate": "1976-10-11",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "ABBA were two Swedish couples: Agnetha Fältskog and Björn Ulvaeus, and Benny Andersson and Anni-Frid Lyngstad. They became famous by winning the 1974 Eurovision Song Contest with \"Waterloo.\" Arrival includes \"Dancing Queen,\" their only US number one, and \"Knowing Me, Knowing You.\" The cover shows the band in a helicopter."
  },
  {
    "id": "sparks-kimono-my-house",
    "title": "Kimono My House",
    "artist": "Sparks",
    "releaseDate": "1974-05-01",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sparks are brothers Ron and Russell Mael from Los Angeles, who found more success after moving to Britain. Ron writes witty, strange songs on keyboards with a stern face, while Russell sings in a soaring falsetto. \"This Town Ain't Big Enough for Both of Us\" became a big UK hit, and their quirky style influenced new wave and synth-pop."
  },
  {
    "id": "elton-john-goodbye-yellow-brick-road",
    "title": "Goodbye Yellow Brick Road",
    "artist": "Elton John",
    "releaseDate": "1973-10-05",
    "genre": "Pop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Elton John and lyricist Bernie Taupin planned to record in Jamaica, but problems at the studio sent them to the Château d'Hérouville in France. There, Elton wrote music at a rapid pace for Taupin's lyrics, inspired by old movies and childhood memories. \"Candle in the Wind\" is about Marilyn Monroe, and \"Bennie and the Jets\" became a surprise hit on Black radio stations. The double album remains his best-selling studio record."
  },
  {
    "id": "haruomi-hosono-hosono-house",
    "title": "Hosono House",
    "artist": "Haruomi Hosono",
    "releaseDate": "1973",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Haruomi Hosono was the bassist of the Japanese folk rock band Happy End and later co-founded Yellow Magic Orchestra. His first solo album, Hosono House, was recorded in his own wooden house in Sayama, outside Tokyo, giving it a relaxed, homemade feel. Inspired by American artists like James Taylor, it became a cornerstone of Japanese pop."
  },
  {
    "id": "carpenters-a-song-for-you",
    "title": "A Song for You",
    "artist": "Carpenters",
    "releaseDate": "1972-06-13",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Carpenters were siblings Karen and Richard Carpenter from Connecticut, later Downey, California. Karen began as the band's drummer and was known for her warm contralto. A Song for You includes \"Top of the World\" and \"Goodbye to Love,\" which features a fuzz guitar solo unusual for soft pop. Karen died in 1983 of complications of anorexia."
  },
  {
    "id": "elton-john-honky-chateau",
    "title": "Honky Château",
    "artist": "Elton John",
    "releaseDate": "1972-05-19",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Elton John recorded Honky Château at the Château d'Hérouville, an old French mansion converted into a studio, with his touring band. Lyricist Bernie Taupin wrote \"Rocket Man,\" inspired by a Ray Bradbury story about an astronaut for whom space travel is just a job. It became Elton's first US number one album."
  },
  {
    "id": "todd-rundgren-something-anything",
    "title": "Something/Anything?",
    "artist": "Todd Rundgren",
    "releaseDate": "1972",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Todd Rundgren played every instrument and sang every part on three of the four sides of this double album, then recorded the last side live in the studio with a band. Songs like \"I Saw the Light\" and \"Hello It's Me\" became hits. In one track he talks directly to listeners about studio sounds. It made him a pioneer of the one-man studio album."
  },
  {
    "id": "serge-gainsbourg-histoire-de-melody-nelson",
    "title": "Histoire de Melody Nelson",
    "artist": "Serge Gainsbourg",
    "releaseDate": "1971-03-24",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Serge Gainsbourg was a provocative French songwriter. Histoire de Melody Nelson is a short concept album about a middle-aged man who crashes his Rolls-Royce into a teenage girl on a bicycle and falls in love with her. Arranger Jean-Claude Vannier added lush strings and choirs. His partner, actress Jane Birkin, appears on the cover."
  },
  {
    "id": "carole-king-tapestry",
    "title": "Tapestry",
    "artist": "Carole King",
    "releaseDate": "1971-02-10",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Carole King spent the 1960s writing hits for other artists from New York's Brill Building. After moving to Laurel Canyon in Los Angeles, she recorded Tapestry, singing her own versions of songs like \"(You Make Me Feel Like) A Natural Woman\" alongside new ones. \"It's Too Late\" was written with Toni Stern about the end of a relationship. Tapestry won the Grammy for Album of the Year and stayed on the charts for six years."
  },
  {
    "id": "harry-nilsson-nilsson-schmilsson",
    "title": "Nilsson Schmilsson",
    "artist": "Harry Nilsson",
    "releaseDate": "1971",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Harry Nilsson was famous as a songwriter and singer admired by the Beatles. On Nilsson Schmilsson he worked with producer Richard Perry and turned \"Without You,\" a song by the band Badfinger, into a huge, emotional hit. The album also includes the silly \"Coconut\" and the raw rocker \"Jump into the Fire.\" It was the biggest success of his career."
  },
  {
    "id": "colin-blunstone-one-year",
    "title": "One Year",
    "artist": "Colin Blunstone",
    "releaseDate": "1971",
    "genre": "Pop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Colin Blunstone was the singer of the Zombies, but after the band broke up he left music and worked in an insurance office. He returned with One Year, a gentle album with string quartet arrangements and songs about the end of a relationship. \"Say You Don't Mind\" became a hit in the UK."
  },
  {
    "id": "francoise-hardy-la-question",
    "title": "La question",
    "artist": "Françoise Hardy",
    "releaseDate": "1971",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Françoise Hardy became a star in France at 18 with her shy, melancholy pop songs, and Mick Jagger and Bob Dylan were admirers. La question, made with Brazilian guitarist and composer Tuca, is a quiet, intimate album built on acoustic guitar, strings and her soft voice. It sold modestly but is now considered her masterpiece."
  },
  {
    "id": "emitt-rhodes-emitt-rhodes",
    "title": "Emitt Rhodes",
    "artist": "Emitt Rhodes",
    "releaseDate": "1970",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Emitt Rhodes was a former member of the 1960s band the Merry-Go-Round. He recorded his first solo album alone in his parents' garage, playing every instrument himself, and its melodic songs drew comparisons to Paul McCartney. His contract demanded a new album every six months, an impossible pace for one person, and he gave up making records for decades."
  },
  {
    "id": "scott-walker-scott-4",
    "title": "Scott 4",
    "artist": "Scott Walker",
    "releaseDate": "1969",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Scott Walker had been a teen idol with the Walker Brothers, but he turned to dark, orchestral songs inspired by Jacques Brel and European art films. Scott 4 opens with a song based on Ingmar Bergman's film The Seventh Seal. He released it under his birth name, Noel Scott Engel, and it failed to chart. It later became a cult favorite and influenced artists like David Bowie and Radiohead."
  },
  {
    "id": "dusty-springfield-dusty-in-memphis",
    "title": "Dusty in Memphis",
    "artist": "Dusty Springfield",
    "releaseDate": "1969",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Dusty Springfield was a British pop star who loved American soul music. She went to Memphis to record with Atlantic Records producers and session musicians, though she was so intimidated that she recorded her vocals later in New York. \"Son of a Preacher Man\" became a hit, but the album sold poorly at first and is now considered a classic."
  },
  {
    "id": "jane-birkin-and-serge-gainsbourg-jane-birkin-serge-gainsbourg",
    "title": "Jane Birkin/Serge Gainsbourg",
    "artist": "Jane Birkin & Serge Gainsbourg",
    "releaseDate": "1969",
    "genre": "Pop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Serge Gainsbourg originally recorded \"Je t'aime... moi non plus\" with Brigitte Bardot, but she asked him not to release it. He re-recorded it with his new partner, British actress Jane Birkin. The song's heavy breathing caused a scandal: it was banned in several countries and criticized by the Vatican's newspaper, yet it became a number one hit in the UK."
  },
  {
    "id": "simon-and-garfunkel-bookends",
    "title": "Bookends",
    "artist": "Simon & Garfunkel",
    "releaseDate": "1968-04-03",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bookends is a short album whose first side follows life from youth to old age, including recordings of elderly people talking. It includes \"America\" and \"Mrs. Robinson,\" a version of which was written for the film The Graduate. It became one of the best-selling albums of 1968."
  },
  {
    "id": "margo-guryan-take-a-picture",
    "title": "Take a Picture",
    "artist": "Margo Guryan",
    "releaseDate": "1968",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Margo Guryan studied jazz and classical music, and became a songwriter after hearing the Beach Boys' \"God Only Knows.\" Take a Picture is a delicate album of sunshine pop with soft vocals and baroque arrangements. She disliked performing and did not tour, so it sold little, but it was rediscovered decades later by collectors and indie musicians."
  },
  {
    "id": "the-free-design-kites-are-fun",
    "title": "Kites Are Fun",
    "artist": "The Free Design",
    "releaseDate": "1967",
    "genre": "Pop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "The Free Design were siblings from the Dedrick family in New York who sang intricate jazz-influenced harmonies over sunny pop arrangements. Kites Are Fun, their debut, celebrates simple joys. They never had a hit, but their music was rediscovered in the 1990s by bands like Stereolab and was sampled by hip-hop and electronic artists."
  },
  {
    "id": "the-beach-boys-pet-sounds",
    "title": "Pet Sounds",
    "artist": "The Beach Boys",
    "releaseDate": "1966-05-16",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After a panic attack on a plane in 1964, Brian Wilson stopped touring with the Beach Boys and stayed home to write. Inspired by the Beatles' Rubber Soul, he set out to make an album with no filler. With lyricist Tony Asher and top session players known as the Wrecking Crew, he wrote songs about growing up and losing innocence. The album even ends with the sounds of his dogs and a passing train. Paul McCartney called \"God Only Knows\" his favorite song."
  },
  {
    "id": "petula-clark-downtown",
    "title": "Downtown",
    "artist": "Petula Clark",
    "releaseDate": "1965",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Petula Clark was a British child star who became a pop singer in France and Britain. Songwriter Tony Hatch wrote \"Downtown\" after his first visit to New York. It became a number one hit in the US, making her the first British woman of the rock era to top the American charts."
  },
  {
    "id": "the-supremes-where-did-our-love-go",
    "title": "Where Did Our Love Go",
    "artist": "The Supremes",
    "releaseDate": "1964-08-31",
    "genre": "Pop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Supremes were three young women from Detroit's Brewster housing projects, led by Diana Ross. They were called the \"no-hit Supremes\" at Motown before the songwriting team Holland–Dozier–Holland gave them \"Where Did Our Love Go,\" first offered to the Marvelettes. It began a run of five consecutive number one hits."
  },
  {
    "id": "clipse-let-god-sort-em-out",
    "title": "Let God Sort Em Out",
    "artist": "Clipse",
    "releaseDate": "2025-07-11",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Clipse are brothers Pusha T and Malice from Virginia, who made coke-rap classics in the 2000s before splitting as Malice turned to faith. Let God Sort Em Out was their first album in 16 years, produced by their longtime collaborator Pharrell Williams. It came after both of their parents had died and after a fight with their label over its release, and it features a guest verse from Kendrick Lamar."
  },
  {
    "id": "kendrick-lamar-gnx",
    "title": "GNX",
    "artist": "Kendrick Lamar",
    "releaseDate": "2024-11-22",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Kendrick Lamar surprise-released GNX in November 2024, after a year dominated by his feud with Drake. The cover shows him with a 1987 Buick GNX, a muscle car tied to his memories of 1980s Los Angeles. Working with producer Mustard and Jack Antonoff, he made a West Coast album that celebrates the city's sound. \"Luther,\" with SZA, became a huge hit, and he headlined the Super Bowl halftime show in February 2025."
  },
  {
    "id": "tyler-the-creator-chromakopia",
    "title": "CHROMAKOPIA",
    "artist": "Tyler, the Creator",
    "releaseDate": "2024-10-28",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Tyler, the Creator made CHROMAKOPIA as he turned 33, thinking about fatherhood, fame and his own anxieties. Throughout the album, his mother's voice offers advice. He wore a green mask during the album's rollout, presenting a character hiding behind authority. It debuted at number one and features artists like Doechii and Childish Gambino."
  },
  {
    "id": "doechii-alligator-bites-never-heal",
    "title": "Alligator Bites Never Heal",
    "artist": "Doechii",
    "releaseDate": "2024-08-30",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Doechii grew up in Tampa, Florida, and first gained attention online with her song \"Yucky Blucky Fruitcake.\" Alligator Bites Never Heal, released as a mixtape, shows her switching between rapping and singing, humor and vulnerability, often drawing on jazz and house. It won the Grammy for Best Rap Album, making her only the third woman to win it."
  },
  {
    "id": "mike-burning-desire",
    "title": "Burning Desire",
    "artist": "MIKE",
    "releaseDate": "2023-07-04",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "MIKE is a rapper and producer born in New Jersey who spent part of his youth in London before settling in New York. He produces many of his own beats under the name dj blackpower, using murky, looping soul samples. Burning Desire is a long, warm album about love and growth, released on his own label, 10k."
  },
  {
    "id": "jid-the-forever-story",
    "title": "The Forever Story",
    "artist": "JID",
    "releaseDate": "2022-08-26",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "JID is a rapper from Atlanta's East side who signed with J. Cole's label, Dreamville. The Forever Story is a deeply personal album about his family, including his siblings and his parents, with complex, rapid flows. Critics praised it as one of the best rap albums of the year."
  },
  {
    "id": "kendrick-lamar-mr-morale-and-the-big-steppers",
    "title": "Mr. Morale & the Big Steppers",
    "artist": "Kendrick Lamar",
    "releaseDate": "2022-05-13",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Mr. Morale & the Big Steppers is Kendrick Lamar's most personal album, built around therapy, generational trauma and his relationships. Spiritual author Eckhart Tolle appears in spoken passages. \"Auntie Diaries\" deals with his transgender relatives and his own past prejudice. It was his final album with Top Dawg Entertainment and won the Grammy for Best Rap Album."
  },
  {
    "id": "billy-woods-aethiopes",
    "title": "Aethiopes",
    "artist": "billy woods",
    "releaseDate": "2022-04-08",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Aethiopes, produced by Preservation, takes its name from an ancient term for Africans. billy woods mixes memories of his childhood in Africa with history, myth and politics. Its dense, poetic lyrics and eerie samples made it one of the most praised underground rap albums of the 2020s."
  },
  {
    "id": "denzel-curry-melt-my-eyez-see-your-future",
    "title": "Melt My Eyez See Your Future",
    "artist": "Denzel Curry",
    "releaseDate": "2022-03-25",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Denzel Curry grew up in Carol City, Florida, and became known for aggressive SoundCloud rap. Melt My Eyez See Your Future is a calmer, more reflective album inspired by samurai films and anime, with jazz and drum-and-bass influences. It deals with his depression, anger and the death of his brother."
  },
  {
    "id": "boldy-james-and-the-alchemist-bo-jackson",
    "title": "Bo Jackson",
    "artist": "Boldy James & The Alchemist",
    "releaseDate": "2021-10-15",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Boldy James is a Detroit rapper known for calm, detailed stories about the drug trade. Bo Jackson, named after the athlete who starred in both baseball and football, was made with producer The Alchemist. Months after its release, Boldy was seriously injured in a car crash, but he recovered and continued releasing music."
  },
  {
    "id": "lil-nas-x-montero",
    "title": "Montero",
    "artist": "Lil Nas X",
    "releaseDate": "2021-09-17",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lil Nas X became famous with \"Old Town Road,\" a country-rap song that spent a record 19 weeks at number one. He came out as gay in 2019, and Montero, his real first name, is about accepting himself. The video for \"Montero (Call Me by Your Name),\" in which he slides down a pole to hell, caused outrage among conservatives. It was an unapologetically queer rap album."
  },
  {
    "id": "injury-reserve-by-the-time-i-get-to-phoenix",
    "title": "By the Time I Get to Phoenix",
    "artist": "Injury Reserve",
    "releaseDate": "2021-09-15",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Injury Reserve were a trio from Phoenix, Arizona. In 2020, rapper Stepa J. Groggs died at 32, while the group was working on their second album. By the Time I Get to Phoenix is a chaotic, experimental album of fractured beats and noise, finished by the remaining members as a reflection on grief and disorder."
  },
  {
    "id": "little-simz-sometimes-i-might-be-introvert",
    "title": "Sometimes I Might Be Introvert",
    "artist": "Little Simz",
    "releaseDate": "2021-09-03",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Little Simz grew up in North London to Nigerian parents and started rapping as a child. Sometimes I Might Be Introvert, produced by Inflo, is a grand, cinematic album with strings and choirs, exploring her shyness, her family and her strained relationship with her father. It won the Mercury Prize in 2022."
  },
  {
    "id": "tyler-the-creator-call-me-if-you-get-lost",
    "title": "Call Me If You Get Lost",
    "artist": "Tyler, the Creator",
    "releaseDate": "2021-06-25",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "On Call Me If You Get Lost, Tyler, the Creator plays Tyler Baudelaire, a rich traveler named after the French poet. The album is hosted by DJ Drama, who was famous for his Gangsta Grillz mixtapes of the 2000s. It mixes hard rapping with soft love songs and won the Grammy for Best Rap Album."
  },
  {
    "id": "mach-hommy-pray-for-haiti",
    "title": "Pray for Haiti",
    "artist": "Mach-Hommy",
    "releaseDate": "2021-05-21",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Mach-Hommy is a Haitian-American rapper from Newark, New Jersey, who often hides his face with a bandana and once sold his albums for very high prices to keep them exclusive. Pray for Haiti, executive produced by Westside Gunn of the Griselda label, mixes Creole and English. It became his most widely heard album."
  },
  {
    "id": "armand-hammer-haram",
    "title": "Haram",
    "artist": "Armand Hammer",
    "releaseDate": "2021-03-26",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Armand Hammer are New York rappers billy woods and ELUCID, whose dense, poetic lyrics deal with history, colonialism and violence. Haram, produced entirely by The Alchemist, is named after the Arabic word for forbidden, and its cover featured an image of skinned pig heads that was censored on streaming services. It was hailed as one of the best rap albums of the year."
  },
  {
    "id": "playboi-carti-whole-lotta-red",
    "title": "Whole Lotta Red",
    "artist": "Playboi Carti",
    "releaseDate": "2020-12-25",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Playboi Carti grew up in Atlanta and became famous for his mumbled, high-pitched \"baby voice.\" Fans waited for years for Whole Lotta Red, which was leaked and delayed many times. When it arrived on Christmas Day, its chaotic, punk-inspired sound divided listeners at first but went on to influence a new wave of rage rap."
  },
  {
    "id": "megan-thee-stallion-good-news",
    "title": "Good News",
    "artist": "Megan Thee Stallion",
    "releaseDate": "2020-11-20",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Megan Thee Stallion is from Houston and studied health administration while building her rap career. Good News, her debut album, includes a remix of \"Savage\" with Beyoncé that won two Grammys, and \"Body.\" The opening track addresses the July 2020 incident in which she was shot in the foot by rapper Tory Lanez."
  },
  {
    "id": "sa-roc-the-sharecropper-s-daughter",
    "title": "The Sharecropper's Daughter",
    "artist": "Sa-Roc",
    "releaseDate": "2020-10-02",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Sa-Roc is a rapper from Washington, D.C., signed to Rhymesayers. The Sharecropper's Daughter is named after her mother's upbringing and deals with family history, mental health and Black womanhood. Her dense, rapid-fire delivery and live-band sound drew wide praise from critics."
  },
  {
    "id": "conway-the-machine-from-king-to-a-god",
    "title": "From King to a GOD",
    "artist": "Conway the Machine",
    "releaseDate": "2020-09-11",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Conway the Machine is a rapper from Buffalo, New York, and a co-founder of Griselda Records. In 2012, he was shot in the head and neck, leaving him with partial facial paralysis that affects his speech. From King to a GOD is a hard-hitting album of street rap, with guests including Method Man and Freddie Gibbs."
  },
  {
    "id": "r-a-p-ferreira-purple-moonlight-pages",
    "title": "Purple Moonlight Pages",
    "artist": "R.A.P. Ferreira",
    "releaseDate": "2020-06-05",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "R.A.P. Ferreira, who earlier recorded as milo, is a rapper known for poetic, philosophical lyrics full of references to literature and jazz. Purple Moonlight Pages, produced by the Jefferson Park Boys, including Kenny Segal, is a warm, jazzy album that feels like a conversation with friends. He runs his own label, Ruby Yacht."
  },
  {
    "id": "freddie-gibbs-and-the-alchemist-alfredo",
    "title": "Alfredo",
    "artist": "Freddie Gibbs & The Alchemist",
    "releaseDate": "2020-05-29",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Freddie Gibbs teamed up with producer The Alchemist for Alfredo, an album of luxurious, mellow beats and sharp, detailed rhymes. Released during the pandemic, it was nominated for the Grammy for Best Rap Album, a rare honor for an independent rap release."
  },
  {
    "id": "westside-gunn-pray-for-paris",
    "title": "Pray for Paris",
    "artist": "Westside Gunn",
    "releaseDate": "2020-04-17",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Westside Gunn is a rapper from Buffalo, New York, who co-founded Griselda Records with his brother Conway the Machine. Inspired by a trip to Paris Fashion Week, Pray for Paris mixes gritty street rap with luxury fashion references. Its cover was designed by Virgil Abloh, and it features Tyler, the Creator, Joey Bada$$ and Freddie Gibbs."
  },
  {
    "id": "mac-miller-circles",
    "title": "Circles",
    "artist": "Mac Miller",
    "releaseDate": "2020-01-17",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Mac Miller was working on Circles, a companion to Swimming, when he died in 2018. Producer Jon Brion, who had worked closely with him, finished the album using his recordings and notes. Its gentle, folk-tinged songs about self-acceptance felt like a farewell, and fans embraced it as a moving final statement."
  },
  {
    "id": "post-malone-hollywood-s-bleeding",
    "title": "Hollywood's Bleeding",
    "artist": "Post Malone",
    "releaseDate": "2019-09-06",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Post Malone grew up in Dallas and blended hip-hop, pop and rock into a style that topped the charts. Hollywood's Bleeding uses vampires as a metaphor for the people who feed on the famous. It includes \"Circles\" and \"Sunflower,\" a song with Swae Lee from the animated film Spider-Man: Into the Spider-Verse. Ozzy Osbourne and Travis Scott also appear."
  },
  {
    "id": "kano-hoodies-all-summer",
    "title": "Hoodies All Summer",
    "artist": "Kano",
    "releaseDate": "2019-08-30",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Kano is one of grime's original MCs from East Ham, London, and also an actor in the TV series Top Boy. Hoodies All Summer is a reflective album about knife crime, racism and growing up in London, with gospel choirs and strings. It was nominated for the Mercury Prize and was widely called his best work."
  },
  {
    "id": "tyler-the-creator-igor",
    "title": "IGOR",
    "artist": "Tyler, the Creator",
    "releaseDate": "2019-05-17",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "On IGOR, Tyler, the Creator played a character in a blond bob wig, telling the story of a love triangle in which the man he loves goes back to a woman. He produced the album himself, mixing soul samples, distorted synths and his own singing. IGOR won the Grammy for Best Rap Album, though Tyler criticized the category for boxing Black artists in."
  },
  {
    "id": "billy-woods-and-kenny-segal-hiding-places",
    "title": "Hiding Places",
    "artist": "billy woods & Kenny Segal",
    "releaseDate": "2019-03-29",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "billy woods spent part of his childhood in Zimbabwe before settling in the US, and he refuses to show his face in photos. Hiding Places, made with Los Angeles producer Kenny Segal, is a dark, poetic album about money, history and feeling trapped. It became a cornerstone of New York's underground rap scene."
  },
  {
    "id": "quelle-chris-guns",
    "title": "Guns",
    "artist": "Quelle Chris",
    "releaseDate": "2019-03-29",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Quelle Chris is a Detroit rapper and producer known for dry humor and offbeat beats. Guns explores America's obsession with firearms, from the literal to the metaphorical, looking at violence, fear and power with both satire and seriousness. His wife, Jean Grae, a respected rapper herself, appears on the album."
  },
  {
    "id": "dave-psychodrama",
    "title": "Psychodrama",
    "artist": "Dave",
    "releaseDate": "2019-03-08",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Dave is a rapper from Streatham, south London. Psychodrama is framed as a series of therapy sessions and deals with his brother's imprisonment, racism and mental health. \"Lesley\" is an 11-minute story about domestic abuse. The album won the Mercury Prize, and he performed \"Black\" at the Brit Awards."
  },
  {
    "id": "little-simz-grey-area",
    "title": "GREY Area",
    "artist": "Little Simz",
    "releaseDate": "2019-03-01",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Little Simz made GREY Area at 24, a period she described as confusing and uncertain, between youth and adulthood. Produced by her childhood friend Inflo, it is tight and confident, with songs like \"Offence\" and \"Venom.\" It was nominated for the Mercury Prize and made her one of Britain's most respected rappers."
  },
  {
    "id": "mavi-let-the-sun-talk",
    "title": "Let the Sun Talk",
    "artist": "Mavi",
    "releaseDate": "2019-02-08",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Mavi is a rapper from Charlotte, North Carolina, who recorded his debut album while studying at Howard University. Let the Sun Talk is full of thoughtful verses about Black identity, family and growing up, delivered in a calm, flowing style over soulful beats. It earned praise from critics and fellow rappers."
  },
  {
    "id": "21-savage-i-am-i-was",
    "title": "i am > i was",
    "artist": "21 Savage",
    "releaseDate": "2018-12-21",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "21 Savage grew up in Atlanta, and his younger brother was killed in a drug deal. He started rapping after surviving a shooting on his birthday. i am > i was, his second album, includes \"a lot,\" a reflective song with J. Cole. Weeks after its release, he was detained by immigration agents, revealing that he had been born in the UK."
  },
  {
    "id": "earl-sweatshirt-some-rap-songs",
    "title": "Some Rap Songs",
    "artist": "Earl Sweatshirt",
    "releaseDate": "2018-11-30",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Earl Sweatshirt is the son of South African poet Keorapetse Kgositsile and American law professor Cheryl Harris. Some Rap Songs is short, foggy and full of warped soul samples, made as he struggled with depression and grief. His father died while he was making it. The album's style influenced a generation of underground rappers."
  },
  {
    "id": "benny-the-butcher-tana-talk-3",
    "title": "Tana Talk 3",
    "artist": "Benny the Butcher",
    "releaseDate": "2018-11-09",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Benny the Butcher is from Buffalo, New York, and a member of the Griselda collective with his cousins Westside Gunn and Conway the Machine. Tana Talk 3, produced by Daringer and the Alchemist, tells vivid stories about the drug trade. Its success helped Griselda become one of hip-hop's most respected labels."
  },
  {
    "id": "travis-scott-astroworld",
    "title": "ASTROWORLD",
    "artist": "Travis Scott",
    "releaseDate": "2018-08-03",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Travis Scott named ASTROWORLD after a Six Flags theme park in his hometown of Houston that was torn down in 2005. He said the album was about bringing back the fun of his childhood. \"SICKO MODE,\" featuring Drake, switches beats several times and became a number one hit. In 2021, a crowd crush at his Astroworld Festival killed ten people, casting a long shadow over the album's name."
  },
  {
    "id": "mac-miller-swimming",
    "title": "Swimming",
    "artist": "Mac Miller",
    "releaseDate": "2018-08-03",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Mac Miller grew up in Pittsburgh and started as a party rapper. Swimming is a gentler, funk-inflected album about mental health, sobriety and staying afloat after a public breakup. He worked with Jon Brion and Thundercat. Weeks after its release, Miller died of an accidental overdose at 26. A companion album, Circles, was finished by Brion and released in 2020."
  },
  {
    "id": "drake-scorpion",
    "title": "Scorpion",
    "artist": "Drake",
    "releaseDate": "2018-06-29",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Scorpion was a double album split between rap and R&B sides. It came out weeks after Pusha T revealed in a diss track that Drake had a secret son, and on \"Emotionless\" Drake confirmed it, saying he had hidden the child to protect him. \"God's Plan\" and \"In My Feelings\" were huge hits, and the album broke streaming records on release."
  },
  {
    "id": "pusha-t-daytona",
    "title": "Daytona",
    "artist": "Pusha T",
    "releaseDate": "2018-05-25",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Daytona is a short seven-song album produced by Kanye West, recorded during a busy summer when West released several albums in Wyoming. Its cover is a photo of Whitney Houston's bathroom, which West bought the rights to. \"Infrared\" took shots at Drake, starting a feud that led Pusha T to reveal Drake had a secret son."
  },
  {
    "id": "juice-wrld-goodbye-and-good-riddance",
    "title": "Goodbye & Good Riddance",
    "artist": "Juice WRLD",
    "releaseDate": "2018-05-23",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Jarad Higgins grew up in the Chicago suburbs and freestyled songs on the spot, uploading them to SoundCloud as a teenager. His debut album, Goodbye & Good Riddance, blends emo melodies with rap about heartbreak, anxiety and drugs. \"Lucid Dreams,\" built on a Sting guitar sample, became a massive hit. He died of an accidental overdose in 2019, at 21."
  },
  {
    "id": "post-malone-beerbongs-and-bentleys",
    "title": "beerbongs & bentleys",
    "artist": "Post Malone",
    "releaseDate": "2018-04-27",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Post Malone's second album celebrated and questioned the excess of sudden fame. \"Rockstar,\" featuring 21 Savage, spent eight weeks at number one, and \"Psycho\" and \"Better Now\" followed. The album broke Spotify's records for first-day streams at the time. Despite critics who doubted his authenticity, he became one of the most streamed artists in the world."
  },
  {
    "id": "j-cole-kod",
    "title": "KOD",
    "artist": "J. Cole",
    "releaseDate": "2018-04-20",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "J. Cole grew up in Fayetteville, North Carolina, and was the first artist signed to Jay-Z's Roc Nation label. KOD's title has three meanings: Kids on Drugs, King Overdosed and Kill Our Demons. The album explores addiction, from drugs and alcohol to money and social media. It broke Spotify streaming records on its first day."
  },
  {
    "id": "cardi-b-invasion-of-privacy",
    "title": "Invasion of Privacy",
    "artist": "Cardi B",
    "releaseDate": "2018-04-06",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Cardi B grew up in the Bronx with Dominican and Trinidadian roots and became famous through funny Instagram videos and reality TV before rapping. \"Bodak Yellow\" made her the first female solo rapper to top the Hot 100 since Lauryn Hill. Invasion of Privacy, released while she was pregnant, won the Grammy for Best Rap Album, the first by a solo woman."
  },
  {
    "id": "saba-care-for-me",
    "title": "CARE FOR ME",
    "artist": "Saba",
    "releaseDate": "2018-04-05",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Saba is a rapper from Chicago's West Side and a member of the Pivot Gang collective. In 2017, his cousin and bandmate John Walt was stabbed to death. CARE FOR ME is a raw album about grief, depression and loneliness, built around his memories of Walt. \"Prom / King\" tells their story over seven minutes."
  },
  {
    "id": "jpegmafia-veteran",
    "title": "Veteran",
    "artist": "JPEGMAFIA",
    "releaseDate": "2018-01-19",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Barrington Hendricks, known as JPEGMAFIA, grew up between New York and Alabama and served in the US Air Force, including in Iraq. Veteran mixes harsh, glitchy beats with internet humor and sharp political commentary. He produced it himself, and its chaotic energy made him one of the most original voices in experimental rap."
  },
  {
    "id": "open-mike-eagle-brick-body-kids-still-daydream",
    "title": "Brick Body Kids Still Daydream",
    "artist": "Open Mike Eagle",
    "releaseDate": "2017-09-15",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Open Mike Eagle grew up in Chicago and lived for a time in the Robert Taylor Homes, a large public housing project that was later demolished. Brick Body Kids Still Daydream is a concept album about the project, mixing memories of his childhood with imagined superheroes. It is a tribute to the people who lived there."
  },
  {
    "id": "lil-uzi-vert-luv-is-rage-2",
    "title": "Luv Is Rage 2",
    "artist": "Lil Uzi Vert",
    "releaseDate": "2017-08-25",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lil Uzi Vert grew up in Philadelphia and was influenced by rock and emo music as well as rap. Luv Is Rage 2 is full of melodic songs about heartbreak, and \"XO Tour Llif3,\" with its hook \"push me to the edge, all my friends are dead,\" became a huge hit and a defining song of emo rap."
  },
  {
    "id": "tyler-the-creator-flower-boy",
    "title": "Flower Boy",
    "artist": "Tyler, the Creator",
    "releaseDate": "2017-07-21",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After years of shock-value lyrics, Tyler, the Creator showed a softer side on Flower Boy, singing about loneliness and hinting at his attraction to men. Its lush production, with guests like Frank Ocean and Rex Orange County, surprised fans who knew him for his early horrorcore. \"See You Again\" became one of his most beloved songs."
  },
  {
    "id": "jay-z-4-44",
    "title": "4:44",
    "artist": "Jay-Z",
    "releaseDate": "2017-06-30",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "4:44 is Jay-Z's most personal album, a response to his wife Beyoncé's Lemonade, which hinted at his infidelity. On the title track, named after the time he woke up to write it, he apologizes to her. Produced entirely by No I.D., the album also discusses Black wealth, his mother's coming out, and his past mistakes."
  },
  {
    "id": "kendrick-lamar-damn",
    "title": "DAMN.",
    "artist": "Kendrick Lamar",
    "releaseDate": "2017-04-14",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "DAMN. is a tighter, more direct album than To Pimp a Butterfly, wrestling with faith, temptation and fate. Lamar samples Fox News commentators who criticized his 2015 BET Awards performance. \"HUMBLE.\" became his first solo number one. In 2018, DAMN. won the Pulitzer Prize for Music, the first time the prize went to a work outside classical music and jazz."
  },
  {
    "id": "smino-blkswn",
    "title": "blkswn",
    "artist": "Smino",
    "releaseDate": "2017-03-14",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Smino is a rapper and singer from St. Louis who moved to Chicago and joined the Zero Fatigue collective. His debut, blkswn, mostly produced by Monte Booker, blends rap, R&B and jazz with elastic, playful vocals and St. Louis slang. It earned him a devoted following and comparisons to Andre 3000."
  },
  {
    "id": "stormzy-gang-signs-and-prayer",
    "title": "Gang Signs & Prayer",
    "artist": "Stormzy",
    "releaseDate": "2017-02-24",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Stormzy grew up in Croydon, south London, and became famous through freestyle videos on YouTube. His debut, Gang Signs & Prayer, mixes hard grime tracks like \"Big for Your Boots\" with gospel songs about faith. It became the first grime album to reach number one in the UK. In 2019, he headlined Glastonbury."
  },
  {
    "id": "migos-culture",
    "title": "Culture",
    "artist": "Migos",
    "releaseDate": "2017-01-27",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Migos are Quavo, Takeoff and Offset, relatives from the suburbs of Atlanta. Their triplet flow, rapping in rapid groups of three, became widely copied. Culture includes \"Bad and Boujee\" with Lil Uzi Vert, which became a number one hit. Takeoff was shot and killed in Houston in 2022."
  },
  {
    "id": "danny-brown-atrocity-exhibition",
    "title": "Atrocity Exhibition",
    "artist": "Danny Brown",
    "releaseDate": "2016-09-30",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Danny Brown, from Detroit, named Atrocity Exhibition after a Joy Division song. The album is a chaotic, unsettling ride through addiction, anxiety and depression, set over strange, off-kilter beats from producer Paul White. Brown's wild, high-pitched voice and dark humor made it one of the most adventurous rap albums of the decade."
  },
  {
    "id": "clipping-splendor-and-misery",
    "title": "Splendor & Misery",
    "artist": "clipping.",
    "releaseDate": "2016-09-09",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "clipping. are a Los Angeles trio including rapper Daveed Diggs, who won a Tony award for the musical Hamilton. Splendor & Misery is a science fiction concept album about the only survivor of a slave uprising on a spaceship, inspired by Afrofuturism. It was nominated for the Hugo Award, an honor usually given to science fiction books."
  },
  {
    "id": "isaiah-rashad-the-sun-s-tirade",
    "title": "The Sun's Tirade",
    "artist": "Isaiah Rashad",
    "releaseDate": "2016-09-02",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Isaiah Rashad is from Chattanooga, Tennessee, and signed with Top Dawg Entertainment, the label of Kendrick Lamar. The Sun's Tirade was made during a period of addiction and depression, and he nearly lost his record deal. Its hazy, Southern sound and \"Free Lunch\" made it a fan favorite."
  },
  {
    "id": "ka-honor-killed-the-samurai",
    "title": "Honor Killed the Samurai",
    "artist": "Ka",
    "releaseDate": "2016-08-12",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Ka was a rapper from Brownsville, Brooklyn, who worked for years as a captain in the New York City Fire Department while releasing music on his own. Honor Killed the Samurai uses samurai codes of honor as a metaphor for the struggle of growing up in the neighborhood. His quiet, precise delivery earned deep respect among fans and critics. He died in 2024."
  },
  {
    "id": "noname-telefone",
    "title": "Telefone",
    "artist": "Noname",
    "releaseDate": "2016-07-31",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Noname is Fatimah Warner, a poet from Chicago who first became known through a guest verse on Chance the Rapper's Acid Rap. Telefone, her debut mixtape, is warm and jazzy, with gentle, conversational raps about childhood, abortion, police violence and death. She later founded a book club for readers of political and Black literature."
  },
  {
    "id": "skepta-konnichiwa",
    "title": "Konnichiwa",
    "artist": "Skepta",
    "releaseDate": "2016-05-06",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Skepta is Joseph Adenuga from Tottenham, north London, and a leading figure of grime, a fast, electronic British rap style. He released Konnichiwa independently, and it won the Mercury Prize, beating albums by David Bowie and Radiohead. \"Shutdown\" and \"That's Not Me\" helped bring grime to international audiences."
  },
  {
    "id": "drake-views",
    "title": "Views",
    "artist": "Drake",
    "releaseDate": "2016-04-29",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Views is Drake's love letter to Toronto, which he nicknamed \"the 6,\" and its cover shows him sitting on the edge of the city's CN Tower. The album follows the city's seasons from winter to summer. \"One Dance,\" with Nigerian star Wizkid and UK singer Kyla, drew on UK funky and Afrobeats and became one of the most-streamed songs in the world. \"Hotline Bling\" became a meme thanks to Drake's awkward dance video."
  },
  {
    "id": "kanye-west-the-life-of-pablo",
    "title": "The Life of Pablo",
    "artist": "Kanye West",
    "releaseDate": "2016-02-14",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kanye West changed the name and track list of The Life of Pablo several times before releasing it, and kept editing it after release, calling it a living album. It mixes gospel, with Kirk Franklin on \"Ultralight Beam,\" with chaotic rap. It first came out only on the streaming service Tidal. The song \"Famous\" reignited his feud with Taylor Swift."
  },
  {
    "id": "travis-scott-rodeo",
    "title": "Rodeo",
    "artist": "Travis Scott",
    "releaseDate": "2015-09-04",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Travis Scott grew up in Missouri City, Texas, and was mentored by Kanye West and T.I. Rodeo is a dark, psychedelic album full of guests, from Justin Bieber to The Weeknd, and narrated in places by T.I. \"Antidote\" became his first big hit. The album built Scott's reputation for wild, immersive concerts."
  },
  {
    "id": "future-ds2",
    "title": "DS2",
    "artist": "Future",
    "releaseDate": "2015-07-17",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Future grew up in Atlanta, and his cousin was a member of the production team Dungeon Family. After a breakup with singer Ciara, he released a series of acclaimed mixtapes. DS2, short for Dirty Sprite 2, is a dark, druggy album full of melodic trap, and it became his first number one album in the US."
  },
  {
    "id": "vince-staples-summertime-06",
    "title": "Summertime '06",
    "artist": "Vince Staples",
    "releaseDate": "2015-06-30",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Vince Staples grew up in Long Beach, California, and was involved in gang life as a teenager. Summertime '06 is a double album about the summer when he was 13, which he describes as the time his innocence ended. Produced largely by No I.D., it is cold, minimal and unsentimental."
  },
  {
    "id": "young-thug-barter-6",
    "title": "Barter 6",
    "artist": "Young Thug",
    "releaseDate": "2015-04-17",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Young Thug is from Atlanta and known for his unpredictable, shape-shifting voice. Barter 6 was originally titled Carter 6, which angered Lil Wayne, and he changed it. \"Check\" and \"With Them\" helped make him one of the most influential rappers of his generation."
  },
  {
    "id": "kendrick-lamar-to-pimp-a-butterfly",
    "title": "To Pimp a Butterfly",
    "artist": "Kendrick Lamar",
    "releaseDate": "2015-03-15",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After a trip to South Africa, where he visited Nelson Mandela's prison cell on Robben Island, Kendrick Lamar made an album about Black identity, survivor's guilt and the pressures of fame. To Pimp a Butterfly draws on jazz, funk and spoken word with musicians like Thundercat, Kamasi Washington and Flying Lotus. \"Alright\" became a chant at Black Lives Matter protests. The album ends with an imagined conversation with Tupac Shakur, built from an old interview."
  },
  {
    "id": "j-cole-2014-forest-hills-drive",
    "title": "2014 Forest Hills Drive",
    "artist": "J. Cole",
    "releaseDate": "2014-12-09",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "J. Cole named his third album after the address of his childhood home in Fayetteville, North Carolina, which his mother had lost to foreclosure and which he bought back. The album tells his coming-of-age story, from first love to fame. It went platinum without any guest features, and \"No Role Modelz\" became one of his most popular songs."
  },
  {
    "id": "run-the-jewels-run-the-jewels-2",
    "title": "Run the Jewels 2",
    "artist": "Run the Jewels",
    "releaseDate": "2014-10-24",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Run the Jewels began as a one-off collaboration between Brooklyn producer El-P and Atlanta rapper Killer Mike. Their second album was angrier and more political, released months after protests over the police shooting of Michael Brown in Ferguson. Killer Mike gave an emotional speech the night the officer was not indicted. The duo gave the album away for free online."
  },
  {
    "id": "logic-under-pressure",
    "title": "Under Pressure",
    "artist": "Logic",
    "releaseDate": "2014-10-21",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Logic grew up in Gaithersburg, Maryland, the son of a white mother and a Black father, and has spoken about a childhood marked by poverty and addiction in his family. Under Pressure, his debut album, tells his life story and opens with a skit set in the future. It debuted near the top of the Billboard 200."
  },
  {
    "id": "mick-jenkins-the-water-s",
    "title": "The Water[s]",
    "artist": "Mick Jenkins",
    "releaseDate": "2014-08-12",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mick Jenkins is a Chicago rapper whose mixtape The Water[s] uses water as a metaphor for truth and spiritual nourishment, as in his slogan \"drink more water.\" Its slow, jazzy production and thoughtful lyrics made him a rising star of Chicago's thriving rap scene."
  },
  {
    "id": "homeboy-sandman-hallways",
    "title": "Hallways",
    "artist": "Homeboy Sandman",
    "releaseDate": "2014-07-08",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Homeboy Sandman is a Queens rapper who left law school to pursue rap. Hallways, released on Stones Throw, has a quirky, thoughtful style with production from Large Professor and others. His lyrics are known for avoiding typical rap topics like violence and materialism."
  },
  {
    "id": "freddie-gibbs-and-madlib-pinata",
    "title": "Piñata",
    "artist": "Freddie Gibbs & Madlib",
    "releaseDate": "2014-03-18",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Freddie Gibbs is a hard-hitting rapper from Gary, Indiana, and Madlib is a famously reclusive producer from California. Many fans thought the pairing was unlikely, but Piñata combines Gibbs's tough storytelling with Madlib's dusty, soulful samples, many from old blaxploitation films. It became an underground classic."
  },
  {
    "id": "drake-nothing-was-the-same",
    "title": "Nothing Was the Same",
    "artist": "Drake",
    "releaseDate": "2013-09-24",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Drake's third album opens with a long verse looking back on his rise from a child actor on the Canadian TV show Degrassi to rap's top star. Produced mostly by his partner Noah \"40\" Shebib, Nothing Was the Same is moody and minimal. \"Started from the Bottom\" became an anthem, and \"Hold On, We're Going Home\" showed his R&B side. The cover shows two paintings of Drake, as a child and as an adult."
  },
  {
    "id": "earl-sweatshirt-doris",
    "title": "Doris",
    "artist": "Earl Sweatshirt",
    "releaseDate": "2013-08-20",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Earl Sweatshirt rose to fame with Odd Future, but his mother sent him to a therapeutic school in Samoa just as the group became famous. Fans campaigned to \"Free Earl.\" When he returned, he made Doris, a darker, more reflective album about his absent father, the poet Keorapetse Kgositsile, and his grandmother's death."
  },
  {
    "id": "kanye-west-yeezus",
    "title": "Yeezus",
    "artist": "Kanye West",
    "releaseDate": "2013-06-18",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Yeezus is Kanye West's most abrasive album, made with producers including Daft Punk and Rick Rubin, who stripped the songs down weeks before release. It mixes industrial noise, acid house and dancehall with angry lyrics about racism and consumerism. It came out with no singles and a plain CD case sealed with red tape."
  },
  {
    "id": "chance-the-rapper-acid-rap",
    "title": "Acid Rap",
    "artist": "Chance the Rapper",
    "releaseDate": "2013-04-30",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Chance the Rapper grew up in Chicago and was suspended from high school for having marijuana, using the time to record his first mixtape. His second, Acid Rap, was released for free online and mixes jazz, gospel and joyful energy with songs about violence in his city. It made him a star without a record label."
  },
  {
    "id": "a-ap-rocky-long-live-asap",
    "title": "Long. Live. ASAP",
    "artist": "A$AP Rocky",
    "releaseDate": "2013-01-15",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "A$AP Rocky is from Harlem and leads the A$AP Mob collective. His debut album debuted at number one and mixes New York rap with the slowed-down sounds of Houston and Memphis. \"F**kin' Problems,\" with Drake, 2 Chainz and Kendrick Lamar, became a huge hit, and Skrillex produced one track."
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
    "id": "joey-bada-1999",
    "title": "1999",
    "artist": "Joey Bada$$",
    "releaseDate": "2012-06-12",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Joey Bada$$ grew up in Brooklyn and started the Pro Era collective while still in high school. His debut mixtape, 1999, deliberately revived the boom-bap sound of 1990s New York rap, with production from MF DOOM, J Dilla and others. Pro Era co-founder Capital STEEZ died in December 2012."
  },
  {
    "id": "death-grips-the-money-store",
    "title": "The Money Store",
    "artist": "Death Grips",
    "releaseDate": "2012-04-24",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Death Grips were a Sacramento group with rapper MC Ride, drummer Zach Hill and producer Andy Morin. The Money Store is aggressive, noisy and chaotic, with shouted vocals over glitchy beats. Shortly after, the band leaked their next album with an explicit cover, angering their label. Their unpredictable behavior and sound built a huge cult following online."
  },
  {
    "id": "lil-ugly-mane-mista-thug-isolation",
    "title": "Mista Thug Isolation",
    "artist": "Lil Ugly Mane",
    "releaseDate": "2012",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Lil Ugly Mane is a character created by Travis Miller from Richmond, Virginia. Mista Thug Isolation is an homage to 1990s Memphis rap, with dark, murky beats and violent, comic lyrics. Miller produced it himself, and despite never seeking fame, the album became a cult favorite online."
  },
  {
    "id": "drake-take-care",
    "title": "Take Care",
    "artist": "Drake",
    "releaseDate": "2011-11-15",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Drake and his producer Noah \"40\" Shebib built Take Care's moody, late-night sound in Toronto. The album is about fame, loneliness and regret, and \"Marvins Room\" is shaped like a drunk phone call to an ex. The title track with Rihanna is based on Jamie xx's remix of a Gil Scott-Heron song. Take Care won the Grammy for Best Rap Album and shaped the sound of rap and R&B for years."
  },
  {
    "id": "danny-brown-xxx",
    "title": "XXX",
    "artist": "Danny Brown",
    "releaseDate": "2011-08-15",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Danny Brown grew up in Detroit and was reportedly turned down by 50 Cent's label G-Unit partly because of his skinny jeans. XXX, named because he made it at 30, swings between wild party songs and dark reflections on drug use and poverty. His high, nasal voice and outrageous style made him an underground star."
  },
  {
    "id": "jay-z-and-kanye-west-watch-the-throne",
    "title": "Watch the Throne",
    "artist": "Jay-Z & Kanye West",
    "releaseDate": "2011-08-08",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Jay-Z and his former protégé Kanye West recorded Watch the Throne together in hotel rooms around the world. It celebrates luxury and Black success while questioning it. \"Niggas in Paris\" became a concert phenomenon, performed many times in a row at shows. The gold cover was designed by Riccardo Tisci of Givenchy."
  },
  {
    "id": "kendrick-lamar-section-80",
    "title": "Section.80",
    "artist": "Kendrick Lamar",
    "releaseDate": "2011-07-02",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Section.80 was Kendrick Lamar's first full album, released independently on Top Dawg Entertainment. It is a concept album about the generation born in the 1980s, dealing with the crack epidemic, Reaganomics and the struggles of young people. It caught the attention of Dr. Dre, who signed him soon after."
  },
  {
    "id": "shabazz-palaces-black-up",
    "title": "Black Up",
    "artist": "Shabazz Palaces",
    "releaseDate": "2011-06-28",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Shabazz Palaces is the project of Ishmael Butler, who had been a member of the Grammy-winning group Digable Planets in the 1990s. Black Up, recorded with multi-instrumentalist Tendai Maraire, is abstract and mysterious, with spacey, fractured beats. It was the first hip-hop album released by Sub Pop, the label of Nirvana."
  },
  {
    "id": "kanye-west-my-beautiful-dark-twisted-fantasy",
    "title": "My Beautiful Dark Twisted Fantasy",
    "artist": "Kanye West",
    "releaseDate": "2010-11-22",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After he interrupted Taylor Swift at the 2009 MTV Video Music Awards and became a national villain, Kanye West retreated to Hawaii. He gathered rappers, singers and producers at a studio in Honolulu to make an album about fame, excess and self-destruction. \"Runaway\" is a toast to his own flaws. Before release, he shared free songs every Friday. The original cover painting by George Condo was banned by some retailers."
  },
  {
    "id": "nicki-minaj-pink-friday",
    "title": "Pink Friday",
    "artist": "Nicki Minaj",
    "releaseDate": "2010-11-22",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Nicki Minaj grew up in Trinidad and in Queens, New York, and studied drama at LaGuardia High School. Known for her wild characters and alter egos, she became the first female rapper in years to dominate the charts. Pink Friday mixed rap with pop, and her guest verse on Kanye West's \"Monster\" around the same time is often called one of the greatest of the era."
  },
  {
    "id": "roc-marciano-marcberg",
    "title": "Marcberg",
    "artist": "Roc Marciano",
    "releaseDate": "2010-07-27",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Roc Marciano had rapped with Busta Rhymes's crew in the 1990s, then went quiet. He returned with Marcberg, which he produced himself with dusty, drumless loops of old soul and film music. Its slow, luxurious style influenced a new generation of underground rappers, including Griselda Records."
  },
  {
    "id": "eminem-recovery",
    "title": "Recovery",
    "artist": "Eminem",
    "releaseDate": "2010-06-18",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Eminem nearly died from a methadone overdose in 2007 and spent years battling addiction. Recovery is about getting sober and rebuilding his life and career. \"Not Afraid\" and \"Love the Way You Lie,\" a duet with Rihanna about an abusive relationship, became huge hits, and it was the best-selling album worldwide in 2010."
  },
  {
    "id": "shad-tsol",
    "title": "TSOL",
    "artist": "Shad",
    "releaseDate": "2010-05-04",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Shad is a rapper from London, Ontario, born in Kenya to Rwandan parents. TSOL won the Juno Award for Rap Recording of the Year over Drake. He later hosted CBC Radio's culture show q and the Netflix series Hip-Hop Evolution."
  },
  {
    "id": "gucci-mane-the-state-vs-radric-davis",
    "title": "The State vs. Radric Davis",
    "artist": "Gucci Mane",
    "releaseDate": "2009-12-08",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Gucci Mane, born Radric Davis, is a pioneer of Atlanta trap music. His first album after a stint in jail includes \"Lemonade\" and \"Wasted.\" Gucci's mixtapes and his record label helped launch many Atlanta stars, including Migos and Young Thug."
  },
  {
    "id": "kid-cudi-man-on-the-moon-the-end-of-day",
    "title": "Man on the Moon: The End of Day",
    "artist": "Kid Cudi",
    "releaseDate": "2009-09-15",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kid Cudi grew up in Cleveland and moved to New York, working at a clothing store while making music. Kanye West signed him after hearing \"Day 'n' Nite.\" His debut album is a concept album about his dreams and depression, narrated by Common. His humming, introspective style influenced Travis Scott and many others."
  },
  {
    "id": "kanye-west-808s-and-heartbreak",
    "title": "808s & Heartbreak",
    "artist": "Kanye West",
    "releaseDate": "2008-11-24",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kanye West made 808s & Heartbreak after the sudden death of his mother, Donda, and the end of his engagement. He sang instead of rapping, using Auto-Tune and the Roland TR-808 drum machine to create a cold, lonely sound. It confused some fans at the time, but it influenced a generation of artists including Drake, Kid Cudi and The Weeknd."
  },
  {
    "id": "jean-grae-jeanius",
    "title": "Jeanius",
    "artist": "Jean Grae",
    "releaseDate": "2008-07-08",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Jean Grae was born in Cape Town and raised in New York, the daughter of jazz musicians Abdullah Ibrahim and Sathima Bea Benjamin. Jeanius, produced by 9th Wonder, was recorded years earlier but leaked and was delayed. Her witty, dark lyrics made her one of underground rap's most respected voices."
  },
  {
    "id": "lil-wayne-tha-carter-iii",
    "title": "Tha Carter III",
    "artist": "Lil Wayne",
    "releaseDate": "2008-06-10",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lil Wayne grew up in New Orleans and signed to Cash Money Records at 11. Before Tha Carter III, he released an enormous number of free mixtapes, building a reputation as the best rapper alive. The album sold about a million copies in its first week, and \"Lollipop\" and \"A Milli\" were huge hits. It won the Grammy for Best Rap Album."
  },
  {
    "id": "kanye-west-graduation",
    "title": "Graduation",
    "artist": "Kanye West",
    "releaseDate": "2007-09-11",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Kanye West released Graduation on the same day as 50 Cent's Curtis, a sales battle the media treated as a fight for the future of hip-hop. West won, outselling 50 Cent by a wide margin. Inspired by stadium rock and electronic music, he built \"Stronger\" around a Daft Punk sample. The colorful cover art was designed by Japanese artist Takashi Murakami."
  },
  {
    "id": "blu-and-exile-below-the-heavens",
    "title": "Below the Heavens",
    "artist": "Blu & Exile",
    "releaseDate": "2007-07-24",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Blu is a rapper from Los Angeles and Exile is a producer, and together they made Below the Heavens, an album about growing up, faith, relationships and money problems. Its warm soul samples and honest lyrics made it a cult classic of underground West Coast rap, and it is often called one of the best albums of its decade."
  },
  {
    "id": "clipse-hell-hath-no-fury",
    "title": "Hell Hath No Fury",
    "artist": "Clipse",
    "releaseDate": "2006-11-28",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Clipse were brothers Pusha T and Malice from Virginia Beach. Their label delayed Hell Hath No Fury for years during a merger, and they fought to be released from their contract. Produced by the Neptunes, the album has cold, minimal beats and vivid lyrics about the drug trade. Malice later changed his name to No Malice and became a Christian."
  },
  {
    "id": "lupe-fiasco-food-and-liquor",
    "title": "Food & Liquor",
    "artist": "Lupe Fiasco",
    "releaseDate": "2006-09-19",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Lupe Fiasco grew up on Chicago's West Side, the son of a Black Panther and a gourmet cook, and avoided the drugs and alcohol that the album's title refers to. Food & Liquor mixes clever wordplay with social commentary. \"Kick, Push,\" a story about a skateboarder, became a hit, and he became a voice for thoughtful, conscious rap."
  },
  {
    "id": "j-dilla-donuts",
    "title": "Donuts",
    "artist": "J Dilla",
    "releaseDate": "2006-02-07",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Producer James Yancey, known as J Dilla, made much of Donuts while in the hospital with a rare blood disease, working on a portable sampler and turntable. The album is 31 short instrumental tracks built from chopped-up soul records, full of love and humor. It was released on his 32nd birthday, and he died three days later. It became one of the most influential beat albums ever."
  },
  {
    "id": "lil-wayne-tha-carter-ii",
    "title": "Tha Carter II",
    "artist": "Lil Wayne",
    "releaseDate": "2005-12-06",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Lil Wayne had been a member of Cash Money's Hot Boys as a teenager. Tha Carter II was his first album without producer Mannie Fresh and showed his growing confidence as a lyricist. \"Fireman\" was a hit, and the album started his reputation as one of the greatest rappers alive."
  },
  {
    "id": "nujabes-modal-soul",
    "title": "Modal Soul",
    "artist": "Nujabes",
    "releaseDate": "2005-11-11",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Nujabes was a Japanese producer from Tokyo, whose name is his real name spelled backward. He blended jazz, soul and hip-hop beats into calm, melodic music, and his work on the soundtrack to the anime Samurai Champloo made him famous abroad. Modal Soul includes \"Feather\" and \"Luv(sic) Part 3.\" He died in a car accident in 2010."
  },
  {
    "id": "three-6-mafia-most-known-unknown",
    "title": "Most Known Unknown",
    "artist": "Three 6 Mafia",
    "releaseDate": "2005-09-27",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Three 6 Mafia were from Memphis and helped create the dark, eerie sound of Southern rap. Most Known Unknown includes \"Stay Fly\" and \"Poppin' My Collar.\" The next year, they won the Academy Award for Best Original Song for \"It's Hard out Here for a Pimp\" from the film Hustle & Flow, the first hip-hop group to perform at the Oscars."
  },
  {
    "id": "little-brother-the-minstrel-show",
    "title": "The Minstrel Show",
    "artist": "Little Brother",
    "releaseDate": "2005-09-13",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Little Brother were Phonte, Big Pooh and producer 9th Wonder from North Carolina. The Minstrel Show is a concept album framed as a TV variety show, criticizing how hip-hop and Black culture were packaged for entertainment. It was their only major-label album, and it was poorly promoted despite strong reviews."
  },
  {
    "id": "kanye-west-late-registration",
    "title": "Late Registration",
    "artist": "Kanye West",
    "releaseDate": "2005-08-30",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "For his second album, Kanye West worked with film composer Jon Brion, adding strings and orchestral flourishes to his soul samples. \"Gold Digger\" borrows Ray Charles's \"I Got a Woman,\" with Jamie Foxx, who had just played Charles in a film. \"Diamonds from Sierra Leone\" addresses blood diamonds. Weeks after release, West said on live TV during a Hurricane Katrina fundraiser that \"George Bush doesn't care about Black people.\""
  },
  {
    "id": "common-be",
    "title": "Be",
    "artist": "Common",
    "releaseDate": "2005-05-24",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Common grew up on Chicago's South Side. Be was produced mostly by Kanye West, with two tracks by J Dilla. Its warm, soulful production and reflective lyrics about Chicago, family and faith made it a critical favorite, and it became his best-selling album. His father, Lonnie \"Pops\" Lynn, recites a poem at the end."
  },
  {
    "id": "edan-beauty-and-the-beat",
    "title": "Beauty and the Beat",
    "artist": "Edan",
    "releaseDate": "2005-03-15",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Edan is a rapper and producer from Maryland who studied at Berklee College of Music. Beauty and the Beat is a short, dense album that mixes hip-hop with 1960s psychedelic rock samples, paying tribute to the history of rap with clever lyrics. It became a favorite of crate-diggers, though Edan released very little afterward."
  },
  {
    "id": "mf-doom-mm-food",
    "title": "MM..Food",
    "artist": "MF DOOM",
    "releaseDate": "2004-11-16",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "MF DOOM was Daniel Dumile, who wore a metal mask inspired by the Marvel villain Doctor Doom after the death of his brother and the collapse of his first group, KMD. MM..Food is a concept album themed around food, with track names like \"Beef Rapp\" and \"Kon Karne.\" His witty wordplay made him a legend. He died in 2020."
  },
  {
    "id": "dalek-absence",
    "title": "Absence",
    "artist": "dälek",
    "releaseDate": "2004-08-17",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "dälek were a Newark, New Jersey, group led by rapper Will Brooks, known as MC dälek. Absence combines hip-hop with industrial noise and shoegaze-style walls of distorted sound. They toured with metal and noise bands, and are rare in hip-hop for being loved by experimental rock fans."
  },
  {
    "id": "madvillain-madvillainy",
    "title": "Madvillainy",
    "artist": "Madvillain",
    "releaseDate": "2004-03-23",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Madvillain was a team-up between masked rapper MF DOOM and producer Madlib. Madlib made many of the beats on a portable setup during a trip to Brazil, and an early version of the album leaked online, so the duo reworked it. The result is 22 short songs packed with odd samples and DOOM's dense, witty rhymes. It became one of the most beloved albums in underground hip-hop."
  },
  {
    "id": "kanye-west-the-college-dropout",
    "title": "The College Dropout",
    "artist": "Kanye West",
    "releaseDate": "2004-02-10",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kanye West was a sought-after producer for Jay-Z, but record labels did not believe he could be a rapper. In October 2002, he nearly died in a car crash, and he recorded \"Through the Wire\" with his jaw wired shut. The College Dropout mixes soul samples, humor and songs about faith, family and education. \"Jesus Walks\" put religion in rap at a time when few did, and the album won the Grammy for Best Rap Album."
  },
  {
    "id": "jay-z-the-black-album",
    "title": "The Black Album",
    "artist": "Jay-Z",
    "releaseDate": "2003-11-14",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Jay-Z announced that The Black Album would be his last before retirement, and he worked with a different producer on almost every track. \"99 Problems,\" produced by Rick Rubin, and \"Encore\" became classics. A DJ called Danger Mouse later mixed its vocals with the Beatles' White Album to make The Grey Album, which became an internet sensation."
  },
  {
    "id": "outkast-speakerboxxx-the-love-below",
    "title": "Speakerboxxx/The Love Below",
    "artist": "OutKast",
    "releaseDate": "2003-09-23",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "By 2003, André 3000 and Big Boi were heading in different directions, so they released two solo albums packaged as one. Big Boi's Speakerboxxx is funky Southern rap, while André's The Love Below is a jazzy, psychedelic exploration of romance. André's \"Hey Ya!\" became a global hit. It became one of the best-selling rap albums ever and won the Grammy for Album of the Year."
  },
  {
    "id": "viktor-vaughn-vaudeville-villain",
    "title": "Vaudeville Villain",
    "artist": "Viktor Vaughn",
    "releaseDate": "2003-09-16",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Viktor Vaughn is one of MF DOOM's alter egos, a time-traveling young villain. Vaudeville Villain was produced mostly by young underground producers like RJD2 and Heat Sensor, giving it a stranger, more electronic sound than DOOM's usual soul samples. It was released the same year as several other DOOM projects."
  },
  {
    "id": "dizzee-rascal-boy-in-da-corner",
    "title": "Boy in da Corner",
    "artist": "Dizzee Rascal",
    "releaseDate": "2003-07-21",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Dizzee Rascal made Boy in da Corner as a teenager in Bow, east London, producing many of its beats himself on a PlayStation program and a school computer. Its jittery beats and his rapid delivery helped define grime. It won the Mercury Prize when he was 18."
  },
  {
    "id": "little-brother-the-listening",
    "title": "The Listening",
    "artist": "Little Brother",
    "releaseDate": "2003-02-25",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Little Brother were rappers Phonte and Big Pooh with producer 9th Wonder, who met at North Carolina Central University. 9th Wonder made his beats on simple computer software, chopping soul samples. The Listening is a laid-back, funny album about everyday life, and it earned the praise of legends like Questlove. 9th Wonder later produced for Jay-Z."
  },
  {
    "id": "50-cent-get-rich-or-die-tryin",
    "title": "Get Rich or Die Tryin'",
    "artist": "50 Cent",
    "releaseDate": "2003-02-06",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Curtis Jackson, a former drug dealer from Queens, was shot nine times in 2000 and dropped by his label. His mixtapes caught Eminem's attention, and he signed 50 Cent to a joint deal with Dr. Dre. Get Rich or Die Tryin' tells his story of survival, and \"In da Club,\" produced by Dre, became the biggest song of 2003. The album was the year's best seller in the US."
  },
  {
    "id": "missy-elliott-under-construction",
    "title": "Under Construction",
    "artist": "Missy Elliott",
    "releaseDate": "2002-11-12",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Missy Elliott made Under Construction as a tribute to old-school hip-hop after the deaths of her friend Aaliyah and other artists. Produced with Timbaland, it includes \"Work It,\" with its famous reversed vocal hook, and \"Gossip Folks.\" It became her best-selling album."
  },
  {
    "id": "mr-lif-i-phantom",
    "title": "I Phantom",
    "artist": "Mr. Lif",
    "releaseDate": "2002-09-24",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mr. Lif is a Boston rapper who released I Phantom on the independent label Definitive Jux. It is a concept album following one man's life from a dead-end job through marriage and work to an apocalyptic ending. Its political, thoughtful lyrics made it a favorite of the early-2000s indie rap scene."
  },
  {
    "id": "scarface-the-fix",
    "title": "The Fix",
    "artist": "Scarface",
    "releaseDate": "2002-08-06",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Scarface, the Geto Boys member famous for his dark storytelling, released The Fix on Def Jam South while serving as its president. Kanye West produced \"Guess Who's Back,\" featuring Jay-Z and Beanie Sigel, before Kanye became famous. \"On My Block\" is a nostalgic song about growing up in Houston."
  },
  {
    "id": "atmosphere-god-loves-ugly",
    "title": "God Loves Ugly",
    "artist": "Atmosphere",
    "releaseDate": "2002-06-11",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Atmosphere are rapper Slug and producer Ant from Minneapolis, part of the independent label Rhymesayers. God Loves Ugly is a personal album about insecurity, relationships and self-hatred. Their emotional, confessional style built a large independent following and showed rap could thrive outside major labels."
  },
  {
    "id": "eminem-the-eminem-show",
    "title": "The Eminem Show",
    "artist": "Eminem",
    "releaseDate": "2002-05-26",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Eminem produced most of The Eminem Show himself, adding rock guitars to his sound. It was rushed out early because bootleg copies were spreading online. \"Cleanin' Out My Closet\" is a furious song about his mother, and \"Without Me\" mocks politicians and critics. Other songs address his daughter Hailie and his divorce. It became the best-selling album of 2002 in the US."
  },
  {
    "id": "blackalicious-blazing-arrow",
    "title": "Blazing Arrow",
    "artist": "Blackalicious",
    "releaseDate": "2002-04-30",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Blackalicious were rapper Gift of Gab and producer Chief Xcel, who met in high school in Sacramento. Blazing Arrow was released on MCA and features guests including Zack de la Rocha, Gil Scott-Heron and Saul Williams. Gift of Gab was famous for tongue-twisting songs like \"Alphabet Aerobics.\""
  },
  {
    "id": "antipop-consortium-arrhythmia",
    "title": "Arrhythmia",
    "artist": "Antipop Consortium",
    "releaseDate": "2002-04-02",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Antipop Consortium were a New York group whose members met at a poetry slam. Arrhythmia, released on the electronic label Warp, is built from glitchy, minimalist beats and abstract wordplay. They toured with Radiohead and influenced experimental hip-hop for years."
  },
  {
    "id": "the-streets-original-pirate-material",
    "title": "Original Pirate Material",
    "artist": "The Streets",
    "releaseDate": "2002-03-25",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Streets was Mike Skinner from Birmingham, who recorded much of Original Pirate Material in his bedroom, padding a wardrobe with mattresses as a vocal booth. Speaking rather than rapping in his English accent, he told stories about pubs, kebabs and nights out over UK garage beats."
  },
  {
    "id": "busdriver-temporary-forever",
    "title": "Temporary Forever",
    "artist": "Busdriver",
    "releaseDate": "2002",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Busdriver is a rapper from Los Angeles known for extremely fast, tongue-twisting rhymes and his roots in the Project Blowed open-mic scene. His father, Ralph Farquhar, wrote the screenplay for the film Krush Groove. Temporary Forever mixes jazz, comedy and social criticism in a style unlike any other rapper."
  },
  {
    "id": "nas-stillmatic",
    "title": "Stillmatic",
    "artist": "Nas",
    "releaseDate": "2001-12-18",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After years of critics saying he had never matched Illmatic, Nas came back with Stillmatic, whose title deliberately recalls his debut. It includes \"Ether,\" a furious answer to Jay-Z's diss track \"Takeover\" and one of the most famous moments of their feud. \"One Mic\" and \"Got Ur Self A...\" were also highlights."
  },
  {
    "id": "aesop-rock-labor-days",
    "title": "Labor Days",
    "artist": "Aesop Rock",
    "releaseDate": "2001-09-18",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Aesop Rock is known for an enormous vocabulary; a later study found he used more unique words than nearly any other rapper. Labor Days is a concept album about work and the grind of making a living, released on the indie label Definitive Jux. \"Daylight\" became an underground favorite."
  },
  {
    "id": "jay-z-the-blueprint",
    "title": "The Blueprint",
    "artist": "Jay-Z",
    "releaseDate": "2001-09-11",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jay-Z wrote The Blueprint in a couple of days and recorded it in about two weeks, with young producers Kanye West and Just Blaze building beats from old soul samples. \"Takeover\" fires at rivals Nas and Mobb Deep, part of a famous rap feud. The album was released on September 11, 2001, the day of the terrorist attacks, and still sold hundreds of thousands of copies in its first week."
  },
  {
    "id": "cannibal-ox-the-cold-vein",
    "title": "The Cold Vein",
    "artist": "Cannibal Ox",
    "releaseDate": "2001-05-15",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Cannibal Ox were Vast Aire and Vordul Mega from Harlem, and their only album of their early career was produced by El-P. The Cold Vein describes the city as a cold, dystopian place, with lines about Harlem streets mixed with fantasy imagery. It became a landmark of underground hip-hop."
  },
  {
    "id": "clouddead-clouddead",
    "title": "cLOUDDEAD",
    "artist": "cLOUDDEAD",
    "releaseDate": "2001",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "cLOUDDEAD were Doseone, Why? and Odd Nosdam, members of the experimental hip-hop label Anticon. Their debut collects a series of ten-inch records, with dreamy, foggy beats and surreal, mumbled raps. It blurred the lines between hip-hop, ambient music and indie rock, and became a cult classic."
  },
  {
    "id": "outkast-stankonia",
    "title": "Stankonia",
    "artist": "OutKast",
    "releaseDate": "2000-10-31",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Stankonia, named after the duo's studio in Atlanta, was a wild mix of funk, rock, gospel and drum and bass. \"B.O.B.,\" short for \"Bombs Over Baghdad,\" moved at a frantic pace. \"Ms. Jackson\" is André 3000's apology to the mother of his son, singer Erykah Badu, for the breakup, and it became a number one hit."
  },
  {
    "id": "quasimoto-the-unseen",
    "title": "The Unseen",
    "artist": "Quasimoto",
    "releaseDate": "2000-06-13",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Quasimoto is a character created by producer Madlib, who raps in a high, sped-up voice as Lord Quas, a yellow creature with a trunk-like snout. Madlib recorded his vocals slowly and then sped up the tape. The Unseen is full of dusty jazz samples, skits and humor, and it became a cult classic on Stones Throw Records."
  },
  {
    "id": "slum-village-fantastic-vol-2",
    "title": "Fantastic, Vol. 2",
    "artist": "Slum Village",
    "releaseDate": "2000-06-13",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Slum Village were a Detroit trio including producer J Dilla, whose loose, swinging drum programming changed hip-hop production. Fantastic, Vol. 2 was delayed for years before its official release, while bootlegs spread its reputation. D'Angelo and Busta Rhymes appear on it. J Dilla died in 2006 at 32."
  },
  {
    "id": "eminem-the-marshall-mathers-lp",
    "title": "The Marshall Mathers LP",
    "artist": "Eminem",
    "releaseDate": "2000-05-23",
    "genre": "Hip-Hop",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After his breakthrough as the cartoonish Slim Shady, Eminem used The Marshall Mathers LP to confront his sudden fame, the outrage his lyrics caused, and his troubled family life in Detroit. \"Stan,\" built on a sample of Dido's \"Thank You,\" tells the story of an obsessed fan through his letters, and the word \"stan\" entered the dictionary. Produced largely by Dr. Dre, it became one of the fastest-selling albums in history and also drew protests from LGBTQ and women's groups."
  },
  {
    "id": "deltron-3030-deltron-3030",
    "title": "Deltron 3030",
    "artist": "Deltron 3030",
    "releaseDate": "2000-05-23",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Deltron 3030 was a team-up of rapper Del the Funky Homosapien, producer Dan the Automator and turntablist Kid Koala. The album is a sci-fi story set in the year 3030, where Del plays a soldier rebelling against corporate world rulers. Its orchestral, cinematic beats made it a cult favorite. Del later rapped on Gorillaz's hit \"Clint Eastwood.\""
  },
  {
    "id": "jedi-mind-tricks-violent-by-design",
    "title": "Violent by Design",
    "artist": "Jedi Mind Tricks",
    "releaseDate": "2000-04-18",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jedi Mind Tricks were Philadelphia rapper Vinnie Paz and producer Stoupe the Enemy of Mankind. Violent by Design mixes dark, cinematic samples from film scores and flamenco with Paz's aggressive lyrics about religion and conspiracies. It became a cornerstone of underground hip-hop."
  },
  {
    "id": "common-like-water-for-chocolate",
    "title": "Like Water for Chocolate",
    "artist": "Common",
    "releaseDate": "2000-03-28",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Like Water for Chocolate grew out of the Soulquarians collective, with production by J Dilla and Questlove. Its title comes from the Mexican novel by Laura Esquivel. \"The Light,\" a love song built on a Bobby Caldwell sample, became Common's first big hit. The cover is a 1956 photo of a Black woman drinking from a \"colored only\" fountain."
  },
  {
    "id": "ghostface-killah-supreme-clientele",
    "title": "Supreme Clientele",
    "artist": "Ghostface Killah",
    "releaseDate": "2000-02-08",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ghostface Killah was a member of the Wu-Tang Clan known for vivid, abstract storytelling and emotional delivery. Supreme Clientele, produced largely by RZA, is full of strange, poetic lyrics that are hard to decode but full of feeling. It restored the Wu-Tang Clan's reputation after a run of weaker albums."
  },
  {
    "id": "binary-star-masters-of-the-universe",
    "title": "Masters of the Universe",
    "artist": "Binary Star",
    "releaseDate": "2000",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Binary Star were One Be Lo and Senim Silla from Pontiac, Michigan, who met while serving time in prison and formed the group there. Masters of the Universe was recorded for very little money and sold independently. Its positive, intricate lyrics made it an underground classic."
  },
  {
    "id": "dr-dre-2001",
    "title": "2001",
    "artist": "Dr. Dre",
    "releaseDate": "1999-11-16",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After leaving Death Row Records, Dr. Dre's new label Aftermath struggled, and critics said he had lost his touch. 2001 proved them wrong with a sleek, piano-heavy update of his West Coast sound. Jay-Z helped write \"Still D.R.E.,\" and Eminem, whom Dre had just signed, appears on \"Forgot About Dre.\" \"The Next Episode\" with Snoop Dogg became one of the era's biggest hits."
  },
  {
    "id": "mos-def-black-on-both-sides",
    "title": "Black on Both Sides",
    "artist": "Mos Def",
    "releaseDate": "1999-10-12",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mos Def was a rapper and actor from Brooklyn who had been a child actor on TV. Black on Both Sides, his first solo album, covers topics from water pollution to the music industry's history of exploiting Black artists, as in \"Rock N Roll.\" He played many of the instruments himself. He later changed his name to Yasiin Bey."
  },
  {
    "id": "eve-let-there-be-eve-ruff-ryders-first-lady",
    "title": "Let There Be Eve...Ruff Ryders' First Lady",
    "artist": "Eve",
    "releaseDate": "1999-09-14",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Eve grew up in Philadelphia and briefly signed with Dr. Dre's Aftermath before joining the Ruff Ryders crew with DMX. Her debut made her the third female rapper to top the Billboard 200. \"Love Is Blind,\" a song about a friend's abusive boyfriend, showed her storytelling skill."
  },
  {
    "id": "mf-doom-operation-doomsday",
    "title": "Operation: Doomsday",
    "artist": "MF DOOM",
    "releaseDate": "1999-04-20",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Daniel Dumile first rapped as Zev Love X in the group KMD, but in 1993 his brother and bandmate DJ Subroc was killed in an accident, and their label dropped them. After years away, he returned wearing a metal mask inspired by the Marvel villain Doctor Doom. His debut as MF DOOM is built from cartoon samples and old soul, with dense, playful rhymes."
  },
  {
    "id": "the-roots-things-fall-apart",
    "title": "Things Fall Apart",
    "artist": "The Roots",
    "releaseDate": "1999-02-23",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Roots were a Philadelphia hip-hop band who played live instruments rather than samples. Things Fall Apart takes its title from Chinua Achebe's novel about colonialism in Nigeria. \"You Got Me,\" with Erykah Badu and Eve, won a Grammy and became their biggest hit. The band later became the house band for Jimmy Fallon's late-night TV show."
  },
  {
    "id": "eminem-the-slim-shady-lp",
    "title": "The Slim Shady LP",
    "artist": "Eminem",
    "releaseDate": "1999-02-23",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Marshall Mathers grew up poor in Detroit, moving often and being bullied as a white kid in Black neighborhoods. Dr. Dre heard his demo and signed him. The Slim Shady LP introduced his violent, cartoonish alter ego Slim Shady, and \"My Name Is\" made him a star. Its shocking lyrics sparked outrage, and it won the Grammy for Best Rap Album."
  },
  {
    "id": "outkast-aquemini",
    "title": "Aquemini",
    "artist": "OutKast",
    "releaseDate": "1998-09-29",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "OutKast were André 3000 and Big Boi from Atlanta, and the title Aquemini combines their star signs, Aquarius and Gemini, to show how their opposite personalities fit together. The album mixes Southern funk, live instruments, harmonica and even a courtroom drama on \"Da Art of Storytellin'.\" Civil rights icon Rosa Parks sued the duo over the song named after her; the case was later settled. It proved that Southern rap could be as inventive as any."
  },
  {
    "id": "jay-z-vol-2-hard-knock-life",
    "title": "Vol. 2... Hard Knock Life",
    "artist": "Jay-Z",
    "releaseDate": "1998-09-29",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Vol. 2... Hard Knock Life made Jay-Z a pop star. Its title track samples \"It's the Hard-Knock Life\" from the musical Annie; producer Mark the 45 King built the beat, and Jay-Z had to write to the musical's rights holders, describing his own upbringing, to get permission. The album won the Grammy for Best Rap Album."
  },
  {
    "id": "black-star-mos-def-and-talib-kweli-are-black-star",
    "title": "Mos Def & Talib Kweli Are Black Star",
    "artist": "Black Star",
    "releaseDate": "1998-08-26",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Black Star was a partnership between Brooklyn rappers Mos Def and Talib Kweli, released on the independent label Rawkus. They rapped about Black culture, consciousness and respect at a time when much rap focused on money. \"Thieves in the Night\" takes its ideas from Toni Morrison's novel The Bluest Eye. The album became a touchstone of conscious hip-hop."
  },
  {
    "id": "gang-starr-moment-of-truth",
    "title": "Moment of Truth",
    "artist": "Gang Starr",
    "releaseDate": "1998-03-31",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Gang Starr were rapper Guru from Boston and producer DJ Premier from Houston, who met in New York. DJ Premier was famous for chopping samples and scratching hooks. Moment of Truth, recorded while Guru faced legal trouble, is about perseverance and integrity. Guru died of cancer in 2010."
  },
  {
    "id": "hieroglyphics-3rd-eye-vision",
    "title": "3rd Eye Vision",
    "artist": "Hieroglyphics",
    "releaseDate": "1998-02-17",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Hieroglyphics are an Oakland collective including Del the Funky Homosapien, Souls of Mischief and Casual. After several members were dropped by major labels, they started their own label and released 3rd Eye Vision independently. It became a landmark of independent hip-hop and the internet era of fan communities."
  },
  {
    "id": "company-flow-funcrusher-plus",
    "title": "Funcrusher Plus",
    "artist": "Company Flow",
    "releaseDate": "1997-07-22",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Company Flow were El-P, Bigg Jus and Mr. Len from New York, and their debut was one of the first major releases of the independent rap movement around Rawkus Records. Its dense rhymes and gritty, sci-fi-tinged beats rejected mainstream rap's glitz. El-P later co-founded Run the Jewels."
  },
  {
    "id": "missy-elliott-supa-dupa-fly",
    "title": "Supa Dupa Fly",
    "artist": "Missy Elliott",
    "releaseDate": "1997-07-15",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Missy Elliott grew up in Portsmouth, Virginia, and wrote songs for other artists with her childhood friend, producer Timbaland. Her debut, Supa Dupa Fly, mixes rap, R&B and futuristic beats. The video for \"The Rain (Supa Dupa Fly),\" in which she wore an inflated plastic suit, became iconic."
  },
  {
    "id": "wu-tang-clan-wu-tang-forever",
    "title": "Wu-Tang Forever",
    "artist": "Wu-Tang Clan",
    "releaseDate": "1997-06-03",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Wu-Tang Forever was a double album released after the group's members had each launched successful solo careers. It debuted at number one and includes \"Triumph,\" a nearly six-minute posse cut with no chorus. RZA produced most of it, adding strings and more polished sounds than on their debut."
  },
  {
    "id": "the-notorious-b-i-g-life-after-death",
    "title": "Life After Death",
    "artist": "The Notorious B.I.G.",
    "releaseDate": "1997-03-25",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Christopher Wallace was shot and killed in Los Angeles on March 9, 1997, just 16 days before Life After Death was released. The double album, with hits like \"Hypnotize\" and \"Mo Money Mo Problems,\" became a massive success. Its title and cover, showing him beside a hearse, made it feel eerily prophetic."
  },
  {
    "id": "lil-kim-hard-core",
    "title": "Hard Core",
    "artist": "Lil' Kim",
    "releaseDate": "1996-11-12",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Lil' Kim grew up in Brooklyn and was discovered by the Notorious B.I.G., who brought her into his group Junior M.A.F.I.A. Her solo debut, Hard Core, was explicit and confident, and its cover showed her in a bikini, shocking many. It changed how women in rap could present themselves."
  },
  {
    "id": "outkast-atliens",
    "title": "ATLiens",
    "artist": "OutKast",
    "releaseDate": "1996-08-27",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "On ATLiens, OutKast took on a spacey, alien persona, and André Benjamin had quit drinking and smoking and started dressing in eccentric outfits. The production is full of echoing, dub-influenced sounds. \"Elevators (Me & You)\" became a hit, and the album showed OutKast were growing more experimental."
  },
  {
    "id": "ugk-ridin-dirty",
    "title": "Ridin' Dirty",
    "artist": "UGK",
    "releaseDate": "1996-07-30",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "UGK were Pimp C and Bun B from Port Arthur, Texas. Ridin' Dirty is slow, soulful and bluesy, with live instruments, and it became a landmark of Southern rap despite little radio play. Pimp C was later imprisoned, and Bun B led a \"Free Pimp C\" campaign. Pimp C died in 2007."
  },
  {
    "id": "nas-it-was-written",
    "title": "It Was Written",
    "artist": "Nas",
    "releaseDate": "1996-07-02",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "For his second album, Nas moved toward a glossier sound with producers Trackmasters and adopted the mafioso persona Nas Escobar. \"If I Ruled the World (Imagine That),\" featuring Lauryn Hill, became his biggest hit to that point. Some fans missed Illmatic's rawness, but the album sold far more."
  },
  {
    "id": "jay-z-reasonable-doubt",
    "title": "Reasonable Doubt",
    "artist": "Jay-Z",
    "releaseDate": "1996-06-25",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Shawn Carter grew up in the Marcy Houses in Brooklyn and sold drugs before turning to rap full time. No label would sign him, so he co-founded Roc-A-Fella Records with Damon Dash and Kareem Burke. Reasonable Doubt is a smooth, detailed album about hustling, with guests including The Notorious B.I.G. on \"Brooklyn's Finest.\""
  },
  {
    "id": "2pac-all-eyez-on-me",
    "title": "All Eyez on Me",
    "artist": "2Pac",
    "releaseDate": "1996-02-13",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "In 1995, while 2Pac was in prison, Death Row Records boss Suge Knight posted his bail on the condition that he sign with the label. 2Pac recorded All Eyez on Me, hip-hop's first double album of original material, in a burst of creative energy just after his release. \"California Love,\" with Dr. Dre, became a West Coast anthem. Seven months after release, 2Pac was shot and killed in Las Vegas."
  },
  {
    "id": "fugees-the-score",
    "title": "The Score",
    "artist": "Fugees",
    "releaseDate": "1996-02-13",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Fugees were Lauryn Hill, Wyclef Jean and Pras Michel from New Jersey; Wyclef and Pras had Haitian roots. They recorded much of The Score in a basement studio belonging to Wyclef's uncle. Their cover of Roberta Flack's \"Killing Me Softly with His Song,\" sung by Hill, became a worldwide hit. The album blends hip-hop with soul and reggae, and became one of the best-selling rap albums ever."
  },
  {
    "id": "dr-octagon-dr-octagonecologyst",
    "title": "Dr. Octagonecologyst",
    "artist": "Dr. Octagon",
    "releaseDate": "1996",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Kool Keith, formerly of the Ultramagnetic MCs, created Dr. Octagon, a time-traveling alien gynecologist who performs strange operations. The album, produced by Dan the Automator with turntablist DJ Qbert, is surreal and funny, with sci-fi sound effects. It became a landmark of abstract, underground hip-hop."
  },
  {
    "id": "gza-liquid-swords",
    "title": "Liquid Swords",
    "artist": "GZA",
    "releaseDate": "1995-11-07",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "GZA, the oldest member of the Wu-Tang Clan, was known as \"the Genius\" for his precise, thoughtful rhymes. On Liquid Swords, producer RZA built dark, eerie beats and used dialogue from the samurai film Shogun Assassin. The cover, a comic-style drawing, shows a chess match. It is often ranked as the best Wu-Tang solo album."
  },
  {
    "id": "raekwon-only-built-4-cuban-linx",
    "title": "Only Built 4 Cuban Linx...",
    "artist": "Raekwon",
    "releaseDate": "1995-08-01",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Known as the \"Purple Tape\" because of its cassette's color, Raekwon's debut is a mafia movie in album form, with fellow Wu-Tang Clan member Ghostface Killah as his co-star. They tell stories of drug deals and street life using colorful slang. RZA produced it with cinematic soul samples. It helped create the luxurious mafioso rap style of the mid-1990s."
  },
  {
    "id": "three-6-mafia-mystic-stylez",
    "title": "Mystic Stylez",
    "artist": "Three 6 Mafia",
    "releaseDate": "1995-05-25",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Three 6 Mafia were a Memphis group led by DJ Paul and Juicy J. Mystic Stylez, their debut, uses horror movie sounds, slow menacing beats and dark imagery, and laid the foundations of what later became trap and phonk. Years later, the group won an Oscar for \"It's Hard out Here for a Pimp.\""
  },
  {
    "id": "mobb-deep-the-infamous",
    "title": "The Infamous",
    "artist": "Mobb Deep",
    "releaseDate": "1995-04-25",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mobb Deep were Prodigy and Havoc from Queensbridge, New York, and were still teenagers when they made The Infamous. Its bleak, cold beats and vivid stories of street life captured the danger of growing up in the projects. \"Shook Ones (Part II)\" became an East Coast classic and was later used in the film 8 Mile."
  },
  {
    "id": "big-l-lifestylez-ov-da-poor-and-dangerous",
    "title": "Lifestylez ov da Poor & Dangerous",
    "artist": "Big L",
    "releaseDate": "1995-03-28",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Big L was from Harlem and was known for dazzling punchlines and wordplay. His debut, released by Columbia, includes \"Put It On\" and \"Ebonics.\" The track \"Da Graveyard\" features a young Jay-Z, then barely known. Big L was shot and killed in Harlem in 1999 at 24, and his reputation grew afterward."
  },
  {
    "id": "2pac-me-against-the-world",
    "title": "Me Against the World",
    "artist": "2Pac",
    "releaseDate": "1995-03-14",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tupac Shakur released Me Against the World while he was in prison on a sexual abuse conviction, making him the first artist to have a number one album while incarcerated. It is one of his most reflective albums, including \"Dear Mama,\" a loving tribute to his mother, Afeni Shakur, a former Black Panther."
  },
  {
    "id": "dj-screw-3-n-the-mornin-part-two",
    "title": "3 'n the Mornin' (Part Two)",
    "artist": "DJ Screw",
    "releaseDate": "1995",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "DJ Screw was a Houston DJ who invented \"chopped and screwed,\" slowing down songs and repeating parts to create a heavy, dreamy effect. He sold his tapes from his home, and fans lined up for hours to buy them. 3 'n the Mornin' (Part Two) is one of his best-known tapes. He died in 2000, and his style influenced artists worldwide."
  },
  {
    "id": "the-notorious-b-i-g-ready-to-die",
    "title": "Ready to Die",
    "artist": "The Notorious B.I.G.",
    "releaseDate": "1994-09-13",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Christopher Wallace grew up in Brooklyn's Bedford-Stuyvesant and sold drugs as a teenager before rapping as the Notorious B.I.G. Ready to Die was the first big release on Sean Combs' Bad Boy Records. It moves from the party mood of \"Juicy,\" a tribute to the hip-hop he grew up on, to the dark \"Suicidal Thoughts.\" He was murdered in 1997, weeks before his second album came out."
  },
  {
    "id": "organized-konfusion-stress-the-extinction-agenda",
    "title": "Stress: The Extinction Agenda",
    "artist": "Organized Konfusion",
    "releaseDate": "1994-08-16",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Organized Konfusion were Pharoahe Monch and Prince Po from Queens. Stress: The Extinction Agenda is dark and complex, with rapid-fire rhymes about poverty and violence. It was praised by critics but sold poorly. Pharoahe Monch later had a hit with \"Simon Says.\""
  },
  {
    "id": "jeru-the-damaja-the-sun-rises-in-the-east",
    "title": "The Sun Rises in the East",
    "artist": "Jeru the Damaja",
    "releaseDate": "1994-05-24",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jeru the Damaja was a Brooklyn rapper and associate of Gang Starr. His debut, produced entirely by DJ Premier, is spare and dark, with \"Come Clean\" built on a sample of dripping water-like percussion. Jeru criticized materialism in rap on \"Da Bitchez\" and \"Ya Playin' Yaself.\""
  },
  {
    "id": "outkast-southernplayalisticadillacmuzik",
    "title": "Southernplayalisticadillacmuzik",
    "artist": "OutKast",
    "releaseDate": "1994-04-26",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "OutKast were André Benjamin and Antwan \"Big Boi\" Patton, high school friends from Atlanta. Their debut, produced by Organized Noize, was built on live instruments and Southern funk. At the 1995 Source Awards, they were booed while winning Best New Artist, and André replied, \"The South got something to say.\""
  },
  {
    "id": "nas-illmatic",
    "title": "Illmatic",
    "artist": "Nas",
    "releaseDate": "1994-04-19",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Nas was 20 years old and from New York's Queensbridge housing projects when he released Illmatic. Its producers were among the best in hip-hop, including DJ Premier, Pete Rock, Q-Tip and Large Professor. The lyrics paint a vivid picture of life in the projects, and the cover shows a photo of Nas as a child over the neighborhood. It sold slowly at first but is now often called one of the greatest hip-hop albums ever."
  },
  {
    "id": "snoop-doggy-dogg-doggystyle",
    "title": "Doggystyle",
    "artist": "Snoop Doggy Dogg",
    "releaseDate": "1993-11-23",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Snoop Dogg grew up in Long Beach, California, and became famous with his laid-back drawl on Dr. Dre's The Chronic. Doggystyle, produced by Dre, was the first debut album to enter the Billboard 200 at number one. During its release, Snoop was facing a murder charge, of which he was later acquitted."
  },
  {
    "id": "wu-tang-clan-enter-the-wu-tang-36-chambers",
    "title": "Enter the Wu-Tang (36 Chambers)",
    "artist": "Wu-Tang Clan",
    "releaseDate": "1993-11-09",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Wu-Tang Clan were nine rappers from Staten Island, New York, led by producer RZA. Their debut is gritty and raw, filled with samples from kung fu films they loved. RZA negotiated an unusual deal that let each member sign solo contracts with other labels, which helped build a Wu-Tang empire. Songs like \"C.R.E.A.M.\" told hard truths about poverty and money."
  },
  {
    "id": "a-tribe-called-quest-midnight-marauders",
    "title": "Midnight Marauders",
    "artist": "A Tribe Called Quest",
    "releaseDate": "1993-11-09",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Midnight Marauders is the third album by A Tribe Called Quest. Its cover features portraits of dozens of hip-hop figures, including the Beastie Boys, Busta Rhymes and the Notorious B.I.G. Between songs, a robotic tour guide voice offers facts. \"Electric Relaxation\" and \"Award Tour\" are among the group's best-loved songs."
  },
  {
    "id": "salt-n-pepa-very-necessary",
    "title": "Very Necessary",
    "artist": "Salt-N-Pepa",
    "releaseDate": "1993-10-12",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Salt-N-Pepa were Cheryl James and Sandra Denton from Queens, with DJ Spinderella. Very Necessary includes \"Shoop\" and \"Whatta Man,\" with En Vogue. It became one of the best-selling albums by a female rap group, and \"None of Your Business\" won a Grammy."
  },
  {
    "id": "souls-of-mischief-93-til-infinity",
    "title": "93 'til Infinity",
    "artist": "Souls of Mischief",
    "releaseDate": "1993-09-28",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Souls of Mischief were four teenagers from Oakland and part of the Hieroglyphics crew. Their debut album shows off complex, playful rhymes over jazzy beats. The title track, with its laid-back groove, became a classic and is often called one of the best rap songs of the 1990s."
  },
  {
    "id": "digable-planets-reachin-a-new-refutation-of-time-and-space",
    "title": "Reachin' (A New Refutation of Time and Space)",
    "artist": "Digable Planets",
    "releaseDate": "1993-02-09",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Digable Planets were a trio from Brooklyn, Philadelphia and Seattle who gave themselves insect nicknames, inspired by the writings of Jean-Paul Sartre and Franz Kafka. Their debut blends rap with cool jazz samples, and \"Rebirth of Slick (Cool Like Dat)\" became a hit and won a Grammy. Member Ishmael Butler later formed Shabazz Palaces."
  },
  {
    "id": "freestyle-fellowship-innercity-griots",
    "title": "Innercity Griots",
    "artist": "Freestyle Fellowship",
    "releaseDate": "1993",
    "genre": "Hip-Hop",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Freestyle Fellowship were a Los Angeles group who came out of the Good Life Cafe open-mic scene, known for jazz-inspired improvised rapping. Innercity Griots, their second album, uses live jazz instrumentation and complex rhythms. Though little known outside underground circles, it influenced many later rappers."
  },
  {
    "id": "dr-dre-the-chronic",
    "title": "The Chronic",
    "artist": "Dr. Dre",
    "releaseDate": "1992-12-15",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After leaving N.W.A, Dr. Dre helped start Death Row Records with Suge Knight. On The Chronic he invented G-funk, a laid-back sound built on slowed-down Parliament-Funkadelic samples and whining synthesizers. The album introduced young Long Beach rapper Snoop Dogg, who appears all over it, including on \"Nuthin' but a 'G' Thang.\" For decades the album was missing from streaming services, until it arrived in 2022."
  },
  {
    "id": "the-pharcyde-bizarre-ride-ii-the-pharcyde",
    "title": "Bizarre Ride II the Pharcyde",
    "artist": "The Pharcyde",
    "releaseDate": "1992-11-24",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Pharcyde were four dancers and rappers from South Central Los Angeles who rejected the gangsta rap that dominated their city at the time. Bizarre Ride II the Pharcyde is goofy, self-mocking and full of stories about embarrassing moments with girls. \"Passin' Me By,\" about unrequited crushes, became a hit."
  },
  {
    "id": "pete-rock-and-cl-smooth-mecca-and-the-soul-brother",
    "title": "Mecca and the Soul Brother",
    "artist": "Pete Rock & CL Smooth",
    "releaseDate": "1992-06-09",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pete Rock is a producer known for layering jazz and soul samples with heavy drums. Mecca and the Soul Brother includes \"They Reminisce Over You (T.R.O.Y.),\" a tribute to their friend Trouble T Roy, a dancer for Heavy D who died in an accident. Its horn intro is one of the most famous sounds in hip-hop."
  },
  {
    "id": "del-the-funky-homosapien-i-wish-my-brother-george-was-here",
    "title": "I Wish My Brother George Was Here",
    "artist": "Del the Funky Homosapien",
    "releaseDate": "1991-10-22",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Del the Funky Homosapien is the cousin of Ice Cube, who helped produce his debut. Its title refers to George Clinton, whose P-Funk sound influences the album. \"Mistadobalina\" became a hit. Del later voiced 2-D's raps on Gorillaz's \"Clint Eastwood\" and co-founded Hieroglyphics."
  },
  {
    "id": "a-tribe-called-quest-the-low-end-theory",
    "title": "The Low End Theory",
    "artist": "A Tribe Called Quest",
    "releaseDate": "1991-09-24",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "A Tribe Called Quest came from Queens, and on The Low End Theory they fused hip-hop with jazz, focusing on deep bass lines. Jazz legend Ron Carter played bass on one track. Q-Tip and Phife Dawg traded verses with an easy chemistry. The album's warm, minimal sound inspired generations of rappers and producers."
  },
  {
    "id": "main-source-breaking-atoms",
    "title": "Breaking Atoms",
    "artist": "Main Source",
    "releaseDate": "1991-07-23",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Main Source were Queens producer Large Professor and two Toronto DJs, brothers Sir Scratch and K-Cut. Breaking Atoms includes \"Looking at the Front Door\" and \"Live at the Barbeque,\" which features the first appearance on record of a teenage Nas. Large Professor later produced parts of Illmatic."
  },
  {
    "id": "geto-boys-we-can-t-be-stopped",
    "title": "We Can't Be Stopped",
    "artist": "Geto Boys",
    "releaseDate": "1991-07-09",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Geto Boys were from Houston's Fifth Ward and helped bring Southern rap to national attention. \"Mind Playing Tricks on Me\" is a haunting song about paranoia and guilt. The album's cover shows member Bushwick Bill on a hospital gurney after he lost his eye in a shooting."
  },
  {
    "id": "ice-cube-amerikkka-s-most-wanted",
    "title": "AmeriKKKa's Most Wanted",
    "artist": "Ice Cube",
    "releaseDate": "1990-05-16",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ice Cube left N.W.A over a royalty dispute and traveled to New York to record his solo debut with Public Enemy's production team, the Bomb Squad. AmeriKKKa's Most Wanted combines West Coast storytelling with East Coast noise. Its angry songs about police and racism made it a landmark of political rap."
  },
  {
    "id": "a-tribe-called-quest-people-s-instinctive-travels-and-the-paths-of-rhythm",
    "title": "People's Instinctive Travels and the Paths of Rhythm",
    "artist": "A Tribe Called Quest",
    "releaseDate": "1990-04-10",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "A Tribe Called Quest came from Queens and belonged to the Native Tongues collective with De La Soul and the Jungle Brothers. Their debut is playful and jazzy, with songs about a lost wallet and a trip to Paris. \"Can I Kick It?\" samples Lou Reed's \"Walk on the Wild Side.\""
  },
  {
    "id": "public-enemy-fear-of-a-black-planet",
    "title": "Fear of a Black Planet",
    "artist": "Public Enemy",
    "releaseDate": "1990-04-10",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Fear of a Black Planet was made with the Bomb Squad, whose production layered dozens of samples into dense, chaotic noise. It includes \"Fight the Power,\" written for Spike Lee's film Do the Right Thing, and \"911 Is a Joke,\" about slow emergency responses in Black neighborhoods. In 2004, it was added to the Library of Congress's National Recording Registry."
  },
  {
    "id": "queen-latifah-all-hail-the-queen",
    "title": "All Hail the Queen",
    "artist": "Queen Latifah",
    "releaseDate": "1989-11-28",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Queen Latifah, born Dana Owens in Newark, New Jersey, was one of hip-hop's first major female stars. Her debut, made with the Native Tongues crew, includes \"Ladies First,\" a feminist anthem featuring Monie Love. She later became a successful actor, winning acclaim for Chicago."
  },
  {
    "id": "beastie-boys-paul-s-boutique",
    "title": "Paul's Boutique",
    "artist": "Beastie Boys",
    "releaseDate": "1989-07-25",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "After leaving Def Jam, the Beastie Boys moved to Los Angeles and worked with the Dust Brothers, who built dense collages from hundreds of samples. Paul's Boutique sold poorly at first after the success of Licensed to Ill, but it is now considered a landmark of sampling, made before sample clearance became costly."
  },
  {
    "id": "kool-g-rap-and-dj-polo-road-to-the-riches",
    "title": "Road to the Riches",
    "artist": "Kool G Rap & DJ Polo",
    "releaseDate": "1989-03-14",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Kool G Rap grew up in Corona, Queens, and was a member of the Juice Crew. Road to the Riches, produced by Marley Marl, is full of dense, multisyllabic rhymes and gritty crime stories. He is often called a forefather of mafioso rap and influenced Nas, Biggie and Eminem."
  },
  {
    "id": "de-la-soul-3-feet-high-and-rising",
    "title": "3 Feet High and Rising",
    "artist": "De La Soul",
    "releaseDate": "1989-03-03",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "De La Soul were three friends from Long Island who rejected gangsta rap's toughness for humor, peace signs and flowers. Producer Prince Paul built the album from a huge range of samples, from Johnny Cash to French lessons. A lawsuit by the Turtles over one sample changed how hip-hop handled sample clearance. Problems with sample rights kept their music off streaming services until 2023."
  },
  {
    "id": "n-w-a-straight-outta-compton",
    "title": "Straight Outta Compton",
    "artist": "N.W.A",
    "releaseDate": "1989-01-25",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "N.W.A came from Compton, California, and Straight Outta Compton put West Coast gangsta rap on the map. Eazy-E helped fund their label, Ruthless Records, and Dr. Dre produced. \"F*** tha Police,\" a protest against police brutality and racial profiling, led the FBI to send a warning letter to the label. The controversy only made them more famous."
  },
  {
    "id": "public-enemy-it-takes-a-nation-of-millions-to-hold-us-back",
    "title": "It Takes a Nation of Millions to Hold Us Back",
    "artist": "Public Enemy",
    "releaseDate": "1988-06-28",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Public Enemy, led by Chuck D, wanted to be the voice of Black America. Their production team, the Bomb Squad, built dense, chaotic beats from dozens of samples, sirens and noise. Songs like \"Don't Believe the Hype\" and \"Black Steel in the Hour of Chaos\" tackle the media, racism and prisons. The album is often called the greatest political hip-hop record ever made."
  },
  {
    "id": "mc-lyte-lyte-as-a-rock",
    "title": "Lyte as a Rock",
    "artist": "MC Lyte",
    "releaseDate": "1988",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "MC Lyte grew up in Brooklyn, and her debut made her the first female solo rapper to release a full-length album. Its song \"I Cram to Understand U (Sam)\" tells of a boyfriend lost to crack addiction. Her tough, clear delivery influenced many female rappers."
  },
  {
    "id": "ultramagnetic-mcs-critical-beatdown",
    "title": "Critical Beatdown",
    "artist": "Ultramagnetic MCs",
    "releaseDate": "1988",
    "genre": "Hip-Hop",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Ultramagnetic MCs were a Bronx group led by Kool Keith, whose bizarre, abstract rhymes were far ahead of their time. Ced-Gee's production on Critical Beatdown used the E-mu SP-1200 sampler in pioneering ways. Kool Keith later created alter egos like Dr. Octagon."
  },
  {
    "id": "eric-b-and-rakim-paid-in-full",
    "title": "Paid in Full",
    "artist": "Eric B. & Rakim",
    "releaseDate": "1987-07-07",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "DJ Eric B. and rapper Rakim came from Long Island, New York. Rakim's calm, complex rhymes, packed with internal rhymes and long sentences, changed how rappers wrote. He drew on the teachings of the Five Percent Nation. A remix of the title track by the British duo Coldcut became an international club hit. Many rappers consider Rakim one of the greatest lyricists ever."
  },
  {
    "id": "boogie-down-productions-criminal-minded",
    "title": "Criminal Minded",
    "artist": "Boogie Down Productions",
    "releaseDate": "1987-03-03",
    "genre": "Hip-Hop",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Boogie Down Productions were KRS-One and DJ Scott La Rock from the Bronx, who met at a homeless shelter where Scott worked. Criminal Minded includes \"South Bronx,\" part of a famous feud with the Juice Crew over where hip-hop began. Scott La Rock was shot and killed months after its release, at 25."
  },
  {
    "id": "beastie-boys-licensed-to-ill",
    "title": "Licensed to Ill",
    "artist": "Beastie Boys",
    "releaseDate": "1986-11-15",
    "genre": "Hip-Hop",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Beastie Boys started as a hardcore punk band in New York before turning to rap. Licensed to Ill, produced by Rick Rubin, mixed hip-hop with heavy metal guitars and became the first rap album to reach number one on the Billboard 200. \"(You Gotta) Fight for Your Right (To Party!)\" was meant as a parody of party anthems."
  },
  {
    "id": "run-dmc-raising-hell",
    "title": "Raising Hell",
    "artist": "Run-DMC",
    "releaseDate": "1986-05-15",
    "genre": "Hip-Hop",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Run-DMC were from Hollis, Queens, and wore Adidas sneakers without laces, leading to one of the first endorsement deals for a rap group. Raising Hell includes their version of Aerosmith's \"Walk This Way,\" recorded with Steven Tyler and Joe Perry, which brought rap to rock radio and MTV. It was the first rap album to go multi-platinum."
  },
  {
    "id": "ravyn-lenae-bird-s-eye",
    "title": "Bird's Eye",
    "artist": "Ravyn Lenae",
    "releaseDate": "2024-08-09",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ravyn Lenae is a Chicago singer who signed her first record deal at 15 and became part of the Zero Fatigue collective with Smino and Monte Booker. Bird's Eye, her second album, is warm and genre-blending. Its song \"Love Me Not\" became a slow-burning viral hit and her biggest song."
  },
  {
    "id": "tyla-tyla",
    "title": "Tyla",
    "artist": "Tyla",
    "releaseDate": "2024-03-22",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tyla grew up in Johannesburg, South Africa, and mixes amapiano, a South African house style, with pop and R&B. Her song \"Water\" went viral thanks to a dance challenge, and won the first Grammy for Best African Music Performance. Her debut album made her one of the biggest African pop stars in the world."
  },
  {
    "id": "victoria-monet-jaguar-ii",
    "title": "Jaguar II",
    "artist": "Victoria Monét",
    "releaseDate": "2023-08-25",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Victoria Monét spent years writing hits for other stars, including Ariana Grande's \"7 Rings,\" before her own career took off. Jaguar II blends 1970s soul, funk and modern R&B, and \"On My Mama\" became a hit with a joyful, retro video. She won the Grammy for Best New Artist in 2024, and her young daughter became the youngest Grammy nominee for her appearance on a song."
  },
  {
    "id": "gabriels-angels-and-queens",
    "title": "Angels & Queens",
    "artist": "Gabriels",
    "releaseDate": "2023-07-07",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Gabriels formed in Los Angeles around singer Jacob Lusk, who had competed on American Idol and sung backup for stars, with composer Ryan Hope and producer Ari Balouzian. Their music is dramatic gospel-infused soul with orchestral arrangements. Elton John became a vocal fan, and their performances drew comparisons to Nina Simone."
  },
  {
    "id": "sza-sos",
    "title": "SOS",
    "artist": "SZA",
    "releaseDate": "2022-12-09",
    "genre": "R&B / Soul",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Fans waited more than five years for SZA's second album. SOS jumps between R&B, pop punk, rap and folk, and its songs about heartbreak, jealousy and self-worth feel like diary entries. \"Kill Bill,\" a darkly funny revenge fantasy inspired by the Quentin Tarantino film, became her first solo number one. The cover recreates a famous photo of Princess Diana sitting alone on a yacht's diving board."
  },
  {
    "id": "steve-lacy-gemini-rights",
    "title": "Gemini Rights",
    "artist": "Steve Lacy",
    "releaseDate": "2022-07-15",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Steve Lacy first gained attention as a teenage guitarist in the band the Internet, making beats on his iPhone. Gemini Rights is a breakup album about a relationship ending, mixing soul, funk and indie rock. \"Bad Habit\" went viral on TikTok and became a number one hit, and the album won the Grammy for Best Progressive R&B Album."
  },
  {
    "id": "brent-faiyaz-wasteland",
    "title": "Wasteland",
    "artist": "Brent Faiyaz",
    "releaseDate": "2022-07-08",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Brent Faiyaz grew up in Columbia, Maryland, and built his career independently, refusing major-label deals. Wasteland is a dark concept album about fame, toxic relationships and their consequences, with skits that follow a woman's tragic story. It debuted at number two on the Billboard 200, a big success for an independent R&B artist."
  },
  {
    "id": "yaya-bey-remember-your-north-star",
    "title": "Remember Your North Star",
    "artist": "Yaya Bey",
    "releaseDate": "2022-06-24",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Yaya Bey is a singer from Queens, New York, and the daughter of rapper Grand Daddy I.U. Remember Your North Star is a short, sharp album about relationships and the experiences of Black women, mixing soul, reggae and jazz. Critics praised its honest, funny and poetic lyrics."
  },
  {
    "id": "giveon-give-or-take",
    "title": "Give or Take",
    "artist": "Giveon",
    "releaseDate": "2022-06-24",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Giveon is a singer from Long Beach, California, known for his deep baritone voice, rare in modern R&B. He first gained attention featuring on Drake's \"Chicago Freestyle.\" Give or Take, his debut album, is framed with recorded conversations with his mother."
  },
  {
    "id": "charles-stepney-step-on-step",
    "title": "Step on Step",
    "artist": "Charles Stepney",
    "releaseDate": "2022-03-18",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Charles Stepney was a Chicago arranger and producer who shaped the lush sound of Minnie Riperton, Rotary Connection and Earth, Wind & Fire. He died suddenly in 1976. Decades later, his daughters released Step on Step, a collection of home demos he recorded on drum machines and keyboards, revealing his private experiments."
  },
  {
    "id": "silk-sonic-an-evening-with-silk-sonic",
    "title": "An Evening with Silk Sonic",
    "artist": "Silk Sonic",
    "releaseDate": "2021-11-12",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Silk Sonic is a duo of Bruno Mars and Anderson .Paak, who became friends while touring together. Their album is a loving tribute to 1970s soul, with Philadelphia soul strings and smooth harmonies, and is hosted by funk legend Bootsy Collins. \"Leave the Door Open\" won four Grammys, including Record and Song of the Year."
  },
  {
    "id": "cleo-sol-mother",
    "title": "Mother",
    "artist": "Cleo Sol",
    "releaseDate": "2021-08-19",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Cleo Sol is a London singer and a member of SAULT. Mother is a gentle, warm soul album about becoming a mother and the love she wants to pass on to her child. Produced by Inflo, it was released quietly and found an audience through word of mouth."
  },
  {
    "id": "liv-e-couldn-t-wait-to-tell-you",
    "title": "Couldn't Wait to Tell You...",
    "artist": "Liv.e",
    "releaseDate": "2020-07-17",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Liv.e is a singer and producer from Dallas who moved to Los Angeles and joined Earl Sweatshirt's circle. Couldn't Wait to Tell You... is a dreamy, collage-like album blending R&B, jazz and lo-fi beats. Its unconventional song structures made it an underground favorite."
  },
  {
    "id": "sault-untitled-black-is",
    "title": "Untitled (Black Is)",
    "artist": "Sault",
    "releaseDate": "2020-06-19",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sault are an anonymous British collective linked to producer Inflo, who give no interviews and rarely reveal their members. Untitled (Black Is) was released on Juneteenth in 2020, amid the protests that followed the murder of George Floyd. Its mix of soul, funk and spoken word celebrates Black identity and resistance. It became one of the most praised albums of the year."
  },
  {
    "id": "the-weeknd-after-hours",
    "title": "After Hours",
    "artist": "The Weeknd",
    "releaseDate": "2020-03-20",
    "genre": "R&B / Soul",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After Hours follows a character The Weeknd played across its videos: a man in a red suit with a bloodied face, lost in a nightmarish Las Vegas after a breakup. Inspired by 1980s films and synth-pop, \"Blinding Lights\" became the biggest song in Billboard Hot 100 history at the time. The album was ignored by the Grammys, and The Weeknd boycotted the awards for years in protest. He headlined the Super Bowl halftime show in 2021."
  },
  {
    "id": "jhene-aiko-chilombo",
    "title": "Chilombo",
    "artist": "Jhené Aiko",
    "releaseDate": "2020-03-06",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jhené Aiko grew up in Los Angeles with a mix of African American, Japanese, Native American and Dominican heritage. Chilombo, her family name, was recorded in Hawaii and uses the sounds of crystal singing bowls. The album is about healing after her breakup with Big Sean, and it was nominated for Album of the Year at the Grammys."
  },
  {
    "id": "fka-twigs-magdalene",
    "title": "MAGDALENE",
    "artist": "FKA twigs",
    "releaseDate": "2019-11-08",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "FKA twigs grew up in Gloucestershire, England, and worked as a backup dancer before making music. Before MAGDALENE, she had surgery to remove tumors from her uterus and went through a painful public breakup. To rebuild her strength, she learned pole dancing, which features in her videos. The album uses Mary Magdalene as a symbol of misunderstood women."
  },
  {
    "id": "sudan-archives-athena",
    "title": "Athena",
    "artist": "Sudan Archives",
    "releaseDate": "2019-11-01",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sudan Archives is Brittney Parks, who grew up in Cincinnati and taught herself violin by ear as a child. Inspired by fiddle traditions from Sudan and West Africa, she loops her violin with beats and vocals. Athena, her debut album on Stones Throw Records, is a bold mix of R&B, folk and electronic music."
  },
  {
    "id": "summer-walker-over-it",
    "title": "Over It",
    "artist": "Summer Walker",
    "releaseDate": "2019-10-04",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Summer Walker grew up in Atlanta and learned guitar by watching YouTube videos. She has spoken openly about her social anxiety, which made touring and interviews hard. Over It, produced largely by London on da Track, is about the ups and downs of a relationship, and it broke streaming records for an R&B album by a woman."
  },
  {
    "id": "snoh-aalegra-ugh-those-feels-again",
    "title": "Ugh, Those Feels Again",
    "artist": "Snoh Aalegra",
    "releaseDate": "2019-08-16",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Snoh Aalegra was born in Sweden to Iranian parents and moved to Los Angeles. She was mentored by Prince, who invited her to his Paisley Park studios, and she signed to No I.D.'s label ARTium. Ugh, Those Feels Again is a lush album of slow soul, built around cinematic strings and her smoky voice."
  },
  {
    "id": "moonchild-little-ghost",
    "title": "Little Ghost",
    "artist": "Moonchild",
    "releaseDate": "2019-07-26",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Moonchild are a Los Angeles trio who met studying jazz at the University of Southern California. Amber Navran sings and plays saxophone, and the members all play horns. Little Ghost is a gentle, jazzy soul album, and their quiet sound earned praise from Stevie Wonder."
  },
  {
    "id": "black-pumas-black-pumas",
    "title": "Black Pumas",
    "artist": "Black Pumas",
    "releaseDate": "2019-06-21",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Black Pumas formed in Austin, Texas, when producer Adrian Quesada was looking for a singer and a friend recommended Eric Burton, who had been busking on the Santa Monica Pier. Their debut blends 1960s soul with psychedelic rock and hip-hop drums. \"Colors\" became their signature song and earned Grammy nominations."
  },
  {
    "id": "raveena-lucid",
    "title": "Lucid",
    "artist": "Raveena",
    "releaseDate": "2019-05-17",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Raveena Aurora is a Punjabi Sikh American singer from New York. Lucid, her debut album, is soft, dreamy R&B about healing from trauma and self-love, inspired by artists like Sade and Erykah Badu. She became a voice for South Asian representation in American pop music."
  },
  {
    "id": "lucky-daye-painted",
    "title": "Painted",
    "artist": "Lucky Daye",
    "releaseDate": "2019-05-17",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Lucky Daye is a New Orleans singer who wrote songs for other artists before going solo. Painted, produced with D'Mile, combines classic soul with modern R&B, and \"Roll Some Mo\" became a favorite. The album was nominated for the Grammy for Best R&B Album."
  },
  {
    "id": "ari-lennox-shea-butter-baby",
    "title": "Shea Butter Baby",
    "artist": "Ari Lennox",
    "releaseDate": "2019-05-07",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ari Lennox is from Washington, D.C., and was the first female singer signed to J. Cole's Dreamville label. Shea Butter Baby is a warm, retro neo-soul album celebrating Black womanhood and everyday pleasures like bath time and good food. Its title track features J. Cole."
  },
  {
    "id": "solange-when-i-get-home",
    "title": "When I Get Home",
    "artist": "Solange",
    "releaseDate": "2019-03-01",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Solange Knowles grew up in Houston, and When I Get Home is a tribute to the city's Third Ward, its rodeo culture and its slowed-down chopped-and-screwed music. It is loose and dreamlike, with short songs flowing into each other. It was released with a film she directed, and guests include Gucci Mane, Playboi Carti and Tyler, the Creator."
  },
  {
    "id": "emily-king-scenery",
    "title": "Scenery",
    "artist": "Emily King",
    "releaseDate": "2019-01-25",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Emily King is a New York singer-songwriter, the daughter of jazz singers. Scenery is a warm, intimate album about relationships, the passage of time and her move to the countryside. It was praised for its live-band warmth and her rich, flexible voice."
  },
  {
    "id": "georgia-anne-muldrow-overload",
    "title": "Overload",
    "artist": "Georgia Anne Muldrow",
    "releaseDate": "2018-10-26",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Georgia Anne Muldrow is a Los Angeles singer, rapper and producer whose parents were jazz musicians. Overload, released on Brainfeeder, mixes soul, funk and hip-hop beats. She is known for her prolific output and Afrocentric spirituality."
  },
  {
    "id": "jorja-smith-lost-and-found",
    "title": "Lost & Found",
    "artist": "Jorja Smith",
    "releaseDate": "2018-06-08",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jorja Smith is from Walsall, England, and worked as a barista while recording. She appeared on Drake's More Life and the Black Panther soundtrack before releasing Lost & Found. Its songs about London life, love and racism earned her the Brit Award for Critics' Choice."
  },
  {
    "id": "kali-uchis-isolation",
    "title": "Isolation",
    "artist": "Kali Uchis",
    "releaseDate": "2018-04-06",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kali Uchis was born in Virginia and spent part of her childhood in Pereira, Colombia. Isolation mixes R&B, funk, bossa nova and reggaeton, with collaborators including Damon Albarn, Tyler, the Creator and Bootsy Collins. \"After the Storm\" and \"Dead to Me\" made her a star."
  },
  {
    "id": "h-e-r-h-e-r",
    "title": "H.E.R.",
    "artist": "H.E.R.",
    "releaseDate": "2017-10-20",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "H.E.R. is Gabi Wilson from Vallejo, California, who appeared on TV as a child singer. She chose to release music anonymously, hiding her face behind sunglasses so listeners would focus on the songs. H.E.R., a collection of her early EPs, won the Grammy for Best R&B Album, and she later won an Oscar for a song from Judas and the Black Messiah."
  },
  {
    "id": "jackie-shane-any-other-way",
    "title": "Any Other Way",
    "artist": "Jackie Shane",
    "releaseDate": "2017-10-20",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Jackie Shane was a Black transgender soul singer from Nashville who became a star in Toronto's clubs in the 1960s, performing in makeup and women's clothing. She left music in 1971 and vanished from public life. This collection of her singles and live recordings, released in 2017, was nominated for a Grammy, and she died in 2019."
  },
  {
    "id": "kelela-take-me-apart",
    "title": "Take Me Apart",
    "artist": "Kelela",
    "releaseDate": "2017-10-06",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Kelela grew up in the Washington, D.C., area, the daughter of Ethiopian immigrants, and sang in jazz and indie bands before turning to electronic R&B. Take Me Apart, released on Warp Records, mixes her airy vocals with futuristic club production. It is an album about breaking up and finding strength afterward."
  },
  {
    "id": "moses-sumney-aromanticism",
    "title": "Aromanticism",
    "artist": "Moses Sumney",
    "releaseDate": "2017-09-22",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Moses Sumney grew up in San Bernardino, California, and spent part of his childhood in Ghana. Aromanticism is an album about the absence of romantic love, sung in his soaring falsetto over spare, ghostly arrangements. It questions the idea that romance is necessary for a complete life."
  },
  {
    "id": "daniel-caesar-freudian",
    "title": "Freudian",
    "artist": "Daniel Caesar",
    "releaseDate": "2017-08-25",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Daniel Caesar grew up near Toronto in a strict Seventh-day Adventist family, and his father was a gospel singer. After leaving home at 17, he began writing songs that blend gospel harmonies with soft soul. His debut Freudian deals with love, faith and guilt. \"Best Part,\" a duet with H.E.R., won a Grammy and became a wedding favorite."
  },
  {
    "id": "sza-ctrl",
    "title": "Ctrl",
    "artist": "SZA",
    "releaseDate": "2017-06-09",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "SZA grew up in New Jersey and nearly quit music before releasing Ctrl, her debut album. It is about trying to stay in control of your life and love life in your twenties, and includes voice clips from her mother and grandmother. \"The Weekend\" is about sharing a man with other women, told with humor and honesty. Ctrl made her one of the most influential voices in modern R&B."
  },
  {
    "id": "khalid-american-teen",
    "title": "American Teen",
    "artist": "Khalid",
    "releaseDate": "2017-03-03",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Khalid grew up in a military family, moving between Germany, New York and El Paso, Texas, where he finished high school. He wrote American Teen at 18 about the excitement and anxiety of being young, and \"Location,\" a song about sharing locations on a phone, went viral. His relaxed, warm voice made him a star while still a teenager."
  },
  {
    "id": "sampha-process",
    "title": "Process",
    "artist": "Sampha",
    "releaseDate": "2017-02-03",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sampha Sisay grew up in south London, the youngest of five brothers, and worked with Drake, Solange and Kanye West. His father died when he was a child, and his mother died of cancer in 2015. Process is about grief and anxiety, and its song \"(No One Knows Me) Like the Piano\" is about the piano in his family home. It won the Mercury Prize."
  },
  {
    "id": "kehlani-sweetsexysavage",
    "title": "SweetSexySavage",
    "artist": "Kehlani",
    "releaseDate": "2017-01-27",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kehlani grew up in Oakland, raised by her aunt after her father died and her mother was imprisoned. She competed on America's Got Talent as a teenager with the group Poplyfe. SweetSexySavage, her debut album, mixes 1990s R&B with pop, and it was nominated for a Grammy."
  },
  {
    "id": "childish-gambino-awaken-my-love",
    "title": "\"Awaken, My Love!\"",
    "artist": "Childish Gambino",
    "releaseDate": "2016-12-02",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Childish Gambino is Donald Glover, a comedian, actor and writer who created the TV show Atlanta. \"Awaken, My Love!\" abandons rap for psychedelic funk inspired by Funkadelic and Prince. \"Redbone\" became a hit after appearing in the horror film Get Out, and it won a Grammy."
  },
  {
    "id": "the-weeknd-starboy",
    "title": "Starboy",
    "artist": "The Weeknd",
    "releaseDate": "2016-11-25",
    "genre": "R&B / Soul",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "To mark a new era, The Weeknd cut off his famous tangled hairstyle and, in the \"Starboy\" video, symbolically killed his old persona. He worked with French duo Daft Punk on the title track and the closing \"I Feel It Coming,\" which channels Michael Jackson. The album mixes dark R&B with bright pop and 1980s funk, and won the Grammy for Best Urban Contemporary Album."
  },
  {
    "id": "solange-a-seat-at-the-table",
    "title": "A Seat at the Table",
    "artist": "Solange",
    "releaseDate": "2016-09-30",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Solange, Beyoncé's younger sister, spent years writing A Seat at the Table, an album about Black identity, grief and self-care. Interludes feature her parents and rap mogul Master P talking about racism and independence. \"Cranes in the Sky,\" a song about the ways people try to escape sadness, was written years earlier. It was her first number one album."
  },
  {
    "id": "frank-ocean-blonde",
    "title": "Blonde",
    "artist": "Frank Ocean",
    "releaseDate": "2016-08-20",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After four years of silence, Frank Ocean released a visual album called Endless to finish his record label contract, then the next day released Blonde independently. The cover spells it \"blond\" while the album says \"Blonde,\" hinting at its play on identity. The songs are hazy and spare, drifting through memories of love and youth. It includes \"Nikes,\" \"Ivy\" and \"Pink + White,\" with Beyoncé on backing vocals."
  },
  {
    "id": "nao-for-all-we-know",
    "title": "For All We Know",
    "artist": "Nao",
    "releaseDate": "2016-07-29",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Nao is a singer from east London who studied vocal jazz and sang backup for artists before going solo. She described her music as \"wonky funk.\" For All We Know mixes electronic sounds with 1980s funk and R&B. She later collaborated with Disclosure and Mura Masa."
  },
  {
    "id": "michael-kiwanuka-love-and-hate",
    "title": "Love & Hate",
    "artist": "Michael Kiwanuka",
    "releaseDate": "2016-07-15",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Michael Kiwanuka grew up in North London, the son of Ugandan parents who had fled Idi Amin's regime. On his second album, produced with Danger Mouse and Inflo, he wrote about identity, self-doubt and racism, with long, cinematic songs. \"Cold Little Heart\" became the theme of the TV series Big Little Lies, and the album went to number one in the UK."
  },
  {
    "id": "jamila-woods-heavn",
    "title": "HEAVN",
    "artist": "Jamila Woods",
    "releaseDate": "2016-07-15",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Jamila Woods is a poet and singer from Chicago who taught creative writing to young people. HEAVN, her debut, mixes soul and hip-hop with lyrics about Black womanhood, Chicago and self-love. Its songs borrow from children's playground rhymes, and guests include Chance the Rapper and Noname."
  },
  {
    "id": "blood-orange-freetown-sound",
    "title": "Freetown Sound",
    "artist": "Blood Orange",
    "releaseDate": "2016-06-28",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Blood Orange is Devonté Hynes, who grew up in London to a Sierra Leonean father and a Guyanese mother and later moved to New York. Freetown Sound is named after the capital of Sierra Leone. Its songs about being Black, queer and an outsider are woven together with samples of speeches and poems. Hynes also wrote songs for Solange and Carly Rae Jepsen."
  },
  {
    "id": "beyonce-lemonade",
    "title": "Lemonade",
    "artist": "Beyoncé",
    "releaseDate": "2016-04-23",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lemonade premiered as an hour-long film on HBO. It tells a story of a woman discovering her husband's infidelity and moving through anger, grief and forgiveness, widely read as a portrait of Beyoncé's own marriage. It also celebrates Black women and Southern heritage, with poetry by Somali-British writer Warsan Shire. \"Formation,\" performed at the Super Bowl, became a statement of Black pride."
  },
  {
    "id": "durand-jones-and-the-indications-durand-jones-and-the-indications",
    "title": "Durand Jones & the Indications",
    "artist": "Durand Jones & the Indications",
    "releaseDate": "2016-03-04",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Durand Jones & the Indications formed when students at Indiana University in Bloomington bonded over their love of 1960s and 1970s soul. They recorded their debut cheaply in a basement. Its raw, sweet sound drew comparisons to Curtis Mayfield's records, and it was picked up by the label Colemine."
  },
  {
    "id": "rihanna-anti",
    "title": "Anti",
    "artist": "Rihanna",
    "releaseDate": "2016-01-28",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After years of fast-paced hit-making, Rihanna took her time with Anti, her first album on her own terms after signing a new deal with Roc Nation. It is moodier and more experimental, mixing R&B, dancehall and psychedelic soul, and even covers Tame Impala's \"New Person, Same Old Mistakes.\" \"Work,\" with Drake, uses Jamaican patois. It was her last studio album for many years as she focused on her Fenty beauty and fashion empire."
  },
  {
    "id": "anderson-paak-malibu",
    "title": "Malibu",
    "artist": "Anderson .Paak",
    "releaseDate": "2016-01-15",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Brandon Paak Anderson grew up in Oxnard, California, with a Korean mother and an African American father who went to prison when he was a child. Before fame, he was homeless for a time with his wife and son. On Malibu, he sings and drums over soul, funk and hip-hop. The album made him a star and earned a Grammy nomination for Best Urban Contemporary Album."
  },
  {
    "id": "bryson-tiller-t-r-a-p-s-o-u-l",
    "title": "T R A P S O U L",
    "artist": "Bryson Tiller",
    "releaseDate": "2015-10-02",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Bryson Tiller was working at Papa John's in Louisville, Kentucky, when his song \"Don't\" spread on SoundCloud. Its mix of trap beats and smooth R&B singing gave the album its name. T R A P S O U L helped define the sound of late-2010s R&B, though Tiller remained shy of the spotlight."
  },
  {
    "id": "the-weeknd-beauty-behind-the-madness",
    "title": "Beauty Behind the Madness",
    "artist": "The Weeknd",
    "releaseDate": "2015-08-28",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Abel Tesfaye began as an anonymous Toronto singer posting moody songs online. On Beauty Behind the Madness, he crossed into mainstream pop, working with Swedish hitmaker Max Martin on \"Can't Feel My Face,\" a love song that is really about drugs. \"Earned It\" came from the film Fifty Shades of Grey, and \"The Hills\" kept his dark edge. It was his first number one album."
  },
  {
    "id": "leon-bridges-coming-home",
    "title": "Coming Home",
    "artist": "Leon Bridges",
    "releaseDate": "2015-06-23",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Leon Bridges was washing dishes in Fort Worth, Texas, when he began writing songs in the style of 1960s soul singers like Sam Cooke. His debut, Coming Home, was recorded with vintage gear and sounds like it could have been made 50 years earlier. \"River,\" a gospel-influenced song about redemption, became his most beloved track."
  },
  {
    "id": "hiatus-kaiyote-choose-your-weapon",
    "title": "Choose Your Weapon",
    "artist": "Hiatus Kaiyote",
    "releaseDate": "2015-05-01",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Hiatus Kaiyote are a Melbourne band led by Nai Palm, known for wildly complex, jazz-influenced soul. Choose Your Weapon is long and adventurous, with \"Breathing Underwater\" and \"Shaolin Monk Motherfunk.\" Their music has been sampled by Drake and many other rap artists."
  },
  {
    "id": "d-angelo-and-the-vanguard-black-messiah",
    "title": "Black Messiah",
    "artist": "D'Angelo and the Vanguard",
    "releaseDate": "2014-12-15",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Fourteen years after Voodoo, D'Angelo released Black Messiah suddenly, earlier than planned, in response to protests over the police killings of Michael Brown and Eric Garner. He said the title referred not to himself but to the idea that we can all be leaders. The songs blend funk, soul and political commentary, and it won the Grammy for Best R&B Album."
  },
  {
    "id": "tinashe-aquarius",
    "title": "Aquarius",
    "artist": "Tinashe",
    "releaseDate": "2014-10-07",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Tinashe was a child actor and member of the girl group the Stunners before releasing mixtapes she recorded in her bedroom. Aquarius, her major-label debut, includes \"2 On,\" with ScHoolboy Q, which became a hit. Her atmospheric, dancer's R&B earned her a devoted following."
  },
  {
    "id": "beyonce-beyonce",
    "title": "Beyoncé",
    "artist": "Beyoncé",
    "releaseDate": "2013-12-13",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Beyoncé released her fifth album at midnight with no announcement or promotion, a surprise that broke iTunes sales records and changed how stars release music. It was a visual album, with a music video for every song. The album explores marriage, motherhood, sexuality and feminism, sampling a speech by Nigerian writer Chimamanda Ngozi Adichie on \"***Flawless.\""
  },
  {
    "id": "miguel-kaleidoscope-dream",
    "title": "Kaleidoscope Dream",
    "artist": "Miguel",
    "releaseDate": "2012-09-25",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Miguel grew up in Los Angeles with a Mexican father and African American mother, and struggled for years to get his music released. Kaleidoscope Dream is a psychedelic, sensual R&B album influenced by Prince and Jimi Hendrix. \"Adorn\" won a Grammy and became one of the defining R&B songs of the 2010s."
  },
  {
    "id": "frank-ocean-channel-orange",
    "title": "channel ORANGE",
    "artist": "Frank Ocean",
    "releaseDate": "2012-07-10",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Days before channel ORANGE came out, Frank Ocean posted an open letter revealing that his first love had been a man, a groundbreaking moment in R&B and hip-hop. The album is full of stories about wealth, love and loneliness, including the ten-minute \"Pyramids,\" which jumps from ancient Egypt to a Las Vegas strip club. It won a Grammy and made Ocean one of the most respected songwriters of his time."
  },
  {
    "id": "bobby-womack-the-bravest-man-in-the-universe",
    "title": "The Bravest Man in the Universe",
    "artist": "Bobby Womack",
    "releaseDate": "2012-06-11",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Bobby Womack began singing gospel with his brothers in Cleveland and wrote \"It's All Over Now,\" a hit for the Rolling Stones. Decades later, after health problems and years away from recording, he made this comeback album produced by Damon Albarn and Richard Russell, with modern electronic sounds. He revealed soon after that he had early signs of Alzheimer's. He died in 2014."
  },
  {
    "id": "lee-fields-and-the-expressions-faithful-man",
    "title": "Faithful Man",
    "artist": "Lee Fields & the Expressions",
    "releaseDate": "2012-03-27",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Lee Fields began recording in the late 1960s and was nicknamed \"Little JB\" because his voice sounded like James Brown's. He spent years in obscurity before the 2000s soul revival brought him back. Faithful Man, with the Expressions, is classic deep soul about love and devotion."
  },
  {
    "id": "beyonce-4",
    "title": "4",
    "artist": "Beyoncé",
    "releaseDate": "2011-06-24",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Beyoncé made 4 after taking a break from music, and after firing her father, Mathew Knowles, as her manager. The album blends R&B with 1970s soul, Afrobeat and 1990s influences, including \"Love On Top\" and \"Run the World (Girls).\" It was less commercial than her earlier work, but critics praised its range."
  },
  {
    "id": "the-weeknd-house-of-balloons",
    "title": "House of Balloons",
    "artist": "The Weeknd",
    "releaseDate": "2011-03-21",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "When House of Balloons appeared online for free in 2011, nobody knew who the Weeknd was. Behind the name was Abel Tesfaye, a young Toronto singer who had dropped out of high school. The mixtape's dark, druggy R&B, sampling Siouxsie and the Banshees and Beach House, described empty parties and toxic relationships. Drake championed it, and the mystery helped make it a sensation."
  },
  {
    "id": "frank-ocean-nostalgia-ultra",
    "title": "Nostalgia, Ultra",
    "artist": "Frank Ocean",
    "releaseDate": "2011-02-16",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Frank Ocean was signed to Def Jam as a singer but felt ignored by the label, so he released Nostalgia, Ultra for free online. The mixtape reworks songs by Coldplay and the Eagles and samples MGMT, with lyrics about love, religion and youth. Its success made him a breakout star of the Odd Future collective and launched his solo career."
  },
  {
    "id": "charles-bradley-no-time-for-dreaming",
    "title": "No Time for Dreaming",
    "artist": "Charles Bradley",
    "releaseDate": "2011-01-25",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Charles Bradley spent years homeless and working odd jobs, and performed as a James Brown impersonator called Black Velvet. His brother was murdered, a loss he sang about. Daptone Records discovered him, and he released his debut album at 62. No Time for Dreaming is raw, emotional soul, and Bradley became known as \"the Screaming Eagle of Soul.\""
  },
  {
    "id": "raphael-saadiq-the-way-i-see-it",
    "title": "The Way I See It",
    "artist": "Raphael Saadiq",
    "releaseDate": "2008-09-16",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Raphael Saadiq was a member of the group Tony! Toni! Toné! and produced songs for D'Angelo and Solange. The Way I See It is a loving recreation of 1960s Motown and Stax soul, using vintage equipment and techniques. Stevie Wonder and Jay-Z appear on the album."
  },
  {
    "id": "erykah-badu-new-amerykah-part-one-4th-world-war",
    "title": "New Amerykah Part One (4th World War)",
    "artist": "Erykah Badu",
    "releaseDate": "2008-02-26",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Erykah Badu grew up in Dallas and became the face of neo-soul with Baduizm. New Amerykah Part One is a dark, political album about poverty, drugs, religion and racism, made largely on her laptop with producers including Madlib and Sa-Ra. Its crowded cover art was drawn by the artist Emek."
  },
  {
    "id": "sharon-jones-and-the-dap-kings-100-days-100-nights",
    "title": "100 Days, 100 Nights",
    "artist": "Sharon Jones & The Dap-Kings",
    "releaseDate": "2007-10-02",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sharon Jones worked as a corrections officer at New York's Rikers Island and as an armored car guard while trying to make it as a singer, after being told she was too short, too Black, too fat and too old. With the Dap-Kings, Daptone Records' house band, she made old-school soul that sounded like the 1960s. Their band also backed Amy Winehouse on Back to Black."
  },
  {
    "id": "amy-winehouse-back-to-black",
    "title": "Back to Black",
    "artist": "Amy Winehouse",
    "releaseDate": "2006-10-27",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Back to Black was written after Amy Winehouse's turbulent breakup with Blake Fielder-Civil, whom she later married. Producers Mark Ronson and Salaam Remi gave it the sound of 1960s girl groups, with the Dap-Kings band. \"Rehab\" was based on her refusal to go to rehab when her management asked. It won five Grammys. Winehouse died of alcohol poisoning in 2011 at age 27."
  },
  {
    "id": "beyonce-b-day",
    "title": "B'Day",
    "artist": "Beyoncé",
    "releaseDate": "2006-09-04",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Beyoncé recorded B'Day in about two weeks after filming the musical Dreamgirls, working with several producers at once. It was released on her 25th birthday. \"Irreplaceable,\" a calm kiss-off to a cheating partner, spent ten weeks at number one, and \"Déjà Vu\" featured Jay-Z."
  },
  {
    "id": "ne-yo-in-my-own-words",
    "title": "In My Own Words",
    "artist": "Ne-Yo",
    "releaseDate": "2006-02-28",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ne-Yo was a songwriter before becoming a singer, writing Mario's hit \"Let Me Love You.\" His debut, In My Own Words, includes \"So Sick,\" about not being able to escape love songs on the radio after a breakup. His smooth style and songwriting earned comparisons to Michael Jackson, and he later wrote \"Irreplaceable\" for Beyoncé."
  },
  {
    "id": "darondo-let-my-people-go",
    "title": "Let My People Go",
    "artist": "Darondo",
    "releaseDate": "2006",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Darondo was a soul singer from the San Francisco Bay Area who released a few singles in the early 1970s and became a local legend for his flashy style. He left music and later worked as a physical therapist. In 2006, Ubiquity Records released this collection of his recordings, and his song \"Didn't I\" was later featured in Breaking Bad."
  },
  {
    "id": "chris-brown-chris-brown",
    "title": "Chris Brown",
    "artist": "Chris Brown",
    "releaseDate": "2005-11-29",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Chris Brown grew up in Tappahannock, Virginia, and was signed at 15. His debut includes \"Run It!,\" which made him the first male artist since Diddy to top the Hot 100 with a debut single. His dance moves drew comparisons to Michael Jackson. In 2009 he was convicted of assaulting Rihanna, which overshadowed his career."
  },
  {
    "id": "mariah-carey-the-emancipation-of-mimi",
    "title": "The Emancipation of Mimi",
    "artist": "Mariah Carey",
    "releaseDate": "2005-04-12",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After the failure of the film Glitter and a public breakdown, Mariah Carey made a huge comeback with The Emancipation of Mimi. \"Mimi\" is a nickname used by those close to her. \"We Belong Together\" became the biggest song of 2005, and the album won three Grammys."
  },
  {
    "id": "nicole-willis-and-the-soul-investigators-keep-reachin-up",
    "title": "Keep Reachin' Up",
    "artist": "Nicole Willis & The Soul Investigators",
    "releaseDate": "2005",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Nicole Willis is an American singer from Brooklyn who moved to Finland, where she teamed up with the Soul Investigators, a Helsinki band that recreated 1960s soul. Keep Reachin' Up, with \"If This Ain't Love,\" sounds like a lost Northern soul record. It became a favorite of DJs in Europe and the US."
  },
  {
    "id": "john-legend-get-lifted",
    "title": "Get Lifted",
    "artist": "John Legend",
    "releaseDate": "2004-12-28",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "John Legend grew up in Springfield, Ohio, singing in church, and played piano on Lauryn Hill's \"Everything Is Everything\" while still a student. He worked with Kanye West, who signed him to his label. Get Lifted blends classic soul with hip-hop beats, and \"Ordinary People\" became a hit. It won the Grammy for Best R&B Album."
  },
  {
    "id": "usher-confessions",
    "title": "Confessions",
    "artist": "Usher",
    "releaseDate": "2004-03-23",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Confessions came out as Usher's relationship with Chilli of TLC was ending, and many fans read its songs about cheating as autobiography. Producer Jermaine Dupri later said some of the story came from his own life. \"Yeah!,\" with Lil Jon and Ludacris, mixed crunk with R&B and spent 12 weeks at number one. Confessions became one of the best-selling R&B albums ever."
  },
  {
    "id": "alicia-keys-the-diary-of-alicia-keys",
    "title": "The Diary of Alicia Keys",
    "artist": "Alicia Keys",
    "releaseDate": "2003-12-02",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Alicia Keys grew up in Hell's Kitchen, New York, and studied classical piano. Her second album includes \"If I Ain't Got You,\" inspired by the death of Aaliyah and the September 11 attacks, and \"You Don't Know My Name.\" It won four Grammys."
  },
  {
    "id": "erykah-badu-worldwide-underground",
    "title": "Worldwide Underground",
    "artist": "Erykah Badu",
    "releaseDate": "2003-09-16",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Worldwide Underground is a loose, jam-like album that Erykah Badu called an EP even though it runs about 50 minutes. It includes \"Love of My Life Worldwide,\" with Queen Latifah, Angie Stone and Bahamadia, and \"Danger.\" It celebrates the underground spirit of neo-soul."
  },
  {
    "id": "beyonce-dangerously-in-love",
    "title": "Dangerously in Love",
    "artist": "Beyoncé",
    "releaseDate": "2003-06-23",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Beyoncé's first solo album came while Destiny's Child was on a break. \"Crazy in Love,\" featuring Jay-Z, is built on a horn sample from the Chi-Lites, and became one of the defining songs of the decade. The album also includes \"Baby Boy\" and \"Naughty Girl,\" and won five Grammys, proving she was a superstar on her own."
  },
  {
    "id": "brandy-full-moon",
    "title": "Full Moon",
    "artist": "Brandy",
    "releaseDate": "2002-02-25",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Brandy became famous as a teenager with her sitcom Moesha and her duet with Monica, \"The Boy Is Mine.\" Full Moon, made mostly with producer Rodney Jerkins, is a sleek, futuristic R&B album, and she revealed her pregnancy around its release. Its vocal layering influenced many later singers."
  },
  {
    "id": "usher-8701",
    "title": "8701",
    "artist": "Usher",
    "releaseDate": "2001-08-07",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "8701, Usher's third album, includes \"U Remind Me\" and \"U Got It Bad.\" Its title comes from its planned release date, August 7, 2001. It established him as an adult star, and \"U Don't Have to Call\" won a Grammy."
  },
  {
    "id": "bilal-1st-born-second",
    "title": "1st Born Second",
    "artist": "Bilal",
    "releaseDate": "2001-07-24",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Bilal Oliver grew up in Philadelphia and studied jazz at the New School in New York. 1st Born Second, his debut, features production from Dr. Dre and J Dilla, and showcases his wide vocal range. He became a key figure in neo-soul, though his label shelved his second album, which then leaked online."
  },
  {
    "id": "aaliyah-aaliyah",
    "title": "Aaliyah",
    "artist": "Aaliyah",
    "releaseDate": "2001-07-17",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Aaliyah's third album was made with Timbaland and others and showed her growing artistry, with \"Rock the Boat\" and \"We Need a Resolution.\" A month after its release, she died in a plane crash in the Bahamas after filming the video for \"Rock the Boat.\" She was 22."
  },
  {
    "id": "alicia-keys-songs-in-a-minor",
    "title": "Songs in A Minor",
    "artist": "Alicia Keys",
    "releaseDate": "2001-06-05",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Alicia Keys grew up in New York's Hell's Kitchen, trained as a classical pianist and was signed as a teenager. When her first label shelved her album, music executive Clive Davis brought her to his new label, J Records. Songs in A Minor mixes classical piano, soul and hip-hop. \"Fallin'\" became a number one hit, and the album won five Grammys."
  },
  {
    "id": "india-arie-acoustic-soul",
    "title": "Acoustic Soul",
    "artist": "India.Arie",
    "releaseDate": "2001-03-27",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "India.Arie grew up in Denver and Atlanta and played acoustic guitar, unusual for R&B at the time. Acoustic Soul includes \"Video,\" a song about self-acceptance and rejecting beauty standards. She was nominated for seven Grammys, including Album of the Year."
  },
  {
    "id": "erykah-badu-mama-s-gun",
    "title": "Mama's Gun",
    "artist": "Erykah Badu",
    "releaseDate": "2000-11-21",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mama's Gun is warmer and more personal than Erykah Badu's debut. \"Bag Lady\" urges women to let go of emotional baggage. The closing \"Green Eyes\" is a ten-minute suite about jealousy and heartbreak, written after her breakup with André 3000 of OutKast. Musicians from the Soulquarians collective, including Questlove, played on it."
  },
  {
    "id": "musiq-soulchild-aijuswanaseing",
    "title": "Aijuswanaseing",
    "artist": "Musiq Soulchild",
    "releaseDate": "2000-11-14",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Musiq Soulchild is from Philadelphia and performed at local open-mic nights before signing to Def Jam. His debut, whose title is a phonetic spelling of \"I just want to sing,\" includes \"Just Friends (Sunny)\" and \"Love.\" It was part of the neo-soul wave of the early 2000s."
  },
  {
    "id": "jill-scott-who-is-jill-scott-words-and-sounds-vol-1",
    "title": "Who Is Jill Scott? Words and Sounds Vol. 1",
    "artist": "Jill Scott",
    "releaseDate": "2000-07-18",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jill Scott grew up in North Philadelphia and was a poet and teacher before singing. She co-wrote the Roots' \"You Got Me\" with Erykah Badu. Her debut mixes neo-soul with spoken-word poetry, and \"A Long Walk\" and \"Gettin' In the Way\" became hits. She later acted in films and on TV."
  },
  {
    "id": "amel-larrieux-infinite-possibilities",
    "title": "Infinite Possibilities",
    "artist": "Amel Larrieux",
    "releaseDate": "2000-02-01",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Amel Larrieux was the singer of the duo Groove Theory before going solo. Infinite Possibilities, her first solo album, is a gentle, jazz-influenced neo-soul record with delicate vocals. She later started her own label with her husband and continued releasing music independently."
  },
  {
    "id": "d-angelo-voodoo",
    "title": "Voodoo",
    "artist": "D'Angelo",
    "releaseDate": "2000-01-25",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "D'Angelo recorded Voodoo over several years in long jam sessions at Electric Lady Studios in New York, the studio built by Jimi Hendrix, with drummer Questlove and others. Inspired by J Dilla, the grooves feel loose and slightly behind the beat. The video for \"Untitled (How Does It Feel)\" showed him shirtless, and the attention to his body made him so uncomfortable that he largely disappeared from music for 14 years."
  },
  {
    "id": "destiny-s-child-the-writing-s-on-the-wall",
    "title": "The Writing's on the Wall",
    "artist": "Destiny's Child",
    "releaseDate": "1999-07-27",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Destiny's Child formed in Houston, with Beyoncé Knowles at the center and her father as manager. The Writing's on the Wall features rapid-fire vocals on hits like \"Bills, Bills, Bills\" and \"Say My Name.\" During its success, two members left the group in a public dispute, and the lineup changed. It became their breakout album."
  },
  {
    "id": "lauryn-hill-the-miseducation-of-lauryn-hill",
    "title": "The Miseducation of Lauryn Hill",
    "artist": "Lauryn Hill",
    "releaseDate": "1998-08-25",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After the Fugees became famous, Lauryn Hill made her only solo studio album while pregnant with her first son, Zion, who is celebrated in a song named after him. The title nods to Carter G. Woodson's 1933 book The Mis-Education of the Negro. Between songs, a teacher talks with students about love. It won five Grammys, including Album of the Year, the first hip-hop album to do so."
  },
  {
    "id": "brandy-never-say-never",
    "title": "Never Say Never",
    "artist": "Brandy",
    "releaseDate": "1998-06-09",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Brandy Norwood was a teen R&B singer and star of the TV sitcom Moesha. Never Say Never includes \"The Boy Is Mine,\" a duet with Monica about two women fighting over the same man; rumors of a real rivalry between the singers helped make it one of the biggest songs of 1998 in the US."
  },
  {
    "id": "janet-jackson-the-velvet-rope",
    "title": "The Velvet Rope",
    "artist": "Janet Jackson",
    "releaseDate": "1997-10-07",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Janet Jackson made The Velvet Rope while struggling with depression. It deals with self-worth, sexuality, domestic abuse and AIDS, and includes \"Together Again,\" an upbeat song about friends lost to AIDS. It is often called her most personal album."
  },
  {
    "id": "erykah-badu-baduizm",
    "title": "Baduizm",
    "artist": "Erykah Badu",
    "releaseDate": "1997-02-11",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Erykah Badu grew up in Dallas and studied theater before making Baduizm, a debut that blended soul, jazz and hip-hop. Her voice reminded many listeners of Billie Holiday, and her headwraps and spiritual lyrics set her apart. \"On & On\" became a hit, and the album helped launch the neo-soul movement. It won the Grammy for Best R&B Album."
  },
  {
    "id": "ginuwine-ginuwine-the-bachelor",
    "title": "Ginuwine...the Bachelor",
    "artist": "Ginuwine",
    "releaseDate": "1996-10-08",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ginuwine grew up in Washington, D.C., and performed as a Michael Jackson impersonator before signing a record deal. His debut, produced by Timbaland, includes \"Pony,\" built on burping, croaking synthesizer sounds. The song became a classic and later gained new fame in the film Magic Mike."
  },
  {
    "id": "aaliyah-one-in-a-million",
    "title": "One in a Million",
    "artist": "Aaliyah",
    "releaseDate": "1996-08-27",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Aaliyah grew up in Detroit and signed to her uncle's label as a teenager. One in a Million paired her cool, airy voice with futuristic production by Timbaland and Missy Elliott, whose stuttering beats changed R&B. Aaliyah died in a plane crash in 2001 at 22, after filming a music video in the Bahamas."
  },
  {
    "id": "lewis-taylor-lewis-taylor",
    "title": "Lewis Taylor",
    "artist": "Lewis Taylor",
    "releaseDate": "1996-08-19",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Lewis Taylor was an English singer who had played guitar for psychedelic rock bands before making his debut album, a dense, layered blend of soul, funk and rock inspired by Marvin Gaye. It received critical praise and fans included David Bowie and Elton John, but it never broke through commercially. Taylor eventually quit the music industry, and the album became a cult favorite."
  },
  {
    "id": "maxwell-maxwell-s-urban-hang-suite",
    "title": "Maxwell's Urban Hang Suite",
    "artist": "Maxwell",
    "releaseDate": "1996-04-02",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Maxwell grew up in Brooklyn with Puerto Rican and Haitian roots. His debut, Maxwell's Urban Hang Suite, is a concept album following a romance from meeting to commitment, with live musicians and smooth grooves inspired by Marvin Gaye. Columbia held it back for a year, but it became a slow-burning success and a key album of neo-soul."
  },
  {
    "id": "mariah-carey-daydream",
    "title": "Daydream",
    "artist": "Mariah Carey",
    "releaseDate": "1995-10-03",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Mariah Carey made Daydream while her marriage to Sony Music boss Tommy Mottola was falling apart. She pushed toward hip-hop, working with Ol' Dirty Bastard on the remix of \"Fantasy.\" \"One Sweet Day,\" with Boyz II Men, spent 16 weeks at number one, a record that stood for over two decades."
  },
  {
    "id": "d-angelo-brown-sugar",
    "title": "Brown Sugar",
    "artist": "D'Angelo",
    "releaseDate": "1995-07-03",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "D'Angelo grew up in Richmond, Virginia, the son of a Pentecostal minister, and won the amateur night at the Apollo Theater three times. Brown Sugar, which he wrote and produced largely himself, blends classic soul with hip-hop rhythms. It helped launch the neo-soul movement of the late 1990s."
  },
  {
    "id": "mary-j-blige-my-life",
    "title": "My Life",
    "artist": "Mary J. Blige",
    "releaseDate": "1994-11-29",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mary J. Blige grew up in the projects of Yonkers, New York, and was dealing with depression, addiction and an abusive relationship when she made My Life. Produced with Sean Combs, it mixes classic soul samples with hip-hop beats, and her raw, honest singing made fans feel she was telling their stories. It is often called the album that defined hip-hop soul."
  },
  {
    "id": "tlc-crazysexycool",
    "title": "CrazySexyCool",
    "artist": "TLC",
    "releaseDate": "1994-11-15",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "TLC's second album came during chaos: Lisa \"Left Eye\" Lopes had burned down her boyfriend's mansion, and the group was nearly broke despite their success. Each member's nickname gave the album its title. \"Waterfalls\" dealt with drug dealing and HIV, rare subjects for a pop hit, and \"Creep\" topped the charts. It became one of the best-selling albums by a girl group ever."
  },
  {
    "id": "mariah-carey-merry-christmas",
    "title": "Merry Christmas",
    "artist": "Mariah Carey",
    "releaseDate": "1994-10-28",
    "genre": "R&B / Soul",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Mariah Carey was one of the biggest stars in the world when she made a Christmas album, a move many saw as risky at the height of her career. She wrote \"All I Want for Christmas Is You\" with Walter Afanasieff, using a 1960s Phil Spector-style wall of sound. The song returns to the charts every December, and in 2019, 25 years after its release, it finally reached number one in the US."
  },
  {
    "id": "boyz-ii-men-ii",
    "title": "II",
    "artist": "Boyz II Men",
    "releaseDate": "1994-08-30",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Boyz II Men met at a performing arts high school in Philadelphia. II includes \"I'll Make Love to You\" and \"On Bended Knee,\" which both topped the charts for weeks. \"I'll Make Love to You\" spent 14 weeks at number one, tying Whitney Houston's record at the time. The group's four-part harmonies defined 1990s R&B ballads."
  },
  {
    "id": "meshell-ndegeocello-plantation-lullabies",
    "title": "Plantation Lullabies",
    "artist": "Meshell Ndegeocello",
    "releaseDate": "1993-10-19",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Meshell Ndegeocello is a bassist and singer who grew up in Washington, D.C., in the go-go music scene. She was the first artist signed to Madonna's label Maverick. Plantation Lullabies mixes funk, soul and hip-hop with lyrics about race and sexuality. She has been open about being bisexual since early in her career."
  },
  {
    "id": "whitney-houston-the-bodyguard-original-soundtrack-album",
    "title": "The Bodyguard: Original Soundtrack Album",
    "artist": "Whitney Houston",
    "releaseDate": "1992-11-17",
    "genre": "R&B / Soul",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Whitney Houston starred with Kevin Costner in the film The Bodyguard. Costner suggested she sing \"I Will Always Love You,\" a song written by Dolly Parton, and Houston opened it with an unaccompanied verse. It became one of the best-selling singles of all time, and the soundtrack became the best-selling soundtrack album ever."
  },
  {
    "id": "sade-love-deluxe",
    "title": "Love Deluxe",
    "artist": "Sade",
    "releaseDate": "1992-10-26",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Love Deluxe came four years after Sade's previous album, a slow pace the band kept throughout their career. It is darker and more minimal than their earlier work. \"No Ordinary Love\" was featured in the film Indecent Proposal and became one of their best-known songs."
  },
  {
    "id": "mary-j-blige-what-s-the-411",
    "title": "What's the 411?",
    "artist": "Mary J. Blige",
    "releaseDate": "1992-07-28",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mary J. Blige grew up in the Schlobohm Houses in Yonkers, New York. A recording she made of Anita Baker's \"Caught Up in the Rapture\" at a mall karaoke booth reached Uptown Records. Her debut, produced by Sean \"Puffy\" Combs, mixed soulful singing with hip-hop beats, and she became known as the Queen of Hip-Hop Soul."
  },
  {
    "id": "janet-jackson-rhythm-nation-1814",
    "title": "Rhythm Nation 1814",
    "artist": "Janet Jackson",
    "releaseDate": "1989-09-19",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Janet Jackson and producers Jimmy Jam and Terry Lewis made Rhythm Nation 1814 as a call for unity, inspired by news reports about racism, poverty and violence. The number in the title refers to the year \"The Star-Spangled Banner\" was written. Its military-style dance videos were iconic, and it became the only album to produce number one hits on the Billboard Hot 100 in three separate calendar years."
  },
  {
    "id": "prince-sign-o-the-times",
    "title": "Sign o' the Times",
    "artist": "Prince",
    "releaseDate": "1987-03-30",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Prince made Sign o' the Times after breaking up his band the Revolution, combining songs from several abandoned projects. He sometimes sang in a sped-up voice as an alter ego named Camille. The double album covers everything from AIDS and drugs to love and faith, and it is often called his masterpiece."
  },
  {
    "id": "janet-jackson-control",
    "title": "Control",
    "artist": "Janet Jackson",
    "releaseDate": "1986-02-04",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "At 19, Janet Jackson fired her father, Joe Jackson, as her manager and moved to Minneapolis to work with Prince's former bandmates Jimmy Jam and Terry Lewis. Control was her declaration of independence, with tough funk songs like \"Nasty\" and \"What Have You Done for Me Lately.\" It made her a star in her own right, outside her famous family."
  },
  {
    "id": "chaka-khan-i-feel-for-you",
    "title": "I Feel for You",
    "artist": "Chaka Khan",
    "releaseDate": "1984-10-02",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "I Feel for You is Chaka Khan's biggest solo album. The title track, written by Prince, features Grandmaster Melle Mel rapping and Stevie Wonder on harmonica, and it opens with Melle Mel's stuttered \"Chaka Khan, Chaka Khan.\" It won a Grammy and was one of the first pop hits to include rap."
  },
  {
    "id": "sade-diamond-life",
    "title": "Diamond Life",
    "artist": "Sade",
    "releaseDate": "1984-07-16",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Helen Folasade Adu was born in Nigeria and raised in Essex, England, and studied fashion design before singing with a band. Her group, named Sade after her, made a smooth, jazzy debut that stood out in the synth-heavy 1980s. \"Smooth Operator\" and \"Your Love Is King\" became hits, and Diamond Life won the BRIT Award for Best British Album."
  },
  {
    "id": "lionel-richie-can-t-slow-down",
    "title": "Can't Slow Down",
    "artist": "Lionel Richie",
    "releaseDate": "1983-10-11",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lionel Richie had been the singer of the Commodores before going solo. Can't Slow Down includes \"All Night Long (All Night),\" which he performed at the closing ceremony of the 1984 Los Angeles Olympics, and \"Hello,\" with its famous video of a blind sculptor. It won the Grammy for Album of the Year."
  },
  {
    "id": "luther-vandross-never-too-much",
    "title": "Never Too Much",
    "artist": "Luther Vandross",
    "releaseDate": "1981-08-12",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Luther Vandross spent years as a backup singer for David Bowie, Bette Midler and others, and sang commercial jingles. He insisted on producing his own debut album. Never Too Much, with its joyful title track, made him one of the greatest R&B voices of the 1980s, admired for his smooth, precise phrasing."
  },
  {
    "id": "teena-marie-it-must-be-magic",
    "title": "It Must Be Magic",
    "artist": "Teena Marie",
    "releaseDate": "1981",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Teena Marie was a white singer from Los Angeles signed to Motown by Rick James, who became her mentor. Her first album was released without her photo, and many listeners assumed she was Black. It Must Be Magic includes \"Square Biz,\" one of the first hits to feature a female singer rapping."
  },
  {
    "id": "marvin-gaye-here-my-dear",
    "title": "Here, My Dear",
    "artist": "Marvin Gaye",
    "releaseDate": "1978-12-15",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "When Marvin Gaye divorced his wife Anna Gordy, sister of Motown founder Berry Gordy, the court ordered him to give her the royalties from his next album. He decided to make Here, My Dear an album about their marriage and divorce. Anna was reportedly furious, and the album flopped, but it later came to be seen as a brave, personal work."
  },
  {
    "id": "chic-c-est-chic",
    "title": "C'est Chic",
    "artist": "Chic",
    "releaseDate": "1978-08-11",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Chic were led by guitarist Nile Rodgers and bassist Bernard Edwards. After being refused entry to the nightclub Studio 54 on New Year's Eve, they went home and wrote an angry song with the refrain \"fuck off,\" which became the hit \"Le Freak.\" \"Good Times,\" from their next album, was later used for the first rap hit, \"Rapper's Delight.\""
  },
  {
    "id": "eddie-hinton-very-extremely-dangerous",
    "title": "Very Extremely Dangerous",
    "artist": "Eddie Hinton",
    "releaseDate": "1978",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Eddie Hinton was a session guitarist at Muscle Shoals, Alabama, playing on records by Aretha Franklin, Wilson Pickett and others. A white Southerner whose gritty singing recalled Otis Redding, he released Very Extremely Dangerous on Capricorn Records, but it sold poorly. He struggled with mental illness and died in 1995."
  },
  {
    "id": "ann-sexton-the-beginning",
    "title": "The Beginning",
    "artist": "Ann Sexton",
    "releaseDate": "1977",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Ann Sexton was a soul singer from South Carolina who recorded for small labels in the 1970s. The Beginning mixes Southern soul with early disco. She never broke through nationally, but her records became prized among Northern soul collectors in Britain."
  },
  {
    "id": "stevie-wonder-songs-in-the-key-of-life",
    "title": "Songs in the Key of Life",
    "artist": "Stevie Wonder",
    "releaseDate": "1976-09-28",
    "genre": "R&B / Soul",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Stevie Wonder signed one of the biggest record contracts of the era with Motown, then spent two years on this sprawling double album with a bonus EP. \"Sir Duke\" honors Duke Ellington and other jazz greats, \"Isn't She Lovely\" celebrates the birth of his daughter Aisha, and \"Village Ghetto Land\" describes poverty. It won the Grammy for Album of the Year."
  },
  {
    "id": "marvin-gaye-i-want-you",
    "title": "I Want You",
    "artist": "Marvin Gaye",
    "releaseDate": "1976-03-16",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "I Want You was mostly written and produced by Leon Ware, who offered the songs to Marvin Gaye. Its sensual, smooth grooves were inspired by Gaye's relationship with Janis Hunter, who became his second wife. The cover is a painting by Ernie Barnes, The Sugar Shack."
  },
  {
    "id": "parliament-mothership-connection",
    "title": "Mothership Connection",
    "artist": "Parliament",
    "releaseDate": "1975-12-15",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Parliament, George Clinton's other band, created a whole mythology around funk. Mothership Connection imagines funk arriving from outer space via a spaceship, inspired by Star Trek and Afrofuturism. The band built a real mothership for their stage shows, which landed during concerts. \"Give Up the Funk (Tear the Roof off the Sucker)\" became a hit."
  },
  {
    "id": "earth-wind-and-fire-that-s-the-way-of-the-world",
    "title": "That's the Way of the World",
    "artist": "Earth, Wind & Fire",
    "releaseDate": "1975-03-15",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Earth, Wind & Fire were founded in Chicago by drummer Maurice White, who named the band after the elements in his astrological chart. That's the Way of the World was the soundtrack to a film, but the album became far more successful than the movie. \"Shining Star\" topped the charts, and the band became known for spectacular stage shows."
  },
  {
    "id": "labi-siffre-remember-my-song",
    "title": "Remember My Song",
    "artist": "Labi Siffre",
    "releaseDate": "1975",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Labi Siffre was a British singer-songwriter of Nigerian descent, who was openly gay at a time when few musicians were. His song \"I Got The...,\" from this album, was little known until Eminem built \"My Name Is\" on a sample of it in 1999. Siffre allowed the sample only after Eminem removed lines he found homophobic. Siffre also wrote \"(Something Inside) So Strong\" as an anti-apartheid anthem."
  },
  {
    "id": "curtis-mayfield-there-s-no-place-like-america-today",
    "title": "There's No Place Like America Today",
    "artist": "Curtis Mayfield",
    "releaseDate": "1975",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Its cover parodies a famous Depression-era photo by Margaret Bourke-White of Black flood victims lined up beneath a billboard of a happy white family in a car. Curtis Mayfield's album is slow and somber, with songs about poverty and violence, like \"Billy Jack\" and \"Hard Times.\""
  },
  {
    "id": "marlena-shaw-who-is-this-bitch-anyway",
    "title": "Who Is This Bitch, Anyway?",
    "artist": "Marlena Shaw",
    "releaseDate": "1975",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Marlena Shaw was a jazz singer from New Rochelle, New York, who sang with Count Basie's orchestra. Who Is This Bitch, Anyway?, released on Blue Note, opens with a spoken skit in a bar and mixes jazz, soul and funk. Songs like \"Street Walking Woman\" have been sampled widely by hip-hop producers."
  },
  {
    "id": "labelle-nightbirds",
    "title": "Nightbirds",
    "artist": "Labelle",
    "releaseDate": "1974-09-13",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Labelle were Patti LaBelle, Nona Hendryx and Sarah Dash, who reinvented themselves from a 1960s girl group into a glam funk trio with silver space-age costumes. Nightbirds, produced by Allen Toussaint in New Orleans, includes \"Lady Marmalade.\" They became the first Black vocal group to perform at the Metropolitan Opera House."
  },
  {
    "id": "shuggie-otis-inspiration-information",
    "title": "Inspiration Information",
    "artist": "Shuggie Otis",
    "releaseDate": "1974",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Shuggie Otis was the son of R&B bandleader Johnny Otis and a guitar prodigy who was offered a spot in the Rolling Stones. He spent years making Inspiration Information alone, playing almost every instrument and using early drum machines. It flopped and his label dropped him. In 2001, David Byrne's label Luaka Bop reissued it, and it was rediscovered as a psychedelic soul classic."
  },
  {
    "id": "betty-davis-they-say-i-m-different",
    "title": "They Say I'm Different",
    "artist": "Betty Davis",
    "releaseDate": "1974",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Betty Davis was a model and songwriter who was briefly married to Miles Davis and introduced him to Jimi Hendrix and Sly Stone. Her own albums were raw, sexually bold funk, years ahead of their time, and radio stations refused to play them. They Say I'm Different includes a tribute to blues heroes. Decades later, reissues and a documentary brought her the recognition she was denied."
  },
  {
    "id": "ann-peebles-i-can-t-stand-the-rain",
    "title": "I Can't Stand the Rain",
    "artist": "Ann Peebles",
    "releaseDate": "1974",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ann Peebles was a soul singer at Hi Records in Memphis, working with producer Willie Mitchell. The title song came about when she and her husband, songwriter Don Bryant, were about to go out and it started raining. Its distinctive electric timbales opening became famous, and John Lennon reportedly called it one of the best songs ever."
  },
  {
    "id": "rufus-rags-to-rufus",
    "title": "Rags to Rufus",
    "artist": "Rufus",
    "releaseDate": "1974",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Rufus were a Chicago funk band fronted by Chaka Khan. Rags to Rufus includes \"Tell Me Something Good,\" written for the band by Stevie Wonder, which won a Grammy. Chaka Khan's powerful voice soon made her a star in her own right."
  },
  {
    "id": "minnie-riperton-perfect-angel",
    "title": "Perfect Angel",
    "artist": "Minnie Riperton",
    "releaseDate": "1974",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Minnie Riperton was a singer with a five-octave range who sang in the psychedelic soul group Rotary Connection. Perfect Angel was co-produced by Stevie Wonder. \"Lovin' You,\" written for her daughter Maya Rudolph, the future comedian, features her whistle register and birdsong. She died of breast cancer in 1979."
  },
  {
    "id": "marvin-gaye-let-s-get-it-on",
    "title": "Let's Get It On",
    "artist": "Marvin Gaye",
    "releaseDate": "1973-08-28",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After the political What's Going On, Marvin Gaye turned to love and desire. Let's Get It On began as a spiritual song with songwriter Ed Townsend before becoming a celebration of sexuality. During the sessions Gaye met 17-year-old Janis Hunter, who later became his second wife. The title track became one of his biggest hits."
  },
  {
    "id": "the-isley-brothers-3-3",
    "title": "3 + 3",
    "artist": "The Isley Brothers",
    "releaseDate": "1973-08-07",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Isley Brothers had been recording since the 1950s, and in 1973 younger brothers Ernie and Marvin and brother-in-law Chris Jasper joined the group. 3 + 3 includes \"That Lady,\" featuring Ernie's fiery guitar solo. Its covers of rock songs like the Doobie Brothers' \"Listen to the Music\" showed their range."
  },
  {
    "id": "stevie-wonder-innervisions",
    "title": "Innervisions",
    "artist": "Stevie Wonder",
    "releaseDate": "1973-08-03",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "On Innervisions, Stevie Wonder played nearly every instrument himself, using new synthesizers. \"Living for the City\" tells the story of a young Black man from Mississippi who moves to New York and is wrongly jailed. \"Higher Ground\" is about second chances. Days after its release, Wonder was badly injured in a car accident and was in a coma for several days. The album won Album of the Year."
  },
  {
    "id": "sly-and-the-family-stone-fresh",
    "title": "Fresh",
    "artist": "Sly and the Family Stone",
    "releaseDate": "1973-06-30",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "By 1973, Sly Stone was struggling with drug addiction and had a reputation for missing concerts. Fresh is a stripped-down, intimate funk album, with sparse drum machine and bass grooves. It includes a cover of Doris Day's \"Que Sera, Sera.\" Many musicians, including Miles Davis, admired its minimal style."
  },
  {
    "id": "donny-hathaway-extension-of-a-man",
    "title": "Extension of a Man",
    "artist": "Donny Hathaway",
    "releaseDate": "1973",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Donny Hathaway was a classically trained musician from Chicago who studied at Howard University with Roberta Flack, his famous duet partner. Extension of a Man, his last studio album, opens with an orchestral piece he composed and includes \"Someday We'll All Be Free,\" a hopeful anthem. He struggled with depression and died in 1979 at 33."
  },
  {
    "id": "al-green-call-me",
    "title": "Call Me",
    "artist": "Al Green",
    "releaseDate": "1973",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Call Me was recorded in Memphis with producer Willie Mitchell and the Hi Records house band. Al Green's soft, pleading voice glides over spare, warm grooves. It includes \"Call Me (Come Back Home),\" \"Here I Am (Come and Take Me)\" and a version of Hank Williams's \"I'm So Lonesome I Could Cry.\""
  },
  {
    "id": "gladys-knight-and-the-pips-imagination",
    "title": "Imagination",
    "artist": "Gladys Knight & the Pips",
    "releaseDate": "1973",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Gladys Knight & the Pips left Motown, feeling neglected, and signed with Buddah Records. Imagination includes \"Midnight Train to Georgia,\" originally written as \"Midnight Plane to Houston,\" which became a number one hit and won a Grammy. Gladys sang lead, while the Pips provided the famous backing vocals."
  },
  {
    "id": "stevie-wonder-talking-book",
    "title": "Talking Book",
    "artist": "Stevie Wonder",
    "releaseDate": "1972-10-28",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Talking Book was made after Stevie Wonder turned 21 and won creative control from Motown. He played most instruments, using synthesizers with Malcolm Cecil and Robert Margouleff. \"Superstition,\" originally intended for Jeff Beck, and \"You Are the Sunshine of My Life\" both reached number one."
  },
  {
    "id": "curtis-mayfield-superfly",
    "title": "Superfly",
    "artist": "Curtis Mayfield",
    "releaseDate": "1972",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Superfly was the soundtrack to a film about a cocaine dealer, but Curtis Mayfield's songs criticized drug dealing rather than glamorizing it. \"Freddie's Dead\" mourns a small-time pusher, and \"Pusherman\" exposes the trap of addiction. The soundtrack outsold the film and became one of the most important soul albums of the 1970s."
  },
  {
    "id": "terry-callier-what-color-is-love",
    "title": "What Color Is Love",
    "artist": "Terry Callier",
    "releaseDate": "1972",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Terry Callier grew up in Chicago and was childhood friends with Curtis Mayfield. What Color Is Love blends folk, jazz and soul with orchestral arrangements by producer Charles Stepney. It sold poorly, and Callier left music to work as a computer programmer to raise his daughter. In the 1990s, British DJs rediscovered his records, and he returned to performing."
  },
  {
    "id": "al-green-let-s-stay-together",
    "title": "Let's Stay Together",
    "artist": "Al Green",
    "releaseDate": "1972",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Al Green grew up in Arkansas and was kicked out of his family's gospel group for listening to Jackie Wilson. At Hi Records in Memphis, producer Willie Mitchell encouraged him to sing softly. \"Let's Stay Together\" became a number one hit. Green later became a pastor, and Barack Obama famously sang a line of it in 2012."
  },
  {
    "id": "timmy-thomas-why-can-t-we-live-together",
    "title": "Why Can't We Live Together",
    "artist": "Timmy Thomas",
    "releaseDate": "1972",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Timmy Thomas was a keyboardist from Evansville, Indiana, who recorded \"Why Can't We Live Together\" with just an organ and a primitive drum machine. The simple song, calling for peace and unity during the Vietnam War, became a surprise hit. Decades later, Drake sampled it on \"Hotline Bling.\""
  },
  {
    "id": "bill-withers-still-bill",
    "title": "Still Bill",
    "artist": "Bill Withers",
    "releaseDate": "1972",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bill Withers spent nine years in the Navy and worked in an aircraft factory making toilets for planes before his music career. Still Bill, his second album, includes \"Lean on Me,\" inspired by the community spirit of his West Virginia coal-mining hometown, and \"Use Me.\" \"Lean on Me\" became a number one hit."
  },
  {
    "id": "sly-and-the-family-stone-there-s-a-riot-goin-on",
    "title": "There's a Riot Goin' On",
    "artist": "Sly and the Family Stone",
    "releaseDate": "1971-11-01",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After the joyful hits of the late 1960s, Sly Stone retreated into drugs and paranoia in Los Angeles. There's a Riot Goin' On is murky and dark, with early drum machines and many overdubs Stone recorded alone. Its mood reflected the disappointments of the civil rights era after the assassination of Martin Luther King Jr. \"Family Affair\" still became a number one hit."
  },
  {
    "id": "funkadelic-maggot-brain",
    "title": "Maggot Brain",
    "artist": "Funkadelic",
    "releaseDate": "1971-07-12",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Funkadelic were led by George Clinton, who mixed funk with psychedelic rock. The title track of Maggot Brain is a ten-minute guitar solo by Eddie Hazel, who was told by Clinton to play as if he had just learned his mother had died. It became one of the most celebrated guitar solos in rock history."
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
    "id": "bill-withers-just-as-i-am",
    "title": "Just As I Am",
    "artist": "Bill Withers",
    "releaseDate": "1971-05-01",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bill Withers was 32 and worked in a factory making toilets for airplanes when he recorded his debut album, produced by Booker T. Jones of the MGs. The cover shows him holding his lunch box. \"Ain't No Sunshine,\" a short, simple song with a famous repeated \"I know,\" became a hit and won a Grammy. Withers kept his factory job until success was certain."
  },
  {
    "id": "gil-scott-heron-pieces-of-a-man",
    "title": "Pieces of a Man",
    "artist": "Gil Scott-Heron",
    "releaseDate": "1971",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Gil Scott-Heron was a novelist and poet who studied at Lincoln University, the same school as his hero Langston Hughes. Pieces of a Man, recorded with keyboardist Brian Jackson, mixes soul and jazz with sharp social commentary. \"The Revolution Will Not Be Televised\" became a landmark of political music and an ancestor of rap."
  },
  {
    "id": "lee-moses-time-and-place",
    "title": "Time and Place",
    "artist": "Lee Moses",
    "releaseDate": "1971",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Lee Moses was a guitarist and singer from Atlanta who played on many New York soul sessions. His only album, Time and Place, is raw, gritty soul with heavy guitar and a voice full of pain. It sold almost nothing, and Moses faded from view. Decades later, reissues made it a favorite among collectors of deep soul."
  },
  {
    "id": "the-stylistics-the-stylistics",
    "title": "The Stylistics",
    "artist": "The Stylistics",
    "releaseDate": "1971",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Stylistics were a Philadelphia group with Russell Thompkins Jr.'s high falsetto. Their debut, produced by Thom Bell with lyricist Linda Creed, includes \"You Are Everything,\" \"Betcha by Golly, Wow\" and \"Stop, Look, Listen (To Your Heart).\" Its lush orchestration became a model for 1970s soul ballads."
  },
  {
    "id": "minnie-riperton-come-to-my-garden",
    "title": "Come to My Garden",
    "artist": "Minnie Riperton",
    "releaseDate": "1970-09-23",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Minnie Riperton had a five-octave voice and sang with the psychedelic soul group Rotary Connection. Her debut solo album, Come to My Garden, was produced by Charles Stepney, who wrapped her soaring voice in lush orchestral arrangements. It flopped at the time but is now seen as a masterpiece. She later had a hit with \"Lovin' You\" and died of cancer in 1979 at 31."
  },
  {
    "id": "the-jackson-5-abc",
    "title": "ABC",
    "artist": "The Jackson 5",
    "releaseDate": "1970-05-08",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Jackson 5 were brothers from Gary, Indiana, led by their youngest member, 11-year-old Michael. Signed to Motown, they had four number one hits in a row. ABC includes the title song and \"The Love You Save,\" both written by Motown's team The Corporation. The brothers became one of the biggest acts in pop."
  },
  {
    "id": "curtis-mayfield-curtis",
    "title": "Curtis",
    "artist": "Curtis Mayfield",
    "releaseDate": "1970",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After leaving the Impressions, Curtis Mayfield made his first solo album with strings, horns and congas. Curtis opens with \"(Don't Worry) If There's a Hell Below, We're All Going to Go,\" a warning about racism and urban decay, and includes \"Move On Up,\" a nearly nine-minute anthem of hope. It showed soul could be both political and deeply funky."
  },
  {
    "id": "syl-johnson-is-it-because-i-m-black",
    "title": "Is It Because I'm Black",
    "artist": "Syl Johnson",
    "releaseDate": "1970",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Syl Johnson was a Chicago blues and soul singer and guitarist. The title song of this album is a slow, haunting cry about racism and lost opportunities. His recordings became some of the most sampled in hip-hop, used by the Wu-Tang Clan and many others, and he became known for suing artists who used his music without permission."
  },
  {
    "id": "swamp-dogg-total-destruction-to-your-mind",
    "title": "Total Destruction to Your Mind",
    "artist": "Swamp Dogg",
    "releaseDate": "1970",
    "genre": "R&B / Soul",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Swamp Dogg is Jerry Williams Jr., a Virginia-born soul singer and producer who created a wild alter ego after an LSD trip. Total Destruction to Your Mind mixes deep Southern soul with sharp, funny and political lyrics. The cover shows him sitting in his underwear on top of a garbage truck. It sold little but became a cult favorite."
  },
  {
    "id": "donny-hathaway-everything-is-everything",
    "title": "Everything Is Everything",
    "artist": "Donny Hathaway",
    "releaseDate": "1970",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Donny Hathaway grew up in St. Louis, raised by his grandmother, a gospel singer, and studied music at Howard University. His debut album includes \"The Ghetto,\" a long, joyful groove recorded to sound like a street party, and \"Voices Inside (Everything Is Everything).\" He became a major influence on later soul singers."
  },
  {
    "id": "candi-staton-i-m-just-a-prisoner",
    "title": "I'm Just a Prisoner",
    "artist": "Candi Staton",
    "releaseDate": "1970",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Candi Staton grew up in Alabama and began singing gospel as a child. I'm Just a Prisoner, recorded at FAME Studios in Muscle Shoals with producer Rick Hall, is deep Southern soul. She later had disco hits with \"Young Hearts Run Free\" and returned to gospel."
  },
  {
    "id": "roberta-flack-first-take",
    "title": "First Take",
    "artist": "Roberta Flack",
    "releaseDate": "1969-06-20",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Roberta Flack was a music teacher in Washington, D.C., who also sang in clubs before being signed. First Take, her debut, is slow and spacious, mixing soul, jazz and folk. It sold modestly until Clint Eastwood used \"The First Time Ever I Saw Your Face\" in his 1971 film Play Misty for Me, turning it into a number one hit years after the album came out."
  },
  {
    "id": "isaac-hayes-hot-buttered-soul",
    "title": "Hot Buttered Soul",
    "artist": "Isaac Hayes",
    "releaseDate": "1969",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "In 1968 Stax Records lost its back catalog and its star Otis Redding, so it needed new albums fast. Isaac Hayes, a staff songwriter, was given full creative freedom. Hot Buttered Soul has only four songs, including a 12-minute \"Walk On By\" and an 18-minute \"By the Time I Get to Phoenix\" that opens with a long spoken monologue. It became a huge seller and opened the way for long, cinematic soul."
  },
  {
    "id": "doris-duke-i-m-a-loser",
    "title": "I'm a Loser",
    "artist": "Doris Duke",
    "releaseDate": "1969",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Doris Duke was a Georgia singer who sang backup for other artists before making I'm a Loser with producer Swamp Dogg. It is a stark album about infidelity, told from the perspective of a woman having an affair. Despite praise from critics, it was not a commercial success."
  },
  {
    "id": "aretha-franklin-lady-soul",
    "title": "Lady Soul",
    "artist": "Aretha Franklin",
    "releaseDate": "1968-01-22",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Lady Soul came out at the height of Aretha Franklin's fame as the \"Queen of Soul.\" Producer Jerry Wexler suggested the phrase \"natural woman\" to songwriters Carole King and Gerry Goffin, who turned it into one of her signature songs. \"Chain of Fools\" became a big hit. The album captured soul music at the peak of the civil rights era."
  },
  {
    "id": "the-delfonics-la-la-means-i-love-you",
    "title": "La La Means I Love You",
    "artist": "The Delfonics",
    "releaseDate": "1968",
    "genre": "R&B / Soul",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Delfonics were from Philadelphia and helped create the lush \"Philly soul\" sound with producer Thom Bell. Their debut's title track, with William Hart's falsetto, became a hit. Decades later, Quentin Tarantino featured their music in the film Jackie Brown."
  },
  {
    "id": "aretha-franklin-i-never-loved-a-man-the-way-i-love-you",
    "title": "I Never Loved a Man the Way I Love You",
    "artist": "Aretha Franklin",
    "releaseDate": "1967-03-10",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After years of middling records at Columbia, Aretha Franklin moved to Atlantic and recorded with session musicians at FAME Studios in Muscle Shoals, Alabama. A fight there involving her then-husband ended the session early, and the album was finished in New York. It includes \"Respect,\" Otis Redding's song, which Franklin transformed by adding the spelled-out chorus and turned into an anthem for civil rights and women's rights."
  },
  {
    "id": "bettye-swann-make-me-yours",
    "title": "Make Me Yours",
    "artist": "Bettye Swann",
    "releaseDate": "1967",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Bettye Swann was born Betty Jean Champion in Louisiana and grew up in Arcadia. Her song \"Make Me Yours\" became a number one R&B hit in 1967. Her soft, pleading voice made her a favorite of soul collectors, though she left the music business in the 1970s."
  },
  {
    "id": "linda-jones-hypnotized",
    "title": "Hypnotized",
    "artist": "Linda Jones",
    "releaseDate": "1967",
    "genre": "R&B / Soul",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Linda Jones was a New Jersey soul singer known for her extraordinarily intense, melismatic voice. Her song \"Hypnotized\" became a hit in 1967. She suffered from diabetes and died in 1972 at 27, shortly after a run of shows at the Apollo Theater."
  },
  {
    "id": "otis-redding-otis-blue-otis-redding-sings-soul",
    "title": "Otis Blue: Otis Redding Sings Soul",
    "artist": "Otis Redding",
    "releaseDate": "1965-09-15",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Otis Blue was recorded at Stax Records in Memphis, mostly in a single day. Sam Cooke had been killed months earlier, and Redding honored his hero by recording three of his songs, including \"A Change Is Gonna Come.\" The album also includes Redding's original version of \"Respect\" and a cover of the Rolling Stones' \"Satisfaction.\" Redding died in a plane crash in 1967 at age 26."
  },
  {
    "id": "sam-cooke-ain-t-that-good-news",
    "title": "Ain't That Good News",
    "artist": "Sam Cooke",
    "releaseDate": "1964",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Sam Cooke was a gospel star who crossed over to pop. Inspired by Bob Dylan's \"Blowin' in the Wind\" and by being turned away from a whites-only motel in Louisiana, he wrote \"A Change Is Gonna Come,\" which became an anthem of the civil rights movement. He was shot dead in December 1964, months after this album's release."
  },
  {
    "id": "ray-charles-modern-sounds-in-country-and-western-music",
    "title": "Modern Sounds in Country and Western Music",
    "artist": "Ray Charles",
    "releaseDate": "1962",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ray Charles, a Black blind musician from Georgia, surprised his label by recording an album of country songs, a genre associated with white audiences. He added lush strings and choirs. \"I Can't Stop Loving You\" became a number one hit, and the album helped break down racial barriers in American music."
  },
  {
    "id": "etta-james-at-last",
    "title": "At Last!",
    "artist": "Etta James",
    "releaseDate": "1960-11-15",
    "genre": "R&B / Soul",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Etta James grew up in Los Angeles and San Francisco, singing in church as a child. Her debut album on Chess Records includes \"At Last,\" a song from the 1940s that she turned into a lush ballad with strings. It became one of the most famous wedding songs ever, and Beyoncé later sang it at Barack Obama's inaugural ball."
  },
  {
    "id": "laufey-a-matter-of-time",
    "title": "A Matter of Time",
    "artist": "Laufey",
    "releaseDate": "2025-08-22",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Laufey is an Icelandic-Chinese singer, cellist and pianist who grew up between Reykjavík and Washington, D.C. A Matter of Time, her third album, mixes jazz-standard songwriting with orchestral pop and bossa nova. It followed Bewitched, which won a Grammy and made her one of jazz's most-streamed young artists."
  },
  {
    "id": "shabaka-perceive-its-beauty-acknowledge-its-grace",
    "title": "Perceive Its Beauty, Acknowledge Its Grace",
    "artist": "Shabaka",
    "releaseDate": "2024-04-12",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Shabaka Hutchings was one of the leaders of the London jazz scene with bands like Sons of Kemet. In 2023, he put down the saxophone to focus on flutes, including Japanese shakuhachi. Perceive Its Beauty, Acknowledge Its Grace is a calm, meditative album with guests including André 3000, Esperanza Spalding and Floating Points."
  },
  {
    "id": "laufey-bewitched",
    "title": "Bewitched",
    "artist": "Laufey",
    "releaseDate": "2023-09-08",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Laufey grew up between Iceland and China, trained as a classical cellist, and fell in love with jazz through her father's Ella Fitzgerald and Chet Baker records. She began posting jazz-influenced songs online during the pandemic, attracting millions of young fans. Bewitched, with songs like \"From the Start,\" won the Grammy for Best Traditional Pop Vocal Album and introduced jazz to a new generation."
  },
  {
    "id": "ezra-collective-where-i-m-meant-to-be",
    "title": "Where I'm Meant to Be",
    "artist": "Ezra Collective",
    "releaseDate": "2022-11-04",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ezra Collective are a London jazz band who met through the youth music program Tomorrow's Warriors. Their second album mixes jazz with Afrobeat, reggae and hip-hop, and features guests like Sampa the Great. In 2023 it won the Mercury Prize, the first time the award went to a jazz act."
  },
  {
    "id": "samara-joy-linger-awhile",
    "title": "Linger Awhile",
    "artist": "Samara Joy",
    "releaseDate": "2022-09-16",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Samara Joy grew up in the Bronx in a family of gospel singers. She discovered jazz in high school and won a major vocal competition while still in college. Linger Awhile, full of songs from the Great American Songbook, showcases her rich, warm voice. In 2023 she won the Grammy for Best New Artist, a rare honor for a jazz singer."
  },
  {
    "id": "laufey-everything-i-know-about-love",
    "title": "Everything I Know About Love",
    "artist": "Laufey",
    "releaseDate": "2022-08-26",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Laufey grew up in Reykjavík, Iceland, with an Icelandic father and a Chinese violinist mother, and trained as a cellist before studying at Berklee College of Music. She brought jazz ballads and bossa nova to a young audience through TikTok. Her debut album, about first loves and heartbreak, made her one of the most-streamed jazz artists in the world."
  },
  {
    "id": "kokoroko-could-we-be-more",
    "title": "Could We Be More",
    "artist": "Kokoroko",
    "releaseDate": "2022-08-05",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Kokoroko are a London Afrobeat band led by trumpeter Sheila Maurice-Grey, part of the city's thriving young jazz scene. Their song \"Abusey Junction\" became a viral hit. Could We Be More, their debut album, mixes West African highlife and Afrobeat with soul and jazz."
  },
  {
    "id": "domi-and-jd-beck-not-tight",
    "title": "NOT TiGHT",
    "artist": "DOMi & JD BECK",
    "releaseDate": "2022-07-29",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Keyboardist DOMi Louna grew up in France and studied at Berklee, and drummer JD Beck grew up in Dallas; they met at a music trade show as teenagers. Their debut, NOT TiGHT, was released on Anderson .Paak's label and features guests like Herbie Hancock and Thundercat. Their technical, playful style earned Grammy nominations, including Best New Artist."
  },
  {
    "id": "mary-halvorson-amaryllis",
    "title": "Amaryllis",
    "artist": "Mary Halvorson",
    "releaseDate": "2022",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Mary Halvorson is a guitarist known for her distinctive, warped tone, made with a delay pedal that bends notes. She received a MacArthur \"genius\" grant in 2019. Amaryllis, released on Nonesuch, features her sextet and a string quartet. It was praised as one of the best jazz albums of its year."
  },
  {
    "id": "nala-sinephro-space-1-8",
    "title": "Space 1.8",
    "artist": "Nala Sinephro",
    "releaseDate": "2021-09-03",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Nala Sinephro is a Belgian-Caribbean harpist and composer based in London. Space 1.8, her debut, blends jazz improvisation with ambient electronic music and modular synthesizers, featuring saxophonist Nubya Garcia. The album's calm, meditative sound was praised as a new direction for jazz."
  },
  {
    "id": "sons-of-kemet-black-to-the-future",
    "title": "Black to the Future",
    "artist": "Sons of Kemet",
    "releaseDate": "2021-05-14",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Sons of Kemet were a London band led by saxophonist Shabaka Hutchings, with two drummers and a tuba player. Black to the Future was made during the 2020 protests over police violence, with poets and MCs joining the band. Its song titles form a poem when read in order. It was the band's last album before they broke up."
  },
  {
    "id": "floating-points-pharoah-sanders-and-the-london-symphony-orchestra-promises",
    "title": "Promises",
    "artist": "Floating Points, Pharoah Sanders & the London Symphony Orchestra",
    "releaseDate": "2021-03-26",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Promises brought together electronic producer Floating Points and 80-year-old saxophone legend Pharoah Sanders, who had played with John Coltrane in the 1960s. Floating Points wrote a single 46-minute piece built around a gentle seven-note pattern on harpsichord and piano. Sanders improvises over it, joined later by the London Symphony Orchestra. It was Sanders' last major album before his death in 2022."
  },
  {
    "id": "nubya-garcia-source",
    "title": "Source",
    "artist": "Nubya Garcia",
    "releaseDate": "2020-08-21",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Saxophonist Nubya Garcia grew up in North London with Guyanese and Trinidadian roots, and was part of the new London jazz scene. Her debut album Source blends jazz with dub, cumbia and reggae, exploring the idea of where we come from. It was nominated for the Mercury Prize."
  },
  {
    "id": "irreversible-entanglements-who-sent-you",
    "title": "Who Sent You?",
    "artist": "Irreversible Entanglements",
    "releaseDate": "2020-03-27",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Irreversible Entanglements are a free jazz group formed at a protest against police violence in New York, featuring poet Moor Mother. Who Sent You? combines urgent poetry about Black liberation with intense improvisation. They became one of the most celebrated groups in contemporary political jazz."
  },
  {
    "id": "shabaka-and-the-ancestors-we-are-sent-here-by-history",
    "title": "We Are Sent Here by History",
    "artist": "Shabaka and the Ancestors",
    "releaseDate": "2020-03-13",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Shabaka Hutchings is a London saxophonist who led several bands, including Sons of Kemet. Shabaka and the Ancestors is his group with South African musicians. We Are Sent Here by History, released on Impulse!, is about the end of humanity and how to face it."
  },
  {
    "id": "angel-bat-dawid-the-oracle",
    "title": "The Oracle",
    "artist": "Angel Bat Dawid",
    "releaseDate": "2019-05-24",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Angel Bat Dawid is a clarinetist, singer and composer from Chicago. She recorded much of The Oracle alone on her phone, layering clarinet, voice, piano and percussion. Released on the label International Anthem, its spiritual, homemade sound earned wide praise."
  },
  {
    "id": "makaya-mccraven-universal-beings",
    "title": "Universal Beings",
    "artist": "Makaya McCraven",
    "releaseDate": "2018-10-26",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Drummer Makaya McCraven is known as a \"beat scientist.\" He records long live improvisations, then edits and loops them like a hip-hop producer. Universal Beings captures sessions in Chicago, New York, London and Los Angeles with musicians including harpist Brandee Younger and saxophonist Nubya Garcia, mapping the new jazz scenes of those cities."
  },
  {
    "id": "jaimie-branch-fly-or-die",
    "title": "Fly or Die",
    "artist": "Jaimie Branch",
    "releaseDate": "2017-05-26",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Trumpeter Jaimie Branch came up in Chicago's experimental jazz scene before personal struggles pulled her away from music for a time. Fly or Die, her first album as leader, mixes free jazz with punk energy, cello and drums. It was hailed by critics as a bold debut. Branch died in 2022 at age 39."
  },
  {
    "id": "thundercat-drunk",
    "title": "Drunk",
    "artist": "Thundercat",
    "releaseDate": "2017-02-24",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Thundercat is bassist Stephen Bruner, who played with the punk band Suicidal Tendencies and on Kendrick Lamar's To Pimp a Butterfly. Drunk is a funny, sad album full of short songs about cats, video games and loneliness. Guests include Kendrick Lamar, Pharrell, and 1980s soft rock singers Michael McDonald and Kenny Loggins."
  },
  {
    "id": "alfa-mist-antiphon",
    "title": "Antiphon",
    "artist": "Alfa Mist",
    "releaseDate": "2017",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Alfa Mist is a London producer and pianist who started out making hip-hop beats before teaching himself jazz. Antiphon, released on his own label, is a mellow, thoughtful album built around conversations with his brothers about growing up in east London. It found a wide audience online."
  },
  {
    "id": "yussef-kamaal-black-focus",
    "title": "Black Focus",
    "artist": "Yussef Kamaal",
    "releaseDate": "2016-11-04",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Yussef Kamaal were London drummer Yussef Dayes and keyboardist Kamaal Williams. Black Focus mixes jazz improvisation with broken beat, funk and hip-hop rhythms from London club culture. It became a key album in the new London jazz scene, though the duo split soon after."
  },
  {
    "id": "jacob-collier-in-my-room",
    "title": "In My Room",
    "artist": "Jacob Collier",
    "releaseDate": "2016-07-01",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jacob Collier grew up in London, where his mother was a violinist and teacher. He became famous for YouTube videos where he sang and played every part himself in split-screen. In My Room was recorded entirely in his bedroom, and his complex vocal harmonies won him two Grammys for arrangements on the album."
  },
  {
    "id": "kamasi-washington-the-epic",
    "title": "The Epic",
    "artist": "Kamasi Washington",
    "releaseDate": "2015-05-05",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Saxophonist Kamasi Washington played with Kendrick Lamar and Snoop Dogg before releasing The Epic, a three-hour debut with a choir, strings and a ten-piece band. It came out of a month-long recording marathon in Los Angeles with his childhood friends from the West Coast Get Down collective. Its huge, spiritual sound brought jazz to new young audiences."
  },
  {
    "id": "christian-scott-atunde-adjuah-stretch-music",
    "title": "Stretch Music",
    "artist": "Christian Scott aTunde Adjuah",
    "releaseDate": "2015",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Christian Scott aTunde Adjuah is a trumpeter from New Orleans, the nephew of saxophonist Donald Harrison. He coined the term \"stretch music\" for his blend of jazz with hip-hop, rock and West African rhythms. The album also features flutist Elena Pinderhughes."
  },
  {
    "id": "tony-bennett-and-lady-gaga-cheek-to-cheek",
    "title": "Cheek to Cheek",
    "artist": "Tony Bennett & Lady Gaga",
    "releaseDate": "2014-09-19",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tony Bennett, then 88, and Lady Gaga met at a charity event and bonded over their love of the Great American Songbook. Cheek to Cheek showed Gaga's jazz chops and introduced Bennett to younger audiences. It won the Grammy for Best Traditional Pop Vocal Album, and their partnership continued with Love for Sale in 2021, Bennett's last album."
  },
  {
    "id": "badbadnotgood-iii",
    "title": "III",
    "artist": "BADBADNOTGOOD",
    "releaseDate": "2014-05-06",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "BADBADNOTGOOD were students in the jazz program at Humber College in Toronto when a video of them playing hip-hop covers caught Tyler, the Creator's attention. III was their first album of mostly original music, blending jazz with hip-hop beats and electronic sounds. They later made a full album with Ghostface Killah and worked with singers like Kali Uchis."
  },
  {
    "id": "snarky-puppy-we-like-it-here",
    "title": "We Like It Here",
    "artist": "Snarky Puppy",
    "releaseDate": "2014-02-25",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Snarky Puppy began as a student band at the University of North Texas led by bassist Michael League. They recorded their albums live with small audiences wearing headphones in the room. We Like It Here, recorded in the Netherlands, includes \"Lingus,\" famous for keyboardist Cory Henry's dazzling solo. The band won several Grammys and brought jazz fusion to YouTube."
  },
  {
    "id": "gregory-porter-liquid-spirit",
    "title": "Liquid Spirit",
    "artist": "Gregory Porter",
    "releaseDate": "2013-09-02",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Gregory Porter grew up in Bakersfield, California, and was a college football player until a shoulder injury ended his career. He turned to singing and performed on Broadway before releasing his own jazz albums, always wearing a distinctive hat. Liquid Spirit won the Grammy for Best Jazz Vocal Album, and a remix of the title track by German DJ Claptone became a club hit."
  },
  {
    "id": "cecile-mclorin-salvant-womanchild",
    "title": "WomanChild",
    "artist": "Cécile McLorin Salvant",
    "releaseDate": "2013-05-07",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Cécile McLorin Salvant was born in Miami to a Haitian father and French mother and studied classical voice and law in France. She won the Thelonious Monk International Jazz Vocals Competition in 2010. WomanChild, her debut on a major label, mixes old blues and forgotten songs with her theatrical, inventive singing."
  },
  {
    "id": "tigran-hamasyan-shadow-theater",
    "title": "Shadow Theater",
    "artist": "Tigran Hamasyan",
    "releaseDate": "2013",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Tigran Hamasyan is an Armenian pianist who won the Thelonious Monk International Jazz Piano Competition in 2006. Shadow Theater combines jazz with Armenian folk melodies, electronic textures and progressive metal influences. His mixture of genres has won fans beyond jazz."
  },
  {
    "id": "robert-glasper-experiment-black-radio",
    "title": "Black Radio",
    "artist": "Robert Glasper Experiment",
    "releaseDate": "2012-02-28",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pianist Robert Glasper grew up in Houston playing in church, and was equally at home in jazz and hip-hop. Black Radio blends the two with soul, featuring guest singers like Erykah Badu and Lalah Hathaway, plus a cover of Nirvana's \"Smells Like Teen Spirit.\" It won the Grammy for Best R&B Album, which showed how much he blurred genre lines."
  },
  {
    "id": "michael-buble-christmas",
    "title": "Christmas",
    "artist": "Michael Bublé",
    "releaseDate": "2011-10-21",
    "genre": "Jazz",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Canadian singer Michael Bublé grew up listening to his grandfather's records of Frank Sinatra and Bing Crosby, and built his career reviving big band swing. His Christmas album, full of classic carols arranged in swinging jazz style, became one of the best-selling holiday albums ever. It returns to the charts every December, and it has topped Billboard's jazz chart for many holiday seasons."
  },
  {
    "id": "matana-roberts-coin-coin-chapter-one-gens-de-couleur-libres",
    "title": "Coin Coin Chapter One: Gens de couleur libres",
    "artist": "Matana Roberts",
    "releaseDate": "2011",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Matana Roberts is a saxophonist and composer from Chicago. Coin Coin is a multi-part project exploring her family's history and the history of African Americans, named after Marie Thérèse Coincoin, a woman born into slavery in Louisiana who became a free landowner. It blends jazz, spoken word and folk songs."
  },
  {
    "id": "ambrose-akinmusire-when-the-heart-emerges-glistening",
    "title": "When the Heart Emerges Glistening",
    "artist": "Ambrose Akinmusire",
    "releaseDate": "2011",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Ambrose Akinmusire is a trumpeter from Oakland, California, who won the Thelonious Monk International Jazz Competition in 2007. When the Heart Emerges Glistening, his Blue Note debut, was produced by pianist Jason Moran. Its moody, adventurous compositions earned wide acclaim."
  },
  {
    "id": "esperanza-spalding-chamber-music-society",
    "title": "Chamber Music Society",
    "artist": "Esperanza Spalding",
    "releaseDate": "2010-08-17",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Esperanza Spalding grew up in Portland, Oregon, and played violin in a community orchestra as a child before falling in love with the bass. Chamber Music Society blends jazz with classical strings and Brazilian influences. In 2011, she won the Grammy for Best New Artist, beating Justin Bieber, a shock that made her briefly famous among pop fans."
  },
  {
    "id": "michael-buble-crazy-love",
    "title": "Crazy Love",
    "artist": "Michael Bublé",
    "releaseDate": "2009-10-09",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Michael Bublé is a Canadian singer who grew up loving his grandfather's jazz records. Crazy Love mixes standards with pop songs, and \"Haven't Met You Yet,\" which he co-wrote, became a hit. The album debuted at number one in several countries and won a Grammy."
  },
  {
    "id": "vijay-iyer-trio-historicity",
    "title": "Historicity",
    "artist": "Vijay Iyer Trio",
    "releaseDate": "2009",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Vijay Iyer is an American pianist, the son of Indian immigrants, who also earned a PhD studying music cognition. Historicity, with his trio, reworks songs by M.I.A., Stevie Wonder and Leonard Bernstein. It was nominated for a Grammy and topped several critics' polls."
  },
  {
    "id": "esperanza-spalding-esperanza",
    "title": "Esperanza",
    "artist": "Esperanza Spalding",
    "releaseDate": "2008-05-20",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Esperanza Spalding grew up in Portland, Oregon, and taught herself several instruments before settling on bass. She became one of the youngest instructors at Berklee College of Music. Esperanza mixes jazz with Brazilian music and sung lyrics in English, Spanish and Portuguese. In 2011, she won the Grammy for Best New Artist."
  },
  {
    "id": "michael-buble-it-s-time",
    "title": "It's Time",
    "artist": "Michael Bublé",
    "releaseDate": "2005-02-08",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Michael Bublé grew up in Burnaby, near Vancouver, and fell in love with old swing records through his grandfather. His big break came when he sang at the wedding of the daughter of former Canadian prime minister Brian Mulroney, who introduced him to producer David Foster. It's Time includes \"Feeling Good\" and \"Home,\" his first big hit as a songwriter."
  },
  {
    "id": "norah-jones-feels-like-home",
    "title": "Feels Like Home",
    "artist": "Norah Jones",
    "releaseDate": "2004-02-10",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After the huge success of Come Away with Me, Norah Jones made Feels Like Home with more country and folk influences. It includes \"Sunrise\" and a duet with Dolly Parton. It sold one million copies in its first week in the US."
  },
  {
    "id": "jamie-cullum-twentysomething",
    "title": "Twentysomething",
    "artist": "Jamie Cullum",
    "releaseDate": "2003-10-20",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jamie Cullum is a British singer and pianist who started out playing in hotels and bars. Twentysomething mixes jazz standards with covers of Jimi Hendrix and Radiohead. It became one of the best-selling jazz albums in UK history."
  },
  {
    "id": "michael-buble-michael-buble",
    "title": "Michael Bublé",
    "artist": "Michael Bublé",
    "releaseDate": "2003-02-11",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Michael Bublé was discovered after he sang at a wedding where former Canadian prime minister Brian Mulroney heard him and introduced him to producer David Foster. His debut album includes standards like \"Fever\" and \"Kissing a Fool,\" and a version of the Bee Gees' \"How Can You Mend a Broken Heart.\""
  },
  {
    "id": "esbjorn-svensson-trio-seven-days-of-falling",
    "title": "Seven Days of Falling",
    "artist": "Esbjörn Svensson Trio",
    "releaseDate": "2003",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Esbjörn Svensson Trio, known as e.s.t., were a Swedish piano trio who mixed jazz with rock, pop and electronic effects. They became one of the most popular European jazz groups of the 2000s. Svensson died in a scuba diving accident in 2008."
  },
  {
    "id": "norah-jones-come-away-with-me",
    "title": "Come Away with Me",
    "artist": "Norah Jones",
    "releaseDate": "2002-02-26",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Norah Jones, daughter of sitar master Ravi Shankar, was a little-known singer in New York clubs when Blue Note signed her. Her debut, a quiet mix of jazz, folk and country, was meant to be a modest release, but it became a word-of-mouth hit, selling millions of copies. It won eight Grammys, including Album of the Year, and \"Don't Know Why\" became a classic."
  },
  {
    "id": "brad-mehldau-largo",
    "title": "Largo",
    "artist": "Brad Mehldau",
    "releaseDate": "2002",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Brad Mehldau is a pianist known for his trio recordings and for covering songs by Radiohead and the Beatles. Largo was made with producer Jon Brion, who added unusual instruments, studio effects and rock drummers. It includes versions of Radiohead's \"Paranoid Android\" and the Beatles' \"Dear Prudence.\""
  },
  {
    "id": "diana-krall-the-look-of-love",
    "title": "The Look of Love",
    "artist": "Diana Krall",
    "releaseDate": "2001-09-18",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Diana Krall is a pianist and singer from Nanaimo, British Columbia, who studied at Berklee College of Music. The Look of Love features lush arrangements by Claus Ogerman, who had worked with Frank Sinatra. It became one of the best-selling jazz albums of its time. She later married Elvis Costello."
  },
  {
    "id": "kenny-g-breathless",
    "title": "Breathless",
    "artist": "Kenny G",
    "releaseDate": "1992-11-24",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kenny G is a saxophonist from Seattle who became the face of smooth jazz. Breathless, with \"Forever in Love\" and \"The Moment,\" became the best-selling instrumental album of all time. Many jazz musicians criticized his music, but he became hugely popular, and his \"Going Home\" is played to close shops across China."
  },
  {
    "id": "harry-connick-jr-when-harry-met-sally",
    "title": "When Harry Met Sally...",
    "artist": "Harry Connick Jr.",
    "releaseDate": "1989",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Harry Connick Jr. is a pianist and singer from New Orleans who was taught by James Booker and Ellis Marsalis. Director Rob Reiner chose him to record the standards for the film When Harry Met Sally... The soundtrack made him a star and won him his first Grammy."
  },
  {
    "id": "hailu-mergia-hailu-mergia-and-his-classical-instrument",
    "title": "Hailu Mergia & His Classical Instrument",
    "artist": "Hailu Mergia",
    "releaseDate": "1985",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Hailu Mergia was a keyboardist with the Walias Band in Addis Ababa, Ethiopia. After moving to the United States, he recorded this cassette alone on accordion, keyboards and drum machine, and later worked as a taxi driver in Washington, D.C. In 2013, the label Awesome Tapes from Africa reissued it, and he returned to performing worldwide."
  },
  {
    "id": "grover-washington-jr-winelight",
    "title": "Winelight",
    "artist": "Grover Washington Jr.",
    "releaseDate": "1980",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Grover Washington Jr. was a saxophonist from Buffalo, New York, who helped create smooth jazz. Winelight includes \"Just the Two of Us,\" sung by Bill Withers, which became a hit and won a Grammy. The song has been widely sampled and covered, including by Will Smith."
  },
  {
    "id": "sun-ra-lanquidity",
    "title": "Lanquidity",
    "artist": "Sun Ra",
    "releaseDate": "1978",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Lanquidity is one of Sun Ra's most relaxed albums, with electric piano, funk bass and slow, hypnotic grooves. Recorded in New York with a smaller version of his Arkestra, it sounds like late-night cosmic soul. Little noticed at first, it later found new fans among DJs and electronic producers."
  },
  {
    "id": "keith-jarrett-my-song",
    "title": "My Song",
    "artist": "Keith Jarrett",
    "releaseDate": "1978",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "My Song was recorded by Keith Jarrett's European quartet with Norwegian saxophonist Jan Garbarek. Released on ECM, the German label known for its clean, spacious sound, it features gentle, folk-like melodies. Its warm title track is one of Jarrett's most-loved recordings."
  },
  {
    "id": "weather-report-heavy-weather",
    "title": "Heavy Weather",
    "artist": "Weather Report",
    "releaseDate": "1977",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Weather Report were a jazz fusion band co-led by keyboardist Joe Zawinul and saxophonist Wayne Shorter. Heavy Weather features bassist Jaco Pastorius, whose singing, melodic fretless bass changed the instrument. Zawinul's \"Birdland\" pays tribute to the New York jazz club named after Charlie Parker. It became the best-selling album of their career."
  },
  {
    "id": "george-benson-breezin",
    "title": "Breezin'",
    "artist": "George Benson",
    "releaseDate": "1976-03-17",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "George Benson was a jazz guitarist who had played with organist Jack McDuff. On Breezin', he also sang, and his version of \"This Masquerade\" became a hit. It became the first jazz album to reach number one on the Billboard 200, and it won a Grammy, making Benson a crossover star."
  },
  {
    "id": "jaco-pastorius-jaco-pastorius",
    "title": "Jaco Pastorius",
    "artist": "Jaco Pastorius",
    "releaseDate": "1976",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jaco Pastorius removed the frets from his electric bass, creating a smooth, singing sound. His self-titled debut showed off his astonishing technique on tracks like \"Donna Lee.\" He joined Weather Report soon after. Pastorius struggled with bipolar disorder and died in 1987 after being beaten by a nightclub bouncer."
  },
  {
    "id": "roy-ayers-ubiquity-everybody-loves-the-sunshine",
    "title": "Everybody Loves the Sunshine",
    "artist": "Roy Ayers Ubiquity",
    "releaseDate": "1976",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Roy Ayers was a vibraphone player from Los Angeles who was given a pair of mallets by Lionel Hampton as a child. Everybody Loves the Sunshine mixes jazz with soul and funk, and its warm title song became one of the most sampled tracks in hip-hop, used by Mary J. Blige and many others."
  },
  {
    "id": "pat-metheny-bright-size-life",
    "title": "Bright Size Life",
    "artist": "Pat Metheny",
    "releaseDate": "1976",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pat Metheny grew up in Missouri and became a guitar teacher at Berklee at 19. His debut album, Bright Size Life, was recorded as a trio with bassist Jaco Pastorius. Its clean, lyrical guitar sound set the tone for his long career, during which he won 20 Grammys."
  },
  {
    "id": "keith-jarrett-the-koln-concert",
    "title": "The Köln Concert",
    "artist": "Keith Jarrett",
    "releaseDate": "1975",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "In January 1975, 17-year-old promoter Vera Brandes organized a Keith Jarrett concert at the Cologne Opera House, but the wrong piano was delivered: a small, out-of-tune instrument with sticky keys. Exhausted and in pain, Jarrett nearly refused to play, but he improvised for over an hour, working around the piano's flaws. The recording became the best-selling solo piano album in history."
  },
  {
    "id": "don-cherry-brown-rice",
    "title": "Brown Rice",
    "artist": "Don Cherry",
    "releaseDate": "1975",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Trumpeter Don Cherry played with Ornette Coleman in the 1950s and later traveled the world, absorbing music from India, Africa and Scandinavia. Brown Rice mixes jazz with Indian and African influences, featuring electric bass, drones and chanting. Cherry was stepfather to pop singer Neneh Cherry."
  },
  {
    "id": "lonnie-liston-smith-and-the-cosmic-echoes-expansions",
    "title": "Expansions",
    "artist": "Lonnie Liston Smith and the Cosmic Echoes",
    "releaseDate": "1975",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Lonnie Liston Smith played keyboards with Pharoah Sanders and Miles Davis before leading his own band. Expansions blends spiritual jazz with funk and soul, using electric piano and synthesizers. Its title track, calling for spiritual awakening, later became a favorite of DJs in the UK."
  },
  {
    "id": "idris-muhammad-promise-of-the-sun",
    "title": "Promise of the Sun",
    "artist": "Idris Muhammad",
    "releaseDate": "1974",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Idris Muhammad was a drummer from New Orleans who converted to Islam and changed his name from Leo Morris. He played on many soul and jazz records. Promise of the Sun is a spiritual soul-jazz album with a warm, funky groove. His later album Power of Soul is better known, but this record is a favorite among collectors."
  },
  {
    "id": "herbie-hancock-head-hunters",
    "title": "Head Hunters",
    "artist": "Herbie Hancock",
    "releaseDate": "1973-10-26",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After years of experimental jazz, pianist Herbie Hancock wanted to make music people could dance to. Inspired by Sly Stone and his Buddhist practice, he formed a new band and recorded Head Hunters, using synthesizers and funky grooves. \"Chameleon\" became a jazz-funk classic. It became one of the best-selling jazz albums of its time."
  },
  {
    "id": "sun-ra-space-is-the-place",
    "title": "Space Is the Place",
    "artist": "Sun Ra",
    "releaseDate": "1973",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sun Ra claimed he came from Saturn and led his Arkestra in costumes inspired by ancient Egypt and outer space. Space Is the Place, the soundtrack to his film of the same name, imagines Black people leaving Earth to start a new civilization on another planet. The music swings between big band, chants and cosmic free jazz."
  },
  {
    "id": "chick-corea-and-return-to-forever-light-as-a-feather",
    "title": "Light as a Feather",
    "artist": "Chick Corea and Return to Forever",
    "releaseDate": "1973",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pianist Chick Corea played with Miles Davis before forming Return to Forever, which mixed jazz with Brazilian music. Light as a Feather features Brazilian singer Flora Purim and her husband, percussionist Airto Moreira. It includes \"Spain,\" which opens with a quote from Rodrigo's Concierto de Aranjuez and became one of the most-played jazz standards of its era."
  },
  {
    "id": "mulatu-astatke-mulatu-of-ethiopia",
    "title": "Mulatu of Ethiopia",
    "artist": "Mulatu Astatke",
    "releaseDate": "1972",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mulatu Astatke studied music in London, New York and Boston, where he was the first African student at Berklee. He combined Ethiopian scales with jazz and Latin rhythms, creating Ethio-jazz. Mulatu of Ethiopia, recorded in New York, is one of the purest expressions of the style. His music reached new fans after appearing in Jim Jarmusch's film Broken Flowers."
  },
  {
    "id": "archie-shepp-attica-blues",
    "title": "Attica Blues",
    "artist": "Archie Shepp",
    "releaseDate": "1972",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Archie Shepp was a saxophonist and playwright known for his political music. Attica Blues was a response to the 1971 Attica prison uprising in New York, in which dozens of people were killed. It mixes free jazz with soul, gospel and funk, using a large ensemble with strings and singers."
  },
  {
    "id": "alice-coltrane-journey-in-satchidananda",
    "title": "Journey in Satchidananda",
    "artist": "Alice Coltrane",
    "releaseDate": "1971",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "After John Coltrane's death in 1967, his widow Alice, a pianist and harpist, turned to Hindu spirituality and studied with the guru Swami Satchidananda. Journey in Satchidananda blends jazz with Indian music, featuring tanpura drone and her flowing harp alongside saxophonist Pharoah Sanders. It became a classic of spiritual jazz."
  },
  {
    "id": "doug-carn-infant-eyes",
    "title": "Infant Eyes",
    "artist": "Doug Carn",
    "releaseDate": "1971",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Doug Carn was a pianist and organist who released several records on the Los Angeles label Black Jazz Records. On Infant Eyes, his then-wife Jean Carn sings lyrics he wrote for jazz tunes by John Coltrane, Wayne Shorter and others. Its spiritual, soulful sound was later rediscovered by collectors and sampled by hip-hop producers."
  },
  {
    "id": "joe-mcphee-nation-time",
    "title": "Nation Time",
    "artist": "Joe McPhee",
    "releaseDate": "1971",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Joe McPhee is a saxophonist and trumpeter from Poughkeepsie, New York. Nation Time was recorded live at Vassar College, and its title track borrows a chant from a poem by Amiri Baraka. The music mixes free jazz with funk grooves and electric organ. It was released on a tiny local label and later reissued to acclaim."
  },
  {
    "id": "pharoah-sanders-thembi",
    "title": "Thembi",
    "artist": "Pharoah Sanders",
    "releaseDate": "1971",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Pharoah Sanders played with John Coltrane in his final years. Thembi, named after his wife, mixes spiritual jazz with African and Indian sounds. He plays several unusual instruments, and \"Astral Traveling\" features a calm, floating electric piano by Lonnie Liston Smith."
  },
  {
    "id": "mahavishnu-orchestra-the-inner-mounting-flame",
    "title": "The Inner Mounting Flame",
    "artist": "Mahavishnu Orchestra",
    "releaseDate": "1971",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Mahavishnu Orchestra was led by English guitarist John McLaughlin, who had played on Miles Davis's Bitches Brew. The band combined jazz improvisation with rock volume and Indian-influenced rhythms in complex time signatures. Drummer Billy Cobham and violinist Jerry Goodman matched McLaughlin's speed and intensity."
  },
  {
    "id": "miles-davis-bitches-brew",
    "title": "Bitches Brew",
    "artist": "Miles Davis",
    "releaseDate": "1970-03-30",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "By 1969, Miles Davis was fascinated by Jimi Hendrix and Sly Stone. For Bitches Brew he gathered a large group with multiple keyboards, drums and bass, and let them jam over loose sketches. Producer Teo Macero then edited the tapes into long pieces. The result launched jazz fusion and sold far more than Davis's earlier work. The cover was painted by Mati Klarwein."
  },
  {
    "id": "marion-brown-afternoon-of-a-georgia-faun",
    "title": "Afternoon of a Georgia Faun",
    "artist": "Marion Brown",
    "releaseDate": "1970",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Saxophonist Marion Brown grew up in Atlanta, Georgia. Afternoon of a Georgia Faun, released on the German label ECM, is a quiet, impressionistic piece inspired by the sounds of nature in his home state. Musicians including Chick Corea and Anthony Braxton play percussion, small instruments and found objects to create the atmosphere of a summer afternoon."
  },
  {
    "id": "freddie-hubbard-red-clay",
    "title": "Red Clay",
    "artist": "Freddie Hubbard",
    "releaseDate": "1970",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Freddie Hubbard was a trumpeter from Indianapolis who played on many classic Blue Note albums. Red Clay, recorded for the label CTI, mixes jazz with soul and funk grooves, featuring Herbie Hancock and Joe Henderson. The title track became a standard, and the album helped shape 1970s jazz fusion."
  },
  {
    "id": "lee-morgan-live-at-the-lighthouse",
    "title": "Live at the Lighthouse",
    "artist": "Lee Morgan",
    "releaseDate": "1970",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Lee Morgan recorded Live at the Lighthouse over several nights at the famous Hermosa Beach club in California, with a band including saxophonist Bennie Maupin. Its long, searching performances show a different side of Morgan than his hit \"The Sidewinder.\" He was killed less than two years later."
  },
  {
    "id": "alice-coltrane-ptah-the-el-daoud",
    "title": "Ptah, the El Daoud",
    "artist": "Alice Coltrane",
    "releaseDate": "1970",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Alice Coltrane was a pianist and harpist who married John Coltrane and played in his last band. Ptah, the El Daoud, named after an Egyptian god, features saxophonists Pharoah Sanders and Joe Henderson. Its meditative modal jazz reflected her growing spiritual interests."
  },
  {
    "id": "art-ensemble-of-chicago-les-stances-a-sophie",
    "title": "Les Stances à Sophie",
    "artist": "Art Ensemble of Chicago",
    "releaseDate": "1970",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "The Art Ensemble of Chicago grew out of the AACM, a Chicago collective of experimental Black musicians, and performed in face paint and African costumes. Les Stances à Sophie was recorded in Paris as a soundtrack for a French film. It features singer Fontella Bass, famous for \"Rescue Me,\" and mixes free jazz with funk."
  },
  {
    "id": "miles-davis-in-a-silent-way",
    "title": "In a Silent Way",
    "artist": "Miles Davis",
    "releaseDate": "1969-07-30",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "In a Silent Way marked Miles Davis's move toward electric jazz. He brought in three keyboard players, including Herbie Hancock and Joe Zawinul, and British guitarist John McLaughlin. Producer Teo Macero edited the long, calm improvisations into two side-long pieces, even repeating sections. Its ambient, floating mood paved the way for Bitches Brew."
  },
  {
    "id": "pharoah-sanders-karma",
    "title": "Karma",
    "artist": "Pharoah Sanders",
    "releaseDate": "1969",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pharoah Sanders played with John Coltrane in his final years. Karma is dominated by the 32-minute \"The Creator Has a Master Plan,\" with singer Leon Thomas yodeling over ecstatic saxophone. It mixes free jazz with African and Indian influences, and is one of the defining records of spiritual jazz."
  },
  {
    "id": "moondog-moondog",
    "title": "Moondog",
    "artist": "Moondog",
    "releaseDate": "1969",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Moondog was Louis Hardin, a blind composer who lived on the streets of New York for years, standing on Sixth Avenue dressed as a Viking with a horned helmet. He invented his own instruments and wrote pieces mixing jazz, classical counterpoint and Native American rhythms. His 1969 album with an orchestra brought him wider recognition."
  },
  {
    "id": "anthony-braxton-for-alto",
    "title": "For Alto",
    "artist": "Anthony Braxton",
    "releaseDate": "1969",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "For Alto is a double album of solo alto saxophone, believed to be the first full album of its kind in jazz. Anthony Braxton, a Chicago musician who also loved chess and mathematics, titled his pieces with diagrams instead of words. It opened the door to solo improvised saxophone music."
  },
  {
    "id": "louis-armstrong-what-a-wonderful-world",
    "title": "What a Wonderful World",
    "artist": "Louis Armstrong",
    "releaseDate": "1968",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Louis Armstrong grew up poor in New Orleans and became jazz's first great soloist. Late in his career, he recorded \"What a Wonderful World,\" a gentle song of hope during a time of war and civil unrest. The head of his US label disliked it and barely promoted it, but it topped the UK charts. Decades later, it became famous again through the 1987 film Good Morning, Vietnam."
  },
  {
    "id": "dorothy-ashby-afro-harping",
    "title": "Afro-Harping",
    "artist": "Dorothy Ashby",
    "releaseDate": "1968",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Dorothy Ashby was a Detroit musician who proved the harp could swing, playing it like a jazz guitar or piano. Afro-Harping blends jazz, soul and African influences with strings and percussion. It was overlooked at the time, but hip-hop producers later sampled it, and Ashby is now recognized as a pioneer of jazz harp."
  },
  {
    "id": "herbie-hancock-speak-like-a-child",
    "title": "Speak Like a Child",
    "artist": "Herbie Hancock",
    "releaseDate": "1968",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "On Speak Like a Child, Herbie Hancock used an unusual group of alto flute, flugelhorn and bass trombone to create soft, airy harmonies. It is one of the most gentle and lyrical albums in Hancock's career."
  },
  {
    "id": "chick-corea-now-he-sings-now-he-sobs",
    "title": "Now He Sings, Now He Sobs",
    "artist": "Chick Corea",
    "releaseDate": "1968",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Chick Corea recorded Now He Sings, Now He Sobs with bassist Miroslav Vitouš and drummer Roy Haynes. Its title comes from the I Ching. The trio's interactive, crystalline playing became a model for jazz piano trios. Months later, Corea joined Miles Davis's electric band."
  },
  {
    "id": "miles-davis-miles-smiles",
    "title": "Miles Smiles",
    "artist": "Miles Davis",
    "releaseDate": "1967-02-16",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Miles Smiles was made by Miles Davis's second great quintet: Wayne Shorter, Herbie Hancock, Ron Carter and the teenage drummer Tony Williams. Recorded over two days, it is loose and adventurous, with \"Footprints\" and \"Freedom Jazz Dance.\" The quintet stretched song forms while keeping a swinging pulse."
  },
  {
    "id": "charles-lloyd-forest-flower",
    "title": "Forest Flower",
    "artist": "Charles Lloyd",
    "releaseDate": "1967",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Saxophonist Charles Lloyd recorded Forest Flower live at the 1966 Monterey Jazz Festival, with a young Keith Jarrett on piano. It became one of the first jazz albums to sell a million copies, and Lloyd's quartet played at rock venues like the Fillmore, alongside the Grateful Dead."
  },
  {
    "id": "mccoy-tyner-the-real-mccoy",
    "title": "The Real McCoy",
    "artist": "McCoy Tyner",
    "releaseDate": "1967",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "McCoy Tyner was the pianist in John Coltrane's classic quartet. After leaving the group, he recorded The Real McCoy, his first album for Blue Note, with saxophonist Joe Henderson and drummer Elvin Jones. His powerful, chord-heavy style made him one of the most influential jazz pianists."
  },
  {
    "id": "wayne-shorter-speak-no-evil",
    "title": "Speak No Evil",
    "artist": "Wayne Shorter",
    "releaseDate": "1966",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Saxophonist Wayne Shorter was a member of Miles Davis's quintet when he recorded Speak No Evil for Blue Note. The title and themes come from dreams and folklore of witches and ghosts, and the woman on the cover is his then-wife, Teruko. The compositions are moody and mysterious, and several became jazz standards."
  },
  {
    "id": "cannonball-adderley-quintet-mercy-mercy-mercy-live-at-the-club",
    "title": "Mercy, Mercy, Mercy! Live at \"The Club\"",
    "artist": "Cannonball Adderley Quintet",
    "releaseDate": "1966",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Saxophonist Cannonball Adderley's quintet recorded this album in front of a small invited audience in a Los Angeles studio, set up to sound like a club. Its title track, written by Austrian keyboardist Joe Zawinul on electric piano, became a surprise pop hit with its gospel feel. Adderley's warm spoken introductions add to the friendly atmosphere."
  },
  {
    "id": "patty-waters-sings",
    "title": "Sings",
    "artist": "Patty Waters",
    "releaseDate": "1966",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Patty Waters was a singer who was recommended to the label ESP-Disk by saxophonist Albert Ayler. Her album Sings has short, quiet ballads on one side and, on the other, a 14-minute version of the folk song \"Black Is the Color of My True Love's Hair\" that dissolves into screams and moans. It influenced avant-garde vocalists from Yoko Ono to Diamanda Galás."
  },
  {
    "id": "john-coltrane-ascension",
    "title": "Ascension",
    "artist": "John Coltrane",
    "releaseDate": "1966",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Ascension is a single 40-minute piece of collective free improvisation by eleven musicians, including Pharoah Sanders, Archie Shepp, Freddie Hubbard and Marion Brown. Short written passages alternate with roaring group sections and solos. It was a turning point in Coltrane's move toward free jazz, and it divided listeners."
  },
  {
    "id": "bobby-hutcherson-happenings",
    "title": "Happenings",
    "artist": "Bobby Hutcherson",
    "releaseDate": "1966",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Bobby Hutcherson played the vibraphone and was one of the most adventurous Blue Note artists of the 1960s. Happenings, with pianist Herbie Hancock, includes \"Little B's Poem,\" a gentle waltz written for his son, and Hutcherson's version of Hancock's \"Maiden Voyage.\""
  },
  {
    "id": "joe-henderson-inner-urge",
    "title": "Inner Urge",
    "artist": "Joe Henderson",
    "releaseDate": "1966",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Joe Henderson was a saxophonist from Lima, Ohio, known for his gruff tone and inventive solos. Inner Urge, recorded with McCoy Tyner and Elvin Jones, is a tense, searching album. Henderson said the title track reflected his frustration with life in New York."
  },
  {
    "id": "larry-young-unity",
    "title": "Unity",
    "artist": "Larry Young",
    "releaseDate": "1966",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Larry Young played the Hammond organ, but unlike most organists who played bluesy soul jazz, he brought the modal style of John Coltrane to the instrument. Unity, with Joe Henderson, Woody Shaw and Elvin Jones, is considered his masterpiece. He later played with Miles Davis and Tony Williams."
  },
  {
    "id": "cecil-taylor-unit-structures",
    "title": "Unit Structures",
    "artist": "Cecil Taylor",
    "releaseDate": "1966",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Cecil Taylor was a classically trained pianist who played free jazz with ferocious energy, treating the piano like a set of drums. Unit Structures, recorded for Blue Note, is a complex group work built from structured sections. He continued performing into his eighties."
  },
  {
    "id": "herbie-hancock-maiden-voyage",
    "title": "Maiden Voyage",
    "artist": "Herbie Hancock",
    "releaseDate": "1965-05-17",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Herbie Hancock was a member of Miles Davis's quintet when he recorded Maiden Voyage, a concept album about the sea. The title track was first written for a men's cologne commercial. With trumpeter Freddie Hubbard and Davis's rhythm section, the album has an open, airy sound that became a model for modal jazz."
  },
  {
    "id": "john-coltrane-a-love-supreme",
    "title": "A Love Supreme",
    "artist": "John Coltrane",
    "releaseDate": "1965",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "In 1957, John Coltrane overcame heroin addiction and later wrote that he experienced a spiritual awakening. A Love Supreme, recorded in a single session in December 1964 with his classic quartet, is his offering of thanks to God. It is a four-part suite, and in the final part, \"Psalm,\" Coltrane plays his saxophone as if reciting a devotional poem printed in the liner notes, one syllable per note."
  },
  {
    "id": "horace-silver-song-for-my-father",
    "title": "Song for My Father",
    "artist": "Horace Silver",
    "releaseDate": "1965",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pianist Horace Silver's father came from Cape Verde, off the coast of West Africa, and played folk music at family gatherings. The title track of Song for My Father draws on that music and on Brazilian bossa nova, and the cover is a photo of his father. Its opening bass line was later borrowed in Steely Dan's \"Rikki Don't Lose That Number.\""
  },
  {
    "id": "vince-guaraldi-trio-a-charlie-brown-christmas",
    "title": "A Charlie Brown Christmas",
    "artist": "Vince Guaraldi Trio",
    "releaseDate": "1965",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Producer Lee Mendelson heard pianist Vince Guaraldi's song \"Cast Your Fate to the Wind\" on the radio and hired him to score a Peanuts TV special. Network executives worried that a jazz soundtrack and a children's choir would flop, but A Charlie Brown Christmas became a beloved tradition. \"Linus and Lucy\" and \"Christmas Time Is Here\" made it one of the best-selling jazz albums ever."
  },
  {
    "id": "nina-simone-i-put-a-spell-on-you",
    "title": "I Put a Spell on You",
    "artist": "Nina Simone",
    "releaseDate": "1965",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Nina Simone was a classically trained pianist who wanted to be the first Black concert pianist in America, but was rejected by the Curtis Institute, which she believed was because of racism. She turned to singing in nightclubs. I Put a Spell on You includes her versions of \"Feeling Good\" and the title song, which became her signatures."
  },
  {
    "id": "grant-green-idle-moments",
    "title": "Idle Moments",
    "artist": "Grant Green",
    "releaseDate": "1965",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Grant Green was a guitarist from St. Louis known for his clean, horn-like playing. The title track of Idle Moments was supposed to be shorter, but a misunderstanding about the number of choruses made it last nearly 15 minutes, so the band re-recorded the other tracks to fit the album. The result is a calm, beautiful record."
  },
  {
    "id": "wayne-shorter-juju",
    "title": "Juju",
    "artist": "Wayne Shorter",
    "releaseDate": "1965",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Wayne Shorter recorded Juju for Blue Note while playing with Miles Davis's quintet, joined by John Coltrane's rhythm section of McCoy Tyner, Reggie Workman and Elvin Jones. Its mysterious compositions, like \"Juju\" and \"Yes or No,\" showed his gift as a composer. He later co-founded Weather Report."
  },
  {
    "id": "stan-getz-and-joao-gilberto-getz-gilberto",
    "title": "Getz/Gilberto",
    "artist": "Stan Getz & João Gilberto",
    "releaseDate": "1964",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Getz/Gilberto brought Brazilian bossa nova to the world. American saxophonist Stan Getz recorded with Brazilian guitarist João Gilberto and composer Antônio Carlos Jobim in New York. Gilberto's wife, Astrud, who had never sung professionally, was asked to sing the English lyrics of \"The Girl from Ipanema\" because she spoke English. The song became a huge hit, and the album won the Grammy for Album of the Year."
  },
  {
    "id": "eric-dolphy-out-to-lunch",
    "title": "Out to Lunch!",
    "artist": "Eric Dolphy",
    "releaseDate": "1964",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Eric Dolphy played alto saxophone, flute and bass clarinet, and his leaps across intervals sounded like nothing else in jazz. Out to Lunch!, his only album for Blue Note as leader, features vibraphonist Bobby Hutcherson and a young drummer, Tony Williams. Dolphy died of diabetes-related complications in Berlin a few months after recording it, at age 36."
  },
  {
    "id": "albert-ayler-trio-spiritual-unity",
    "title": "Spiritual Unity",
    "artist": "Albert Ayler Trio",
    "releaseDate": "1964",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Saxophonist Albert Ayler grew up in Cleveland and played in church and R&B bands before developing a raw, wailing sound that shocked jazz audiences. Spiritual Unity was the first release on the small label ESP-Disk. It includes \"Ghosts,\" based on a folk-like melody. Ayler was found dead in New York's East River in 1970, at 34."
  },
  {
    "id": "lee-morgan-the-sidewinder",
    "title": "The Sidewinder",
    "artist": "Lee Morgan",
    "releaseDate": "1964",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Trumpeter Lee Morgan was a teenage prodigy who played with Dizzy Gillespie at 18. After struggling with heroin, he made a comeback with The Sidewinder, whose catchy title track mixed jazz with a Latin boogaloo groove and became a surprise hit. In 1972, Morgan was shot and killed by his partner, Helen, between sets at a New York club."
  },
  {
    "id": "andrew-hill-point-of-departure",
    "title": "Point of Departure",
    "artist": "Andrew Hill",
    "releaseDate": "1964",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Andrew Hill was a pianist from Chicago whose compositions were complex and unpredictable. Point of Departure features saxophonist Eric Dolphy and trumpeter Kenny Dorham. Its angular, shifting music sits between hard bop and free jazz. It was one of Dolphy's last studio recordings before his death that year."
  },
  {
    "id": "john-coltrane-crescent",
    "title": "Crescent",
    "artist": "John Coltrane",
    "releaseDate": "1964",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Crescent was recorded by John Coltrane's classic quartet with McCoy Tyner, Jimmy Garrison and Elvin Jones, months before A Love Supreme. It is calm and spiritual, mostly made of slow ballads. \"Wise One\" and \"Lonnie's Lament\" are among its highlights, and the final track features a long drum solo."
  },
  {
    "id": "louis-armstrong-hello-dolly",
    "title": "Hello, Dolly!",
    "artist": "Louis Armstrong",
    "releaseDate": "1964",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Louis Armstrong recorded \"Hello, Dolly!\" from the Broadway musical as a minor job, but it became a hit. In May 1964, it knocked the Beatles' \"Can't Buy Me Love\" off the top of the Billboard Hot 100, making Armstrong, at 62, one of the oldest artists to have a number one. Its success led his label to quickly assemble an album around it."
  },
  {
    "id": "charles-mingus-the-black-saint-and-the-sinner-lady",
    "title": "The Black Saint and the Sinner Lady",
    "artist": "Charles Mingus",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Black Saint and the Sinner Lady is a ballet in six parts, written by Charles Mingus for an eleven-piece band. Its liner notes included comments by Mingus's psychologist. The music moves through Spanish guitar, church harmony and big band swing. It is often called one of the greatest orchestral achievements in jazz."
  },
  {
    "id": "oscar-peterson-trio-night-train",
    "title": "Night Train",
    "artist": "Oscar Peterson Trio",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Canadian pianist Oscar Peterson grew up in Montreal and was famous for dazzling speed and swing. Night Train is one of his most accessible albums, full of blues and familiar songs. It closes with \"Hymn to Freedom,\" which he wrote during the civil rights movement and which became an anthem for the cause."
  },
  {
    "id": "john-coltrane-ballads",
    "title": "Ballads",
    "artist": "John Coltrane",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After critics attacked his long, intense experiments as \"anti-jazz,\" John Coltrane recorded Ballads, a set of gentle, melodic standards. His classic quartet with McCoy Tyner, Jimmy Garrison and Elvin Jones played the songs with restraint, mostly in single takes. It became one of his most popular albums."
  },
  {
    "id": "john-coltrane-and-johnny-hartman-john-coltrane-and-johnny-hartman",
    "title": "John Coltrane and Johnny Hartman",
    "artist": "John Coltrane and Johnny Hartman",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Baritone singer Johnny Hartman was little known when he recorded this album with John Coltrane's quartet in a single day at Rudy Van Gelder's studio. Each song was done in one take, except one. Hartman's warm, deep voice and Coltrane's tender playing made it one of the greatest vocal jazz albums ever made."
  },
  {
    "id": "duke-ellington-and-john-coltrane-duke-ellington-and-john-coltrane",
    "title": "Duke Ellington & John Coltrane",
    "artist": "Duke Ellington & John Coltrane",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "This album brought together Duke Ellington, the elder statesman of jazz, and John Coltrane, the leader of the avant-garde. Most songs were recorded in one or two takes. Their version of Ellington's \"In a Sentimental Mood\" became one of the most loved jazz ballads ever."
  },
  {
    "id": "jimmy-smith-back-at-the-chicken-shack",
    "title": "Back at the Chicken Shack",
    "artist": "Jimmy Smith",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jimmy Smith from Pennsylvania made the Hammond B-3 organ a central instrument in jazz, creating the soul jazz sound. Back at the Chicken Shack, with saxophonist Stanley Turrentine, is relaxed and bluesy. Smith used his feet to play bass lines on the organ pedals, and his style inspired rock organists too."
  },
  {
    "id": "joe-henderson-page-one",
    "title": "Page One",
    "artist": "Joe Henderson",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Joe Henderson was a tenor saxophonist from Ohio whose debut album on Blue Note, Page One, includes \"Blue Bossa,\" written by trumpeter Kenny Dorham, which became one of the most played jazz standards. Henderson's style mixed bebop with Latin rhythms, and he became one of the most respected saxophonists of his generation."
  },
  {
    "id": "charles-mingus-mingus-mingus-mingus-mingus-mingus",
    "title": "Mingus Mingus Mingus Mingus Mingus",
    "artist": "Charles Mingus",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "On this album, Charles Mingus re-recorded some of his best-known compositions with a large band, giving them new arrangements. It includes versions of \"II B.S.\" and \"Better Git Hit in Your Soul,\" and Eric Dolphy plays on some tracks. Mingus was known for a fierce temper and for writing music about civil rights."
  },
  {
    "id": "thelonious-monk-monk-s-dream",
    "title": "Monk's Dream",
    "artist": "Thelonious Monk",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Monk's Dream was Thelonious Monk's first album for Columbia Records, a major label, after years on smaller ones. Recorded with his quartet featuring saxophonist Charlie Rouse, it revisits his compositions like \"Bye-Ya\" and \"Monk's Dream.\" It became his best-selling album and brought him to the cover of Time magazine in 1964."
  },
  {
    "id": "duke-ellington-money-jungle",
    "title": "Money Jungle",
    "artist": "Duke Ellington",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Money Jungle is a trio album pairing Duke Ellington with two younger musicians, bassist Charles Mingus and drummer Max Roach, both of whom idolized him. The session was tense, and Mingus reportedly tried to walk out. The result is raw and exciting, including the ballad \"Fleurette Africaine.\""
  },
  {
    "id": "kenny-burrell-midnight-blue",
    "title": "Midnight Blue",
    "artist": "Kenny Burrell",
    "releaseDate": "1963",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Kenny Burrell is a Detroit guitarist known for his smooth, bluesy playing. Midnight Blue, made with saxophonist Stanley Turrentine and conga player Ray Barretto, is a late-night blues album. It became one of the best-selling Blue Note records, and the label's graphic design for it is famous."
  },
  {
    "id": "bill-evans-trio-waltz-for-debby",
    "title": "Waltz for Debby",
    "artist": "Bill Evans Trio",
    "releaseDate": "1962",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Waltz for Debby comes from the same June 1961 Village Vanguard sessions as Sunday at the Village Vanguard, recorded just days before bassist Scott LaFaro died. The title tune was written for Evans's young niece Debby. The trio's delicate, conversational interplay and the sound of clinking glasses in the club make it feel intimate."
  },
  {
    "id": "herbie-hancock-takin-off",
    "title": "Takin' Off",
    "artist": "Herbie Hancock",
    "releaseDate": "1962",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Takin' Off was Herbie Hancock's debut album, recorded when he was 22. It includes \"Watermelon Man,\" a catchy tune based on the cries of a watermelon seller from his Chicago childhood. Latin percussionist Mongo Santamaría turned it into a pop hit the following year, and Hancock later reworked it on Head Hunters."
  },
  {
    "id": "dexter-gordon-go",
    "title": "Go",
    "artist": "Dexter Gordon",
    "releaseDate": "1962",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Dexter Gordon was a tall tenor saxophonist whose career had been interrupted by heroin addiction and prison. Go, recorded for Blue Note, shows his big, warm sound and playful humor. Soon after, he moved to Europe, where he lived for 15 years. He later starred in the film Round Midnight and was nominated for an Oscar."
  },
  {
    "id": "jeanne-lee-and-ran-blake-the-newest-sound-around",
    "title": "The Newest Sound Around",
    "artist": "Jeanne Lee & Ran Blake",
    "releaseDate": "1962",
    "genre": "Jazz",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Jeanne Lee was a singer and poet and Ran Blake a pianist, and they were students at Bard College when they formed a duo. The Newest Sound Around strips jazz standards to voice and piano, with unusual pauses and harmonies. It sold poorly in the US but was successful in Europe, and it influenced later experimental vocalists."
  },
  {
    "id": "bill-evans-and-jim-hall-undercurrent",
    "title": "Undercurrent",
    "artist": "Bill Evans & Jim Hall",
    "releaseDate": "1962",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Undercurrent is a duo album by pianist Bill Evans and guitarist Jim Hall, two of the most sensitive players in jazz. Their quiet, intimate conversations are full of space and subtle interplay. Its cover photograph shows a woman floating underwater in a white dress, a famous image by Toni Frissell."
  },
  {
    "id": "stan-getz-focus",
    "title": "Focus",
    "artist": "Stan Getz",
    "releaseDate": "1962",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Focus is a collaboration between saxophonist Stan Getz and composer Eddie Sauter, who wrote a suite for string orchestra without any written saxophone part. Getz improvised his lines over the strings. Getz called it his favorite of his own albums. Months later, he began the bossa nova recordings that made him famous."
  },
  {
    "id": "tony-bennett-i-left-my-heart-in-san-francisco",
    "title": "I Left My Heart in San Francisco",
    "artist": "Tony Bennett",
    "releaseDate": "1962",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tony Bennett grew up in Queens, the son of an Italian immigrant grocer. He first sang \"I Left My Heart in San Francisco\" at a hotel in San Francisco, and it became his signature song. It won two Grammys and was played for decades at San Francisco Giants games."
  },
  {
    "id": "miles-davis-someday-my-prince-will-come",
    "title": "Someday My Prince Will Come",
    "artist": "Miles Davis",
    "releaseDate": "1961-12-11",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Someday My Prince Will Come takes its title track from Disney's Snow White, an unusual choice for a jazz musician. John Coltrane, who had already left Miles Davis's band, returned as a guest on two tracks, alongside Hank Mobley. The cover features Frances Taylor, Davis's wife at the time."
  },
  {
    "id": "bill-evans-trio-sunday-at-the-village-vanguard",
    "title": "Sunday at the Village Vanguard",
    "artist": "Bill Evans Trio",
    "releaseDate": "1961",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pianist Bill Evans recorded this live album with bassist Scott LaFaro and drummer Paul Motian at New York's Village Vanguard in June 1961. Their trio played as equals, with LaFaro's bass weaving its own melodies. Just eleven days after the recording, LaFaro died in a car accident at age 25. Evans was so devastated he stopped playing for months, and this album became a tribute to his friend."
  },
  {
    "id": "john-coltrane-my-favorite-things",
    "title": "My Favorite Things",
    "artist": "John Coltrane",
    "releaseDate": "1961",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "John Coltrane took \"My Favorite Things,\" a cheerful song from the musical The Sound of Music, and turned it into a hypnotic, nearly 14-minute improvisation on soprano saxophone, an instrument rarely used in modern jazz then. Pianist McCoy Tyner and drummer Elvin Jones joined him, forming the core of his classic quartet. It became one of his most popular recordings."
  },
  {
    "id": "yusef-lateef-eastern-sounds",
    "title": "Eastern Sounds",
    "artist": "Yusef Lateef",
    "releaseDate": "1961",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Yusef Lateef was a saxophonist and flutist from Detroit who studied music from Asia and the Middle East long before it was common in jazz. On Eastern Sounds, he plays oboe and a Chinese globular flute along with saxophone, blending these sounds with ballads and film themes. He later rejected the word \"jazz,\" preferring to call his music autophysiopsychic."
  },
  {
    "id": "miles-davis-sketches-of-spain",
    "title": "Sketches of Spain",
    "artist": "Miles Davis",
    "releaseDate": "1960-07-18",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Miles Davis became fascinated by Spanish music after hearing Joaquín Rodrigo's guitar concerto Concierto de Aranjuez at a friend's house. He teamed with arranger Gil Evans to adapt it for trumpet and orchestra. The sessions were difficult, as classical-style parts were hard for jazz players, but the result blends flamenco, classical music and jazz in a haunting way."
  },
  {
    "id": "nat-king-cole-the-christmas-song",
    "title": "The Christmas Song",
    "artist": "Nat King Cole",
    "releaseDate": "1960",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Nat King Cole started as a jazz pianist leading a trio before his smooth, warm voice made him one of America's biggest stars and the first Black man to host a national TV variety show. His recording of \"The Christmas Song,\" written by Mel Tormé and Bob Wells on a hot summer day while trying to stay cool, became the definitive version. This album of holiday standards returns to the charts every year."
  },
  {
    "id": "john-coltrane-giant-steps",
    "title": "Giant Steps",
    "artist": "John Coltrane",
    "releaseDate": "1960",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Giant Steps was the first album with only John Coltrane's own compositions. Its title track uses a rapid series of chord changes so challenging that pianist Tommy Flanagan struggled in the session; the pattern became known as \"Coltrane changes.\" The album also includes \"Naima,\" a gentle ballad named after his wife. It became a rite of passage for jazz students."
  },
  {
    "id": "ella-fitzgerald-ella-wishes-you-a-swinging-christmas",
    "title": "Ella Wishes You a Swinging Christmas",
    "artist": "Ella Fitzgerald",
    "releaseDate": "1960",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ella Fitzgerald recorded this Christmas album in the summer of 1960 with arranger Frank DeVol. Its upbeat versions of \"Sleigh Ride,\" \"Jingle Bells\" and \"Let It Snow! Let It Snow! Let It Snow!\" show off her bright, playful swing. It returns to the charts every holiday season and is one of the most-played jazz albums each December."
  },
  {
    "id": "hank-mobley-soul-station",
    "title": "Soul Station",
    "artist": "Hank Mobley",
    "releaseDate": "1960",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Hank Mobley was a tenor saxophonist overshadowed by giants like John Coltrane and Sonny Rollins, and was once called the \"middleweight champion\" of the saxophone. Soul Station, with Art Blakey on drums, showcases his relaxed, melodic style. It is now considered one of the finest Blue Note albums."
  },
  {
    "id": "ella-fitzgerald-mack-the-knife-ella-in-berlin",
    "title": "Mack the Knife: Ella in Berlin",
    "artist": "Ella Fitzgerald",
    "releaseDate": "1960",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ella Fitzgerald recorded this live album at a concert in West Berlin. During \"Mack the Knife,\" she forgot the lyrics and improvised new ones, joking about forgetting the words. The performance won her a Grammy, and her scat singing on \"How High the Moon\" became legendary."
  },
  {
    "id": "wes-montgomery-the-incredible-jazz-guitar-of-wes-montgomery",
    "title": "The Incredible Jazz Guitar of Wes Montgomery",
    "artist": "Wes Montgomery",
    "releaseDate": "1960",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Wes Montgomery taught himself guitar and played with his thumb instead of a pick, because his practicing at night disturbed the neighbors. He worked in a factory during the day while playing clubs at night in Indianapolis. This album, with its fluid octave playing, made him famous and influenced generations of guitarists."
  },
  {
    "id": "bill-evans-trio-portrait-in-jazz",
    "title": "Portrait in Jazz",
    "artist": "Bill Evans Trio",
    "releaseDate": "1960",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Portrait in Jazz was the first studio album by Bill Evans's trio with bassist Scott LaFaro and drummer Paul Motian. The three musicians played as equal partners, a new approach for a piano trio. It includes \"Autumn Leaves\" and \"Blue in Green.\" LaFaro died in a car crash in 1961, at 25."
  },
  {
    "id": "freddie-hubbard-open-sesame",
    "title": "Open Sesame",
    "artist": "Freddie Hubbard",
    "releaseDate": "1960",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Freddie Hubbard grew up in Indianapolis and moved to New York at 20. Open Sesame, his first album as a leader, was recorded with saxophonist Tina Brooks and pianist McCoy Tyner. Hubbard's bright, powerful trumpet made him one of the leading players of his generation."
  },
  {
    "id": "the-dave-brubeck-quartet-time-out",
    "title": "Time Out",
    "artist": "The Dave Brubeck Quartet",
    "releaseDate": "1959-12-14",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Dave Brubeck was inspired by the unusual rhythms he heard from street musicians while touring Turkey, and Time Out was built around time signatures rarely used in jazz. Saxophonist Paul Desmond wrote \"Take Five\" in 5/4 time, and against the odds it became a hit single. Columbia executives doubted the album, which used original songs and modern art on the cover, but it became one of the first jazz albums to sell a million copies."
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
    "id": "charles-mingus-mingus-ah-um",
    "title": "Mingus Ah Um",
    "artist": "Charles Mingus",
    "releaseDate": "1959",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Bassist and composer Charles Mingus was known for his fierce temper and his music that mixed gospel, blues and big band. Mingus Ah Um includes \"Goodbye Pork Pie Hat,\" an elegy for saxophonist Lester Young, who had just died, and \"Fables of Faubus,\" mocking Arkansas Governor Orval Faubus, who tried to stop Black students from integrating a Little Rock school. Columbia would not let Mingus include the protest lyrics on this version."
  },
  {
    "id": "nina-simone-little-girl-blue",
    "title": "Little Girl Blue",
    "artist": "Nina Simone",
    "releaseDate": "1959",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Nina Simone trained to be a classical pianist but was rejected by the Curtis Institute of Music, which she believed was because of racism. To make a living, she began singing and playing in an Atlantic City bar. Her debut album blends jazz with classical touches, and includes \"My Baby Just Cares for Me,\" which became a hit in Europe decades later after appearing in a 1987 Chanel advert."
  },
  {
    "id": "ornette-coleman-the-shape-of-jazz-to-come",
    "title": "The Shape of Jazz to Come",
    "artist": "Ornette Coleman",
    "releaseDate": "1959",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Saxophonist Ornette Coleman played without a pianist and abandoned fixed chord progressions, letting the band improvise freely around his melodies. When his quartet played in New York, some musicians walked out in anger while others called him a genius. The Shape of Jazz to Come, with its haunting \"Lonely Woman,\" helped launch free jazz."
  },
  {
    "id": "dean-martin-a-winter-romance",
    "title": "A Winter Romance",
    "artist": "Dean Martin",
    "releaseDate": "1959",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Dean Martin was a crooner, comic and member of the Rat Pack with Frank Sinatra and Sammy Davis Jr. A Winter Romance is a relaxed album of winter songs, including \"Let It Snow! Let It Snow! Let It Snow!\" and \"Baby, It's Cold Outside.\" Martin's easygoing, warm voice made it a perennial holiday favorite."
  },
  {
    "id": "miles-davis-porgy-and-bess",
    "title": "Porgy and Bess",
    "artist": "Miles Davis",
    "releaseDate": "1959",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Porgy and Bess is Miles Davis's reinterpretation of George Gershwin's opera, arranged for large orchestra by Gil Evans. Davis plays the melodies of the opera's characters on trumpet and flugelhorn. Its version of \"Summertime\" is one of the album's best-known moments."
  },
  {
    "id": "wynton-kelly-kelly-blue",
    "title": "Kelly Blue",
    "artist": "Wynton Kelly",
    "releaseDate": "1959",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Wynton Kelly was a Jamaican-born pianist known for his bright, bluesy swing, and he played in Miles Davis's band, including on Kind of Blue. Kelly Blue features him with a sextet and a trio, with \"Kelly Blue\" and \"Softly, as in a Morning Sunrise.\" He died in 1971 at 39."
  },
  {
    "id": "sun-ra-jazz-in-silhouette",
    "title": "Jazz in Silhouette",
    "artist": "Sun Ra",
    "releaseDate": "1959",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Sun Ra was a bandleader from Birmingham, Alabama, who claimed to be from Saturn. Jazz in Silhouette was recorded in Chicago with his Arkestra and released on his own label. It includes \"Enlightenment\" and is considered one of his most accessible records, mixing swing with exotic sounds."
  },
  {
    "id": "art-blakey-and-the-jazz-messengers-moanin",
    "title": "Moanin'",
    "artist": "Art Blakey and the Jazz Messengers",
    "releaseDate": "1958",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Drummer Art Blakey led the Jazz Messengers for decades, a band that served as a school for young jazz musicians. Moanin' features pianist Bobby Timmons, whose title tune uses the call-and-response of Black church music, and a young trumpeter, Lee Morgan. Its bluesy, gospel-flavored hard bop made it one of Blue Note's best-loved records."
  },
  {
    "id": "cannonball-adderley-somethin-else",
    "title": "Somethin' Else",
    "artist": "Cannonball Adderley",
    "releaseDate": "1958",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Somethin' Else was released under saxophonist Cannonball Adderley's name, but Miles Davis, who rarely played as a sideman, effectively led the session as a favor. His slow, muted trumpet version of \"Autumn Leaves\" is one of the most famous recordings of the song. It was one of the first records to bring the two together before they played on Kind of Blue."
  },
  {
    "id": "billie-holiday-lady-in-satin",
    "title": "Lady in Satin",
    "artist": "Billie Holiday",
    "releaseDate": "1958",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Billie Holiday recorded Lady in Satin near the end of her life, when years of hardship, heroin addiction and arrests had worn down her voice. She asked for arranger Ray Ellis and a lush string orchestra. Her cracked, fragile voice on songs like \"I'm a Fool to Want You\" moves many listeners more than her younger recordings. She died the following year at 44."
  },
  {
    "id": "ahmad-jamal-trio-at-the-pershing-but-not-for-me",
    "title": "At the Pershing: But Not for Me",
    "artist": "Ahmad Jamal Trio",
    "releaseDate": "1958",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pianist Ahmad Jamal recorded this live album at the Pershing Hotel lounge in Chicago. His trio used space and silence as much as notes, letting songs breathe. \"Poinciana\" became a hit, and the album stayed on the charts for over two years. Miles Davis said Jamal's approach influenced his own."
  },
  {
    "id": "miles-davis-milestones",
    "title": "Milestones",
    "artist": "Miles Davis",
    "releaseDate": "1958",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Milestones is the only studio album by Miles Davis's sextet with both John Coltrane and Cannonball Adderley on saxophone. Its title track was one of the first jazz pieces built on scales, or modes, instead of chord changes, pointing the way to Kind of Blue a year later."
  },
  {
    "id": "count-basie-the-atomic-mr-basie",
    "title": "The Atomic Mr. Basie",
    "artist": "Count Basie",
    "releaseDate": "1958",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Count Basie led one of the great swing big bands, famous for its relaxed, powerful rhythm section. The Atomic Mr. Basie, nicknamed for its cover photo of a nuclear explosion, features compositions and arrangements by Neal Hefti, including \"Li'l Darlin'.\" It revived the band's popularity."
  },
  {
    "id": "the-miles-davis-quintet-round-about-midnight",
    "title": "'Round About Midnight",
    "artist": "The Miles Davis Quintet",
    "releaseDate": "1957-03-04",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "'Round About Midnight was Miles Davis's first album for Columbia Records, after a career-reviving performance at the 1955 Newport Jazz Festival. It introduced his first great quintet, with a young John Coltrane on saxophone. The title track, by Thelonious Monk, features Davis's haunting muted trumpet."
  },
  {
    "id": "john-coltrane-blue-train",
    "title": "Blue Train",
    "artist": "John Coltrane",
    "releaseDate": "1957",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Blue Train was John Coltrane's only album as leader for Blue Note Records, made in 1957, the year he got clean from heroin and played with Thelonious Monk. Its title track opens with a bold horn melody, and Coltrane's fast, dense solos hint at the \"sheets of sound\" style he would become famous for. It features trumpeter Lee Morgan and trombonist Curtis Fuller."
  },
  {
    "id": "thelonious-monk-brilliant-corners",
    "title": "Brilliant Corners",
    "artist": "Thelonious Monk",
    "releaseDate": "1957",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Thelonious Monk's music was full of odd angles and surprising notes, and the title track of Brilliant Corners was so hard that the band could not get through a complete take. The final version was edited together from several attempts. Sonny Rollins plays saxophone on the album. It helped make Monk, long seen as an eccentric, recognized as a genius."
  },
  {
    "id": "frank-sinatra-a-jolly-christmas-from-frank-sinatra",
    "title": "A Jolly Christmas from Frank Sinatra",
    "artist": "Frank Sinatra",
    "releaseDate": "1957",
    "genre": "Jazz",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Frank Sinatra recorded his first Christmas album for Capitol with arranger Gordon Jenkins. For \"Have Yourself a Merry Little Christmas,\" he asked songwriter Hugh Martin to make the gloomy line \"we'll have to muddle through somehow\" more cheerful, and Martin rewrote it as \"hang a shining star upon the highest bough.\" The album became a holiday standard."
  },
  {
    "id": "miles-davis-birth-of-the-cool",
    "title": "Birth of the Cool",
    "artist": "Miles Davis",
    "releaseDate": "1957",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Birth of the Cool collects recordings made in 1949 and 1950 by a nine-piece band organized by Miles Davis with arranger Gil Evans, who held planning sessions in his small New York apartment. Using French horn and tuba, they created a softer, more relaxed sound than the fast bebop of the time. It helped start the cool jazz movement."
  },
  {
    "id": "art-pepper-art-pepper-meets-the-rhythm-section",
    "title": "Art Pepper Meets the Rhythm Section",
    "artist": "Art Pepper",
    "releaseDate": "1957",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Saxophonist Art Pepper did not know he was recording this album with Miles Davis's rhythm section until the morning of the session. He had not played for weeks, his saxophone had a cracked cork, and he was struggling with heroin addiction. Despite this, the relaxed session became one of the classics of West Coast jazz."
  },
  {
    "id": "ella-fitzgerald-and-louis-armstrong-ella-and-louis",
    "title": "Ella and Louis",
    "artist": "Ella Fitzgerald & Louis Armstrong",
    "releaseDate": "1956",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Producer Norman Granz paired two of jazz's biggest stars, Ella Fitzgerald's smooth, precise voice and Louis Armstrong's gravelly one, backed by Oscar Peterson's group. They recorded classic songs like \"Cheek to Cheek\" and \"Dream a Little Dream of Me\" in a single day. Their warmth and playful chemistry made the album a lasting favorite."
  },
  {
    "id": "ella-fitzgerald-ella-fitzgerald-sings-the-cole-porter-song-book",
    "title": "Ella Fitzgerald Sings the Cole Porter Song Book",
    "artist": "Ella Fitzgerald",
    "releaseDate": "1956",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "This was the first of Ella Fitzgerald's Song Book albums, devoted to the great American songwriters. Producer Norman Granz had just started Verve Records mostly to record her. Backed by arranger Buddy Bregman's orchestra, she sings 32 Cole Porter songs with clarity and wit. The series helped define what became known as the Great American Songbook."
  },
  {
    "id": "sonny-rollins-saxophone-colossus",
    "title": "Saxophone Colossus",
    "artist": "Sonny Rollins",
    "releaseDate": "1956",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sonny Rollins recorded Saxophone Colossus with pianist Tommy Flanagan and drummer Max Roach in one day in 1956. It opens with \"St. Thomas,\" based on a Caribbean folk song his mother sang, reflecting his family's roots in the Virgin Islands. His solo on \"Blue 7\" was analyzed by composer Gunther Schuller as a landmark of thematic improvisation."
  },
  {
    "id": "duke-ellington-ellington-at-newport",
    "title": "Ellington at Newport",
    "artist": "Duke Ellington",
    "releaseDate": "1956",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "By 1956 Duke Ellington's band was seen as past its prime. At the Newport Jazz Festival, saxophonist Paul Gonsalves played a famous 27-chorus solo in \"Diminuendo and Crescendo in Blue,\" and a woman in a black dress began dancing in the crowd, sending the audience into a frenzy. The live album revived Ellington's career and put him on the cover of Time magazine."
  },
  {
    "id": "frank-sinatra-songs-for-swingin-lovers",
    "title": "Songs for Swingin' Lovers!",
    "artist": "Frank Sinatra",
    "releaseDate": "1956",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Songs for Swingin' Lovers! was arranged by Nelson Riddle and is one of Frank Sinatra's most celebrated albums. It includes his famous version of Cole Porter's \"I've Got You Under My Skin,\" with a dramatic trombone solo. The whole album is built around a romantic, swinging mood."
  },
  {
    "id": "frank-sinatra-in-the-wee-small-hours",
    "title": "In the Wee Small Hours",
    "artist": "Frank Sinatra",
    "releaseDate": "1955",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Frank Sinatra recorded In the Wee Small Hours after the collapse of his turbulent marriage to actress Ava Gardner. With arranger Nelson Riddle, he made one of the first concept albums: a cycle of late-night songs about loneliness and lost love. It is often credited with helping turn the LP album into an art form."
  },
  {
    "id": "sarah-vaughan-sarah-vaughan-with-clifford-brown",
    "title": "Sarah Vaughan with Clifford Brown",
    "artist": "Sarah Vaughan",
    "releaseDate": "1955",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sarah Vaughan grew up in Newark, New Jersey, and won the Apollo Theater's amateur contest before joining Earl Hines's band. Her nickname was \"Sassy.\" On this album, recorded with a small group featuring trumpeter Clifford Brown, she sings with relaxed confidence. It includes a famous version of \"Lullaby of Birdland.\""
  },
  {
    "id": "chet-baker-chet-baker-sings",
    "title": "Chet Baker Sings",
    "artist": "Chet Baker",
    "releaseDate": "1954",
    "genre": "Jazz",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Trumpeter Chet Baker was a cool jazz star with movie-star looks when he started singing in a soft, gentle voice. Many jazz purists mocked his singing, but fans loved it. Chet Baker Sings includes \"My Funny Valentine\" and \"I Fall in Love Too Easily.\" His later life was marked by heroin addiction, and his fragile vocals remain a favorite of late-night listeners."
  },
  {
    "id": "clifford-brown-and-max-roach-clifford-brown-and-max-roach",
    "title": "Clifford Brown & Max Roach",
    "artist": "Clifford Brown & Max Roach",
    "releaseDate": "1954",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Trumpeter Clifford Brown and drummer Max Roach led one of the great hard bop groups of the 1950s. Brown was known for his warm tone and for avoiding the drugs that ruined many of his peers. This album includes his tune \"Joy Spring.\" In 1956, Brown was killed in a car crash at age 25, and his death shocked the jazz world."
  },
  {
    "id": "the-quintet-jazz-at-massey-hall",
    "title": "Jazz at Massey Hall",
    "artist": "The Quintet",
    "releaseDate": "1953",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "In 1953, Charlie Parker, Dizzy Gillespie, Bud Powell, Charles Mingus and Max Roach played together at Massey Hall in Toronto. The concert was poorly attended because a big boxing match was on TV the same night. Parker played a plastic saxophone and was listed on the record as \"Charlie Chan\" for contract reasons. It is often called the greatest jazz concert ever recorded."
  },
  {
    "id": "bud-powell-the-amazing-bud-powell",
    "title": "The Amazing Bud Powell",
    "artist": "Bud Powell",
    "releaseDate": "1951",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Bud Powell was the leading pianist of bebop, translating Charlie Parker's fast, complex lines to the piano. The Amazing Bud Powell includes \"Un Poco Loco,\" with its Latin rhythm, and \"Parisian Thoroughfare.\" Powell suffered from mental illness worsened by a police beating and harsh treatments, and he died in 1966."
  },
  {
    "id": "charlie-parker-charlie-parker-with-strings",
    "title": "Charlie Parker with Strings",
    "artist": "Charlie Parker",
    "releaseDate": "1950",
    "genre": "Jazz",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Charlie Parker, the genius of bebop, had long dreamed of recording with strings. Charlie Parker with Strings sets his alto saxophone against an orchestra in lush versions of standards. Some jazz fans thought it was too commercial, but Parker considered it among his favorite recordings. \"Just Friends\" is its most celebrated track."
  },
  {
    "id": "mary-lou-williams-zodiac-suite",
    "title": "Zodiac Suite",
    "artist": "Mary Lou Williams",
    "releaseDate": "1945",
    "genre": "Jazz",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mary Lou Williams was a self-taught pianist from Pittsburgh who wrote and arranged music for Duke Ellington and Benny Goodman. Her Zodiac Suite is a set of twelve pieces, each dedicated to a star sign and to musicians born under it. It blends jazz with classical writing, and she mentored younger musicians like Thelonious Monk and Dizzy Gillespie."
  },
  {
    "id": "fred-again-ten-days",
    "title": "ten days",
    "artist": "Fred again..",
    "releaseDate": "2024-09-06",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Fred Gibson was mentored as a teenager by Brian Eno and worked as a producer for pop stars before becoming Fred again... His albums build songs from voice memos, videos and conversations with friends. ten days was made from moments of ten different days of his life, with guests like Jamie xx and Obongjayar."
  },
  {
    "id": "charli-xcx-brat",
    "title": "Brat",
    "artist": "Charli xcx",
    "releaseDate": "2024-06-07",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Charli xcx spent years as a cult favorite in pop and club music before Brat made her a cultural phenomenon. Its lime-green cover and low-resolution title sparked \"brat summer,\" a meme even used by a US presidential campaign. The album mixes club bangers with frank songs about jealousy, insecurity and motherhood, and \"Girl, so confusing\" got a remix featuring Lorde. It won Grammys for dance and electronic music."
  },
  {
    "id": "peggy-gou-i-hear-you",
    "title": "I Hear You",
    "artist": "Peggy Gou",
    "releaseDate": "2024-06-07",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Peggy Gou grew up in Incheon, South Korea, studied fashion in London, and became a DJ in Berlin's club scene. She is known for upbeat house tracks with vocals in Korean and English. Her debut album, I Hear You, includes \"(It Goes Like) Nanana,\" a 1990s-inspired dance hit that became a festival anthem."
  },
  {
    "id": "overmono-good-lies",
    "title": "Good Lies",
    "artist": "Overmono",
    "releaseDate": "2023-05-12",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Overmono are brothers Tom and Ed Russell from Wales, who had separate careers in techno and UK bass before teaming up. Their debut album Good Lies chops up R&B vocal samples over breakbeats, carrying forward the UK rave tradition. It received wide praise and made them festival favorites."
  },
  {
    "id": "skrillex-quest-for-fire",
    "title": "Quest for Fire",
    "artist": "Skrillex",
    "releaseDate": "2023-02-17",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Skrillex had been the face of American dubstep in the early 2010s, then spent nearly a decade producing for others. Quest for Fire was his first album in nine years, with guests like Fred again.. and Four Tet, and blends dubstep, UK garage and emotional melodies. He released a second album, Don't Get Too Close, the next day."
  },
  {
    "id": "beyonce-renaissance",
    "title": "Renaissance",
    "artist": "Beyoncé",
    "releaseDate": "2022-07-29",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Beyoncé made Renaissance as a celebration of dance music and the Black and queer artists who created it. She dedicated it partly to her late Uncle Jonny, who introduced her to the music and died of AIDS-related complications. The album flows like a DJ set through house, disco and ballroom, and \"Break My Soul\" samples Robin S's 1990s club hit \"Show Me Love.\" It won the Grammy for Best Dance/Electronic Album."
  },
  {
    "id": "swedish-house-mafia-paradise-again",
    "title": "Paradise Again",
    "artist": "Swedish House Mafia",
    "releaseDate": "2022-04-15",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Swedish House Mafia are Axwell, Steve Angello and Sebastian Ingrosso, who became huge with \"Don't You Worry Child\" before splitting in 2013. Paradise Again, their first proper studio album, came out after their reunion. It includes collaborations with The Weeknd and Sting, and a darker sound than their earlier hits."
  },
  {
    "id": "porter-robinson-nurture",
    "title": "Nurture",
    "artist": "Porter Robinson",
    "releaseDate": "2021-04-23",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Porter Robinson is a producer from North Carolina who struggled with depression and creative block after his first album. Nurture, made over several years, is about learning to value life, with his own voice often pitched up. \"Look at the Sky\" became a fan anthem."
  },
  {
    "id": "fred-again-actual-life-april-14-december-17-2020",
    "title": "Actual Life (April 14 – December 17 2020)",
    "artist": "Fred again..",
    "releaseDate": "2021-04-16",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "During the COVID-19 lockdowns, British producer Fred Gibson, known as Fred again.., built songs from voice memos, video clips and voices of friends and strangers. Actual Life became a diary of 2020, full of emotion and longing for the dance floor. Gibson had been mentored by Brian Eno. The album started a series that made him one of the most popular live electronic acts in the world."
  },
  {
    "id": "floating-points-crush",
    "title": "Crush",
    "artist": "Floating Points",
    "releaseDate": "2019-10-18",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Sam Shepherd, known as Floating Points, has a PhD in neuroscience and is known for dazzling DJ sets. He made Crush quickly after touring with the xx, using a Buchla modular synthesizer. The album swings between gentle melodies and jagged, energetic club tracks, reflecting the political anxiety he felt at the time."
  },
  {
    "id": "avicii-tim",
    "title": "Tim",
    "artist": "Avicii",
    "releaseDate": "2019-06-06",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Avicii was working on new music when he died in 2018. His collaborators finished Tim, named after his real name, Tim Bergling, using his notes, demos and messages. Proceeds went to the Tim Bergling Foundation, which focuses on mental health and suicide prevention. \"SOS,\" sung by Aloe Blacc, became a hit."
  },
  {
    "id": "holly-herndon-proto",
    "title": "PROTO",
    "artist": "Holly Herndon",
    "releaseDate": "2019-05-10",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Holly Herndon is an American composer who studied at Stanford. On PROTO, she created an artificial intelligence program called Spawn, which learned to sing from her voice and from a human choir. The album combines electronic music with folk-style vocal traditions."
  },
  {
    "id": "the-caretaker-everywhere-at-the-end-of-time",
    "title": "Everywhere at the End of Time",
    "artist": "The Caretaker",
    "releaseDate": "2019-03-14",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Caretaker is a project of English musician Leyland Kirby. Everywhere at the End of Time, released in six stages from 2016 to 2019, uses old ballroom records that decay over more than six hours to depict the progression of dementia. In 2020, it became a viral challenge on TikTok, with young people listening to it all the way through."
  },
  {
    "id": "loraine-james-for-you-and-i",
    "title": "For You and I",
    "artist": "Loraine James",
    "releaseDate": "2019",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Loraine James is a producer from Enfield, north London, who studied music at university. For You and I, released on Hyperdub, mixes glitchy beats, jazz and drill with themes of being a queer Black woman in London. It was praised as one of the year's most original electronic albums."
  },
  {
    "id": "alan-walker-different-world",
    "title": "Different World",
    "artist": "Alan Walker",
    "releaseDate": "2018-12-14",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Alan Walker grew up in Bergen, Norway, with an English father, and taught himself production with YouTube tutorials. His masked, hooded look became a logo for his fans. His 2015 song \"Faded\" was a global hit, and Different World, his debut album, gathers his singles with new songs about technology and the environment."
  },
  {
    "id": "sophie-oil-of-every-pearl-s-un-insides",
    "title": "Oil of Every Pearl's Un-Insides",
    "artist": "SOPHIE",
    "releaseDate": "2018-06-15",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "SOPHIE was a Scottish producer who made rubbery, hyperreal pop for artists like Charli XCX. For years she stayed anonymous, until the video for \"It's Okay to Cry\" showed her face for the first time and introduced her as a trans woman. Her only studio album mixes tender ballads with harsh, industrial noise. She died in 2021 after a fall in Athens."
  },
  {
    "id": "jon-hopkins-singularity",
    "title": "Singularity",
    "artist": "Jon Hopkins",
    "releaseDate": "2018-05-04",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jon Hopkins is an English producer who has worked with Brian Eno and Coldplay. Singularity was inspired by meditation and psychedelic experiences, and its tracks flow into one another, moving from pounding techno to calm piano. It was nominated for the Mercury Prize and a Grammy."
  },
  {
    "id": "odesza-a-moment-apart",
    "title": "A Moment Apart",
    "artist": "ODESZA",
    "releaseDate": "2017-09-08",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "ODESZA are Harrison Mills and Clayton Knight, who met as students at Western Washington University. Their music is emotional and cinematic, mixing chopped vocals with big drums. A Moment Apart was a big success, and their live shows grew into spectacles featuring a full drumline, brass players and huge visual projections."
  },
  {
    "id": "bicep-bicep",
    "title": "Bicep",
    "artist": "Bicep",
    "releaseDate": "2017-09-01",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Bicep are Andy Ferguson and Matt McBriar, friends from Belfast who started a blog sharing old house and disco records. Their self-titled debut is full of nostalgia for 1990s rave culture. \"Glue,\" with its pulsing breakbeat and melancholy chords, became an anthem for people who missed out on those early raves."
  },
  {
    "id": "calvin-harris-funk-wav-bounces-vol-1",
    "title": "Funk Wav Bounces Vol. 1",
    "artist": "Calvin Harris",
    "releaseDate": "2017-06-30",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After years of loud EDM, Calvin Harris switched to sunny, laid-back funk on Funk Wav Bounces Vol. 1. He played much of it on live instruments and invited big names from hip-hop and R&B, including Frank Ocean and Migos on \"Slide.\" The album felt like a summer barbecue playlist."
  },
  {
    "id": "jlin-black-origami",
    "title": "Black Origami",
    "artist": "Jlin",
    "releaseDate": "2017-05-19",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Jlin is Jerrilynn Patton from Gary, Indiana, who worked in a steel mill while developing her music. She builds intricate, hard-hitting rhythms based on footwork, a fast Chicago dance style. Black Origami was praised as one of the most original electronic albums of its year, and she later composed for ballet."
  },
  {
    "id": "arca-arca",
    "title": "Arca",
    "artist": "Arca",
    "releaseDate": "2017-04-07",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Alejandra Ghersi, known as Arca, grew up in Caracas, Venezuela, and produced music for Björk and Kanye West. On her self-titled third album, she sang for the first time, in Spanish, drawing on Venezuelan folk songs and operatic emotion over fractured electronic beats. It explores desire, pain and identity."
  },
  {
    "id": "the-chainsmokers-memories-do-not-open",
    "title": "Memories...Do Not Open",
    "artist": "The Chainsmokers",
    "releaseDate": "2017-04-07",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Chainsmokers are Alex Pall and Andrew Taggart, who started out remixing indie songs before scoring huge pop-EDM hits like \"Closer.\" Memories...Do Not Open, their debut album, includes \"Something Just Like This,\" a collaboration with Coldplay that became one of the most-streamed songs of its era. The album debuted at number one in the US."
  },
  {
    "id": "kelly-lee-owens-kelly-lee-owens",
    "title": "Kelly Lee Owens",
    "artist": "Kelly Lee Owens",
    "releaseDate": "2017-03-17",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Kelly Lee Owens is a Welsh producer and singer who worked in a record store and as a nurse's assistant before making music. Her debut mixes techno with dreamy vocals, and includes a tribute to Arthur Russell. Critics praised its balance of club rhythms and pop melodies."
  },
  {
    "id": "bonobo-migration",
    "title": "Migration",
    "artist": "Bonobo",
    "releaseDate": "2017-01-13",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Simon Green, known as Bonobo, began as a downtempo producer in Brighton before moving to Los Angeles. Migration is about how places and people shape each other, using field recordings he gathered while touring the world, including Moroccan Gnawa musicians. Its warm, organic electronic music made it his most successful album."
  },
  {
    "id": "flume-skin",
    "title": "Skin",
    "artist": "Flume",
    "releaseDate": "2016-05-27",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Flume is Harley Streten from Sydney, Australia, who started making music as a teenager with software from a cereal box. His glitchy, wobbling style of future bass became hugely influential. Skin includes \"Never Be Like You,\" with Canadian singer Kai, and it won the Grammy for Best Dance/Electronic Album."
  },
  {
    "id": "kygo-cloud-nine",
    "title": "Cloud Nine",
    "artist": "Kygo",
    "releaseDate": "2016-05-13",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kyrre Gørvell-Dahl grew up in Bergen, Norway, and learned music production by watching YouTube tutorials. His remixes with soft piano and steel drums helped popularize tropical house. Cloud Nine, his debut album, includes \"Firestone\" and \"Stole the Show.\" Months later, he performed at the closing ceremony of the 2016 Rio Olympics."
  },
  {
    "id": "kaytranada-99-9",
    "title": "99.9%",
    "artist": "Kaytranada",
    "releaseDate": "2016-05-06",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Louis Kevin Celestin, known as Kaytranada, grew up in Montreal with Haitian parents and started making beats as a teenager. Shortly before his debut album, he came out publicly as gay. 99.9% blends house, hip-hop and R&B with guests like Anderson .Paak and Craig David. It won Canada's Polaris Music Prize."
  },
  {
    "id": "marshmello-joytime",
    "title": "Joytime",
    "artist": "Marshmello",
    "releaseDate": "2016-01-08",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Marshmello is a DJ who performs wearing a white helmet shaped like a marshmallow, keeping his identity secret. Joytime, his debut, is full of bright, happy EDM. He later held a virtual concert inside the video game Fortnite in 2019, attended by millions of players at once."
  },
  {
    "id": "floating-points-elaenia",
    "title": "Elaenia",
    "artist": "Floating Points",
    "releaseDate": "2015-11-06",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Floating Points is Sam Shepherd, an English producer and DJ who also earned a PhD in neuroscience. Elaenia, his debut album, mixes jazz-like improvisation with electronic textures and live instruments. He later collaborated with Pharoah Sanders on the album Promises."
  },
  {
    "id": "avicii-stories",
    "title": "Stories",
    "artist": "Avicii",
    "releaseDate": "2015-10-02",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Avicii worked on Stories for two years, collaborating with dozens of singers and songwriters, including Chris Martin and Wyclef Jean. It continued blending dance music with rock, pop and reggae. \"Waiting for Love\" became a hit. Around this time Avicii had health problems from heavy drinking and touring, and he announced his retirement from live shows the next year."
  },
  {
    "id": "disclosure-caracal",
    "title": "Caracal",
    "artist": "Disclosure",
    "releaseDate": "2015-09-25",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Disclosure are brothers Guy and Howard Lawrence from Reigate, England. Caracal, their second album, features singers including Sam Smith, Lorde, the Weeknd and Miguel. \"Omen,\" with Sam Smith, reunited the pair after their hit \"Latch.\""
  },
  {
    "id": "major-lazer-peace-is-the-mission",
    "title": "Peace Is the Mission",
    "artist": "Major Lazer",
    "releaseDate": "2015-06-01",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Major Lazer is a project led by American producer Diplo, named after a cartoon Jamaican soldier with a laser arm. It mixes dancehall, reggae and EDM. Peace Is the Mission includes \"Lean On,\" with Danish singer MØ and French producer DJ Snake, which became the most-streamed song on Spotify at the time."
  },
  {
    "id": "jamie-xx-in-colour",
    "title": "In Colour",
    "artist": "Jamie xx",
    "releaseDate": "2015-05-29",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jamie Smith is the producer of the London band the xx. His solo debut In Colour is a love letter to UK rave and club culture, sampling old rave documentaries and pirate radio. \"I Know There's Gonna Be (Good Times)\" pairs rapper Young Thug with Jamaican dancehall star Popcaan. The album was nominated for the Mercury Prize."
  },
  {
    "id": "madeon-adventure",
    "title": "Adventure",
    "artist": "Madeon",
    "releaseDate": "2015-03-30",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Hugo Leclercq, known as Madeon, was a teenager from Nantes, France, when his live mashup video of 39 songs went viral on YouTube. His debut album Adventure turned his love of video games and French house into bright, melodic electronic pop, with guests like Passion Pit's Michael Angelakos."
  },
  {
    "id": "calvin-harris-motion",
    "title": "Motion",
    "artist": "Calvin Harris",
    "releaseDate": "2014-10-31",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Calvin Harris is a Scottish DJ and producer who began by making music in his bedroom. Motion includes \"Summer,\" which he sang himself, and \"Blame,\" with John Newman. He was named the world's highest-paid DJ by Forbes several years in a row."
  },
  {
    "id": "caribou-our-love",
    "title": "Our Love",
    "artist": "Caribou",
    "releaseDate": "2014-10-06",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Caribou is the Canadian musician Dan Snaith, who has a PhD in mathematics. Our Love is a warm album about love and family, written after he became a father. Its opening track, \"Can't Do Without You,\" built on a looping vocal phrase, became a festival favorite."
  },
  {
    "id": "aphex-twin-syro",
    "title": "Syro",
    "artist": "Aphex Twin",
    "releaseDate": "2014-09-19",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Syro was Aphex Twin's first album in 13 years, announced with a green blimp flying over London and graffiti logos in New York. Its liner notes list every piece of equipment used, along with the album's production costs. It won the Grammy for Best Dance/Electronic Album."
  },
  {
    "id": "odesza-in-return",
    "title": "In Return",
    "artist": "ODESZA",
    "releaseDate": "2014-09-09",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "ODESZA are Harrison Mills and Clayton Knight, who met at Western Washington University. In Return blends electronic beats with dreamy melodies and vocals. \"Say My Name,\" featuring Zyra, became a hit. Their live shows, with drumlines and horns, made them one of America's biggest electronic acts."
  },
  {
    "id": "porter-robinson-worlds",
    "title": "Worlds",
    "artist": "Porter Robinson",
    "releaseDate": "2014-08-12",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Porter Robinson was a teenage EDM star from North Carolina who grew tired of the genre's loud drops. Worlds is inspired by anime, video games and online friendships, with emotional melodies and vocaloid singers. It became a beloved album for fans who connected with its nostalgia for digital worlds."
  },
  {
    "id": "dj-rashad-double-cup",
    "title": "Double Cup",
    "artist": "DJ Rashad",
    "releaseDate": "2013-10-14",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "DJ Rashad was a Chicago producer and a leader of footwork, a fast dance style built on rapid, stuttering beats. Double Cup, released on the British label Hyperdub, brought footwork to an international audience by mixing it with jungle and soul. He died in 2014, at 34, months after the album's release."
  },
  {
    "id": "chvrches-the-bones-of-what-you-believe",
    "title": "The Bones of What You Believe",
    "artist": "Chvrches",
    "releaseDate": "2013-09-20",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Chvrches are a trio from Glasgow: singer Lauren Mayberry, who had worked as a journalist, and multi-instrumentalists Iain Cook and Martin Doherty. Their debut is bright synth-pop with dark lyrics. Mayberry became an outspoken critic of online harassment after receiving abusive messages."
  },
  {
    "id": "avicii-true",
    "title": "True",
    "artist": "Avicii",
    "releaseDate": "2013-09-13",
    "genre": "Electronic",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Tim Bergling, known as Avicii, was a young Swedish producer who wanted to mix dance music with folk and country. When he debuted songs from True with a bluegrass band at the Ultra Music Festival in Miami, much of the crowd was confused. But \"Wake Me Up,\" with singer Aloe Blacc, became one of the biggest songs of the decade. Bergling struggled with exhaustion and mental health and died in 2018 at age 28."
  },
  {
    "id": "moderat-ii",
    "title": "II",
    "artist": "Moderat",
    "releaseDate": "2013-08-02",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Moderat are a supergroup of Berlin producers: Sascha Ring, known as Apparat, and the duo Modeselektor. II mixes melancholy vocals with heavy techno beats, and \"Bad Kingdom\" became one of the best-known electronic songs of the decade. Their live shows feature giant visual projections."
  },
  {
    "id": "boards-of-canada-tomorrow-s-harvest",
    "title": "Tomorrow's Harvest",
    "artist": "Boards of Canada",
    "releaseDate": "2013-06-05",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Boards of Canada, the Scottish brothers Michael Sandison and Marcus Eoin, rarely give interviews. Tomorrow's Harvest was announced through a cryptic campaign of mysterious codes hidden in records, radio broadcasts and TV ads. Its bleak, apocalyptic mood was inspired partly by 1970s and 1980s science fiction films."
  },
  {
    "id": "jon-hopkins-immunity",
    "title": "Immunity",
    "artist": "Jon Hopkins",
    "releaseDate": "2013-06-03",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jon Hopkins worked with Brian Eno and Coldplay before Immunity made him a star of electronic music. He recorded sounds around his London studio, including keys and doors, and built them into rhythms. The album moves like a night out, from pounding techno to gentle piano at sunrise. It was nominated for the Mercury Prize."
  },
  {
    "id": "disclosure-settle",
    "title": "Settle",
    "artist": "Disclosure",
    "releaseDate": "2013-05-31",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Disclosure are brothers Guy and Howard Lawrence from Surrey, England, who were teenagers when they started making music inspired by 1990s UK garage and house. Their debut, Settle, brought club music back to the pop charts. \"Latch\" introduced a young singer, Sam Smith, to the world. The album reached number one in the UK."
  },
  {
    "id": "daft-punk-random-access-memories",
    "title": "Random Access Memories",
    "artist": "Daft Punk",
    "releaseDate": "2013-05-17",
    "genre": "Electronic",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "After years of making music from samples, Daft Punk wanted to honor the live musicians behind the records they loved. Random Access Memories was recorded with session players and guests including Nile Rodgers of Chic, Pharrell Williams and Giorgio Moroder, who tells his life story on \"Giorgio by Moroder.\" \"Get Lucky\" became a global hit, and the album won the Grammy for Album of the Year. It was the duo's last album before they split in 2021."
  },
  {
    "id": "flume-flume",
    "title": "Flume",
    "artist": "Flume",
    "releaseDate": "2012-11-09",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Flume is the Sydney producer Harley Streten, who began making music with software he found in a box of cereal. His debut album combines warped synths and hip-hop beats. It topped the Australian charts, and his remix of Disclosure's \"You & Me\" made him an international name."
  },
  {
    "id": "calvin-harris-18-months",
    "title": "18 Months",
    "artist": "Calvin Harris",
    "releaseDate": "2012-10-26",
    "genre": "Electronic",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Scottish producer Calvin Harris started out making music in his bedroom in Dumfries. 18 Months gathered songs he had written and produced for himself and for stars, including \"We Found Love\" with Rihanna. It became the first album to produce nine UK Top 10 singles, breaking a record held by Michael Jackson's Bad."
  },
  {
    "id": "andy-stott-luxury-problems",
    "title": "Luxury Problems",
    "artist": "Andy Stott",
    "releaseDate": "2012-10-08",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Andy Stott is a producer from Manchester whose music is slow and heavy, like techno played at half speed. Luxury Problems features the voice of his former piano teacher, Alison Skidmore, whose haunting vocals float above deep bass. It was named one of the best albums of 2012 by several critics."
  },
  {
    "id": "zedd-clarity",
    "title": "Clarity",
    "artist": "Zedd",
    "releaseDate": "2012-10-02",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Anton Zaslavski, known as Zedd, was born in Russia and raised in Germany in a family of classical musicians. He played in a metal band before turning to electronic music. His debut, Clarity, blends big EDM drops with pop songwriting, and the title track with singer Foxes won a Grammy. It helped make him one of EDM's biggest names."
  },
  {
    "id": "actress-r-i-p",
    "title": "R.I.P.",
    "artist": "Actress",
    "releaseDate": "2012-04-27",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Actress is Darren Cunningham, a former youth footballer from Wolverhampton who turned to producing. R.I.P. is a hazy, abstract album that blurs techno, ambient and noise, inspired by themes from John Milton's Paradise Lost. He ran his own label, Werkdiscs, and became a cult figure in experimental electronic music."
  },
  {
    "id": "grimes-visions",
    "title": "Visions",
    "artist": "Grimes",
    "releaseDate": "2012-01-31",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Grimes is Claire Boucher from Vancouver, who taught herself music production. She recorded Visions in three weeks in her Montreal apartment, blacking out the windows and barely sleeping. Its dreamy mix of pop, K-pop influences and electronic beats made her an indie star, especially with \"Oblivion.\""
  },
  {
    "id": "oneohtrix-point-never-replica",
    "title": "Replica",
    "artist": "Oneohtrix Point Never",
    "releaseDate": "2011-11-08",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Oneohtrix Point Never is Daniel Lopatin, from Massachusetts, who made Replica from samples of old TV commercials from the 1980s and 1990s, slowed and looped. The result is eerie and nostalgic, like a memory of television. Lopatin later scored films like Uncut Gems and worked with The Weeknd."
  },
  {
    "id": "m83-hurry-up-we-re-dreaming",
    "title": "Hurry Up, We're Dreaming",
    "artist": "M83",
    "releaseDate": "2011-10-18",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "M83 is the project of Anthony Gonzalez from Antibes, France, named after a galaxy. Hurry Up, We're Dreaming is a sprawling double album inspired by childhood dreams and 1980s film soundtracks. \"Midnight City,\" with its squealing synth hook and saxophone solo, became a hit and was used in many ads and films."
  },
  {
    "id": "david-guetta-nothing-but-the-beat",
    "title": "Nothing but the Beat",
    "artist": "David Guetta",
    "releaseDate": "2011-08-26",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "French DJ David Guetta helped bring electronic dance music into American pop in the late 2000s. Nothing but the Beat paired his club productions with pop and R&B stars, including Sia on \"Titanium,\" Usher and Nicki Minaj. \"Titanium\" was originally written for another singer, but Sia's demo vocal was kept. It became one of the defining albums of the EDM boom."
  },
  {
    "id": "sbtrkt-sbtrkt",
    "title": "SBTRKT",
    "artist": "SBTRKT",
    "releaseDate": "2011-06-27",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "SBTRKT is the London producer Aaron Jerome, who performed wearing a tribal mask to keep the focus on the music. His debut mixes UK garage, house and R&B, with vocals by Sampha on many tracks. \"Wildfire\" was later remixed by Drake."
  },
  {
    "id": "tim-hecker-ravedeath-1972",
    "title": "Ravedeath, 1972",
    "artist": "Tim Hecker",
    "releaseDate": "2011-02-14",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Tim Hecker is a Canadian composer who records instruments and then buries them in layers of distortion and noise. For Ravedeath, 1972, he recorded a pipe organ in a church in Reykjavík, Iceland. The cover photo shows MIT students throwing a piano off a building in 1972, a long-running campus tradition."
  },
  {
    "id": "james-blake-james-blake",
    "title": "James Blake",
    "artist": "James Blake",
    "releaseDate": "2011-02-07",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "James Blake is a London producer and singer who studied at Goldsmiths College. His debut mixes post-dubstep beats with soulful, heavily processed vocals and silence. His cover of Feist's \"Limit to Your Love\" became a hit. He later worked with Beyoncé, Kendrick Lamar and Frank Ocean."
  },
  {
    "id": "nicolas-jaar-space-is-only-noise",
    "title": "Space Is Only Noise",
    "artist": "Nicolas Jaar",
    "releaseDate": "2011-02-01",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Nicolas Jaar grew up between New York and Santiago, Chile, the son of artist Alfredo Jaar. He released Space Is Only Noise at 21 while still a student at Brown University. Its slow, minimal house mixes jazz, samples and whispered vocals, and its quiet, intimate style influenced electronic music."
  },
  {
    "id": "deadmau5-4x4-12",
    "title": "4x4=12",
    "artist": "deadmau5",
    "releaseDate": "2010-12-06",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "deadmau5 is Joel Zimmerman from Toronto, who performs wearing a giant glowing mouse head. He became one of the biggest names in progressive house, known for long, slowly building tracks. 4x4=12 includes \"Raise Your Weapon\" and \"Sofi Needs a Ladder.\" Zimmerman was also outspoken in criticizing DJs who just pressed play on pre-recorded sets."
  },
  {
    "id": "skrillex-scary-monsters-and-nice-sprites",
    "title": "Scary Monsters and Nice Sprites",
    "artist": "Skrillex",
    "releaseDate": "2010-10-22",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Sonny Moore was the singer of the emo band From First to Last before reinventing himself as Skrillex. Scary Monsters and Nice Sprites, an EP of aggressive, glitchy dubstep with wobbling bass, made him the face of a new American EDM sound. It won Grammys, and he became one of the most influential producers of the decade."
  },
  {
    "id": "mount-kimbie-crooks-and-lovers",
    "title": "Crooks & Lovers",
    "artist": "Mount Kimbie",
    "releaseDate": "2010-07-19",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mount Kimbie are Dominic Maker and Kai Campos, who met as students in London. Crooks & Lovers, their debut album, is made of fragmented samples, guitar and gentle beats, and it helped define post-dubstep. They later collaborated with King Krule and James Blake."
  },
  {
    "id": "lcd-soundsystem-this-is-happening",
    "title": "This Is Happening",
    "artist": "LCD Soundsystem",
    "releaseDate": "2010-05-17",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "This Is Happening was meant to be LCD Soundsystem's final album, and James Murphy ended the band with a farewell show at Madison Square Garden in 2011. It includes \"Dance Yrself Clean,\" famous for its sudden explosion of sound after a quiet opening, and \"I Can Change.\" The band reunited in 2016."
  },
  {
    "id": "flying-lotus-cosmogramma",
    "title": "Cosmogramma",
    "artist": "Flying Lotus",
    "releaseDate": "2010-05-03",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Steven Ellison, known as Flying Lotus, is the great-nephew of Alice Coltrane. He made Cosmogramma after the death of his mother, and it includes sounds from her hospital room. The album mixes jazz, hip-hop and electronic music, with harp, strings and a guest appearance by Thom Yorke. It became a cornerstone of Los Angeles's beat scene."
  },
  {
    "id": "caribou-swim",
    "title": "Swim",
    "artist": "Caribou",
    "releaseDate": "2010-04-20",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Dan Snaith, known as Caribou, has a PhD in mathematics and grew up in Ontario. On Swim, he set out to make dance music that sounds \"liquid,\" with sounds that bend and ripple. \"Odessa\" became one of his best-known songs. The album marked his turn from psychedelic pop toward club music."
  },
  {
    "id": "bonobo-black-sands",
    "title": "Black Sands",
    "artist": "Bonobo",
    "releaseDate": "2010-03-29",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Bonobo is the English producer Simon Green, known for blending electronic beats with live instruments. Black Sands, released on Ninja Tune, mixes jazz, Middle Eastern strings and downtempo grooves, with singer Andreya Triana on several tracks. It helped him become a major live act."
  },
  {
    "id": "four-tet-there-is-love-in-you",
    "title": "There Is Love in You",
    "artist": "Four Tet",
    "releaseDate": "2010-01-25",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Kieran Hebden, known as Four Tet, grew up in London and played in the post-rock band Fridge. There Is Love in You was inspired by DJing at the London club Plastic People, where he heard how his music worked on a dance floor. It mixes warm, organic samples with house rhythms, and \"Love Cry\" became a favorite of DJs everywhere."
  },
  {
    "id": "deadmau5-random-album-title",
    "title": "Random Album Title",
    "artist": "deadmau5",
    "releaseDate": "2008-09-02",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "deadmau5 is the Canadian producer Joel Zimmerman, known for performing in a giant mouse helmet. Random Album Title includes \"Faxing Berlin\" and \"I Remember,\" a collaboration with Kaskade. It helped bring progressive house into the American mainstream."
  },
  {
    "id": "portishead-third",
    "title": "Third",
    "artist": "Portishead",
    "releaseDate": "2008-04-28",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Third came 11 years after Portishead's previous studio album. It abandoned their trip-hop sound for harsh, experimental music influenced by krautrock and electronic noise. \"Machine Gun\" is built on a pounding, mechanical drum pattern. It was widely acclaimed as a bold reinvention."
  },
  {
    "id": "crystal-castles-crystal-castles",
    "title": "Crystal Castles",
    "artist": "Crystal Castles",
    "releaseDate": "2008-03-18",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Crystal Castles were Ethan Kath and singer Alice Glass from Toronto. Their debut uses sounds from a chip from an Atari 5200 game console, creating harsh, glitchy 8-bit electronic music. Glass left in 2014, later accusing Kath of abuse, which he denied."
  },
  {
    "id": "daft-punk-alive-2007",
    "title": "Alive 2007",
    "artist": "Daft Punk",
    "releaseDate": "2007-11-19",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Alive 2007 was recorded in Paris during Daft Punk's 2007 tour, during which they performed inside a giant illuminated pyramid. The duo blended their songs into new mash-ups. The tour is often credited with inspiring the explosion of electronic dance music in America, and the album won a Grammy."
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
    "id": "justice-cross",
    "title": "Cross",
    "artist": "Justice",
    "releaseDate": "2007-06-11",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Justice were Parisian graphic designers Gaspard Augé and Xavier de Rosnay, who made distorted, aggressive dance music they compared to heavy metal. Their debut, titled with a cross symbol, includes \"D.A.N.C.E.,\" a children's choir tribute to Michael Jackson's song titles. The album helped define the loud, crunchy electro sound of the late 2000s."
  },
  {
    "id": "the-field-from-here-we-go-sublime",
    "title": "From Here We Go Sublime",
    "artist": "The Field",
    "releaseDate": "2007-03-26",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Field is Axel Willner from Sweden, who builds tracks from tiny looped slices of other songs, repeating them until they become hypnotic. From Here We Go Sublime, released on Kompakt, blends techno with the dreamy feeling of shoegaze. It was named one of the best albums of the year by several critics."
  },
  {
    "id": "lcd-soundsystem-sound-of-silver",
    "title": "Sound of Silver",
    "artist": "LCD Soundsystem",
    "releaseDate": "2007-03-12",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "James Murphy was a producer and DJ who co-founded DFA Records in New York and started LCD Soundsystem in his thirties. Sound of Silver mixes dance-punk with heartfelt songs about aging, friendship and grief. \"All My Friends\" builds from a repeating piano riff into one of the most emotional songs of its decade, and \"Someone Great\" mourns the death of a loved one."
  },
  {
    "id": "burial-burial",
    "title": "Burial",
    "artist": "Burial",
    "releaseDate": "2006-05-15",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Burial is the London producer William Bevan, who kept his identity secret for years. His debut, released on Kode9's label Hyperdub, uses crackling vinyl noise, rain sounds and pitched-up vocal samples to evoke lonely nights in south London. It was named album of the year by The Wire magazine."
  },
  {
    "id": "the-knife-silent-shout",
    "title": "Silent Shout",
    "artist": "The Knife",
    "releaseDate": "2006-02-17",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Knife were Swedish siblings Karin Dreijer and Olof Dreijer, who avoided publicity and wore masks or face paint. Silent Shout is cold, eerie electropop, with Karin's voice pitched down and distorted to sound like different characters. They rarely performed live, and when they did, they hid behind projections. It was named album of the year by several critics."
  },
  {
    "id": "kode9-and-the-spaceape-memories-of-the-future",
    "title": "Memories of the Future",
    "artist": "Kode9 & the Spaceape",
    "releaseDate": "2006",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Kode9 is Steve Goodman, a London producer and academic who founded the Hyperdub label. With poet the Spaceape, he made Memories of the Future, a slow, haunting dubstep album. Spaceape died of cancer in 2014. Hyperdub went on to release Burial and many others."
  },
  {
    "id": "royksopp-the-understanding",
    "title": "The Understanding",
    "artist": "Röyksopp",
    "releaseDate": "2005-07-04",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Röyksopp are a Norwegian duo from Tromsø, Svein Berge and Torbjørn Brundtland. After their chill-out hit Melody A.M., The Understanding moved toward pop songs with vocals. \"What Else Is There?\" features Karin Dreijer of the Knife, and \"Only This Moment\" became a hit."
  },
  {
    "id": "daft-punk-human-after-all",
    "title": "Human After All",
    "artist": "Daft Punk",
    "releaseDate": "2005-03-14",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Daft Punk recorded Human After All in about six weeks, a raw and repetitive album that many fans found disappointing at first. But when they performed its songs inside a giant pyramid of lights at Coachella in 2006, mixed with their older hits, the show became legendary and helped start America's EDM boom."
  },
  {
    "id": "lcd-soundsystem-lcd-soundsystem",
    "title": "LCD Soundsystem",
    "artist": "LCD Soundsystem",
    "releaseDate": "2005-01-24",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "LCD Soundsystem was led by James Murphy, a New York producer who co-founded the DFA label. The debut includes \"Daft Punk Is Playing at My House\" and the earlier single \"Losing My Edge,\" a funny song about a hipster afraid of becoming uncool. It mixes dance-punk with deadpan humor."
  },
  {
    "id": "air-talkie-walkie",
    "title": "Talkie Walkie",
    "artist": "Air",
    "releaseDate": "2004-01-26",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Air are the French duo Nicolas Godin and Jean-Benoît Dunckel. Talkie Walkie, produced with Nigel Godrich, returned to their dreamy, romantic sound. \"Alone in Kyoto\" was used in Sofia Coppola's film Lost in Translation, and \"Cherry Blossom Girl\" became a favorite."
  },
  {
    "id": "four-tet-rounds",
    "title": "Rounds",
    "artist": "Four Tet",
    "releaseDate": "2003-05-05",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Four Tet is Kieran Hebden from London, who first played in the post-rock band Fridge. Rounds blends electronic beats with acoustic instruments like harp, guitar and bells, cut up and rearranged on a computer. It helped define a style critics called folktronica, and Hebden became one of the most respected producers in dance music."
  },
  {
    "id": "the-postal-service-give-up",
    "title": "Give Up",
    "artist": "The Postal Service",
    "releaseDate": "2003-02-18",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Postal Service were Ben Gibbard of Death Cab for Cutie and producer Jimmy Tamborello, who created Give Up by sending recordings back and forth through the mail. The album mixes glitchy electronic beats with indie pop, and \"Such Great Heights\" became widely used in ads. The US Postal Service sent them a cease-and-desist letter, then made a deal instead."
  },
  {
    "id": "moby-18",
    "title": "18",
    "artist": "Moby",
    "releaseDate": "2002-05-13",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After the enormous success of Play, Moby followed its formula on 18, mixing gospel and soul samples with electronic music. It features singers including Sinéad O'Connor and Angie Stone. \"We Are All Made of Stars\" became one of its biggest singles in Europe."
  },
  {
    "id": "boards-of-canada-geogaddi",
    "title": "Geogaddi",
    "artist": "Boards of Canada",
    "releaseDate": "2002-02-18",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Geogaddi is a darker, stranger follow-up to Boards of Canada's debut, filled with hidden messages, references to numerology and occult symbols, and samples from old documentaries. Its 66 minutes and 6 seconds running time was a deliberate joke. Fans have spent years decoding its secrets."
  },
  {
    "id": "william-basinski-the-disintegration-loops",
    "title": "The Disintegration Loops",
    "artist": "William Basinski",
    "releaseDate": "2002",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "In 2001, composer William Basinski tried to digitize old tape loops he had made in the 1980s, only to find the tapes falling apart as they played, so the music slowly decayed. He finished the recordings on the morning of September 11, 2001, and filmed the smoke over Manhattan from his Brooklyn rooftop. He dedicated the work to the victims of the attacks."
  },
  {
    "id": "aphex-twin-drukqs",
    "title": "Drukqs",
    "artist": "Aphex Twin",
    "releaseDate": "2001-10-22",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Drukqs is a 30-track double album by Richard D. James, alternating frantic, complex drum programming with delicate pieces for prepared piano. James said he released it partly because he had left an MP3 player containing unreleased music on a plane. \"Avril 14th\" became one of his best-known pieces, later sampled by Kanye West."
  },
  {
    "id": "royksopp-melody-a-m",
    "title": "Melody A.M.",
    "artist": "Röyksopp",
    "releaseDate": "2001-09-03",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Röyksopp are Svein Berge and Torbjørn Brundtland, two friends from Tromsø in northern Norway, near the Arctic Circle. Their debut mixes chilled-out electronic music with pop hooks, and \"Eple\" was used in Apple's software for years. \"Remind Me\" got a famous animated video showing a woman's day as a series of infographics."
  },
  {
    "id": "daft-punk-discovery",
    "title": "Discovery",
    "artist": "Daft Punk",
    "releaseDate": "2001-03-12",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Daft Punk said Discovery was about remembering how it felt to hear music as a child, when you loved songs without judging them. Its bright, filtered disco and soft-rock samples became hugely influential. The duo collaborated with Japanese manga artist Leiji Matsumoto on an anime film, Interstella 5555, set to the entire album. \"Harder, Better, Faster, Stronger\" was later sampled by Kanye West on \"Stronger.\""
  },
  {
    "id": "the-avalanches-since-i-left-you",
    "title": "Since I Left You",
    "artist": "The Avalanches",
    "releaseDate": "2000-11-27",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Avalanches were a band from Melbourne, Australia, who built their debut almost entirely from samples, reportedly around 3,500 of them, taken from old records found in thrift stores. Clearing the rights to the samples took years. The result plays like a dreamy trip around the world. Fans waited 16 years for their second album."
  },
  {
    "id": "gas-pop",
    "title": "Pop",
    "artist": "Gas",
    "releaseDate": "2000",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Gas is the project of Wolfgang Voigt, a co-founder of the Cologne techno label Kompakt. His music blends a soft, steady techno pulse with hazy loops of orchestral music, inspired by his memories of walking in German forests while on LSD as a young man. Pop is the brightest of his albums and is often called an ambient masterpiece."
  },
  {
    "id": "susumu-yokota-sakura",
    "title": "Sakura",
    "artist": "Susumu Yokota",
    "releaseDate": "2000",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Susumu Yokota was a Japanese producer who made techno and house but also deeply calm ambient music. Sakura, named after Japan's cherry blossoms, uses gentle loops of guitar, piano and samples to create a feeling of floating calm. He released dozens of albums before dying in 2015."
  },
  {
    "id": "the-chemical-brothers-surrender",
    "title": "Surrender",
    "artist": "The Chemical Brothers",
    "releaseDate": "1999-06-21",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Surrender was the Chemical Brothers' third album, featuring guests including Noel Gallagher of Oasis, Hope Sandoval and Bernard Sumner. \"Hey Boy Hey Girl\" became one of their biggest hits. The album's psychedelic, euphoric sound captured the late-1990s British club scene."
  },
  {
    "id": "moby-play",
    "title": "Play",
    "artist": "Moby",
    "releaseDate": "1999-05-17",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Moby built Play around samples of old blues and gospel field recordings collected by folklorist Alan Lomax, setting singers like Bessie Jones over electronic beats. The album sold slowly at first, so every song was licensed to films, TV shows and advertisements. That exposure made it a worldwide best-seller. Critics praised its emotional power, though some questioned the use of unpaid singers' voices."
  },
  {
    "id": "basement-jaxx-remedy",
    "title": "Remedy",
    "artist": "Basement Jaxx",
    "releaseDate": "1999-05-10",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Basement Jaxx are Felix Buxton and Simon Ratcliffe, who started a club night in a basement in Brixton, south London. Remedy mixes house music with Latin, ragga, disco and punk energy. \"Red Alert\" and \"Rendez-Vu\" became hits, and the album helped bring house music back into the British charts."
  },
  {
    "id": "drexciya-neptune-s-lair",
    "title": "Neptune's Lair",
    "artist": "Drexciya",
    "releaseDate": "1999",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Drexciya were a Detroit duo, James Stinson and Gerald Donald, who stayed anonymous. Their electro tracks built a myth about an underwater nation founded by the children of pregnant African women thrown overboard from slave ships. Neptune's Lair is their most complete album. Stinson died in 2002, and their mythology later inspired novels and art."
  },
  {
    "id": "fatboy-slim-you-ve-come-a-long-way-baby",
    "title": "You've Come a Long Way, Baby",
    "artist": "Fatboy Slim",
    "releaseDate": "1998-10-19",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Norman Cook had played bass in the British indie band the Housemartins before reinventing himself as Fatboy Slim. His big beat album, built from samples of funk and rock records, produced hits like \"The Rockafeller Skank\" and \"Praise You.\" The \"Praise You\" video, directed by Spike Jonze, shows a scruffy amateur dance troupe performing outside a movie theater."
  },
  {
    "id": "boards-of-canada-music-has-the-right-to-children",
    "title": "Music Has the Right to Children",
    "artist": "Boards of Canada",
    "releaseDate": "1998-04-20",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Boards of Canada are Scottish brothers Michael Sandison and Marcus Eoin, who took their name from the National Film Board of Canada, whose nature documentaries they watched as children. Their debut album sounds like faded home movies, with warped synths, hip-hop beats and children's voices. Its eerie nostalgia made it one of the most influential electronic albums of its era."
  },
  {
    "id": "massive-attack-mezzanine",
    "title": "Mezzanine",
    "artist": "Massive Attack",
    "releaseDate": "1998-04-20",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Massive Attack came from Bristol's sound system scene and helped invent trip-hop. Mezzanine is their darkest album, with heavy guitars and dread-filled atmosphere. Tensions in the band were so strong that member Andrew Vowles left after it. Cocteau Twins singer Elizabeth Fraser sang \"Teardrop,\" later used as the theme for the TV show House."
  },
  {
    "id": "air-moon-safari",
    "title": "Moon Safari",
    "artist": "Air",
    "releaseDate": "1998-01-16",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Air are Nicolas Godin and Jean-Benoît Dunckel from Versailles, France. Moon Safari mixes vintage synthesizers, vocoders and 1960s lounge music into a dreamy, retro-futuristic sound. \"Sexy Boy\" and \"Kelly Watch the Stars\" became hits. The album helped make French electronic music fashionable worldwide in the late 1990s."
  },
  {
    "id": "the-prodigy-the-fat-of-the-land",
    "title": "The Fat of the Land",
    "artist": "The Prodigy",
    "releaseDate": "1997-06-30",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Prodigy came out of the UK rave scene and turned dance music into something closer to punk. Dancer Keith Flint, with his spiked hair, became the face of \"Firestarter.\" \"Smack My Bitch Up\" caused protests and bans over its title, which the band said had been misunderstood. The album debuted at number one in both the UK and US."
  },
  {
    "id": "roni-size-reprazent-new-forms",
    "title": "New Forms",
    "artist": "Roni Size / Reprazent",
    "releaseDate": "1997-06-23",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Roni Size led Reprazent, a collective from Bristol that played drum and bass with live instruments, including upright bass. New Forms won the Mercury Prize in 1997, beating Radiohead's OK Computer, and brought drum and bass to a mainstream audience."
  },
  {
    "id": "squarepusher-hard-normal-daddy",
    "title": "Hard Normal Daddy",
    "artist": "Squarepusher",
    "releaseDate": "1997-04-28",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Squarepusher is Tom Jenkinson from Essex, England, a gifted bass guitarist who loved jazz fusion. Hard Normal Daddy mixes frantic drum and bass beats, which he programmed in intricate detail, with jazzy bass and keyboards. His style, sometimes called drill and bass, was one of the most extreme in the 1990s electronic scene."
  },
  {
    "id": "the-chemical-brothers-dig-your-own-hole",
    "title": "Dig Your Own Hole",
    "artist": "The Chemical Brothers",
    "releaseDate": "1997-04-07",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tom Rowlands and Ed Simons met at university in Manchester and DJed together before becoming the Chemical Brothers. Dig Your Own Hole helped define big beat, a style mixing breakbeats, rock guitars and psychedelia. Noel Gallagher of Oasis sang on \"Setting Sun,\" which reached number one in the UK. \"Block Rockin' Beats\" won a Grammy."
  },
  {
    "id": "daft-punk-homework",
    "title": "Homework",
    "artist": "Daft Punk",
    "releaseDate": "1997-01-20",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Thomas Bangalter and Guy-Manuel de Homem-Christo met at school in Paris and named their duo after a British critic called their earlier rock band \"daft punky thrash.\" They made Homework in Bangalter's bedroom, filling it with raw, filtered house tracks. \"Teachers\" lists their heroes, mostly American house and techno producers. \"Around the World\" became a global hit and helped put French house on the map."
  },
  {
    "id": "moodymann-silentintroduction",
    "title": "Silentintroduction",
    "artist": "Moodymann",
    "releaseDate": "1997",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Moodymann is Kenny Dixon Jr. from Detroit, known for performing behind a screen or in disguise and for his outspoken views about race and the music industry. Silentintroduction, released on his own label, mixes deep house with old soul and jazz samples, creating a warm, smoky Detroit sound."
  },
  {
    "id": "biosphere-substrata",
    "title": "Substrata",
    "artist": "Biosphere",
    "releaseDate": "1997",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Biosphere is Geir Jenssen from Tromsø, Norway, far north of the Arctic Circle. Substrata is an ambient album that captures the cold, quiet landscapes of the north, mixing slow drones, field recordings and samples from the TV series Twin Peaks. It is often ranked among the greatest ambient albums."
  },
  {
    "id": "carl-craig-more-songs-about-food-and-revolutionary-art",
    "title": "More Songs About Food and Revolutionary Art",
    "artist": "Carl Craig",
    "releaseDate": "1997",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Carl Craig is a Detroit producer, part of the second wave of Detroit techno. More Songs About Food and Revolutionary Art, whose title plays on a Talking Heads album, mixes techno with jazz, ambient and soul. It is considered one of the great techno albums."
  },
  {
    "id": "aphex-twin-richard-d-james-album",
    "title": "Richard D. James Album",
    "artist": "Aphex Twin",
    "releaseDate": "1996-11-04",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Richard D. James Album combines frantic drill and bass rhythms with lovely melodies played on strings and synthesizers. Its cover features his grinning face, a recurring motif in his art. \"Girl/Boy Song\" mixes chaotic beats with a delicate string melody."
  },
  {
    "id": "dj-shadow-endtroducing",
    "title": "Endtroducing.....",
    "artist": "DJ Shadow",
    "releaseDate": "1996-09-16",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Josh Davis, known as DJ Shadow, built Endtroducing..... in Northern California almost entirely from samples taken from his huge collection of old vinyl, much of it dug up in the basement of a Sacramento record store. It was listed by Guinness World Records as the first album made entirely of samples. Its moody instrumental hip-hop became a landmark."
  },
  {
    "id": "underworld-second-toughest-in-the-infants",
    "title": "Second Toughest in the Infants",
    "artist": "Underworld",
    "releaseDate": "1996-03-04",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Underworld were Karl Hyde and Rick Smith, with DJ Darren Emerson, from Romford, England. Second Toughest in the Infants includes long, evolving tracks like the 16-minute \"Juanita/Kiteless/To Dream of Love.\" Their song \"Born Slippy .NUXX,\" from the film Trainspotting, became a huge hit the same year, though it was not on the original album."
  },
  {
    "id": "autechre-tri-repetae",
    "title": "Tri Repetae",
    "artist": "Autechre",
    "releaseDate": "1995-11-06",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Autechre are Sean Booth and Rob Brown from Rochdale, near Manchester, who met as teenagers through a shared love of electro and hip-hop. Tri Repetae, released on the label Warp, uses cold, metallic sounds and shifting rhythms. Their music grew increasingly abstract, and they became leading figures of experimental electronic music."
  },
  {
    "id": "the-chemical-brothers-exit-planet-dust",
    "title": "Exit Planet Dust",
    "artist": "The Chemical Brothers",
    "releaseDate": "1995-06-26",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tom Rowlands and Ed Simons met at Manchester University and began DJing as the Dust Brothers, but changed their name after the American production team of the same name objected. Exit Planet Dust, their debut, mixes hip-hop breakbeats, acid house and rock into a style called big beat."
  },
  {
    "id": "tricky-maxinquaye",
    "title": "Maxinquaye",
    "artist": "Tricky",
    "releaseDate": "1995-02-20",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Tricky is Adrian Thaws from Bristol, who rapped on Massive Attack's early albums. Maxinquaye, named after his mother Maxine Quaye, who died when he was four, features vocals by Martina Topley-Bird. It is a dark, claustrophobic album, and it won the British magazine NME's Album of the Year."
  },
  {
    "id": "leftfield-leftism",
    "title": "Leftism",
    "artist": "Leftfield",
    "releaseDate": "1995-01-30",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Leftfield were Neil Barnes and Paul Daley from London. Their debut, Leftism, mixes house, dub, reggae and techno, with guest vocals from John Lydon of the Sex Pistols and Toni Halliday. Their concerts were so loud that a show in London reportedly caused plaster to fall from the ceiling."
  },
  {
    "id": "goldie-timeless",
    "title": "Timeless",
    "artist": "Goldie",
    "releaseDate": "1995",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Goldie grew up in care homes in the Midlands and became a graffiti artist before turning to music. Timeless, with its 21-minute title track, brought drum and bass to a wider audience by adding orchestral strings and soulful vocals. He later acted in films and in the TV show EastEnders."
  },
  {
    "id": "model-500-deep-space",
    "title": "Deep Space",
    "artist": "Model 500",
    "releaseDate": "1995",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Model 500 is the project of Juan Atkins, one of the Belleville Three who created Detroit techno with Derrick May and Kevin Saunderson. Atkins's 1985 single \"No UFO's\" is a foundational techno record. Deep Space, released on Berlin's R&S label, is a futuristic album inspired by science fiction."
  },
  {
    "id": "massive-attack-protection",
    "title": "Protection",
    "artist": "Massive Attack",
    "releaseDate": "1994-09-26",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Protection features Tracey Thorn of Everything but the Girl on its title track, and the young Tricky as a rapper. Its atmospheric sound continued to develop trip-hop. The album was remixed in its entirety by dub producer Mad Professor as No Protection."
  },
  {
    "id": "portishead-dummy",
    "title": "Dummy",
    "artist": "Portishead",
    "releaseDate": "1994-08-22",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Portishead formed in Bristol when producer Geoff Barrow met singer Beth Gibbons. Their debut, Dummy, mixes hip-hop beats with samples of old spy film soundtracks, scratchy records and Gibbons' heartbroken voice. \"Sour Times\" samples a Lalo Schifrin theme. The album won the Mercury Prize and became a defining record of trip-hop."
  },
  {
    "id": "the-prodigy-music-for-the-jilted-generation",
    "title": "Music for the Jilted Generation",
    "artist": "The Prodigy",
    "releaseDate": "1994-07-04",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Prodigy formed in Essex, England, around producer Liam Howlett. Music for the Jilted Generation was a response to the Criminal Justice Act, a British law targeting outdoor raves. It mixes breakbeats, rock guitars and punk attitude, and its inner artwork shows a raver cutting a rope bridge to escape the police."
  },
  {
    "id": "aphex-twin-selected-ambient-works-volume-ii",
    "title": "Selected Ambient Works Volume II",
    "artist": "Aphex Twin",
    "releaseDate": "1994-03-07",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Richard D. James said many tracks on Selected Ambient Works Volume II came from lucid dreams, which he trained himself to have. The double album is dark, foggy and almost beatless, and most tracks had no names, represented instead by pictures and pie-chart symbols. It confused many listeners at first but became an ambient landmark."
  },
  {
    "id": "underworld-dubnobasswithmyheadman",
    "title": "dubnobasswithmyheadman",
    "artist": "Underworld",
    "releaseDate": "1994-01-24",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Underworld had been a synth-pop band before they teamed up with young DJ Darren Emerson and reinvented themselves as an electronic act. Their album dubnobasswithmyheadman blends techno with Karl Hyde's stream-of-consciousness lyrics. Two years later, their song \"Born Slippy .NUXX\" became a massive hit through the film Trainspotting."
  },
  {
    "id": "global-communication-76-14",
    "title": "76:14",
    "artist": "Global Communication",
    "releaseDate": "1994",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Global Communication were Tom Middleton and Mark Pritchard from the west of England. 76:14 is named after the album's length, and each track is titled by its running time. Its warm, slowly unfolding ambient techno became a favorite in chill-out rooms of the 1990s."
  },
  {
    "id": "vangelis-blade-runner",
    "title": "Blade Runner",
    "artist": "Vangelis",
    "releaseDate": "1994",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Vangelis was a Greek composer who had won an Oscar for Chariots of Fire. His synthesizer score for the 1982 film Blade Runner, mixing lush, melancholy textures with jazz saxophone, was not officially released for 12 years because of legal problems. It became one of the most famous film scores in electronic music."
  },
  {
    "id": "orbital-orbital-2",
    "title": "Orbital 2",
    "artist": "Orbital",
    "releaseDate": "1993-05-24",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Orbital are brothers Paul and Phil Hartnoll from Kent, named after the M25 motorway, which ravers drove around to find illegal parties. Orbital 2, often called the Brown Album, is a mix of melodic techno and ambient music. Their performances wearing headlamp glasses became famous at festivals like Glastonbury."
  },
  {
    "id": "plastikman-sheet-one",
    "title": "Sheet One",
    "artist": "Plastikman",
    "releaseDate": "1993",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Plastikman is a project of Richie Hawtin, a producer who grew up in Windsor, Ontario, across the river from Detroit. Sheet One is a minimal acid techno album made mostly with the Roland TB-303 bass synthesizer. Its original cover was printed to look like a sheet of LSD blotter paper, which got it banned in some places."
  },
  {
    "id": "aphex-twin-selected-ambient-works-85-92",
    "title": "Selected Ambient Works 85–92",
    "artist": "Aphex Twin",
    "releaseDate": "1992-11-09",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Richard D. James grew up in Cornwall, England, and built and modified his own electronic instruments as a teenager. Selected Ambient Works 85–92 collects tracks he made between about the ages of 14 and 21, recorded to cassette, which is why tape hiss is part of the sound. Its gentle, melodic techno helped define ambient electronic music."
  },
  {
    "id": "the-prodigy-experience",
    "title": "Experience",
    "artist": "The Prodigy",
    "releaseDate": "1992-09-28",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Prodigy formed in Braintree, Essex, around producer Liam Howlett, who made music in his bedroom. Experience is a fast, sample-heavy rave album, with \"Charly,\" which sampled a public information film featuring a cartoon cat, and \"Out of Space.\" It captured Britain's early-1990s rave culture."
  },
  {
    "id": "massive-attack-blue-lines",
    "title": "Blue Lines",
    "artist": "Massive Attack",
    "releaseDate": "1991-04-08",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Massive Attack grew out of the Wild Bunch, a Bristol sound system collective. Blue Lines blends hip-hop beats, soul, reggae and slow, moody grooves, a style later called trip-hop. \"Unfinished Sympathy,\" with Shara Nelson's vocals and a full orchestra, is often called one of the greatest British singles."
  },
  {
    "id": "the-orb-the-orb-s-adventures-beyond-the-ultraworld",
    "title": "The Orb's Adventures Beyond the Ultraworld",
    "artist": "The Orb",
    "releaseDate": "1991-04-02",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Orb began with Alex Paterson and Jimmy Cauty playing calm music in the chill-out room of a London club, where dancers came to rest. Their debut is a double album of slow, spacey ambient house built from samples, sound effects and radio clips. It helped create ambient house as a genre."
  },
  {
    "id": "the-klf-the-white-room",
    "title": "The White Room",
    "artist": "The KLF",
    "releaseDate": "1991-03-04",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The KLF were Bill Drummond and Jimmy Cauty, art pranksters who became pop stars with \"3 a.m. Eternal\" and \"Last Train to Trancentral.\" At the 1992 Brit Awards, they performed with a grindcore band and fired blanks at the audience, then deleted their entire catalogue. Later, they burned a million pounds in cash on a Scottish island."
  },
  {
    "id": "depeche-mode-violator",
    "title": "Violator",
    "artist": "Depeche Mode",
    "releaseDate": "1990-03-19",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Depeche Mode formed in Basildon, Essex, as a bright synth-pop band, but grew darker over the 1980s. Violator includes \"Enjoy the Silence\" and \"Personal Jesus,\" which mixes synths with bluesy guitar. When the band held a record store signing in Los Angeles, thousands of fans caused a near-riot."
  },
  {
    "id": "pet-shop-boys-actually",
    "title": "Actually",
    "artist": "Pet Shop Boys",
    "releaseDate": "1987-09-07",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Pet Shop Boys are Neil Tennant, a former editor at the pop magazine Smash Hits, and Chris Lowe, an architecture student. Actually includes \"It's a Sin,\" inspired by Tennant's Catholic upbringing, and \"What Have I Done to Deserve This?\" with Dusty Springfield. Their witty, melancholy synth-pop became hugely influential."
  },
  {
    "id": "beverly-glenn-copeland-keyboard-fantasies",
    "title": "Keyboard Fantasies",
    "artist": "Beverly Glenn-Copeland",
    "releaseDate": "1986",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Beverly Glenn-Copeland is a Black transgender musician who grew up in Philadelphia and settled in Canada. He recorded Keyboard Fantasies at home with a synthesizer and an Atari computer and released it on cassette, selling very few copies. In 2015 a Japanese record collector discovered it, and the reissue led to his first world tours in his seventies."
  },
  {
    "id": "new-order-power-corruption-and-lies",
    "title": "Power, Corruption & Lies",
    "artist": "New Order",
    "releaseDate": "1983-05-02",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "New Order formed from the remaining members of Joy Division after Ian Curtis's death. Power, Corruption & Lies blends post-punk with electronic dance music. Its cover, designed by Peter Saville, uses a painting by Henri Fantin-Latour with a color code instead of text. \"Blue Monday,\" released around the same time, became the best-selling 12-inch single ever."
  },
  {
    "id": "eurythmics-sweet-dreams-are-made-of-this",
    "title": "Sweet Dreams (Are Made of This)",
    "artist": "Eurythmics",
    "releaseDate": "1983-01-04",
    "genre": "Electronic",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Eurythmics were Annie Lennox and Dave Stewart, a former couple who kept working together after breaking up. The title track was born when Stewart programmed a drum machine riff and Lennox started singing over it. Its video, featuring Lennox with short orange hair in a man's suit, became iconic in MTV's early years."
  },
  {
    "id": "midori-takada-through-the-looking-glass",
    "title": "Through the Looking Glass",
    "artist": "Midori Takada",
    "releaseDate": "1983",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Midori Takada is a Japanese percussionist who studied in Berlin. Through the Looking Glass combines marimba, gongs, drums and other instruments in hypnotic, slowly evolving minimalism. Only a few copies were made at first, but an unauthorized YouTube upload made it famous, leading to official reissues."
  },
  {
    "id": "brian-eno-apollo-atmospheres-and-soundtracks",
    "title": "Apollo: Atmospheres and Soundtracks",
    "artist": "Brian Eno",
    "releaseDate": "1983",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Apollo was made by Brian Eno with his brother Roger and Daniel Lanois for a documentary about the Apollo Moon missions. It mixes ambient textures with country-style pedal steel guitar, inspired by astronauts who took country music to space. \"An Ending (Ascent)\" has been used in many films and TV shows."
  },
  {
    "id": "suzanne-ciani-seven-waves",
    "title": "Seven Waves",
    "artist": "Suzanne Ciani",
    "releaseDate": "1982",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Suzanne Ciani was a pioneer of the Buchla synthesizer who made sound effects for commercials, including the famous popping and pouring sound in Coca-Cola ads. Seven Waves, her first album, is a set of gentle synth pieces inspired by the sea. She later became the first woman to score a major Hollywood film on her own."
  },
  {
    "id": "hiroshi-yoshimura-music-for-nine-post-cards",
    "title": "Music for Nine Post Cards",
    "artist": "Hiroshi Yoshimura",
    "releaseDate": "1982",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Hiroshi Yoshimura was a Japanese composer who pioneered ambient music in Japan, inspired by Erik Satie and Brian Eno. Music for Nine Post Cards was designed to be played in the Hara Museum of Contemporary Art in Tokyo. Decades later, YouTube's algorithm spread it to millions of listeners around the world."
  },
  {
    "id": "kraftwerk-computer-world",
    "title": "Computer World",
    "artist": "Kraftwerk",
    "releaseDate": "1981-05-10",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Computer World anticipated how computers would change daily life, from dating to surveillance, years before personal computers became common. Its song \"Numbers\" became hugely influential in electro and hip-hop, and \"Computer Love\" was later borrowed by Coldplay for \"Talk.\""
  },
  {
    "id": "vangelis-chariots-of-fire",
    "title": "Chariots of Fire",
    "artist": "Vangelis",
    "releaseDate": "1981",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Vangelis was a Greek composer who played synthesizers. His score for the film Chariots of Fire, about two British runners at the 1924 Olympics, used electronic music for a period drama, which surprised many. Its main theme became a number one hit in the US, and the score won the Academy Award."
  },
  {
    "id": "laurie-spiegel-the-expanding-universe",
    "title": "The Expanding Universe",
    "artist": "Laurie Spiegel",
    "releaseDate": "1980",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Laurie Spiegel was a composer who worked at Bell Labs in the 1970s, using an early computer music system called GROOVE. The Expanding Universe gathers slowly evolving, hypnotic pieces she made there. Her work \"Harmonices Mundi\" was included on the Golden Record sent into space aboard the Voyager probes. The album was reissued in 2012 to wider acclaim."
  },
  {
    "id": "yellow-magic-orchestra-solid-state-survivor",
    "title": "Solid State Survivor",
    "artist": "Yellow Magic Orchestra",
    "releaseDate": "1979-09-25",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Yellow Magic Orchestra were Haruomi Hosono, Yukihiro Takahashi and Ryuichi Sakamoto, who began with a playful idea of making exotic electronic music. Solid State Survivor includes \"Rydeen\" and \"Technopolis,\" and became a massive hit in Japan. YMO influenced synth-pop, techno and video game music around the world."
  },
  {
    "id": "kraftwerk-the-man-machine",
    "title": "The Man-Machine",
    "artist": "Kraftwerk",
    "releaseDate": "1978-05-19",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kraftwerk were a band from Düsseldorf who presented themselves as robots and even built mannequins of themselves. The Man-Machine includes \"The Model\" and \"The Robots,\" and its red-and-black cover was inspired by Russian Constructivist art. It became a blueprint for synth-pop, techno and hip-hop."
  },
  {
    "id": "brian-eno-music-for-airports",
    "title": "Music for Airports",
    "artist": "Brian Eno",
    "releaseDate": "1978",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "While recovering from an accident in hospital, Brian Eno listened to a record of harp music too quietly to hear clearly, and began imagining music that could blend into its surroundings. He coined the term \"ambient music\" and made Music for Airports to calm travelers in airports. The pieces are built from slowly overlapping tape loops of piano and voices."
  },
  {
    "id": "jean-michel-jarre-equinoxe",
    "title": "Équinoxe",
    "artist": "Jean-Michel Jarre",
    "releaseDate": "1978",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jean-Michel Jarre is a French composer, son of film composer Maurice Jarre. Équinoxe was the follow-up to his hit Oxygène, again made with synthesizers in his home studio. In 1979, he performed a free concert for a crowd of about a million people in Paris, setting a concert attendance record."
  },
  {
    "id": "kraftwerk-trans-europe-express",
    "title": "Trans-Europe Express",
    "artist": "Kraftwerk",
    "releaseDate": "1977",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kraftwerk worked in their own studio, Kling Klang, in Düsseldorf, and presented themselves as almost robotic. Trans-Europe Express celebrates European unity and train travel, and its title track imitates the rhythm of wheels on rails. Musicians David Bowie and Iggy Pop are name-checked in the lyrics. In 1982, Afrika Bambaataa borrowed its melody for \"Planet Rock,\" helping bring Kraftwerk's sound into hip-hop and electro."
  },
  {
    "id": "donna-summer-i-remember-yesterday",
    "title": "I Remember Yesterday",
    "artist": "Donna Summer",
    "releaseDate": "1977",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Donna Summer and producers Giorgio Moroder and Pete Bellotte made I Remember Yesterday as a journey through musical decades, ending in the future. That final song, \"I Feel Love,\" was built almost entirely on a Moog synthesizer, with a pulsing sequenced bass line. Brian Eno told David Bowie it would change the sound of club music for 15 years, and it became a blueprint for electronic dance music."
  },
  {
    "id": "giorgio-moroder-from-here-to-eternity",
    "title": "From Here to Eternity",
    "artist": "Giorgio Moroder",
    "releaseDate": "1977",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Giorgio Moroder was an Italian producer working in Munich who created the electronic disco of Donna Summer's \"I Feel Love.\" From Here to Eternity is his own album of pulsing synthesizer disco, which advertised that only electronic keyboards were used. His work laid the groundwork for techno, house and synth-pop."
  },
  {
    "id": "jean-michel-jarre-oxygene",
    "title": "Oxygène",
    "artist": "Jean-Michel Jarre",
    "releaseDate": "1976-12-05",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jean-Michel Jarre was a French composer who studied with Pierre Schaeffer, a pioneer of electronic music. He recorded Oxygène in a makeshift home studio with vintage synthesizers. It became one of the best-selling French albums ever, and Jarre became known for giant outdoor concerts that drew millions of people."
  },
  {
    "id": "mort-garson-mother-earth-s-plantasia",
    "title": "Mother Earth's Plantasia",
    "artist": "Mort Garson",
    "releaseDate": "1976",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mort Garson was a composer and arranger who made Plantasia, an album of warm Moog synthesizer music designed to help houseplants grow. It was given away to customers of a Los Angeles plant shop called Mother Earth and to people who bought a mattress at Sears. Long forgotten, it was reissued in 2019 and became a cult favorite."
  },
  {
    "id": "kraftwerk-radio-activity",
    "title": "Radio-Activity",
    "artist": "Kraftwerk",
    "releaseDate": "1975",
    "genre": "Electronic",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Radio-Activity is a concept album built around a double meaning: radio waves and nuclear radioactivity. It includes Geiger counter sounds and Morse code. Later live versions added the names of nuclear disaster sites, and it became a political anti-nuclear song."
  },
  {
    "id": "klaus-schulze-timewind",
    "title": "Timewind",
    "artist": "Klaus Schulze",
    "releaseDate": "1975",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Klaus Schulze was a German musician who played drums for Tangerine Dream and Ash Ra Tempel before turning to synthesizers. Timewind consists of two long, slowly evolving pieces, one dedicated to the composer Richard Wagner. It influenced ambient and trance music."
  },
  {
    "id": "tangerine-dream-phaedra",
    "title": "Phaedra",
    "artist": "Tangerine Dream",
    "releaseDate": "1974-02-20",
    "genre": "Electronic",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Tangerine Dream were a West Berlin group led by Edgar Froese. Phaedra was one of the first albums built around sequencers, which play repeating patterns of notes automatically. Its title track was partly created by accident when the Moog synthesizers drifted out of tune. It became a surprise hit in the UK."
  },
  {
    "id": "kraftwerk-autobahn",
    "title": "Autobahn",
    "artist": "Kraftwerk",
    "releaseDate": "1974",
    "genre": "Electronic",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Autobahn was the album where Kraftwerk moved from experimental rock toward fully electronic music, using the Minimoog synthesizer. The 22-minute title track recreates a drive on Germany's highways, complete with car sounds and a simple chorus sung through a vocoder. An edited version became an unlikely hit in the US and UK, introducing many listeners to electronic pop."
  },
  {
    "id": "cluster-zuckerzeit",
    "title": "Zuckerzeit",
    "artist": "Cluster",
    "releaseDate": "1974",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Cluster were Hans-Joachim Roedelius and Dieter Moebius, who lived and recorded on a rural farm in Forst, Germany. Zuckerzeit, meaning \"sugar time,\" is made of short, playful electronic pieces with drum machines and catchy melodies. It influenced Brian Eno, who later recorded with them."
  },
  {
    "id": "harmonia-musik-von-harmonia",
    "title": "Musik von Harmonia",
    "artist": "Harmonia",
    "releaseDate": "1974",
    "genre": "Electronic",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Harmonia was a supergroup of Cluster's Roedelius and Moebius with Michael Rother of Neu!, formed in the farmhouse in Forst. Musik von Harmonia blends gentle guitars, drum machines and synthesizers. Brian Eno called them the most important rock band in the world at the time."
  },
  {
    "id": "mitski-the-land-is-inhospitable-and-so-are-we",
    "title": "The Land Is Inhospitable and So Are We",
    "artist": "Mitski",
    "releaseDate": "2023-09-15",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Mitski made The Land Is Inhospitable and So Are We with an orchestra and choir, drawing on American country and folk. The songs are about love and the harshness of the world. \"My Love Mine All Mine,\" a gentle ballad about wanting to leave her love behind as a gift, went viral on TikTok and became her first song to enter the Billboard Hot 100."
  },
  {
    "id": "wednesday-rat-saw-god",
    "title": "Rat Saw God",
    "artist": "Wednesday",
    "releaseDate": "2023-04-07",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Wednesday are a band from Asheville, North Carolina, led by Karly Hartzman, with guitarist MJ Lenderman. Rat Saw God mixes loud, noisy guitars with country twang and slide guitar. Hartzman's lyrics are vivid short stories about growing up in the South, from neighborhood accidents to drug use among friends."
  },
  {
    "id": "boygenius-the-record",
    "title": "The Record",
    "artist": "boygenius",
    "releaseDate": "2023-03-31",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "boygenius is a band of three singer-songwriters, Julien Baker, Phoebe Bridgers and Lucy Dacus, who first teamed up in 2018. The Record shows their close friendship, with each singing lead and harmonizing on others' songs. They posed for a Rolling Stone cover recreating a famous Nirvana photo. The album won three Grammys, including Best Alternative Music Album."
  },
  {
    "id": "alvvays-blue-rev",
    "title": "Blue Rev",
    "artist": "Alvvays",
    "releaseDate": "2022-10-07",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Alvvays are a Toronto band led by Molly Rankin, whose father was a member of the famous Canadian folk group the Rankin Family. While making Blue Rev, a thief stole a recorder holding their demos, and a flood damaged their equipment. The band recorded the songs largely in quick live takes, creating a dense, shoegaze-tinged pop record."
  },
  {
    "id": "beabadoobee-beatopia",
    "title": "Beatopia",
    "artist": "beabadoobee",
    "releaseDate": "2022-07-15",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "beabadoobee is Bea Kristi, born in the Philippines and raised in London. She became known when her song \"Coffee\" was sampled in the viral hit \"Death Bed.\" Beatopia is named after an imaginary world she created when she was seven, and \"Glue Song\" became a hit on TikTok."
  },
  {
    "id": "wet-leg-wet-leg",
    "title": "Wet Leg",
    "artist": "Wet Leg",
    "releaseDate": "2022-04-08",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Rhian Teasdale and Hester Chambers met at college on the Isle of Wight, and formed Wet Leg after a ride on a Ferris wheel. Their debut single \"Chaise Longue,\" full of deadpan humor and innuendo, went viral. Their self-titled album topped the UK charts and won two Grammys."
  },
  {
    "id": "black-country-new-road-ants-from-up-there",
    "title": "Ants from Up There",
    "artist": "Black Country, New Road",
    "releaseDate": "2022-02-04",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Black Country, New Road are a large group of friends from the Cambridge area who play rock with saxophone, violin and piano. Ants from Up There is full of references to the Concorde airplane as a symbol of something beautiful but lost. Four days before its release, singer Isaac Wood announced he was leaving the band for mental health reasons, which made the album feel like a farewell."
  },
  {
    "id": "japanese-breakfast-jubilee",
    "title": "Jubilee",
    "artist": "Japanese Breakfast",
    "releaseDate": "2021-06-04",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Michelle Zauner's mother died of cancer in 2014, and her first albums as Japanese Breakfast dealt with grief. After writing a bestselling memoir, Crying in H Mart, about her Korean American family, food and loss, she made Jubilee as an album about joy. It earned two Grammy nominations, including Best New Artist."
  },
  {
    "id": "taylor-swift-evermore",
    "title": "evermore",
    "artist": "Taylor Swift",
    "releaseDate": "2020-12-11",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Taylor Swift released evermore just five months after folklore, calling it its \"sister record.\" Made with Aaron Dessner of the National during the pandemic, it continues the quiet, folk-inspired sound with story songs about fictional characters, such as \"no body, no crime,\" a murder ballad with Haim."
  },
  {
    "id": "adrianne-lenker-songs",
    "title": "songs",
    "artist": "Adrianne Lenker",
    "releaseDate": "2020-10-23",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Adrianne Lenker, the singer of Big Thief, spent part of the 2020 lockdown in a small cabin in the woods of western Massachusetts. She recorded songs there on an analog tape machine, capturing the sounds of rain and birds. The album is quiet and raw, about heartbreak after a relationship ended."
  },
  {
    "id": "glass-animals-dreamland",
    "title": "Dreamland",
    "artist": "Glass Animals",
    "releaseDate": "2020-08-07",
    "genre": "Indie / Alternative",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Glass Animals formed in Oxford around singer Dave Bayley. In 2018, drummer Joe Seaward was hit by a truck while cycling in Dublin and suffered a serious brain injury; while he recovered, Bayley wrote Dreamland, a nostalgic album about his childhood partly spent in Texas. \"Heat Waves\" took more than a year to climb to number one in the US, setting a record for the slowest rise to the top."
  },
  {
    "id": "taylor-swift-folklore",
    "title": "folklore",
    "artist": "Taylor Swift",
    "releaseDate": "2020-07-24",
    "genre": "Indie / Alternative",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Taylor Swift wrote folklore in isolation during the COVID-19 lockdowns and announced it just hours before release. Working remotely with Aaron Dessner of the National and Jack Antonoff, she moved to quiet indie folk and wrote fictional stories instead of autobiography, including a teenage love triangle told across three songs. Bon Iver sings on \"Exile.\" It won the Grammy for Album of the Year."
  },
  {
    "id": "phoebe-bridgers-punisher",
    "title": "Punisher",
    "artist": "Phoebe Bridgers",
    "releaseDate": "2020-06-18",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Phoebe Bridgers grew up in Los Angeles and became known for sad, funny songs. Punisher is named after a word for a fan who talks too long without noticing the other person wants to leave. Bridgers said the title track imagines herself as a punisher to her hero Elliott Smith. The album ends with \"I Know the End,\" which builds into a scream about the apocalypse. It came out during the pandemic and earned four Grammy nominations."
  },
  {
    "id": "fiona-apple-fetch-the-bolt-cutters",
    "title": "Fetch the Bolt Cutters",
    "artist": "Fiona Apple",
    "releaseDate": "2020-04-17",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Fiona Apple recorded Fetch the Bolt Cutters at her home in Venice Beach over several years, using the house itself as an instrument, banging on walls and furniture and including her dogs barking. The title comes from the TV show The Fall. It won two Grammys and received a perfect score from Pitchfork."
  },
  {
    "id": "tame-impala-the-slow-rush",
    "title": "The Slow Rush",
    "artist": "Tame Impala",
    "releaseDate": "2020-02-14",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kevin Parker, who writes and records all of Tame Impala's music himself, spent five years making The Slow Rush. It is about time passing, memory and change, and it blends psychedelic rock with disco and R&B. His home studio in Malibu was nearly destroyed by wildfires during the album's making."
  },
  {
    "id": "alex-g-house-of-sugar",
    "title": "House of Sugar",
    "artist": "Alex G",
    "releaseDate": "2019-09-13",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Alex Giannascoli grew up near Philadelphia and released many albums on Bandcamp, recorded in his bedroom. He played guitar on Frank Ocean's albums Blonde and Endless. House of Sugar is named after a casino in Philadelphia and draws on the fairy tale of Hansel and Gretel, with songs about addiction and temptation."
  },
  {
    "id": "lana-del-rey-norman-fucking-rockwell",
    "title": "Norman Fucking Rockwell!",
    "artist": "Lana Del Rey",
    "releaseDate": "2019-08-30",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "On Norman Fucking Rockwell!, Lana Del Rey worked with Jack Antonoff and drew on the Laurel Canyon singer-songwriters of the 1970s. The title mocks the idealized America of painter Norman Rockwell. Songs move from the nine-minute \"Venice Bitch\" to a cover of Sublime's \"Doin' Time.\" It was nominated for Album of the Year at the Grammys."
  },
  {
    "id": "clairo-immunity",
    "title": "Immunity",
    "artist": "Clairo",
    "releaseDate": "2019-08-02",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Clairo is Claire Cottrill from Atlanta and Massachusetts, who became famous at 19 when her lo-fi video for \"Pretty Girl,\" filmed on a webcam, went viral. Immunity, co-produced by Rostam Batmanglij, is a more polished album about her queer identity, her arthritis and growing up. \"Sofia\" became a hit."
  },
  {
    "id": "horse-jumper-of-love-so-divine",
    "title": "So Divine",
    "artist": "Horse Jumper of Love",
    "releaseDate": "2019-05-17",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Horse Jumper of Love are a Boston trio led by Dimitri Giannopoulos. Their music is slow and heavy, with quiet, mumbled vocals that suddenly give way to loud, distorted guitars. So Divine, released on Run for Cover Records, is full of strange, dreamlike lyrics and helped revive interest in 1990s-style slowcore among a new generation."
  },
  {
    "id": "big-thief-u-f-o-f",
    "title": "U.F.O.F.",
    "artist": "Big Thief",
    "releaseDate": "2019-05-03",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Big Thief formed in Brooklyn around singer Adrianne Lenker, who grew up partly in a religious community and traveling in a van with her family. U.F.O.F., which Lenker said stands for \"UFO friend,\" was recorded in a cabin studio in the woods of Washington State. The songs are quiet, eerie folk-rock about strangeness, nature and love."
  },
  {
    "id": "weyes-blood-titanic-rising",
    "title": "Titanic Rising",
    "artist": "Weyes Blood",
    "releaseDate": "2019-04-05",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Natalie Mering, who records as Weyes Blood, grew up in a Pentecostal Christian family and became known for her 1970s-style piano ballads. Titanic Rising is about climate change, technology and loneliness. The cover shows her in a bedroom flooded underwater. Critics compared her voice to Karen Carpenter's."
  },
  {
    "id": "mitski-be-the-cowboy",
    "title": "Be the Cowboy",
    "artist": "Mitski",
    "releaseDate": "2018-08-17",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mitski Miyawaki was born in Japan and grew up moving between many countries because of her father's job. On Be the Cowboy, she played characters, writing songs about loneliness and longing. \"Nobody\" is a disco song about isolation. The album was named best album of 2018 by Pitchfork and other outlets."
  },
  {
    "id": "snail-mail-lush",
    "title": "Lush",
    "artist": "Snail Mail",
    "releaseDate": "2018-06-08",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Snail Mail is Lindsey Jordan from Ellicott City, Maryland, who started playing guitar at five and released her first songs as a teenager. Lush, her debut on Matador Records, is about young love and heartbreak, sung with surprising emotional power. \"Pristine\" became a favorite of indie fans."
  },
  {
    "id": "arctic-monkeys-tranquility-base-hotel-and-casino",
    "title": "Tranquility Base Hotel & Casino",
    "artist": "Arctic Monkeys",
    "releaseDate": "2018-05-11",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Alex Turner wrote Tranquility Base Hotel & Casino on a piano given to him for his 30th birthday, imagining a luxury hotel on the moon. The album replaced guitar riffs with lounge music, crooning and science fiction themes. It confused many fans but became a cult favorite."
  },
  {
    "id": "soccer-mommy-clean",
    "title": "Clean",
    "artist": "Soccer Mommy",
    "releaseDate": "2018-03-02",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Soccer Mommy is Sophie Allison, a Nashville songwriter who began by posting songs on Bandcamp while studying at NYU. Clean, her first studio album, is about insecurity, jealousy and relationships. \"Your Dog\" became a fan favorite and an anthem about refusing to be controlled."
  },
  {
    "id": "car-seat-headrest-twin-fantasy",
    "title": "Twin Fantasy",
    "artist": "Car Seat Headrest",
    "releaseDate": "2018-02-16",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Will Toledo began Car Seat Headrest as a teenager, recording albums alone on his laptop, sometimes in the back seat of his family's car for privacy, and posting them on Bandcamp. Twin Fantasy, first made in 2011 about a teenage love, was rough and lo-fi. In 2018 he re-recorded it with his full band for Matador Records, finally realizing the album as he had imagined it."
  },
  {
    "id": "hovvdy-cranberry",
    "title": "Cranberry",
    "artist": "Hovvdy",
    "releaseDate": "2018-02-09",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Hovvdy are Charlie Martin and Will Taylor, two drummers from Austin, Texas, who decided to start a band together where they would trade off singing and songwriting. Cranberry is a soft, warm album of hazy guitar and hushed vocals, sometimes called \"pillowcore.\" Their songs focus on friendship, home and everyday moments."
  },
  {
    "id": "phoebe-bridgers-stranger-in-the-alps",
    "title": "Stranger in the Alps",
    "artist": "Phoebe Bridgers",
    "releaseDate": "2017-09-22",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Phoebe Bridgers grew up in Pasadena, California, and busked at farmers markets as a teenager. Stranger in the Alps, her debut, is a quiet, darkly funny album about death, depression and love. Its title comes from a censored version of a line in the film The Big Lebowski. It made her a voice for a generation of sad, witty songwriters."
  },
  {
    "id": "lorde-melodrama",
    "title": "Melodrama",
    "artist": "Lorde",
    "releaseDate": "2017-06-16",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After her first big breakup, Lorde made Melodrama with Jack Antonoff, imagining it as the story of a single house party, from excitement to loneliness. \"Green Light\" is about trying to move on, and \"Liability\" is about feeling like too much for other people. The album was nominated for Album of the Year at the Grammys."
  },
  {
    "id": "cigarettes-after-sex-cigarettes-after-sex",
    "title": "Cigarettes After Sex",
    "artist": "Cigarettes After Sex",
    "releaseDate": "2017-06-09",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Greg Gonzalez grew up in El Paso, Texas, and formed Cigarettes After Sex there. Years before their debut album, a song they recorded in a university stairwell, \"Nothing's Gonna Hurt You Baby,\" spread on YouTube. The album's slow, hushed love songs with reverb-soaked guitar, including \"Apocalypse\" and \"Sweet,\" became hugely popular online."
  },
  {
    "id": "mount-eerie-a-crow-looked-at-me",
    "title": "A Crow Looked at Me",
    "artist": "Mount Eerie",
    "releaseDate": "2017-03-24",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mount Eerie is the later project of Phil Elverum. In 2016, his wife, the artist Geneviève Castrée, died of pancreatic cancer, leaving him with their young daughter. A Crow Looked at Me was recorded in the room where she died, using her instruments. Its songs are plain, unflinching descriptions of grief, and many listeners found it hard but important to hear."
  },
  {
    "id": "mitski-puberty-2",
    "title": "Puberty 2",
    "artist": "Mitski",
    "releaseDate": "2016-06-17",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mitski Miyawaki was born in Japan and moved often as a child because of her father's work, living in many countries. She studied composition at SUNY Purchase. Puberty 2 is about the impossibility of lasting happiness, and \"Your Best American Girl\" became an anthem about feeling like an outsider in an interracial relationship."
  },
  {
    "id": "pinegrove-cardinal",
    "title": "Cardinal",
    "artist": "Pinegrove",
    "releaseDate": "2016-02-12",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Pinegrove are a band from Montclair, New Jersey, led by Evan Stephens Hall. Cardinal mixes indie rock with country twang and long, wordy lyrics about friendship and communication. The band's logo, two interlocking squares, became popular as a tattoo among fans. It became a cult favorite among young indie fans."
  },
  {
    "id": "beach-house-depression-cherry",
    "title": "Depression Cherry",
    "artist": "Beach House",
    "releaseDate": "2015-08-28",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Beach House are Victoria Legrand and Alex Scally from Baltimore, and their slow, dreamy songs drift on organ and slide guitar. Depression Cherry went back to their simpler roots after bigger-sounding albums. Years later, \"Space Song\" went viral on TikTok, finding a large new audience of young listeners."
  },
  {
    "id": "tame-impala-currents",
    "title": "Currents",
    "artist": "Tame Impala",
    "releaseDate": "2015-07-17",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Tame Impala is the project of Kevin Parker from Perth, Australia, who writes, plays and produces nearly everything himself. On Currents he moved away from psychedelic guitars toward synths and disco grooves, and the songs describe someone changing into a new person after a breakup. \"The Less I Know the Better\" became a huge hit, and Rihanna covered \"New Person, Same Old Mistakes\" as \"Same Ol' Mistakes.\""
  },
  {
    "id": "hozier-hozier",
    "title": "Hozier",
    "artist": "Hozier",
    "releaseDate": "2014-09-19",
    "genre": "Indie / Alternative",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Andrew Hozier-Byrne grew up in Bray, Ireland, in a family that loved blues, and dropped out of Trinity College Dublin to pursue music. His debut includes \"Take Me to Church,\" a soulful song that criticizes the Catholic Church's treatment of gay people. Its video, showing a gay couple attacked, went viral and turned the song into a worldwide hit."
  },
  {
    "id": "lana-del-rey-ultraviolence",
    "title": "Ultraviolence",
    "artist": "Lana Del Rey",
    "releaseDate": "2014-06-13",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "For Ultraviolence, Lana Del Rey worked with Dan Auerbach of the Black Keys, who recorded the band playing live. The album is darker and more guitar-driven than Born to Die, with songs about toxic love and fame. Its title track's references to violence in relationships sparked controversy."
  },
  {
    "id": "mac-demarco-salad-days",
    "title": "Salad Days",
    "artist": "Mac DeMarco",
    "releaseDate": "2014-04-01",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mac DeMarco is a Canadian songwriter known for his goofy, laid-back persona and gap-toothed grin. He recorded Salad Days alone in his Brooklyn apartment, using warbly, slightly out-of-tune guitars. Beneath the relaxed sound, the songs are about feeling worn out at 23. \"Chamber of Reflection\" borrows from a 1970s Japanese synth track by Shigeo Sekito."
  },
  {
    "id": "lorde-pure-heroine",
    "title": "Pure Heroine",
    "artist": "Lorde",
    "releaseDate": "2013-09-27",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ella Yelich-O'Connor wrote Pure Heroine as a teenager in the suburbs of Auckland, New Zealand. \"Royals\" mocks the luxury bragging of pop and rap songs, and the title came from a photo of baseball player George Brett in a Kansas City Royals shirt. Her minimal sound, made with producer Joel Little, influenced a generation of pop singers. She won two Grammys at 17."
  },
  {
    "id": "arctic-monkeys-am",
    "title": "AM",
    "artist": "Arctic Monkeys",
    "releaseDate": "2013-09-06",
    "genre": "Indie / Alternative",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Arctic Monkeys started as teenagers in Sheffield, England, but by AM they had moved to Los Angeles. The album mixes heavy rock riffs with slinky beats inspired by hip-hop and R&B, and Josh Homme of Queens of the Stone Age sings backing vocals. Alex Turner wrote about late-night longing and drunk texts in songs like \"Do I Wanna Know?\" and \"Why'd You Only Call Me When You're High?\" The title nods to the Velvet Underground's compilation VU."
  },
  {
    "id": "the-1975-the-1975",
    "title": "The 1975",
    "artist": "The 1975",
    "releaseDate": "2013-09-02",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The 1975 formed as teenagers in Wilmslow, near Manchester, and went through several band names for a decade before breaking through. Singer Matty Healy is the son of actors Denise Welch and Tim Healy. Their debut, with songs like \"Chocolate,\" \"Robbers\" and \"Sex,\" mixes 1980s pop sheen with indie rock, and its black-and-white look became iconic."
  },
  {
    "id": "vampire-weekend-modern-vampires-of-the-city",
    "title": "Modern Vampires of the City",
    "artist": "Vampire Weekend",
    "releaseDate": "2013-05-14",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Modern Vampires of the City is Vampire Weekend's most mature album, dealing with faith, mortality and growing older. Ezra Koenig and producer Ariel Rechtshaid used pitch-shifted vocals and unusual textures. \"Step\" and \"Hannah Hunt\" became fan favorites, and the album won the Grammy for Best Alternative Music Album."
  },
  {
    "id": "the-neighbourhood-i-love-you",
    "title": "I Love You.",
    "artist": "The Neighbourhood",
    "releaseDate": "2013-04-22",
    "genre": "Indie / Alternative",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "The Neighbourhood formed in Newbury Park, California, led by singer Jesse Rutherford, and they presented everything in black and white, from photos to videos. Their debut includes \"Sweater Weather,\" a moody love song that was a modest radio hit at first. Years later, it exploded again on TikTok and became one of the most-streamed rock songs ever."
  },
  {
    "id": "mutual-benefit-love-s-crushing-diamond",
    "title": "Love's Crushing Diamond",
    "artist": "Mutual Benefit",
    "releaseDate": "2013",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Mutual Benefit is the project of Jordan Lee, who recorded Love's Crushing Diamond in several cities while moving around the country, with friends adding violin, banjo and voices. The album is gentle, orchestral folk about hope and kindness in hard times. It spread through blogs and word of mouth and became a small indie success."
  },
  {
    "id": "tame-impala-lonerism",
    "title": "Lonerism",
    "artist": "Tame Impala",
    "releaseDate": "2012-10-05",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kevin Parker made Lonerism partly in Perth and partly while living in Paris, and the album is about feeling cut off from other people. The cover photo shows a crowd in Paris's Luxembourg Gardens seen through an iron fence, as if the listener is shut outside. Songs like \"Feels Like We Only Go Backwards\" and \"Elephant\" made Tame Impala festival favorites."
  },
  {
    "id": "lana-del-rey-born-to-die",
    "title": "Born to Die",
    "artist": "Lana Del Rey",
    "releaseDate": "2012-01-27",
    "genre": "Indie / Alternative",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Lizzy Grant had released music with little success before reinventing herself as Lana Del Rey, a glamorous, melancholy singer obsessed with old Hollywood and Americana. \"Video Games,\" with a homemade video built from old film clips, went viral online. After a widely criticized appearance on Saturday Night Live, debates about her authenticity raged, but Born to Die became one of the most successful debuts of the decade."
  },
  {
    "id": "bon-iver-bon-iver-bon-iver",
    "title": "Bon Iver, Bon Iver",
    "artist": "Bon Iver",
    "releaseDate": "2011-06-17",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "For Bon Iver's second album, Justin Vernon expanded from his lonely cabin sound to horns, strings and synthesizers, recording in a studio built in a former veterinary clinic in Wisconsin. Most songs are named after places, some real and some imagined. The album won the Grammy for Best Alternative Music Album, and Bon Iver won Best New Artist."
  },
  {
    "id": "foster-the-people-torches",
    "title": "Torches",
    "artist": "Foster the People",
    "releaseDate": "2011-05-23",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Mark Foster moved to Los Angeles from Ohio and worked writing jingles for commercials before forming Foster the People. \"Pumped Up Kicks\" sounds like a sunny pop song, but its lyrics are told from the point of view of a troubled teenager planning violence, meant to draw attention to youth isolation and gun violence. It became a massive hit, and Torches was nominated for a Grammy."
  },
  {
    "id": "arcade-fire-the-suburbs",
    "title": "The Suburbs",
    "artist": "Arcade Fire",
    "releaseDate": "2010-08-03",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Brothers Win and Will Butler grew up in the suburbs of Houston, and The Suburbs is about growing up in sprawling neighborhoods, nostalgia and losing innocence. It won the Grammy for Album of the Year, a surprise that led many viewers to search online for who the band was. \"Sprawl II (Mountains Beyond Mountains)\" became a highlight."
  },
  {
    "id": "beach-house-teen-dream",
    "title": "Teen Dream",
    "artist": "Beach House",
    "releaseDate": "2010-01-26",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Teen Dream was Beach House's first album for Sub Pop and their breakthrough. Recorded in an old church in upstate New York, it sharpened their dream pop with stronger drums and hooks. Songs like \"Zebra\" and \"Norway\" became fan favorites, and the album was widely praised as one of the best of its year."
  },
  {
    "id": "the-xx-xx",
    "title": "xx",
    "artist": "The xx",
    "releaseDate": "2009-08-14",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The xx were teenage schoolmates in London who recorded their debut mostly at night in a garage studio. Its minimal sound of whispered duets, clean guitar and spare beats from Jamie xx was unlike anything else at the time. xx won the Mercury Prize, and its songs were used in countless TV shows and ads."
  },
  {
    "id": "florence-the-machine-lungs",
    "title": "Lungs",
    "artist": "Florence + the Machine",
    "releaseDate": "2009-07-03",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Florence Welch grew up in south London and was discovered when she followed a music manager into a nightclub bathroom and sang to her. Lungs is full of dramatic, gothic love songs with harps and pounding drums. \"Dog Days Are Over\" and her cover of Candi Staton's \"You've Got the Love\" became hits, and the album spent weeks at number one in the UK."
  },
  {
    "id": "animal-collective-merriweather-post-pavilion",
    "title": "Merriweather Post Pavilion",
    "artist": "Animal Collective",
    "releaseDate": "2009-01-06",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Animal Collective grew up in Baltimore and named this album after an outdoor concert venue in Maryland. It mixes psychedelic pop with electronic loops and Beach Boys-style harmonies. \"My Girls,\" written by Panda Bear, is about wanting nothing more than a home for his wife and daughter. It became the band's most popular album and was released early after a leak."
  },
  {
    "id": "vampire-weekend-vampire-weekend",
    "title": "Vampire Weekend",
    "artist": "Vampire Weekend",
    "releaseDate": "2008-01-29",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Vampire Weekend met as students at Columbia University in New York. Their debut mixes indie rock with African guitar styles, inspired by Paul Simon's Graceland, and lyrics about Ivy League life. Songs like \"A-Punk\" and \"Oxford Comma\" became hits on blogs and in TV shows and films."
  },
  {
    "id": "have-a-nice-life-deathconsciousness",
    "title": "Deathconsciousness",
    "artist": "Have a Nice Life",
    "releaseDate": "2008-01-18",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Have a Nice Life were Dan Barrett and Tim Macuga from Middletown, Connecticut, who made Deathconsciousness on cheap equipment over several years. The double album blends shoegaze, post-punk and drone into a bleak, overwhelming sound, and came with a long booklet of mythology. It spread through online forums and became one of the defining cult records of the internet era."
  },
  {
    "id": "grouper-dragging-a-dead-deer-up-a-hill",
    "title": "Dragging a Dead Deer Up a Hill",
    "artist": "Grouper",
    "releaseDate": "2008",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Grouper is the project of Liz Harris, from Portland, Oregon, who grew up in a commune in the San Francisco Bay Area. Dragging a Dead Deer Up a Hill features hazy voice and acoustic guitar buried in reverb, like songs heard through fog. The album is quieter and more song-like than her earlier drones, and it is often recommended as an entry point to her work."
  },
  {
    "id": "radiohead-in-rainbows",
    "title": "In Rainbows",
    "artist": "Radiohead",
    "releaseDate": "2007-10-10",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Free of their record contract, Radiohead announced In Rainbows just ten days before release and let fans pay whatever they wanted for the download, even nothing. The experiment made headlines around the world. The music is warmer and more intimate than their previous albums, with songs about love, desire and mortality like \"Nude,\" \"Reckoner\" and \"Weird Fishes/Arpeggi.\""
  },
  {
    "id": "mgmt-oracular-spectacular",
    "title": "Oracular Spectacular",
    "artist": "MGMT",
    "releaseDate": "2007-10-02",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Andrew VanWyngarden and Ben Goldwasser met as students at Wesleyan University in Connecticut and began making music as a joke. Their debut, produced by Dave Fridmann, includes \"Time to Pretend,\" a sarcastic fantasy about rock-star excess, plus \"Kids\" and \"Electric Feel.\" The songs became huge, and MGMT spent years trying to escape the hits with stranger music."
  },
  {
    "id": "the-national-boxer",
    "title": "Boxer",
    "artist": "The National",
    "releaseDate": "2007-05-22",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The National formed in Brooklyn by friends from Cincinnati, Ohio, including two pairs of brothers. Boxer is a quiet, elegant album about life in your thirties, with Matt Berninger's deep baritone and Bryan Devendorf's precise drumming. It slowly built their reputation, and \"Fake Empire\" was used in Barack Obama's campaign."
  },
  {
    "id": "arctic-monkeys-favourite-worst-nightmare",
    "title": "Favourite Worst Nightmare",
    "artist": "Arctic Monkeys",
    "releaseDate": "2007-04-23",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Arctic Monkeys made Favourite Worst Nightmare just a year after their record-breaking debut. It is faster and heavier, with Alex Turner's witty lyrics about nightlife and relationships. \"Fluorescent Adolescent\" and \"505,\" a slow-building love song, became fan favorites, and \"505\" later went viral on TikTok."
  },
  {
    "id": "joanna-newsom-ys",
    "title": "Ys",
    "artist": "Joanna Newsom",
    "releaseDate": "2006-11-14",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Joanna Newsom is a harpist and singer from Nevada City, California. Ys has just five long songs, some over ten minutes, with lyrics full of rare words and imagery. Van Dyke Parks, who worked with the Beach Boys, wrote the orchestral arrangements, and Steve Albini recorded her harp and voice. It became one of the most acclaimed albums of the 2000s."
  },
  {
    "id": "the-killers-sam-s-town",
    "title": "Sam's Town",
    "artist": "The Killers",
    "releaseDate": "2006-10-02",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Killers came from Las Vegas, and Sam's Town is named after a casino there. After their glittery debut, singer Brandon Flowers wanted to make a grand, Springsteen-inspired album about America. \"When You Were Young\" became a hit, and the album later became a favorite of fans despite mixed reviews."
  },
  {
    "id": "arctic-monkeys-whatever-people-say-i-am-that-s-what-i-m-not",
    "title": "Whatever People Say I Am, That's What I'm Not",
    "artist": "Arctic Monkeys",
    "releaseDate": "2006-01-23",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Arctic Monkeys gave away demos at their early gigs, and fans shared them online, building a huge following before the band had a record deal. Their debut, sharp and funny songs about nights out in Sheffield, became the fastest-selling debut album in UK history. The title comes from a line in the 1960 film Saturday Night and Sunday Morning. It won the Mercury Prize."
  },
  {
    "id": "sufjan-stevens-illinois",
    "title": "Illinois",
    "artist": "Sufjan Stevens",
    "releaseDate": "2005-07-04",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Sufjan Stevens jokingly announced a plan to make an album about every US state. Illinois was the second and last. It mixes orchestral folk with stories from the state's history, from Abraham Lincoln to serial killer John Wayne Gacy, alongside personal songs like \"Casimir Pulaski Day,\" about a friend dying of cancer. \"Chicago\" became his best-known song."
  },
  {
    "id": "gorillaz-demon-days",
    "title": "Demon Days",
    "artist": "Gorillaz",
    "releaseDate": "2005-05-11",
    "genre": "Indie / Alternative",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Gorillaz are a cartoon band created by Blur singer Damon Albarn and Tank Girl artist Jamie Hewlett, who first had the idea while sharing a flat and watching MTV. Demon Days, produced by Danger Mouse, is a dark concept album about a world falling apart. \"Feel Good Inc.\" features De La Soul, and actor Dennis Hopper narrates a fable on one track. The animated members, like 2-D and Murdoc, give interviews in character."
  },
  {
    "id": "bloc-party-silent-alarm",
    "title": "Silent Alarm",
    "artist": "Bloc Party",
    "releaseDate": "2005-02-02",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bloc Party were a London band led by Kele Okereke, the son of Nigerian immigrants. Their debut Silent Alarm combines jittery post-punk guitars with lyrics about politics, war and youth. \"Banquet\" and \"Helicopter\" became hits. It was nominated for the Mercury Prize."
  },
  {
    "id": "arcade-fire-funeral",
    "title": "Funeral",
    "artist": "Arcade Fire",
    "releaseDate": "2004-09-14",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Arcade Fire formed in Montreal around Win Butler and Régine Chassagne, whose family came from Haiti. Several band members lost relatives while making Funeral, and the songs deal with death, childhood and community, but feel cathartic rather than gloomy. \"Wake Up\" later became an anthem used by U2 at their concerts. The album turned the band into indie stars."
  },
  {
    "id": "the-killers-hot-fuss",
    "title": "Hot Fuss",
    "artist": "The Killers",
    "releaseDate": "2004-06-07",
    "genre": "Indie / Alternative",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "The Killers formed in Las Vegas after Brandon Flowers, then working as a hotel bellhop, saw an Oasis concert and decided he wanted to make British-style rock. Their debut Hot Fuss mixes new wave synths with big guitars. \"Mr. Brightside,\" about the jealousy Flowers felt after discovering his girlfriend cheating, was one of the first songs they wrote. In the UK it has stayed on the charts for years."
  },
  {
    "id": "modest-mouse-good-news-for-people-who-love-bad-news",
    "title": "Good News for People Who Love Bad News",
    "artist": "Modest Mouse",
    "releaseDate": "2004-04-06",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Modest Mouse came from Issaquah, Washington, and spent years as an indie band with a devoted following. Good News for People Who Love Bad News includes \"Float On,\" an upbeat song about staying positive, written after a difficult period for singer Isaac Brock. It became their biggest hit."
  },
  {
    "id": "franz-ferdinand-franz-ferdinand",
    "title": "Franz Ferdinand",
    "artist": "Franz Ferdinand",
    "releaseDate": "2004-02-09",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Franz Ferdinand formed in Glasgow and named themselves after the archduke whose assassination started World War I. Their debut has danceable, angular guitar rock, and \"Take Me Out\" became one of the defining songs of the 2000s. It won the Mercury Prize."
  },
  {
    "id": "the-strokes-room-on-fire",
    "title": "Room on Fire",
    "artist": "The Strokes",
    "releaseDate": "2003-10-28",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After the success of Is This It, the Strokes began recording their second album with Radiohead producer Nigel Godrich, but scrapped those sessions and returned to their original producer, Gordon Raphael. Room on Fire keeps their tight, retro sound, with Nick Valensi's guitar on \"12:51\" imitating a synthesizer."
  },
  {
    "id": "death-cab-for-cutie-transatlanticism",
    "title": "Transatlanticism",
    "artist": "Death Cab for Cutie",
    "releaseDate": "2003-10-07",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Death Cab for Cutie came from Bellingham, Washington. Transatlanticism is about long-distance love and the distance between people, and its title track compares an ocean to tears that separate lovers. The TV show The O.C. featured the band heavily, which helped make the album their breakthrough."
  },
  {
    "id": "yeah-yeah-yeahs-fever-to-tell",
    "title": "Fever to Tell",
    "artist": "Yeah Yeah Yeahs",
    "releaseDate": "2003-04-29",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Yeah Yeah Yeahs formed in New York, led by Karen O, known for wild, theatrical performances. Fever to Tell is mostly raw garage rock, but its ballad \"Maps,\" which Karen O wrote for her boyfriend Angus Andrew, became one of the most beloved love songs of the decade."
  },
  {
    "id": "songs-ohia-the-magnolia-electric-co",
    "title": "The Magnolia Electric Co.",
    "artist": "Songs: Ohia",
    "releaseDate": "2003-03-04",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Songs: Ohia was the project of Jason Molina, from Ohio, who wrote haunting songs about loneliness and darkness. The Magnolia Electric Co. was recorded live by Steve Albini with a full band, sounding like Neil Young and Crazy Horse. Molina later renamed his band after the album. He struggled with alcoholism and died in 2013 at 39."
  },
  {
    "id": "interpol-turn-on-the-bright-lights",
    "title": "Turn On the Bright Lights",
    "artist": "Interpol",
    "releaseDate": "2002-08-20",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Interpol formed in New York, and their sharp suits and gloomy sound drew comparisons to Joy Division. Turn On the Bright Lights is about life in the city, love and loneliness, and was released a year after the September 11 attacks. Paul Banks's cryptic lyrics and the band's tight guitars made it a defining album of the New York rock revival."
  },
  {
    "id": "wilco-yankee-hotel-foxtrot",
    "title": "Yankee Hotel Foxtrot",
    "artist": "Wilco",
    "releaseDate": "2002-04-23",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "When Wilco delivered Yankee Hotel Foxtrot, their label Reprise called it uncommercial and dropped them. The band streamed it free on their website, building excitement, and Nonesuch, another label owned by the same parent company, bought it back. The album wraps country-rock songs in static and experimental noise, and its title comes from a recording of a shortwave numbers station. The saga was filmed in the documentary I Am Trying to Break Your Heart."
  },
  {
    "id": "the-microphones-the-glow-pt-2",
    "title": "The Glow Pt. 2",
    "artist": "The Microphones",
    "releaseDate": "2001-09-11",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Microphones were the project of Phil Elverum from Anacortes, Washington, who recorded mostly alone at a local studio called the Unknown, set in an old church. The Glow Pt. 2 layers fragile acoustic songs with sudden bursts of noise, drones and nature sounds, as he sings about heartbreak and mortality. It became a landmark of lo-fi indie."
  },
  {
    "id": "the-strokes-is-this-it",
    "title": "Is This It",
    "artist": "The Strokes",
    "releaseDate": "2001-07-30",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Strokes were five young New Yorkers who brought back stripped-down garage rock inspired by the Velvet Underground and Television. Is This It was recorded quickly with producer Gordon Raphael, aiming for a raw, live sound. After the September 11 attacks, \"New York City Cops\" was removed from the US version, and the original cover photo of a gloved hand on a hip was replaced. The album sparked a rock revival."
  },
  {
    "id": "the-shins-oh-inverted-world",
    "title": "Oh, Inverted World",
    "artist": "The Shins",
    "releaseDate": "2001-06-19",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Shins were formed in Albuquerque, New Mexico, by James Mercer. Their debut is full of catchy, jangly pop songs. In the 2004 film Garden State, Natalie Portman's character tells Zach Braff that \"New Slang\" will change his life, and the scene made the band famous."
  },
  {
    "id": "low-things-we-lost-in-the-fire",
    "title": "Things We Lost in the Fire",
    "artist": "Low",
    "releaseDate": "2001-01-23",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Low were from Duluth, Minnesota, built around married couple Alan Sparhawk and Mimi Parker, who were Mormons. Their music was slow and quiet, often called slowcore. Things We Lost in the Fire, recorded by Steve Albini, is one of their warmest and best-loved albums. Mimi Parker died of cancer in 2022."
  },
  {
    "id": "life-without-buildings-any-other-city",
    "title": "Any Other City",
    "artist": "Life Without Buildings",
    "releaseDate": "2001",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Life Without Buildings were art school students in Glasgow, and singer Sue Tompkins was a visual artist who sang in a playful, repetitive half-spoken style. Their only album, Any Other City, sold little, and the band split soon after. Two decades later, their song \"The Leanover\" went viral on TikTok, introducing them to a new generation."
  },
  {
    "id": "unwound-leaves-turn-inside-you",
    "title": "Leaves Turn Inside You",
    "artist": "Unwound",
    "releaseDate": "2001",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Unwound were a noise rock band from Olympia, Washington, who had spent the 1990s releasing raw, intense records. For Leaves Turn Inside You, they built their own studio and spent a long time on a sprawling double album full of strings, keyboards and atmosphere. It was their final album; they broke up in 2002."
  },
  {
    "id": "radiohead-kid-a",
    "title": "Kid A",
    "artist": "Radiohead",
    "releaseDate": "2000-10-02",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After touring OK Computer, Thom Yorke suffered from depression and writer's block and grew tired of rock music. Inspired by electronic artists like Aphex Twin, Radiohead made Kid A with synthesizers, drum machines and jazz brass, and Yorke cut up his lyrics and pulled lines out of a hat. They released no singles and few interviews, and leaked streams online helped build excitement. It debuted at number one in the US."
  },
  {
    "id": "broadcast-the-noise-made-by-people",
    "title": "The Noise Made by People",
    "artist": "Broadcast",
    "releaseDate": "2000-03-20",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Broadcast were a band from Birmingham, England, led by singer Trish Keenan, inspired by 1960s psychedelic pop and old electronic music from library records and film soundtracks. The Noise Made by People is eerie and beautiful. Keenan died of pneumonia in 2011."
  },
  {
    "id": "american-football-american-football",
    "title": "American Football",
    "artist": "American Football",
    "releaseDate": "1999-09-14",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "American Football were students at the University of Illinois who recorded one album and split up when they graduated. Its gentle, intricate guitars and sad lyrics about growing up drew a cult following, and the photo of a house on its cover became famous. They reunited in 2014 to huge demand."
  },
  {
    "id": "the-magnetic-fields-69-love-songs",
    "title": "69 Love Songs",
    "artist": "The Magnetic Fields",
    "releaseDate": "1999-09-07",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Stephin Merritt originally planned to write a hundred love songs for a stage revue, but settled on 69 for an album. The triple album covers every style of love song, from country to punk to show tunes, sung by Merritt and friends. It is witty, sad and clever, and became a landmark of indie pop."
  },
  {
    "id": "silver-jews-american-water",
    "title": "American Water",
    "artist": "Silver Jews",
    "releaseDate": "1998-09-22",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Silver Jews were led by poet David Berman, with Pavement's Stephen Malkmus contributing guitar on American Water. Berman's lyrics were funny, sad and full of memorable lines, like \"In 1984 I was hospitalized for approaching perfection.\" Berman struggled with depression and died in 2019."
  },
  {
    "id": "elliott-smith-xo",
    "title": "XO",
    "artist": "Elliott Smith",
    "releaseDate": "1998-08-25",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "XO was Elliott Smith's first album on a major label, after his song \"Miss Misery\" from the film Good Will Hunting was nominated for an Oscar. He performed it at the ceremony in a white suit, looking nervous among celebrities. XO adds lush arrangements to his quiet songs about loneliness and addiction."
  },
  {
    "id": "sparklehorse-good-morning-spider",
    "title": "Good Morning Spider",
    "artist": "Sparklehorse",
    "releaseDate": "1998-07-28",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Sparklehorse was the project of Mark Linkous from Virginia. In 1996, he overdosed in a London hotel room, and his legs were crushed under him for hours, leaving him in a wheelchair for months. Good Morning Spider was recorded during his recovery, mixing fragile ballads with noisy rock. He died in 2010."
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
    "id": "duster-stratosphere",
    "title": "Stratosphere",
    "artist": "Duster",
    "releaseDate": "1998",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Duster were a band from San Jose, California, who recorded Stratosphere on cheap equipment in their home studio. Its slow, hazy songs sound like they are coming from outer space. The band split up a few years later. Their music was rediscovered by a younger generation through YouTube and streaming, and the record label Numero Group reissued their work in 2019."
  },
  {
    "id": "cap-n-jazz-shmap-n-shmazz",
    "title": "Shmap'n Shmazz",
    "artist": "Cap'n Jazz",
    "releaseDate": "1998",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Cap'n Jazz were a band of teenagers in Chicago, including brothers Tim and Mike Kinsella, who played frantic, emotional punk. They broke up before their members turned 20, but their recordings were collected on Shmap'n Shmazz. Members went on to form American Football, Joan of Arc and the Promise Ring."
  },
  {
    "id": "modest-mouse-the-lonesome-crowded-west",
    "title": "The Lonesome Crowded West",
    "artist": "Modest Mouse",
    "releaseDate": "1997-11-18",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Lonesome Crowded West is a sprawling album about the American Northwest, where shopping malls and strip malls spread over the landscape. Isaac Brock's songs swing between quiet and furious. It influenced many indie bands, and fans still consider it Modest Mouse's masterpiece."
  },
  {
    "id": "radiohead-ok-computer",
    "title": "OK Computer",
    "artist": "Radiohead",
    "releaseDate": "1997-05-21",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Radiohead recorded much of OK Computer in St Catherine's Court, a 16th-century mansion near Bath owned by actress Jane Seymour. Thom Yorke wrote about the alienation of modern life: technology, travel, consumerism and politics. \"Paranoid Android,\" a multi-part song inspired by the Beatles' \"Happiness Is a Warm Gun,\" takes its name from the depressed robot in The Hitchhiker's Guide to the Galaxy. \"Fitter Happier\" is read by a computer voice. It is often called one of the greatest albums of the 1990s."
  },
  {
    "id": "elliott-smith-either-or",
    "title": "Either/Or",
    "artist": "Elliott Smith",
    "releaseDate": "1997-02-25",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Elliott Smith grew up in Texas and Portland, Oregon, and played in the punk band Heatmiser before turning to quiet, whispered songs. Either/Or, named after a book by philosopher Søren Kierkegaard, is full of intricate guitar and melancholy lyrics about addiction and loneliness. Director Gus Van Sant used several songs in Good Will Hunting, and Smith performed at the Oscars in a white suit."
  },
  {
    "id": "built-to-spill-perfect-from-now-on",
    "title": "Perfect from Now On",
    "artist": "Built to Spill",
    "releaseDate": "1997-01-28",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Built to Spill are a band from Boise, Idaho, led by guitarist Doug Martsch. Perfect from Now On, their first album on a major label, has long, winding songs with layered guitars and lyrics about big philosophical questions. It became a model for 1990s indie rock."
  },
  {
    "id": "belle-and-sebastian-if-you-re-feeling-sinister",
    "title": "If You're Feeling Sinister",
    "artist": "Belle and Sebastian",
    "releaseDate": "1996-11-18",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Belle and Sebastian formed in Glasgow around Stuart Murdoch, who had been ill with chronic fatigue syndrome for years. Their gentle, literary songs about outsiders, religion and young love made them cult heroes. They avoided interviews and photos in their early years, which added to their mystique."
  },
  {
    "id": "weezer-pinkerton",
    "title": "Pinkerton",
    "artist": "Weezer",
    "releaseDate": "1996-09-24",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After their huge debut, Rivers Cuomo had painful leg surgery and enrolled at Harvard, where he felt isolated. Pinkerton is a raw, noisy record about loneliness and awkward desire, loosely based on Puccini's opera Madame Butterfly. Critics and fans hated it at first, and Cuomo felt humiliated. Over the next decade it was reappraised as a classic of emo."
  },
  {
    "id": "neutral-milk-hotel-on-avery-island",
    "title": "On Avery Island",
    "artist": "Neutral Milk Hotel",
    "releaseDate": "1996-03-26",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Neutral Milk Hotel were part of the Elephant 6 collective, a group of musicians from Ruston, Louisiana. On Avery Island, recorded with Robert Schneider of the Apples in Stereo, mixes lo-fi pop with fuzzy noise and brass. It was the band's first album before their acclaimed In the Aeroplane Over the Sea."
  },
  {
    "id": "stereolab-emperor-tomato-ketchup",
    "title": "Emperor Tomato Ketchup",
    "artist": "Stereolab",
    "releaseDate": "1996-03-18",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Stereolab were formed in London by Tim Gane and French singer Lætitia Sadier. They mixed krautrock rhythms with 1960s lounge music and lyrics about Marxist politics, sung in French and English. Emperor Tomato Ketchup, named after a Japanese film, is one of their most popular albums."
  },
  {
    "id": "pulp-different-class",
    "title": "Different Class",
    "artist": "Pulp",
    "releaseDate": "1995-10-30",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Pulp were from Sheffield and had been together for over a decade before success arrived. Different Class includes \"Common People,\" in which Jarvis Cocker describes a rich art student who wants to live like the poor. It became an anthem of Britpop, and the album won the Mercury Prize."
  },
  {
    "id": "the-smashing-pumpkins-mellon-collie-and-the-infinite-sadness",
    "title": "Mellon Collie and the Infinite Sadness",
    "artist": "The Smashing Pumpkins",
    "releaseDate": "1995-10-24",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Billy Corgan wrote dozens of songs for Mellon Collie and the Infinite Sadness, a double album of 28 tracks meant to capture a full day of a teenager's life. It ranges from heavy rock like \"Bullet with Butterfly Wings\" to the dreamy \"1979,\" about Corgan's nostalgia for his own teenage years. It became one of the best-selling double albums ever."
  },
  {
    "id": "radiohead-the-bends",
    "title": "The Bends",
    "artist": "Radiohead",
    "releaseDate": "1995-03-13",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After the surprise success of \"Creep,\" Radiohead felt pressure to prove they were more than a one-hit wonder. The Bends, produced by John Leckie, is full of soaring guitars and anxious lyrics about modern life, including \"Fake Plastic Trees\" and \"High and Dry.\" Its success gave the band the freedom to experiment on OK Computer."
  },
  {
    "id": "guided-by-voices-bee-thousand",
    "title": "Bee Thousand",
    "artist": "Guided by Voices",
    "releaseDate": "1994-06-21",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Robert Pollard was a fourth-grade teacher in Dayton, Ohio, writing songs in his spare time. Guided by Voices recorded Bee Thousand on cheap four-track recorders, and many songs are under two minutes long. Its fuzzy, Beatles-influenced pop made it a lo-fi classic, and Pollard soon quit teaching to make music full time."
  },
  {
    "id": "weezer-weezer-blue-album",
    "title": "Weezer (Blue Album)",
    "artist": "Weezer",
    "releaseDate": "1994-05-10",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Weezer's debut was produced by Ric Ocasek of the Cars. It mixes crunchy guitars with nerdy, heartfelt lyrics, and songs like \"Buddy Holly\" and \"Say It Ain't So\" became hits. The \"Buddy Holly\" video, directed by Spike Jonze, inserted the band into the TV show Happy Days and was included on early copies of Windows 95."
  },
  {
    "id": "sunny-day-real-estate-diary",
    "title": "Diary",
    "artist": "Sunny Day Real Estate",
    "releaseDate": "1994-05-10",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sunny Day Real Estate were a Seattle band on the grunge label Sub Pop, but their sound was more emotional, with quiet passages exploding into cathartic choruses. Diary is often called one of the first great emo albums. The band rarely gave interviews or photos, and they broke up soon after it came out."
  },
  {
    "id": "blur-parklife",
    "title": "Parklife",
    "artist": "Blur",
    "releaseDate": "1994-04-25",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Blur were from Colchester and London, and Parklife is a colorful portrait of British life, from greyhound racing to the suburbs. The title track features actor Phil Daniels speaking the verses. It made Blur leaders of Britpop and sparked a famous chart rivalry with Oasis."
  },
  {
    "id": "pavement-crooked-rain-crooked-rain",
    "title": "Crooked Rain, Crooked Rain",
    "artist": "Pavement",
    "releaseDate": "1994-02-14",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pavement formed in Stockton, California, led by Stephen Malkmus. Crooked Rain, Crooked Rain is their most accessible album, with \"Cut Your Hair,\" a song mocking rock star image, becoming an MTV hit. \"Range Life\" famously poked fun at the Smashing Pumpkins and Stone Temple Pilots."
  },
  {
    "id": "jawbreaker-24-hour-revenge-therapy",
    "title": "24 Hour Revenge Therapy",
    "artist": "Jawbreaker",
    "releaseDate": "1994-02-07",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Jawbreaker were a punk trio formed at New York University, later based in San Francisco. Singer Blake Schwarzenbach wrote literary, diary-like lyrics. 24 Hour Revenge Therapy mixes pop punk with poetic, personal songs, and it influenced emo bands of the following decade."
  },
  {
    "id": "bedhead-whatfunlifewas",
    "title": "WhatFunLifeWas",
    "artist": "Bedhead",
    "releaseDate": "1994",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Bedhead were a band from the Dallas area led by brothers Bubba and Matt Kadane. They used three guitars that start soft and repetitive and slowly build into waves of noise, with quiet, murmured vocals. WhatFunLifeWas, their debut, was released by the Texas indie label Trance Syndicate and is a touchstone of slowcore."
  },
  {
    "id": "mazzy-star-so-tonight-that-i-might-see",
    "title": "So Tonight That I Might See",
    "artist": "Mazzy Star",
    "releaseDate": "1993-10-05",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mazzy Star were singer Hope Sandoval and guitarist David Roback, who had played in the Paisley Underground band Rain Parade. Their slow, dreamy songs blend folk and psychedelic rock. \"Fade Into You\" became a hit and has been used in many films and TV shows, though Sandoval was famously shy on stage."
  },
  {
    "id": "the-smashing-pumpkins-siamese-dream",
    "title": "Siamese Dream",
    "artist": "The Smashing Pumpkins",
    "releaseDate": "1993-07-27",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Billy Corgan was battling depression and writer's block while making Siamese Dream, and the band recorded in Atlanta to get away from distractions in Chicago. Drummer Jimmy Chamberlin was struggling with addiction, and tensions ran high. Corgan played most of the guitar and bass parts himself, layering them into a huge, shimmering sound. \"Today,\" which sounds cheerful, was written during a time Corgan felt suicidal."
  },
  {
    "id": "red-house-painters-rollercoaster",
    "title": "Rollercoaster",
    "artist": "Red House Painters",
    "releaseDate": "1993-05-24",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Red House Painters were a San Francisco band led by Mark Kozelek. Their self-titled second album, nicknamed \"Rollercoaster\" because of the photo on its cover, is long, slow and mournful, with songs about lost love. Kozelek later formed Sun Kil Moon."
  },
  {
    "id": "slowdive-souvlaki",
    "title": "Souvlaki",
    "artist": "Slowdive",
    "releaseDate": "1993-05-17",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Slowdive were from Reading, England, and part of the shoegaze scene. Souvlaki, featuring contributions from Brian Eno, was mocked by the British press when it came out, as Britpop was rising. The band was dropped soon after. Decades later, the album found a huge new audience online, and they reunited in 2014."
  },
  {
    "id": "radiohead-pablo-honey",
    "title": "Pablo Honey",
    "artist": "Radiohead",
    "releaseDate": "1993-02-22",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Radiohead formed at Abingdon School near Oxford. Their debut, Pablo Honey, is a straightforward guitar rock album, but it includes \"Creep,\" a self-loathing song whose loud guitar crunches were added by Jonny Greenwood. \"Creep\" was a hit in Israel and the US before Britain, and the band grew to resent playing it."
  },
  {
    "id": "r-e-m-automatic-for-the-people",
    "title": "Automatic for the People",
    "artist": "R.E.M.",
    "releaseDate": "1992-10-05",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After the success of Out of Time, R.E.M. made a quiet, reflective album about death, aging and memory. Led Zeppelin's John Paul Jones arranged the strings. \"Everybody Hurts\" was written as a message to teenagers thinking about suicide, and \"Man on the Moon\" pays tribute to comedian Andy Kaufman. The band did not tour behind it."
  },
  {
    "id": "pavement-slanted-and-enchanted",
    "title": "Slanted and Enchanted",
    "artist": "Pavement",
    "releaseDate": "1992-04-20",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pavement came from Stockton, California, and their debut album was recorded cheaply in the home studio of their eccentric original drummer, Gary Young. Its sloppy, noisy guitars and Stephen Malkmus's cryptic lyrics defined 1990s lo-fi indie rock. It sounded deliberately casual, which became part of its charm."
  },
  {
    "id": "my-bloody-valentine-loveless",
    "title": "Loveless",
    "artist": "My Bloody Valentine",
    "releaseDate": "1991-11-04",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kevin Shields spent more than two years on Loveless, moving between many studios and engineers in search of the perfect sound. The cost reportedly nearly bankrupted their label, Creation Records. Shields bent notes using his guitar's tremolo arm while strumming, creating a woozy, blurry wall of sound. It became the defining album of shoegaze, though the band did not release another album for 22 years."
  },
  {
    "id": "teenage-fanclub-bandwagonesque",
    "title": "Bandwagonesque",
    "artist": "Teenage Fanclub",
    "releaseDate": "1991-11-04",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Teenage Fanclub were a Glasgow band who blended Big Star and Byrds melodies with noisy guitars. Bandwagonesque was named album of the year by Spin magazine, beating Nirvana's Nevermind. Kurt Cobain called them the best band in the world. The cover shows a cartoon moneybag."
  },
  {
    "id": "slint-spiderland",
    "title": "Spiderland",
    "artist": "Slint",
    "releaseDate": "1991-03-27",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Slint were teenagers from Louisville, Kentucky, when they recorded Spiderland, an album of quiet, spoken passages that explode into loud, angular guitars. The band split up before it came out, and rumors spread about members' mental health. The black-and-white cover photo of the band treading water in a quarry was taken by their friend Will Oldham. It became a founding document of post-rock."
  },
  {
    "id": "r-e-m-out-of-time",
    "title": "Out of Time",
    "artist": "R.E.M.",
    "releaseDate": "1991-03-12",
    "genre": "Indie / Alternative",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Out of Time was the album that took R.E.M. from college radio heroes to global stars. Peter Buck wrote \"Losing My Religion\" while learning to play the mandolin, and the song's title is a Southern phrase meaning to lose your temper. Rapper KRS-One appears on \"Radio Song.\" The album won three Grammys."
  },
  {
    "id": "beat-happening-dreamy",
    "title": "Dreamy",
    "artist": "Beat Happening",
    "releaseDate": "1991",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Beat Happening were a trio from Olympia, Washington, led by Calvin Johnson, founder of K Records. They played simple songs with no bass, using cheap guitars and childlike melodies. Kurt Cobain had a K Records logo tattooed on his arm. Beat Happening's do-it-yourself ethic influenced indie pop worldwide."
  },
  {
    "id": "ride-nowhere",
    "title": "Nowhere",
    "artist": "Ride",
    "releaseDate": "1990-10-15",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Ride were teenagers from Oxford when they recorded Nowhere, an album of swirling, loud guitars and gentle harmonies. Its cover features a photo of a wave. It became one of the defining albums of shoegaze. The band later split over creative tensions, and guitarist Andy Bell joined Oasis."
  },
  {
    "id": "cocteau-twins-heaven-or-las-vegas",
    "title": "Heaven or Las Vegas",
    "artist": "Cocteau Twins",
    "releaseDate": "1990-09-17",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Cocteau Twins were a Scottish trio famous for Elizabeth Fraser's voice, which often sang invented words. Heaven or Las Vegas was their brightest, most accessible album, inspired partly by the birth of her daughter with guitarist Robin Guthrie. Behind the scenes, Guthrie was struggling with addiction. The album became their best-known work and a key dream pop record."
  },
  {
    "id": "the-sundays-reading-writing-and-arithmetic",
    "title": "Reading, Writing and Arithmetic",
    "artist": "The Sundays",
    "releaseDate": "1990-01-15",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Sundays were formed by Harriet Wheeler and David Gavurin, who met as students at the University of Bristol. Their debut album is full of jangly guitar pop and Wheeler's clear, sweet voice. \"Here's Where the Story Ends\" became a hit and has been covered by many artists."
  },
  {
    "id": "codeine-frigid-stars-lp",
    "title": "Frigid Stars LP",
    "artist": "Codeine",
    "releaseDate": "1990",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Codeine were a New York trio who played extremely slow, heavy and sad songs, helping to start the style later called slowcore. Their debut, Frigid Stars LP, was released by Sub Pop, home of grunge bands at the time. The band only made a few records before splitting, but they influenced bands like Low and Mogwai."
  },
  {
    "id": "vic-chesnutt-little",
    "title": "Little",
    "artist": "Vic Chesnutt",
    "releaseDate": "1990",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Vic Chesnutt was left partly paralyzed after a car accident at 18 and played guitar with limited use of his hands. He became a local legend in Athens, Georgia, where Michael Stipe of R.E.M. produced his debut, Little, in a single quick session. His dark, funny songs were later covered by stars on a tribute album. He died in 2009."
  },
  {
    "id": "galaxie-500-on-fire",
    "title": "On Fire",
    "artist": "Galaxie 500",
    "releaseDate": "1989-10-23",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Galaxie 500 were Dean Wareham, Naomi Yang and Damon Krukowski, who met as students at Harvard. They recorded On Fire with producer Kramer, who drenched their slow, simple songs in reverb. The band influenced dream pop and slowcore but broke up in 1991. Wareham later formed Luna, and Yang and Krukowski formed Damon & Naomi."
  },
  {
    "id": "the-cure-disintegration",
    "title": "Disintegration",
    "artist": "The Cure",
    "releaseDate": "1989-05-02",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Robert Smith was approaching 30 and feeling depressed when he wrote Disintegration, a return to the Cure's darker sound after years of pop hits. Their record label feared it would be commercial suicide. Instead it became their best-selling album. \"Lovesong\" was a wedding present to his longtime partner Mary Poole, and it became one of the band's biggest US hits."
  },
  {
    "id": "the-stone-roses-the-stone-roses",
    "title": "The Stone Roses",
    "artist": "The Stone Roses",
    "releaseDate": "1989-05-02",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Stone Roses formed in Manchester and mixed 1960s psychedelic guitar pop with dance rhythms, becoming leaders of the \"Madchester\" scene. Their debut includes \"I Wanna Be Adored\" and \"I Am the Resurrection.\" Its cover features a painting by guitarist John Squire inspired by Jackson Pollock."
  },
  {
    "id": "pixies-doolittle",
    "title": "Doolittle",
    "artist": "Pixies",
    "releaseDate": "1989-04-17",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Pixies came from Boston and played songs that jumped from quiet to loud. On Doolittle, Black Francis wrote surreal lyrics about violence, the Bible and surrealist cinema, including Luis Buñuel's film Un Chien Andalou in \"Debaser.\" Bassist Kim Deal's sweet harmonies balanced his screams. Its influence on 1990s rock was huge."
  },
  {
    "id": "sonic-youth-daydream-nation",
    "title": "Daydream Nation",
    "artist": "Sonic Youth",
    "releaseDate": "1988-10-18",
    "genre": "Indie / Alternative",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sonic Youth were a New York band known for alternate guitar tunings, created by jamming screwdrivers under strings and retuning cheap guitars. Daydream Nation is a sprawling double album that mixes noise with catchy, anthemic songs like \"Teen Age Riot.\" The cover is a painting of a candle by German artist Gerhard Richter. It is often called one of the greatest indie rock records."
  },
  {
    "id": "pixies-surfer-rosa",
    "title": "Surfer Rosa",
    "artist": "Pixies",
    "releaseDate": "1988-03-21",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Pixies recorded their debut album with engineer Steve Albini, who captured their raw sound in a few weeks. It includes \"Where Is My Mind?,\" later made famous by the closing scene of the film Fight Club, and \"Gigantic,\" sung by Kim Deal. Kurt Cobain said that when writing \"Smells Like Teen Spirit,\" he was basically trying to rip off the Pixies."
  },
  {
    "id": "the-smiths-the-queen-is-dead",
    "title": "The Queen Is Dead",
    "artist": "The Smiths",
    "releaseDate": "1986-06-16",
    "genre": "Indie / Alternative",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Smiths were Morrissey's witty, melancholy lyrics paired with Johnny Marr's jangling guitar. The Queen Is Dead was delayed by a legal fight with their label, Rough Trade. The title comes from a chapter in Hubert Selby Jr.'s novel Last Exit to Brooklyn, and the cover shows French actor Alain Delon. It includes \"There Is a Light That Never Goes Out\" and \"Bigmouth Strikes Again.\""
  },
  {
    "id": "the-clean-compilation",
    "title": "Compilation",
    "artist": "The Clean",
    "releaseDate": "1986",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Clean were brothers David and Hamish Kilgour from Dunedin, New Zealand, whose cheap, jangly recordings helped create the \"Dunedin sound.\" Their early singles, released on the local label Flying Nun, were collected on Compilation. They influenced American indie bands like Pavement and Yo La Tengo."
  },
  {
    "id": "felt-forever-breathes-the-lonely-word",
    "title": "Forever Breathes the Lonely Word",
    "artist": "Felt",
    "releaseDate": "1986",
    "genre": "Indie / Alternative",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Felt were led by a singer known only as Lawrence, who planned to release ten albums and ten singles in ten years and then quit, which he did. Forever Breathes the Lonely Word is driven by Martin Duffy's organ and Lawrence's literary lyrics. Felt never had a hit but influenced many indie bands."
  },
  {
    "id": "young-marble-giants-colossal-youth",
    "title": "Colossal Youth",
    "artist": "Young Marble Giants",
    "releaseDate": "1980",
    "genre": "Indie / Alternative",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Young Marble Giants were brothers Stuart and Philip Moxham and singer Alison Statton from Cardiff, Wales. Their only album, Colossal Youth, uses just a few sounds: a bass guitar, an electric organ, a simple drum machine and Statton's calm voice. Its minimalism stood out in the loud post-punk era, and Courtney Love's band Hole later covered one of its songs."
  },
  {
    "id": "post-malone-f-1-trillion",
    "title": "F-1 Trillion",
    "artist": "Post Malone",
    "releaseDate": "2024-08-16",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Post Malone grew up in Grapevine, Texas, listening to country music. F-1 Trillion is his full turn to country, with collaborations with stars including Morgan Wallen, Luke Combs, Dolly Parton and Chris Stapleton. \"I Had Some Help\" with Wallen became a number one hit."
  },
  {
    "id": "zach-bryan-the-great-american-bar-scene",
    "title": "The Great American Bar Scene",
    "artist": "Zach Bryan",
    "releaseDate": "2024-07-04",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Zach Bryan grew up in Oklahoma and served eight years in the US Navy, recording his first songs on his phone in an Airbnb with friends. The Great American Bar Scene, released on Independence Day, is a set of Springsteen-inspired songs about America and ordinary people, featuring Bruce Springsteen himself on \"Sandpaper.\""
  },
  {
    "id": "shaboozey-where-i-ve-been-isn-t-where-i-m-going",
    "title": "Where I've Been, Isn't Where I'm Going",
    "artist": "Shaboozey",
    "releaseDate": "2024-05-31",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Shaboozey grew up in Virginia to Nigerian immigrant parents and started as a rapper. After appearing on Beyoncé's Cowboy Carter, he released this album, which includes \"A Bar Song (Tipsy),\" built on J-Kwon's 2004 rap hit \"Tipsy.\" It tied the record for the most weeks at number one on the Billboard Hot 100, with 19 weeks."
  },
  {
    "id": "charley-crockett-10-cowboy",
    "title": "$10 Cowboy",
    "artist": "Charley Crockett",
    "releaseDate": "2024-04-26",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Charley Crockett grew up in Texas, a distant relative of the frontiersman Davy Crockett, and spent years busking in New Orleans and the New York subway. He survived heart surgery in 2019 and released a remarkable number of albums afterward. $10 Cowboy is a gritty, honest album about life on the road and the struggle to make it as a working musician."
  },
  {
    "id": "beyonce-cowboy-carter",
    "title": "Cowboy Carter",
    "artist": "Beyoncé",
    "releaseDate": "2024-03-29",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Beyoncé grew up in Houston and said Cowboy Carter was born from feeling unwelcome in country music after her 2016 performance at the Country Music Association Awards. The album celebrates Black musicians' role in country's history, featuring Linda Martell, the first Black woman to play the Grand Ole Opry, and covers of Dolly Parton's \"Jolene\" and the Beatles' \"Blackbird.\" \"Texas Hold 'Em\" topped the country chart, and the album won Album of the Year."
  },
  {
    "id": "sierra-ferrell-trail-of-flowers",
    "title": "Trail of Flowers",
    "artist": "Sierra Ferrell",
    "releaseDate": "2024-03-01",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Sierra Ferrell grew up in West Virginia and spent years traveling, hopping freight trains and busking in New Orleans before settling in Nashville. Her music blends old-time country, folk, gypsy jazz and bluegrass. Trail of Flowers won the Grammy for Best Americana Album, along with several other Grammys for her songs."
  },
  {
    "id": "zach-bryan-zach-bryan",
    "title": "Zach Bryan",
    "artist": "Zach Bryan",
    "releaseDate": "2023-08-25",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Zach Bryan's self-titled album debuted at number one and included \"I Remember Everything,\" a duet with Kacey Musgraves about a lost love, which also reached number one on the Billboard Hot 100. Bryan wrote a short poem for the album's opening. He continued to reject Nashville's polished sound in favor of raw, folk-influenced country."
  },
  {
    "id": "jelly-roll-whitsitt-chapel",
    "title": "Whitsitt Chapel",
    "artist": "Jelly Roll",
    "releaseDate": "2023-06-02",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jelly Roll is Jason DeFord from Antioch, Tennessee, who spent years in and out of jail as a young man before becoming a rapper and then a country singer. Whitsitt Chapel is named after a church near his childhood home. \"Need a Favor\" became a hit, and he became an advocate for addiction recovery and prison reform."
  },
  {
    "id": "luke-combs-gettin-old",
    "title": "Gettin' Old",
    "artist": "Luke Combs",
    "releaseDate": "2023-03-24",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Gettin' Old is a reflective album about aging, family and responsibility, written as Luke Combs became a father. It includes his faithful cover of Tracy Chapman's 1988 song \"Fast Car,\" which became a huge hit. Chapman won the Country Music Association's Song of the Year award for it, becoming the first Black songwriter to win that award."
  },
  {
    "id": "morgan-wallen-one-thing-at-a-time",
    "title": "One Thing at a Time",
    "artist": "Morgan Wallen",
    "releaseDate": "2023-03-03",
    "genre": "Country / Folk",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "One Thing at a Time is a 36-song album that Morgan Wallen said reflected on his mistakes and his attempts at sobriety and growth. Its title comes from a lesson he says he learned about taking life one step at a time. \"Last Night,\" a song about a fight with a lover, spent 16 weeks at number one on the Billboard Hot 100. The album topped the Billboard 200 for 19 weeks."
  },
  {
    "id": "lainey-wilson-bell-bottom-country",
    "title": "Bell Bottom Country",
    "artist": "Lainey Wilson",
    "releaseDate": "2022-10-28",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lainey Wilson grew up in Baskin, Louisiana, and lived in a camper trailer outside a Nashville studio for years while trying to make it. Her style mixes country with 1970s flair, symbolized by her trademark bell-bottom jeans. She acted in the TV series Yellowstone, and Bell Bottom Country won the Grammy for Best Country Album."
  },
  {
    "id": "noah-kahan-stick-season",
    "title": "Stick Season",
    "artist": "Noah Kahan",
    "releaseDate": "2022-10-14",
    "genre": "Country / Folk",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Noah Kahan grew up in Strafford, Vermont, and wrote Stick Season about the bleak time of year after autumn leaves fall and before snow arrives. He posted a snippet of the title song on TikTok, and it went viral. The songs deal with depression, small-town life and leaving home in New England. The album and its expanded editions turned him into a folk-pop star."
  },
  {
    "id": "zach-bryan-american-heartbreak",
    "title": "American Heartbreak",
    "artist": "Zach Bryan",
    "releaseDate": "2022-05-20",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Zach Bryan grew up in Oklahoma, joined the US Navy, and started posting raw songs online, filmed on his phone. American Heartbreak, his major-label debut, has 34 songs about love, loss and restlessness. \"Something in the Orange\" became a hit, and his honest, rough-around-the-edges style made him one of the biggest new names in country."
  },
  {
    "id": "molly-tuttle-and-golden-highway-crooked-tree",
    "title": "Crooked Tree",
    "artist": "Molly Tuttle & Golden Highway",
    "releaseDate": "2022-04-01",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Molly Tuttle grew up in Palo Alto, California, and learned bluegrass from her father. She has alopecia, which causes her to lose her hair, and often performs in colorful wigs. Crooked Tree, a celebration of bluegrass with guests like Billy Strings and Dan Tyminski, won the Grammy for Best Bluegrass Album."
  },
  {
    "id": "jake-xerxes-fussell-good-and-green-again",
    "title": "Good and Green Again",
    "artist": "Jake Xerxes Fussell",
    "releaseDate": "2022-01-21",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Jake Xerxes Fussell grew up in Georgia, the son of a folklorist who documented Southern traditions. He reinterprets old folk and blues songs found in archives, giving them gentle, modern arrangements. Good and Green Again is his most expansive album, with strings and a calm, reflective mood."
  },
  {
    "id": "morgan-wallen-dangerous-the-double-album",
    "title": "Dangerous: The Double Album",
    "artist": "Morgan Wallen",
    "releaseDate": "2021-01-08",
    "genre": "Country / Folk",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Morgan Wallen grew up in Sneedville, Tennessee, and first gained attention on the TV show The Voice. Dangerous, a 30-song double album, mixes heartbreak, small-town life and drinking songs with hip-hop and rock touches. Weeks after its release, a video of him using a racial slur led radio stations to drop him and his label to suspend him. Sales of the album rose anyway, and it spent ten weeks at number one."
  },
  {
    "id": "luke-combs-what-you-see-is-what-you-get",
    "title": "What You See Is What You Get",
    "artist": "Luke Combs",
    "releaseDate": "2019-11-08",
    "genre": "Country / Folk",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Luke Combs's second album continued his run of plain-spoken songs about working-class life, beer and love. It includes \"Even Though I'm Leaving,\" about his father, and \"Beer Never Broke My Heart.\" Combs became famous for his down-to-earth image, often performing in fishing shirts. The album produced a long streak of number one country hits."
  },
  {
    "id": "billy-strings-home",
    "title": "Home",
    "artist": "Billy Strings",
    "releaseDate": "2019-09-27",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Billy Strings grew up in Michigan, where his stepfather taught him bluegrass guitar, and his childhood was marked by his parents' drug addiction. He became known for lightning-fast picking and long, psychedelic jams. Home mixes traditional bluegrass with rock and psychedelia and won the Grammy for Best Bluegrass Album."
  },
  {
    "id": "ian-noe-between-the-country",
    "title": "Between the Country",
    "artist": "Ian Noe",
    "releaseDate": "2019-05-31",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Ian Noe grew up in Beattyville, Kentucky, in the heart of Appalachia. His debut album, produced by Dave Cobb, tells stories of people in his region struggling with poverty, drugs and hard luck, in the tradition of John Prine. Critics praised his vivid songwriting, though he remains little known outside Americana circles."
  },
  {
    "id": "gregory-alan-isakov-evening-machines",
    "title": "Evening Machines",
    "artist": "Gregory Alan Isakov",
    "releaseDate": "2018-10-05",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Gregory Alan Isakov was born in Johannesburg, South Africa, and moved to the US as a child. He runs a farm in Colorado, where he grows vegetables and records music in a barn. Evening Machines was made mostly at night, and its gentle folk songs were nominated for a Grammy."
  },
  {
    "id": "morgan-wallen-if-i-know-me",
    "title": "If I Know Me",
    "artist": "Morgan Wallen",
    "releaseDate": "2018-04-27",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Morgan Wallen grew up in Sneedville, Tennessee, and was a promising baseball player until an elbow injury. He appeared on the TV competition The Voice before moving to Nashville. His debut album, If I Know Me, mixes country with rock and hip-hop rhythms, and \"Whiskey Glasses\" became his breakout hit."
  },
  {
    "id": "kacey-musgraves-golden-hour",
    "title": "Golden Hour",
    "artist": "Kacey Musgraves",
    "releaseDate": "2018-03-30",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kacey Musgraves grew up in the small town of Golden, Texas, and made her name with witty, open-minded country songs. Golden Hour was written after she fell in love and married singer Ruston Kelly. She has said a rare psychedelic experience inspired songs like \"Slow Burn\" and \"Mother.\" Mixing country with disco on \"High Horse\" and soft 1970s pop, it won the Grammy for Album of the Year."
  },
  {
    "id": "brandi-carlile-by-the-way-i-forgive-you",
    "title": "By the Way, I Forgive You",
    "artist": "Brandi Carlile",
    "releaseDate": "2018-02-16",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Brandi Carlile grew up poor in rural Washington State and came out as gay as a teenager. By the Way, I Forgive You, produced by Dave Cobb and Shooter Jennings, is about forgiveness and family. \"The Joke\" is a powerful ballad for people who feel like outsiders. The album won three Grammys."
  },
  {
    "id": "tyler-childers-purgatory",
    "title": "Purgatory",
    "artist": "Tyler Childers",
    "releaseDate": "2017-08-04",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tyler Childers grew up in eastern Kentucky, and his songs are full of Appalachian life, from moonshine to hard times. Purgatory was produced by Sturgill Simpson and David Ferguson. \"Feathered Indians\" and \"Lady May\" became fan favorites. Its honest, old-fashioned sound made Childers one of the most respected voices in modern country."
  },
  {
    "id": "luke-combs-this-one-s-for-you",
    "title": "This One's for You",
    "artist": "Luke Combs",
    "releaseDate": "2017-06-02",
    "genre": "Country / Folk",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Luke Combs grew up in Asheville, North Carolina, and dropped out of Appalachian State University to pursue music, working as a bouncer while he played bars. He built his audience online before a label signed him. This One's for You includes \"Hurricane\" and \"Beautiful Crazy,\" and the album spent a record-breaking 50 weeks at number one on the country albums chart."
  },
  {
    "id": "colter-wall-colter-wall",
    "title": "Colter Wall",
    "artist": "Colter Wall",
    "releaseDate": "2017-05-12",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Colter Wall grew up in Saskatchewan, Canada, and his deep, weathered baritone sounds far older than his age. His self-titled debut was produced by Dave Cobb and features cowboy ballads and dark story songs. \"Sleeping on the Blacktop\" was used in the film Hell or High Water, introducing him to a wider audience."
  },
  {
    "id": "chris-stapleton-from-a-room-volume-1",
    "title": "From A Room: Volume 1",
    "artist": "Chris Stapleton",
    "releaseDate": "2017-05-05",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Chris Stapleton was a Nashville songwriter who wrote hits for Kenny Chesney and George Strait before going solo. From A Room: Volume 1 was recorded at RCA Studio A in Nashville, a historic room saved from demolition. It includes \"Broken Halos,\" which won a Grammy, and a cover of Willie Nelson's \"Last Thing I Needed First Thing This Morning.\""
  },
  {
    "id": "hurray-for-the-riff-raff-the-navigator",
    "title": "The Navigator",
    "artist": "Hurray for the Riff Raff",
    "releaseDate": "2017-03-10",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Hurray for the Riff Raff is led by Alynda Segarra, who grew up in the Bronx with Puerto Rican roots and left home as a teenager, hopping freight trains and busking in New Orleans. The Navigator is a concept album about a girl named Navita who time-travels to discover her identity, mixing folk with Puerto Rican music."
  },
  {
    "id": "maren-morris-hero",
    "title": "Hero",
    "artist": "Maren Morris",
    "releaseDate": "2016-06-03",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Maren Morris grew up in Arlington, Texas, and played at her parents' hair salon and at local bars as a child. Hero, her major-label debut, mixes country with pop and R&B, and \"My Church,\" about finding faith through music in her car, won a Grammy. She later became an outspoken critic of racism and sexism in country music."
  },
  {
    "id": "margo-price-midwest-farmer-s-daughter",
    "title": "Midwest Farmer's Daughter",
    "artist": "Margo Price",
    "releaseDate": "2016-03-25",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Margo Price grew up in Illinois, where her family lost their farm when she was a child. She struggled in Nashville for years and sold her car to pay for recording her debut. It became the first country album released by Jack White's Third Man Records, and its honest songs about poverty, drinking and jail made her an Americana star."
  },
  {
    "id": "chris-stapleton-traveller",
    "title": "Traveller",
    "artist": "Chris Stapleton",
    "releaseDate": "2015-05-05",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Chris Stapleton spent years writing hits for other country stars. After his father died in 2013, he and his wife Morgane drove from Phoenix to Nashville in an old Jeep, a trip that inspired the title song. Traveller was a modest debut until he performed with Justin Timberlake at the 2015 CMA Awards, after which sales soared. His version of \"Tennessee Whiskey\" became a modern standard."
  },
  {
    "id": "sufjan-stevens-carrie-and-lowell",
    "title": "Carrie & Lowell",
    "artist": "Sufjan Stevens",
    "releaseDate": "2015-03-31",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Sufjan Stevens' mother, Carrie, struggled with mental illness and addiction and left him when he was a baby. After her death in 2012, he wrote Carrie & Lowell, named after her and his stepfather, Lowell Brams, who ran Stevens' record label. The quiet, mostly acoustic songs recall summers spent with them in Oregon and his attempts to make sense of grief."
  },
  {
    "id": "sam-hunt-montevallo",
    "title": "Montevallo",
    "artist": "Sam Hunt",
    "releaseDate": "2014-10-27",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Sam Hunt grew up in Cedartown, Georgia, and was a college quarterback who tried out for the Kansas City Chiefs before turning to songwriting. Montevallo is named after the Alabama town where he met his future wife. It blends country with R&B and spoken-word verses inspired by hip-hop, and \"Take Your Time\" became a crossover hit that divided traditional fans."
  },
  {
    "id": "sturgill-simpson-metamodern-sounds-in-country-music",
    "title": "Metamodern Sounds in Country Music",
    "artist": "Sturgill Simpson",
    "releaseDate": "2014-05-13",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sturgill Simpson's title nods to Ray Charles's 1962 album Modern Sounds in Country and Western Music. He sang in a deep, classic country voice but wrote about psychedelics, reincarnation and Buddhism. \"Turtles All the Way Down\" became a cult favorite. The album made him a leader of a new outlaw country movement."
  },
  {
    "id": "luke-bryan-crash-my-party",
    "title": "Crash My Party",
    "artist": "Luke Bryan",
    "releaseDate": "2013-08-13",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Luke Bryan grew up on a farm in Leesburg, Georgia, and delayed his move to Nashville after his older brother died in a car accident. He became a star of party-themed country music. Crash My Party includes \"Play It Again\" and \"Drink a Beer,\" a ballad about grief, and it sold over half a million copies in its first week."
  },
  {
    "id": "jason-isbell-southeastern",
    "title": "Southeastern",
    "artist": "Jason Isbell",
    "releaseDate": "2013-06-11",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jason Isbell played in the Drive-By Truckers before his drinking got him fired. Encouraged by fiddler and singer Amanda Shires, he went to rehab, and they married. Southeastern is the first album he made sober, full of honest songs about recovery and love. \"Cover Me Up\" is about his relationship with Shires, and \"Elephant\" is about a friend dying of cancer."
  },
  {
    "id": "kacey-musgraves-same-trailer-different-park",
    "title": "Same Trailer Different Park",
    "artist": "Kacey Musgraves",
    "releaseDate": "2013-03-19",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kacey Musgraves' major-label debut was full of sharp, honest songs about small-town life. \"Merry Go 'Round\" punctures the idea of the happy country hometown, and \"Follow Your Arrow\" encourages listeners to kiss whoever they want, a bold message for country radio at the time. It won the Grammy for Best Country Album."
  },
  {
    "id": "florida-georgia-line-here-s-to-the-good-times",
    "title": "Here's to the Good Times",
    "artist": "Florida Georgia Line",
    "releaseDate": "2012-12-04",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Tyler Hubbard from Georgia and Brian Kelley from Florida met as students at Belmont University in Nashville. Their debut, Here's to the Good Times, mixes country with rock and hip-hop and helped define the party-focused style critics called \"bro-country.\" A remix of \"Cruise\" with rapper Nelly made it one of the best-selling country singles ever."
  },
  {
    "id": "the-lumineers-the-lumineers",
    "title": "The Lumineers",
    "artist": "The Lumineers",
    "releaseDate": "2012-04-03",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Lumineers began after Jeremiah Fraites' brother Josh died of an overdose, and his best friend Wesley Schultz started writing songs with him to cope. They moved from New Jersey to Denver for cheaper rent. Their debut album's stomping, sing-along folk, led by \"Ho Hey,\" became a surprise hit."
  },
  {
    "id": "eric-church-chief",
    "title": "Chief",
    "artist": "Eric Church",
    "releaseDate": "2011-07-26",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Eric Church grew up in Granite Falls, North Carolina, and was famously fired from a tour with Rascal Flatts for playing too long and too loud. Chief, named after his nickname, includes \"Springsteen,\" a song about how music brings back memories of young love. It won the CMA award for Album of the Year."
  },
  {
    "id": "fleet-foxes-helplessness-blues",
    "title": "Helplessness Blues",
    "artist": "Fleet Foxes",
    "releaseDate": "2011-05-03",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Fleet Foxes were a Seattle band led by Robin Pecknold, known for close harmonies inspired by Crosby, Stills & Nash. Helplessness Blues is about growing older and searching for purpose. The title song asks whether one should be unique or simply useful. Drummer Josh Tillman left soon after and became Father John Misty."
  },
  {
    "id": "bill-callahan-apocalypse",
    "title": "Apocalypse",
    "artist": "Bill Callahan",
    "releaseDate": "2011-04-19",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Bill Callahan led the lo-fi project Smog for many years before using his own name. Apocalypse is a quiet, stark album about America, nature and the life of a musician, with songs like \"Drover\" and \"America!\" His deep, calm voice and spare arrangements made him a respected figure in indie folk."
  },
  {
    "id": "jason-aldean-my-kinda-party",
    "title": "My Kinda Party",
    "artist": "Jason Aldean",
    "releaseDate": "2010-11-02",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Jason Aldean grew up in Macon, Georgia, and mixed country with hard rock and hip-hop influences. My Kinda Party includes \"Dirt Road Anthem,\" which features him rapping, and \"Don't You Wanna Stay,\" a duet with Kelly Clarkson. In 2017, a gunman opened fire during his set at a Las Vegas festival, killing 60 people."
  },
  {
    "id": "lady-antebellum-need-you-now",
    "title": "Need You Now",
    "artist": "Lady Antebellum",
    "releaseDate": "2010-01-26",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Lady Antebellum (later Lady A) are Hillary Scott, Charles Kelley and Dave Haywood; Scott is the daughter of country singer Linda Davis. The title song of Need You Now is about making a lonely late-night phone call to an ex. It crossed over to pop radio and won Grammys for both Record and Song of the Year, a rare feat for a country group."
  },
  {
    "id": "mumford-and-sons-sigh-no-more",
    "title": "Sigh No More",
    "artist": "Mumford & Sons",
    "releaseDate": "2009-10-02",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Mumford & Sons came out of a small folk scene in West London. Their debut, Sigh No More, takes its title from Shakespeare's Much Ado About Nothing and is driven by banjo, stomping kick drums and huge choruses. \"Little Lion Man\" became a hit, and the band helped spark a wave of folk rock in the early 2010s."
  },
  {
    "id": "miranda-lambert-revolution",
    "title": "Revolution",
    "artist": "Miranda Lambert",
    "releaseDate": "2009-09-29",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Miranda Lambert grew up in Lindale, Texas, and competed on the talent show Nashville Star. Revolution, her third album, includes \"The House That Built Me,\" a song about returning to a childhood home, which won a Grammy. Her mix of tough attitude and tender ballads made her one of the most respected country songwriters of her generation."
  },
  {
    "id": "connie-converse-how-sad-how-lovely",
    "title": "How Sad, How Lovely",
    "artist": "Connie Converse",
    "releaseDate": "2009-03-24",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Connie Converse was a singer-songwriter who recorded haunting, intelligent folk songs in New York in the 1950s, decades before the singer-songwriter boom. Her music got little attention, and in 1974 she wrote farewell letters and drove away, never to be seen again. This collection, released in 2009, made her a cult figure."
  },
  {
    "id": "taylor-swift-fearless",
    "title": "Fearless",
    "artist": "Taylor Swift",
    "releaseDate": "2008-11-11",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Taylor Swift wrote most of Fearless as a teenager in Nashville. \"Love Story\" reimagines Romeo and Juliet with a happy ending, and \"You Belong with Me\" is about loving a boy who does not notice her. The album crossed over from country to pop radio, and at 20, Swift became the youngest artist to win the Grammy for Album of the Year at the time."
  },
  {
    "id": "fleet-foxes-fleet-foxes",
    "title": "Fleet Foxes",
    "artist": "Fleet Foxes",
    "releaseDate": "2008-06-03",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Fleet Foxes came from Seattle, led by singer and songwriter Robin Pecknold, and became known for their rich, choir-like harmonies inspired by 1960s folk rock and church music. Their debut album's cover is Pieter Bruegel the Elder's 1559 painting Netherlandish Proverbs. It became one of the most acclaimed indie folk records of the 2000s."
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
    "id": "dixie-chicks-taking-the-long-way",
    "title": "Taking the Long Way",
    "artist": "Dixie Chicks",
    "releaseDate": "2006-05-23",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "In 2003, Natalie Maines told a London audience the band was ashamed that President George W. Bush was from Texas. Country radio boycotted them and they received death threats. Taking the Long Way was their response, with \"Not Ready to Make Nice\" refusing to apologize. It won five Grammys, including Album of the Year. The band later changed its name to The Chicks."
  },
  {
    "id": "sibylle-baier-colour-green",
    "title": "Colour Green",
    "artist": "Sibylle Baier",
    "releaseDate": "2006-02-07",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Sibylle Baier was a German actress who appeared in Wim Wenders' film Alice in the Cities. In the early 1970s, she recorded gentle songs on a reel-to-reel tape recorder at home and then forgot about them as she raised a family. Decades later, her son made CDs of the tapes for relatives and passed one to J Mascis, which led to the album's release in 2006."
  },
  {
    "id": "carrie-underwood-some-hearts",
    "title": "Some Hearts",
    "artist": "Carrie Underwood",
    "releaseDate": "2005-11-15",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Carrie Underwood grew up on a farm in Checotah, Oklahoma, and was a college student when she won the fourth season of American Idol. Her debut, Some Hearts, includes the gospel-tinged \"Jesus, Take the Wheel\" and the revenge anthem \"Before He Cheats.\" It became the best-selling debut by a solo female country artist, and she won the Grammy for Best New Artist."
  },
  {
    "id": "old-crow-medicine-show-o-c-m-s",
    "title": "O.C.M.S.",
    "artist": "Old Crow Medicine Show",
    "releaseDate": "2004-09-21",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Old Crow Medicine Show began as buskers in North Carolina and New York and were discovered by Doc Watson. O.C.M.S. includes \"Wagon Wheel,\" built on an unfinished Bob Dylan sketch. Darius Rucker's 2013 cover made it a country hit, and it became one of the most played bar songs in America."
  },
  {
    "id": "johnny-cash-american-iv-the-man-comes-around",
    "title": "American IV: The Man Comes Around",
    "artist": "Johnny Cash",
    "releaseDate": "2002-11-05",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "In the 1990s, producer Rick Rubin revived Johnny Cash's career with stripped-down albums. The fourth, made when Cash was in poor health, includes his cover of Nine Inch Nails' \"Hurt.\" Its video, filmed at his closed-down museum, shows an aging Cash looking back on his life alongside his wife June Carter. June died months later, and Cash died soon after in 2003."
  },
  {
    "id": "iron-and-wine-the-creek-drank-the-cradle",
    "title": "The Creek Drank the Cradle",
    "artist": "Iron & Wine",
    "releaseDate": "2002-09-24",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sam Beam was a film professor in Miami who recorded quiet, whispered folk songs at home on a four-track recorder. He sent demos to Sub Pop, which released them almost untouched as his debut. The intimate sound, built on banjo and layered vocals, made Iron & Wine a key part of the 2000s indie folk revival."
  },
  {
    "id": "drive-by-truckers-southern-rock-opera",
    "title": "Southern Rock Opera",
    "artist": "Drive-By Truckers",
    "releaseDate": "2001-09-12",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Drive-By Truckers were a band from Athens, Georgia, with roots in Alabama. Southern Rock Opera is a double album exploring Southern identity through the story of Lynyrd Skynyrd and its 1977 plane crash. Patterson Hood called it an attempt to understand the \"duality of the Southern thing.\" Jason Isbell joined the band soon after."
  },
  {
    "id": "gillian-welch-time-the-revelator",
    "title": "Time (The Revelator)",
    "artist": "Gillian Welch",
    "releaseDate": "2001-07-31",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Gillian Welch and her musical partner David Rawlings play spare, old-time music with only two guitars and two voices. Time (The Revelator) was released on their own label and recorded in Nashville. Its songs mix Appalachian folk with references to Elvis Presley, the Titanic and Abraham Lincoln. \"I Dream a Highway\" stretches to almost 15 minutes."
  },
  {
    "id": "emmylou-harris-red-dirt-girl",
    "title": "Red Dirt Girl",
    "artist": "Emmylou Harris",
    "releaseDate": "2000-09-12",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Emmylou Harris began her career singing with Gram Parsons, and after his death she carried on his vision of country rock. For decades she mostly sang other people's songs, but Red Dirt Girl was her first album of mostly original songs since The Ballad of Sally Rose in 1985. The title song tells the story of a girl from a poor Alabama town whose life goes wrong. It won a Grammy."
  },
  {
    "id": "bonnie-prince-billy-i-see-a-darkness",
    "title": "I See a Darkness",
    "artist": "Bonnie \"Prince\" Billy",
    "releaseDate": "1999-01-19",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Will Oldham, a former child actor from Louisville, Kentucky, began recording as Bonnie \"Prince\" Billy with I See a Darkness. Its title song is about depression and friendship. Johnny Cash recorded it with Oldham himself singing backup on American III: Solitary Man."
  },
  {
    "id": "lucinda-williams-car-wheels-on-a-gravel-road",
    "title": "Car Wheels on a Gravel Road",
    "artist": "Lucinda Williams",
    "releaseDate": "1998-06-30",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Lucinda Williams grew up in Louisiana and around the South, the daughter of the poet Miller Williams. She spent six years making Car Wheels on a Gravel Road, re-recording it several times in search of the right sound. Its songs are vivid stories about places in the South and lost love. It won a Grammy."
  },
  {
    "id": "dixie-chicks-wide-open-spaces",
    "title": "Wide Open Spaces",
    "artist": "Dixie Chicks",
    "releaseDate": "1998-01-27",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The Dixie Chicks began as a bluegrass band playing on street corners in Dallas, led by sisters Martie and Emily Erwin. When Natalie Maines joined as singer, they moved to a more modern country sound. Wide Open Spaces, whose title song is about a young woman leaving home, became the best-selling album by a country group in US history at the time."
  },
  {
    "id": "shania-twain-come-on-over",
    "title": "Come On Over",
    "artist": "Shania Twain",
    "releaseDate": "1997-11-04",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Shania Twain grew up poor in Timmins, Ontario, and after her parents died in a car crash, she supported her younger siblings by singing at a resort. With her husband, producer Mutt Lange, she made Come On Over, mixing country with pop and rock. Songs like \"Man! I Feel Like a Woman!\" and \"You're Still the One\" made it the best-selling country album by a woman ever."
  },
  {
    "id": "whiskeytown-strangers-almanac",
    "title": "Strangers Almanac",
    "artist": "Whiskeytown",
    "releaseDate": "1997-07-01",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Whiskeytown were a band from Raleigh, North Carolina, led by Ryan Adams, then a troubled 22-year-old. Strangers Almanac blends country and rock with songs about drinking and heartbreak. The band was chaotic and broke up soon after, and Adams went on to a solo career."
  },
  {
    "id": "tim-mcgraw-everywhere",
    "title": "Everywhere",
    "artist": "Tim McGraw",
    "releaseDate": "1997-06-03",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tim McGraw grew up in Louisiana and only learned as a boy that his father was baseball pitcher Tug McGraw. Everywhere includes \"It's Your Love,\" a duet with Faith Hill, whom he married the year before the album came out. The couple became one of country music's most famous partnerships."
  },
  {
    "id": "emmylou-harris-wrecking-ball",
    "title": "Wrecking Ball",
    "artist": "Emmylou Harris",
    "releaseDate": "1995-09-26",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "For Wrecking Ball, Emmylou Harris worked with producer Daniel Lanois, known for his work with U2 and Bob Dylan, who surrounded her voice with echoing, atmospheric sounds. She covered songs by Neil Young, Bob Dylan and Jimi Hendrix. It shocked country fans but won the Grammy for Best Contemporary Folk Album and revived her career."
  },
  {
    "id": "shania-twain-the-woman-in-me",
    "title": "The Woman in Me",
    "artist": "Shania Twain",
    "releaseDate": "1995-02-07",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Shania Twain grew up poor in Timmins, Ontario, and after her parents died in a car crash, she supported her younger siblings by singing at a resort. The Woman in Me was made with her then-husband, rock producer Robert \"Mutt\" Lange. Its pop-rock sound and confident attitude made her a superstar and paved the way for Come On Over."
  },
  {
    "id": "garth-brooks-ropin-the-wind",
    "title": "Ropin' the Wind",
    "artist": "Garth Brooks",
    "releaseDate": "1991-09-10",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Garth Brooks grew up in Oklahoma, the son of a former singer, and studied advertising in college on a track scholarship. He brought rock-concert energy to country music, flying over crowds on wires. Ropin' the Wind became the first country album to debut at number one on the Billboard 200, and Brooks became one of the best-selling artists in US history."
  },
  {
    "id": "alan-jackson-don-t-rock-the-jukebox",
    "title": "Don't Rock the Jukebox",
    "artist": "Alan Jackson",
    "releaseDate": "1991-05-14",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Alan Jackson grew up in Newnan, Georgia, and worked in the mailroom at The Nashville Network while trying to break into music. His wife met Glen Campbell at an airport and asked for help, which led to his first record deal. Don't Rock the Jukebox is pure traditional country, a reaction against pop crossover."
  },
  {
    "id": "garth-brooks-no-fences",
    "title": "No Fences",
    "artist": "Garth Brooks",
    "releaseDate": "1990-08-27",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Garth Brooks brought rock-concert energy to country music, flying on wires over arena crowds. His second album No Fences includes \"Friends in Low Places,\" a rowdy song about showing up at an ex's fancy party, and \"The Thunder Rolls,\" whose video about domestic violence was banned by some country channels. It sold more than 17 million copies in the US."
  },
  {
    "id": "uncle-tupelo-no-depression",
    "title": "No Depression",
    "artist": "Uncle Tupelo",
    "releaseDate": "1990-06-21",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Uncle Tupelo were a trio from Belleville, Illinois, led by Jay Farrar and Jeff Tweedy, who mixed punk energy with country and folk. Their debut, named after a Carter Family song, gave its name to a magazine and to the entire alt-country movement. After they split, Farrar formed Son Volt and Tweedy formed Wilco."
  },
  {
    "id": "blaze-foley-live-at-the-austin-outhouse",
    "title": "Live at the Austin Outhouse",
    "artist": "Blaze Foley",
    "releaseDate": "1989",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Blaze Foley was a Texas songwriter who lived in poverty, sometimes sleeping in a treehouse, and decorated his clothes and boots with duct tape. He was a close friend of Townes Van Zandt. This live album was recorded at a small Austin club shortly before Foley was shot and killed in 1989. His song \"If I Could Only Fly\" was later recorded by Merle Haggard."
  },
  {
    "id": "dolly-parton-linda-ronstadt-and-emmylou-harris-trio",
    "title": "Trio",
    "artist": "Dolly Parton, Linda Ronstadt & Emmylou Harris",
    "releaseDate": "1987-03-02",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Dolly Parton, Linda Ronstadt and Emmylou Harris were friends who had tried to record together for a decade, but busy schedules and label disputes kept getting in the way. When Trio finally came out, their close three-part harmonies on old folk and country songs made it a big success. It won a Grammy, and they released a second album years later."
  },
  {
    "id": "randy-travis-storms-of-life",
    "title": "Storms of Life",
    "artist": "Randy Travis",
    "releaseDate": "1986-06-02",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Randy Travis had a troubled youth in North Carolina, with arrests for theft and drunk driving, before a nightclub owner, Lib Hatcher, took him under her wing; they later married. Storms of Life, with \"On the Other Hand\" and \"Diggin' Up Bones,\" revived traditional country in the 1980s. He suffered a stroke in 2013 that took away most of his ability to speak."
  },
  {
    "id": "steve-earle-guitar-town",
    "title": "Guitar Town",
    "artist": "Steve Earle",
    "releaseDate": "1986-03-05",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Steve Earle grew up in Texas, ran away from home as a teen to follow Townes Van Zandt, and spent years as a Nashville songwriter. Guitar Town brought rock and roll energy and working-class stories to country, and it became an early landmark of what was later called Americana."
  },
  {
    "id": "emmylou-harris-the-ballad-of-sally-rose",
    "title": "The Ballad of Sally Rose",
    "artist": "Emmylou Harris",
    "releaseDate": "1985",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Ballad of Sally Rose is a concept album about a singer who falls in love with an older musician who dies, loosely based on Emmylou Harris's own relationship with Gram Parsons. It was the first album she wrote herself, co-writing songs with her husband Paul Kennerley. It sold poorly but is admired as a personal, ambitious work."
  },
  {
    "id": "kenny-rogers-the-gambler",
    "title": "The Gambler",
    "artist": "Kenny Rogers",
    "releaseDate": "1978",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Kenny Rogers had played in jazz and psychedelic rock bands before becoming a country star. The title song, written by Don Schlitz, tells of a card player sharing life advice with a stranger on a train. It became Rogers's signature song and inspired a series of TV movies in which he played the gambler."
  },
  {
    "id": "willie-nelson-stardust",
    "title": "Stardust",
    "artist": "Willie Nelson",
    "releaseDate": "1978",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After his outlaw country success, Willie Nelson surprised his label by recording Stardust, an album of old pop standards like \"Georgia on My Mind\" and \"Blue Skies.\" Producer Booker T. Jones, his neighbor in Malibu, arranged the songs. Executives expected it to fail, but it stayed on the country charts for about ten years."
  },
  {
    "id": "townes-van-zandt-live-at-the-old-quarter-houston-texas",
    "title": "Live at the Old Quarter, Houston, Texas",
    "artist": "Townes Van Zandt",
    "releaseDate": "1977",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Townes Van Zandt was a gifted, troubled Texas songwriter who rarely had commercial success. This live album was recorded in 1973 at a small Houston bar on a hot night, with Van Zandt alone on guitar, telling jokes between sad songs. It includes \"Pancho and Lefty,\" which Willie Nelson and Merle Haggard later made a number one hit."
  },
  {
    "id": "ola-belle-reed-my-epitaph",
    "title": "My Epitaph",
    "artist": "Ola Belle Reed",
    "releaseDate": "1976",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Ola Belle Reed was a banjo player and singer from North Carolina who moved to Maryland and ran country music parks with her husband. She wrote and sang mountain songs about working people. My Epitaph is a collection of her songs, including \"High on a Mountain,\" later covered by Marty Stuart and others."
  },
  {
    "id": "bob-dylan-blood-on-the-tracks",
    "title": "Blood on the Tracks",
    "artist": "Bob Dylan",
    "releaseDate": "1975-01-20",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Blood on the Tracks was written as Bob Dylan's marriage was falling apart, though he denied it was autobiographical. He recorded it in New York, then re-recorded several songs in Minneapolis with local musicians just before release. \"Tangled Up in Blue\" jumps through time and points of view, and \"Shelter from the Storm\" is about finding refuge. It is often considered his finest album."
  },
  {
    "id": "willie-nelson-red-headed-stranger",
    "title": "Red Headed Stranger",
    "artist": "Willie Nelson",
    "releaseDate": "1975",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After leaving Nashville for Texas, Willie Nelson got full creative control in a new record deal and made Red Headed Stranger, a concept album about a preacher on the run after killing his wife and her lover. It was recorded quickly and sparsely, and his label thought it sounded like a demo. Instead it became a hit, \"Blue Eyes Crying in the Rain\" topped the country chart, and it helped launch the outlaw country movement."
  },
  {
    "id": "guy-clark-old-no-1",
    "title": "Old No. 1",
    "artist": "Guy Clark",
    "releaseDate": "1975",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Guy Clark was a Texas songwriter and close friend of Townes Van Zandt, who also built guitars by hand. His debut, Old No. 1, features friends like Emmylou Harris and Rodney Crowell on backing vocals. Songs like \"Desperados Waiting for a Train\" and \"L.A. Freeway\" made him a hero of the outlaw and Americana movements."
  },
  {
    "id": "dolly-parton-jolene",
    "title": "Jolene",
    "artist": "Dolly Parton",
    "releaseDate": "1974-02-04",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Dolly Parton wrote the title song after a red-haired bank teller flirted with her husband, Carl Dean. Instead of anger, the song is a plea for mercy, sung from a place of insecurity. The album also introduced \"I Will Always Love You,\" which Parton wrote as a goodbye to her mentor Porter Wagoner when she left his TV show. Whitney Houston later made it a worldwide hit."
  },
  {
    "id": "gram-parsons-grievous-angel",
    "title": "Grievous Angel",
    "artist": "Gram Parsons",
    "releaseDate": "1974",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Gram Parsons wanted to blend country with rock and soul, a style he called \"Cosmic American Music.\" Grievous Angel features harmonies with Emmylou Harris, whom he had discovered singing in a club. Parsons died of an overdose in 1973 near Joshua Tree, before the album came out. His friend and road manager then stole his body and burned it in the desert, as Parsons had wished."
  },
  {
    "id": "gordon-lightfoot-sundown",
    "title": "Sundown",
    "artist": "Gordon Lightfoot",
    "releaseDate": "1974",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Gordon Lightfoot was a Canadian folk singer from Orillia, Ontario, whose songs were recorded by Bob Dylan and Elvis Presley. Sundown, with its title song about a jealous lover, became his only US number one album. He later wrote \"The Wreck of the Edmund Fitzgerald,\" about a real ship that sank on Lake Superior."
  },
  {
    "id": "richard-and-linda-thompson-i-want-to-see-the-bright-lights-tonight",
    "title": "I Want to See the Bright Lights Tonight",
    "artist": "Richard and Linda Thompson",
    "releaseDate": "1974",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Richard Thompson was the guitarist of Fairport Convention, and he made this album with his wife, singer Linda Thompson. It mixes English folk with rock, and the songs are bleak and witty, about working people and nights out. It sold poorly but became one of the most acclaimed British folk-rock albums."
  },
  {
    "id": "waylon-jennings-honky-tonk-heroes",
    "title": "Honky Tonk Heroes",
    "artist": "Waylon Jennings",
    "releaseDate": "1973",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Waylon Jennings had been Buddy Holly's bassist and gave up his seat on the plane that crashed and killed Holly in 1959. Fighting Nashville's controlling producers, he won the right to record with his own band. Honky Tonk Heroes, almost entirely written by songwriter Billy Joe Shaver, became a landmark of outlaw country."
  },
  {
    "id": "nick-drake-pink-moon",
    "title": "Pink Moon",
    "artist": "Nick Drake",
    "releaseDate": "1972-02-25",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Nick Drake was a shy English songwriter whose first two albums sold poorly. Struggling with depression, he recorded Pink Moon in two late-night sessions, with only his voice, acoustic guitar and a little piano. It is barely 28 minutes long. Drake died in 1974 at age 26. In 1999, the title song was used in a Volkswagen commercial, bringing him a large new audience."
  },
  {
    "id": "lal-and-mike-waterson-bright-phoebus",
    "title": "Bright Phoebus",
    "artist": "Lal & Mike Waterson",
    "releaseDate": "1972",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Lal Waterson and her brother Mike were members of the Watersons, a famous family group from Hull who sang traditional English songs unaccompanied. On Bright Phoebus, they wrote their own strange, poetic songs and recorded them with folk rock musicians like Richard Thompson. It sold little and confused traditional folk fans, but it was later reissued and celebrated."
  },
  {
    "id": "jim-croce-you-don-t-mess-around-with-jim",
    "title": "You Don't Mess Around with Jim",
    "artist": "Jim Croce",
    "releaseDate": "1972",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Jim Croce worked as a truck driver and construction worker while struggling to make it in music. You Don't Mess Around with Jim, with its title story song and \"Operator,\" finally brought him success. Just over a year later, in 1973, he died in a plane crash at 30, and his songs topped the charts after his death."
  },
  {
    "id": "dolly-parton-coat-of-many-colors",
    "title": "Coat of Many Colors",
    "artist": "Dolly Parton",
    "releaseDate": "1971-10-04",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Dolly Parton grew up as one of 12 children in a poor family in the Smoky Mountains of Tennessee. The title song tells the true story of her mother sewing her a coat from rags, and how other children mocked it. Parton has called it her favorite song she ever wrote. It became one of the most beloved songs in country music."
  },
  {
    "id": "joni-mitchell-blue",
    "title": "Blue",
    "artist": "Joni Mitchell",
    "releaseDate": "1971-06-22",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After the end of her relationship with Graham Nash, Joni Mitchell traveled in Europe, including a stay in the caves of Matala on Crete. Blue is a raw, confessional album about love and loss, played mostly on piano, guitar and Appalachian dulcimer. \"Little Green\" is about the daughter she had given up for adoption years before, a secret she had not yet revealed publicly."
  },
  {
    "id": "leonard-cohen-songs-of-love-and-hate",
    "title": "Songs of Love and Hate",
    "artist": "Leonard Cohen",
    "releaseDate": "1971-03-19",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Songs of Love and Hate is Leonard Cohen's darkest early album, full of songs about jealousy, betrayal and despair. \"Famous Blue Raincoat\" is written as a letter to a man who had an affair with the singer's partner. Cohen had become a cult figure in Europe, and this album deepened his reputation as a poet of sorrow."
  },
  {
    "id": "loretta-lynn-coal-miner-s-daughter",
    "title": "Coal Miner's Daughter",
    "artist": "Loretta Lynn",
    "releaseDate": "1971-01-04",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Loretta Lynn grew up in Butcher Hollow, Kentucky, the daughter of a coal miner, and married at 15. The title song tells her family's story of poverty and love plainly and proudly. It became her signature song and the title of her autobiography, which was made into an Oscar-winning film starring Sissy Spacek."
  },
  {
    "id": "john-prine-john-prine",
    "title": "John Prine",
    "artist": "John Prine",
    "releaseDate": "1971",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "John Prine was a mail carrier in Maywood, Illinois, writing songs on his route, when Kris Kristofferson heard him play at a Chicago club and helped him get a record deal. His debut includes \"Sam Stone,\" about a Vietnam veteran addicted to morphine, and \"Angel from Montgomery,\" written from the view of an older woman. Prine died of COVID-19 in 2020."
  },
  {
    "id": "nick-drake-bryter-layter",
    "title": "Bryter Layter",
    "artist": "Nick Drake",
    "releaseDate": "1971",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "For his second album, Nick Drake added jazz-tinged arrangements, with members of Fairport Convention and John Cale of the Velvet Underground playing on some tracks. Producer Joe Boyd hoped it would be his breakthrough, but it sold poorly. Drake was devastated, and his next album, Pink Moon, was stark and solo. Like his other records, it was rediscovered decades later."
  },
  {
    "id": "karen-dalton-in-my-own-time",
    "title": "In My Own Time",
    "artist": "Karen Dalton",
    "releaseDate": "1971",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Karen Dalton grew up in Oklahoma and moved to Greenwich Village in the early 1960s, where Bob Dylan admired her voice, comparing it to Billie Holiday's. She disliked recording and only made two albums. In My Own Time includes her versions of soul and folk songs, sung in her cracked, aching voice. She died in poverty in 1993, and her records were later rediscovered."
  },
  {
    "id": "judee-sill-judee-sill",
    "title": "Judee Sill",
    "artist": "Judee Sill",
    "releaseDate": "1971",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Judee Sill had a troubled youth that included reform school and heroin addiction before she turned to music. She was the first artist signed to David Geffen's new Asylum Records. Her debut blends folk, gospel and classical influences with mystical Christian imagery; \"Jesus Was a Cross Maker\" is about a heartbreak. She died in 1979, and her music was rediscovered decades later."
  },
  {
    "id": "john-denver-poems-prayers-and-promises",
    "title": "Poems, Prayers & Promises",
    "artist": "John Denver",
    "releaseDate": "1971",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "John Denver, born Henry John Deutschendorf Jr., took his stage name from the capital of Colorado, the state he loved. Poems, Prayers & Promises includes \"Take Me Home, Country Roads,\" written with Bill Danoff and Taffy Nivert about a drive in Maryland. It became an anthem of West Virginia and his biggest hit."
  },
  {
    "id": "michael-hurley-armchair-boogie",
    "title": "Armchair Boogie",
    "artist": "Michael Hurley",
    "releaseDate": "1971",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Michael Hurley is a folk singer and cartoonist from Pennsylvania whose quirky drawings of wolves and other characters appear on his album covers. Armchair Boogie, his second album, is a relaxed collection of homespun folk songs with dry humor. He became a cult hero to younger musicians like Cat Power and Kurt Vile."
  },
  {
    "id": "cat-stevens-tea-for-the-tillerman",
    "title": "Tea for the Tillerman",
    "artist": "Cat Stevens",
    "releaseDate": "1970-11-23",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Cat Stevens was a London pop star who nearly died of tuberculosis in 1969 and spent months recovering, writing gentle, spiritual songs. Tea for the Tillerman includes \"Wild World\" and \"Father and Son.\" In 1977, he converted to Islam, changed his name to Yusuf Islam, and stopped making pop music for many years."
  },
  {
    "id": "simon-and-garfunkel-bridge-over-troubled-water",
    "title": "Bridge over Troubled Water",
    "artist": "Simon & Garfunkel",
    "releaseDate": "1970-01-26",
    "genre": "Country / Folk",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Bridge over Troubled Water was Simon & Garfunkel's last album, made while the duo was drifting apart; Art Garfunkel was busy acting in the film Catch-22. Paul Simon wrote the title song inspired by gospel music, and Garfunkel sang it. The album also includes \"The Boxer\" and \"Cecilia.\" It won the Grammy for Album of the Year and was one of the best-selling albums of its time."
  },
  {
    "id": "rodriguez-cold-fact",
    "title": "Cold Fact",
    "artist": "Rodriguez",
    "releaseDate": "1970",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Sixto Rodriguez was a Mexican-American singer-songwriter from Detroit whose debut flopped in the United States. Without his knowledge, Cold Fact became hugely popular in South Africa, where its anti-establishment songs became anthems for young people under apartheid. Fans there believed he had died. The 2012 documentary Searching for Sugar Man told the story of how they found him alive, working construction in Detroit."
  },
  {
    "id": "james-taylor-sweet-baby-james",
    "title": "Sweet Baby James",
    "artist": "James Taylor",
    "releaseDate": "1970",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "James Taylor struggled with depression and addiction as a young man and spent time in psychiatric hospitals. Sweet Baby James includes \"Fire and Rain,\" which he wrote partly about a friend, Suzanne Schnerr, who died by suicide. The title song is a lullaby for his nephew. The album made him a star of the singer-songwriter movement."
  },
  {
    "id": "vashti-bunyan-just-another-diamond-day",
    "title": "Just Another Diamond Day",
    "artist": "Vashti Bunyan",
    "releaseDate": "1970",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Vashti Bunyan was a young Londoner who traveled by horse-drawn wagon from London to the Scottish Hebrides, writing songs along the way. Just Another Diamond Day, produced by Joe Boyd, captures that journey with soft, childlike songs. It sold almost nothing, and she gave up music for 30 years, until a new generation of folk artists rediscovered the album."
  },
  {
    "id": "linda-perhacs-parallelograms",
    "title": "Parallelograms",
    "artist": "Linda Perhacs",
    "releaseDate": "1970",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Linda Perhacs was a dental hygienist in Los Angeles when one of her patients, the film composer Leonard Rosenman, heard her songs and offered to produce an album. Parallelograms blends folk with dreamy, experimental vocal layers. It flopped, and she went back to dentistry. Decades later it was reissued, and she released a second album in 2014."
  },
  {
    "id": "nick-drake-five-leaves-left",
    "title": "Five Leaves Left",
    "artist": "Nick Drake",
    "releaseDate": "1969-07-03",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Nick Drake was a shy student at Cambridge University when he recorded his debut album. Its title comes from a message printed in packets of cigarette rolling papers. With string arrangements by his friend Robert Kirby, the album is gentle and melancholy. It sold very few copies, and Drake grew more withdrawn until his death in 1974."
  },
  {
    "id": "johnny-cash-at-san-quentin",
    "title": "At San Quentin",
    "artist": "Johnny Cash",
    "releaseDate": "1969-06-04",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After the success of At Folsom Prison, Johnny Cash performed at San Quentin State Prison in California, and the concert was filmed for television. He premiered \"A Boy Named Sue,\" a comic song written by poet Shel Silverstein, which became one of his biggest hits. Inmates cheered so loudly that guards became nervous."
  },
  {
    "id": "fairport-convention-liege-and-lief",
    "title": "Liege & Lief",
    "artist": "Fairport Convention",
    "releaseDate": "1969",
    "genre": "Country / Folk",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Fairport Convention started as a British band covering American folk rock, but after a tragic van crash in 1969 that killed their drummer, they reinvented themselves. Liege & Lief turned traditional English ballads into electric rock, with Sandy Denny's voice and Dave Swarbrick's fiddle. It is credited with launching British folk rock."
  },
  {
    "id": "mickey-newbury-looks-like-rain",
    "title": "Looks Like Rain",
    "artist": "Mickey Newbury",
    "releaseDate": "1969",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Mickey Newbury was a Nashville songwriter whose songs were recorded by Elvis Presley, Kenny Rogers and Ray Charles. On Looks Like Rain, sounds of rain, thunder and wind chimes connect the songs, creating a lonely, dreamlike mood. It sold little, but it influenced later country songwriters, and Newbury later arranged \"An American Trilogy,\" made famous by Elvis."
  },
  {
    "id": "pentangle-basket-of-light",
    "title": "Basket of Light",
    "artist": "Pentangle",
    "releaseDate": "1969",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Pentangle were a British band with guitarists Bert Jansch and John Renbourn and singer Jacqui McShee, mixing folk, jazz and blues. Basket of Light was their most successful album, helped by \"Light Flight,\" which was used as the theme to a TV drama. They became one of the defining bands of British folk."
  },
  {
    "id": "townes-van-zandt-townes-van-zandt",
    "title": "Townes Van Zandt",
    "artist": "Townes Van Zandt",
    "releaseDate": "1969",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Townes Van Zandt was a Texas songwriter from a wealthy family who chose a life of wandering, poverty and heavy drinking. His self-titled third album includes \"Lungs\" and new versions of earlier songs he felt had been overproduced. His songs were later made famous by Willie Nelson, Emmylou Harris and others."
  },
  {
    "id": "glen-campbell-wichita-lineman",
    "title": "Wichita Lineman",
    "artist": "Glen Campbell",
    "releaseDate": "1968-11-04",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Glen Campbell was a top Los Angeles session guitarist with the Wrecking Crew, playing on records by the Beach Boys and Frank Sinatra, before becoming a star himself. Songwriter Jimmy Webb wrote \"Wichita Lineman\" after seeing a lone telephone lineman working on a pole while driving through rural Oklahoma. Its blend of country and orchestral pop made it a classic."
  },
  {
    "id": "johnny-cash-at-folsom-prison",
    "title": "At Folsom Prison",
    "artist": "Johnny Cash",
    "releaseDate": "1968",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Johnny Cash had written \"Folsom Prison Blues\" in 1955 after watching a film about the prison, and he often played for inmates. In January 1968, after struggling with drug addiction, he recorded this live album at Folsom State Prison in California. The audience of prisoners cheers his songs about crime and punishment. He included a song written by inmate Glen Sherley. The album revived Cash's career."
  },
  {
    "id": "merle-haggard-mama-tried",
    "title": "Mama Tried",
    "artist": "Merle Haggard",
    "releaseDate": "1968",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Merle Haggard spent his youth in and out of reform schools and served time in San Quentin prison, where he saw Johnny Cash perform in 1958 and decided to change his life. The title song of Mama Tried is about a son who went wrong despite his mother's efforts. Haggard became a voice of working-class America and a founder of the Bakersfield sound."
  },
  {
    "id": "leonard-cohen-songs-of-leonard-cohen",
    "title": "Songs of Leonard Cohen",
    "artist": "Leonard Cohen",
    "releaseDate": "1967-12-26",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Leonard Cohen was a celebrated Canadian poet and novelist before he started singing in his thirties. His debut album includes \"Suzanne,\" about a woman in Montreal who served him tea and oranges, and \"So Long, Marianne,\" written for his partner Marianne Ihlen, whom he met on the Greek island of Hydra. His deep voice and poetic lyrics inspired generations of songwriters."
  },
  {
    "id": "bobbie-gentry-ode-to-billie-joe",
    "title": "Ode to Billie Joe",
    "artist": "Bobbie Gentry",
    "releaseDate": "1967-08-21",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bobbie Gentry grew up in rural Mississippi and wrote and produced much of her own music, rare for a woman at the time. The title song is a mysterious tale told over a family dinner about a boy who jumped off the Tallahatchie Bridge, and listeners endlessly debated what had been thrown off the bridge. The album knocked the Beatles' Sgt. Pepper's off number one in the US."
  },
  {
    "id": "the-incredible-string-band-the-5000-spirits-or-the-layers-of-the-onion",
    "title": "The 5000 Spirits or the Layers of the Onion",
    "artist": "The Incredible String Band",
    "releaseDate": "1967",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Incredible String Band were a Scottish duo, Robin Williamson and Mike Heron, who played a mix of folk, Indian, Middle Eastern and psychedelic music on instruments like the sitar and gimbri. The 5000 Spirits was admired by Paul McCartney and Robert Plant, and its colorful cover became a symbol of the psychedelic era."
  },
  {
    "id": "bert-jansch-bert-jansch",
    "title": "Bert Jansch",
    "artist": "Bert Jansch",
    "releaseDate": "1965-04-16",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Bert Jansch was a Scottish guitarist who recorded his debut album on a borrowed guitar and a reel-to-reel tape recorder in a producer's London flat. It includes \"Needle of Death,\" about a friend who died of a heroin overdose. His intricate playing influenced Jimmy Page, Neil Young and Johnny Marr, and he later co-founded the band Pentangle."
  },
  {
    "id": "jackson-c-frank-jackson-c-frank",
    "title": "Jackson C. Frank",
    "artist": "Jackson C. Frank",
    "releaseDate": "1965",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "As a boy in Buffalo, New York, Jackson C. Frank survived a school fire that killed many of his classmates. He used insurance money from his injuries to travel to England, where Paul Simon produced his only album. It includes \"Blues Run the Game,\" later covered by many folk musicians. Frank struggled with mental illness and homelessness for the rest of his life."
  },
  {
    "id": "hazel-dickens-and-alice-gerrard-who-s-that-knocking",
    "title": "Who's That Knocking?",
    "artist": "Hazel Dickens & Alice Gerrard",
    "releaseDate": "1965",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Hazel Dickens grew up in a poor coal mining family in West Virginia, and Alice Gerrard was a college-educated folk enthusiast. Together, they became one of the first female duos in bluegrass, a male-dominated genre. Their raw harmonies influenced singers like Emmylou Harris and Naomi Judd."
  },
  {
    "id": "john-fahey-the-transfiguration-of-blind-joe-death",
    "title": "The Transfiguration of Blind Joe Death",
    "artist": "John Fahey",
    "releaseDate": "1965",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "John Fahey was a guitarist from Maryland who mixed old country blues with classical music and dissonance, creating a style called American Primitive guitar. He invented a fictional bluesman, Blind Joe Death, and released his own records on his label, Takoma. He also helped rediscover blues legends like Skip James."
  },
  {
    "id": "shirley-collins-and-davy-graham-folk-roots-new-routes",
    "title": "Folk Roots, New Routes",
    "artist": "Shirley Collins & Davy Graham",
    "releaseDate": "1964",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Shirley Collins was an English traditional singer who had traveled to America with folklorist Alan Lomax to collect songs. Davy Graham was a guitarist known for his instrumental \"Anji\" and for blending folk with blues, jazz and Arabic music. Their album together combined pure English singing with exotic guitar and was a major influence on folk rock."
  },
  {
    "id": "buffy-sainte-marie-it-s-my-way",
    "title": "It's My Way!",
    "artist": "Buffy Sainte-Marie",
    "releaseDate": "1964",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Buffy Sainte-Marie emerged from New York's folk scene, presented as Cree and born in Saskatchewan. It's My Way! includes \"Universal Soldier,\" an anti-war anthem, and \"Now That the Buffalo's Gone,\" about the treatment of Indigenous peoples. In 2023, a CBC investigation raised doubts about her Indigenous ancestry."
  },
  {
    "id": "bob-dylan-the-freewheelin-bob-dylan",
    "title": "The Freewheelin' Bob Dylan",
    "artist": "Bob Dylan",
    "releaseDate": "1963-05-27",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bob Dylan was 21 and playing in Greenwich Village folk clubs when he recorded his second album, mostly his own songs. \"Blowin' in the Wind\" became an anthem of the civil rights movement, and \"A Hard Rain's a-Gonna Fall\" captured fears of nuclear war. The cover photo shows Dylan walking down a snowy New York street with his girlfriend Suze Rotolo, who encouraged his interest in politics."
  },
  {
    "id": "patsy-cline-showcase",
    "title": "Showcase",
    "artist": "Patsy Cline",
    "releaseDate": "1961-11-27",
    "genre": "Country / Folk",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "In 1961 Patsy Cline was nearly killed in a head-on car crash, and she recorded \"Crazy,\" written by a young Willie Nelson, while still recovering, on crutches. Producer Owen Bradley surrounded her powerful voice with smooth strings and backing singers in the new Nashville Sound. Showcase also includes \"I Fall to Pieces.\" Cline died in a plane crash in 1963 at age 30."
  },
  {
    "id": "joan-baez-joan-baez",
    "title": "Joan Baez",
    "artist": "Joan Baez",
    "releaseDate": "1960",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Joan Baez was 19 when she recorded her debut album of traditional ballads, accompanied only by her guitar and a second guitarist. Her pure soprano voice made her a star of the folk revival. She later introduced a young Bob Dylan to wider audiences and became known for her activism in the civil rights and anti-war movements."
  },
  {
    "id": "elizabeth-cotten-folksongs-and-instrumentals-with-guitar",
    "title": "Folksongs and Instrumentals with Guitar",
    "artist": "Elizabeth Cotten",
    "releaseDate": "1958",
    "genre": "Country / Folk",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Elizabeth Cotten was left-handed and taught herself guitar as a child, playing it upside down. She wrote \"Freight Train\" at around age 12. She stopped playing for decades and worked as a housekeeper for the Seeger family, who discovered her talent. She recorded this album in her sixties, and it influenced the folk revival."
  },
  {
    "id": "woody-guthrie-dust-bowl-ballads",
    "title": "Dust Bowl Ballads",
    "artist": "Woody Guthrie",
    "releaseDate": "1940",
    "genre": "Country / Folk",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Woody Guthrie lived through the Dust Bowl of the 1930s, when drought and dust storms drove thousands of farming families from Oklahoma and Texas to California. Dust Bowl Ballads tells their stories, and \"Tom Joad\" retells John Steinbeck's novel The Grapes of Wrath. It is often called one of the first concept albums, and it shaped protest folk music."
  },
  {
    "id": "sleep-token-even-in-arcadia",
    "title": "Even in Arcadia",
    "artist": "Sleep Token",
    "releaseDate": "2025-05-09",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Sleep Token are an anonymous masked band from London, led by a singer known only as Vessel, who frame their music as worship of an ancient deity called Sleep. They mix metal with R&B, pop and electronic music. After their songs went viral on TikTok, Even in Arcadia debuted at number one on the Billboard 200, a rare feat for a heavy band."
  },
  {
    "id": "ghost-skeleta",
    "title": "Skeletá",
    "artist": "Ghost",
    "releaseDate": "2025-04-25",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ghost is led by Swedish musician Tobias Forge, who performs as a series of satanic popes and keeps the rest of the band anonymous behind masks. Skeletá introduced a new character, Papa V Perpetua, and leans into the big hooks and keyboards of 1980s arena rock. Forge described it as a more introspective record. The band's tour that year banned phones in the audience."
  },
  {
    "id": "knocked-loose-you-won-t-go-before-you-re-supposed-to",
    "title": "You Won't Go Before You're Supposed To",
    "artist": "Knocked Loose",
    "releaseDate": "2024-05-10",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Knocked Loose are a hardcore band from Oldham County, Kentucky. Their third album includes \"Suffocate,\" featuring Poppy, which earned a Grammy nomination. Their performance on The Tonight Show with Jimmy Fallon introduced their brutal sound to a wide TV audience."
  },
  {
    "id": "sleep-token-take-me-back-to-eden",
    "title": "Take Me Back to Eden",
    "artist": "Sleep Token",
    "releaseDate": "2023-05-19",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Sleep Token are an anonymous British band whose members wear masks and claim to worship an ancient deity called Sleep. Their leader, known only as Vessel, sings songs that mix metal with R&B, pop and electronic music. Take Me Back to Eden spread rapidly on TikTok and made them one of the fastest-rising bands in rock."
  },
  {
    "id": "ghost-impera",
    "title": "Impera",
    "artist": "Ghost",
    "releaseDate": "2022-03-11",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ghost are a Swedish band whose members perform in masks and robes, led by Tobias Forge in the role of a series of evil popes. Impera is a concept album about the rise and fall of empires, with songs like \"Spillways.\" Its theatrical shows and catchy songs have brought metal to a younger audience."
  },
  {
    "id": "bad-omens-the-death-of-peace-of-mind",
    "title": "The Death of Peace of Mind",
    "artist": "Bad Omens",
    "releaseDate": "2022-02-25",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Bad Omens are a band from Richmond, Virginia, led by singer Noah Sebastian. The Death of Peace of Mind blends metalcore with electronic music and R&B. Its title track went viral on TikTok months after release, turning the band into stars and introducing many young listeners to heavy music."
  },
  {
    "id": "spiritbox-eternal-blue",
    "title": "Eternal Blue",
    "artist": "Spiritbox",
    "releaseDate": "2021-09-17",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Spiritbox were formed in Victoria, British Columbia, by married couple Courtney LaPlante and Mike Stringer after their previous band ended. LaPlante switches between soaring clean singing and brutal screams. Their debut album Eternal Blue mixes heavy riffs with dreamy atmosphere, and its success during the pandemic, built mainly online, made them one of metal's fastest-rising bands."
  },
  {
    "id": "bell-witch-mirror-reaper",
    "title": "Mirror Reaper",
    "artist": "Bell Witch",
    "releaseDate": "2017-10-20",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Bell Witch are a duo from Seattle who play extremely slow funeral doom metal with bass, drums and organ. Mirror Reaper is a single song of about 83 minutes. It was made after the death of their former drummer, Adrian Guerra, in 2016, and it includes vocals he recorded before he died. It is a meditation on grief and memory."
  },
  {
    "id": "gojira-magma",
    "title": "Magma",
    "artist": "Gojira",
    "releaseDate": "2016-06-17",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Gojira are a French band from the Basque coast, led by brothers Joe and Mario Duplantier, known for environmental themes. Magma was written after the death of the brothers' mother, and it is shorter and more emotional than their earlier albums. In 2024, Gojira performed at the opening ceremony of the Paris Olympics."
  },
  {
    "id": "bring-me-the-horizon-that-s-the-spirit",
    "title": "That's the Spirit",
    "artist": "Bring Me the Horizon",
    "releaseDate": "2015-09-11",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Bring Me the Horizon formed in Sheffield, England, as a brutal deathcore band. Singer Oli Sykes went to rehab for ketamine addiction before the band made That's the Spirit, and keyboardist Jordan Fish helped them move toward arena rock with electronic textures. Songs like \"Throne\" and \"Drown\" brought them a far bigger audience."
  },
  {
    "id": "mg-a-exercises-in-futility",
    "title": "Exercises in Futility",
    "artist": "Mgła",
    "releaseDate": "2015-09-04",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Mgła are a black metal band from Kraków, Poland, who perform with their faces hidden and give few interviews. Exercises in Futility is a set of six songs about nihilism and despair, with melodic, hypnotic guitar and drumming. It became one of the most praised black metal albums of the decade."
  },
  {
    "id": "ghost-meliora",
    "title": "Meliora",
    "artist": "Ghost",
    "releaseDate": "2015-08-21",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Meliora, Latin for \"the pursuit of something better,\" was Ghost's third album and imagines a futuristic city without God. Tobias Forge performed as Papa Emeritus III in skeleton face paint. \"Cirice\" won the Grammy for Best Metal Performance, a breakthrough for the anonymous Swedish band. Its 1970s-influenced hooks made Ghost one of metal's most popular acts."
  },
  {
    "id": "deafheaven-sunbather",
    "title": "Sunbather",
    "artist": "Deafheaven",
    "releaseDate": "2013-06-11",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Deafheaven are from San Francisco, and on Sunbather they blended the screams and blast beats of black metal with the dreamy guitars of shoegaze and post-rock. Its bright pink cover broke the genre's rules and made some metal purists angry. Singer George Clarke wrote about envy, wealth and longing. It became one of the most praised metal albums of the 2010s."
  },
  {
    "id": "bring-me-the-horizon-sempiternal",
    "title": "Sempiternal",
    "artist": "Bring Me the Horizon",
    "releaseDate": "2013-04-01",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bring Me the Horizon started as a deathcore band from Sheffield. Before Sempiternal, singer Oli Sykes was addicted to ketamine and went to rehab, and the album is about that struggle. Keyboardist Jordan Fish joined and added electronic textures. Songs like \"Can You Feel My Heart\" and \"Shadow Moses\" made them one of the biggest bands in modern metal."
  },
  {
    "id": "pallbearer-sorrow-and-extinction",
    "title": "Sorrow and Extinction",
    "artist": "Pallbearer",
    "releaseDate": "2012-02-28",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Pallbearer formed in Little Rock, Arkansas, and play slow, mournful doom metal. Sorrow and Extinction, their debut, pairs heavy riffs with Brett Campbell's clean, melancholy singing, and was written partly about the illness and death of his mother. It surprised critics and became one of the most praised metal albums of the year."
  },
  {
    "id": "avenged-sevenfold-nightmare",
    "title": "Nightmare",
    "artist": "Avenged Sevenfold",
    "releaseDate": "2010-07-23",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Avenged Sevenfold were working on Nightmare when their drummer and co-writer Jimmy \"The Rev\" Sullivan died in December 2009. Dream Theater's Mike Portnoy stepped in to record the drums, playing parts the Rev had written. The album is about loss and mourning, and \"So Far Away\" is a tribute to their friend. It debuted at number one in the US."
  },
  {
    "id": "baroness-blue-record",
    "title": "Blue Record",
    "artist": "Baroness",
    "releaseDate": "2009-10-13",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Baroness are a band from Savannah, Georgia, led by John Dyer Baizley, who also paints the band's album covers. Blue Record mixes sludge metal with melody and harmonized guitars. In 2012, the band's tour bus fell from a viaduct in England, seriously injuring members, but they recovered and continued."
  },
  {
    "id": "sunn-o-monoliths-and-dimensions",
    "title": "Monoliths & Dimensions",
    "artist": "Sunn O)))",
    "releaseDate": "2009-05-18",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Sunn O))) are Stephen O'Malley and Greg Anderson, who play extremely slow, loud drones with guitars tuned very low, performing in monk-like robes and thick fog. Monoliths & Dimensions expanded their sound with a women's choir, brass, strings and the voice of Hungarian singer Attila Csihar. It brought drone metal to the attention of classical and art music fans."
  },
  {
    "id": "mastodon-crack-the-skye",
    "title": "Crack the Skye",
    "artist": "Mastodon",
    "releaseDate": "2009-03-24",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Mastodon were from Atlanta, and Crack the Skye is a concept album combining astral travel, Russian history and Rasputin. It was dedicated to drummer Brann Dailor's sister, Skye, who died by suicide as a teenager. The progressive, emotional album became their most acclaimed."
  },
  {
    "id": "wolves-in-the-throne-room-two-hunters",
    "title": "Two Hunters",
    "artist": "Wolves in the Throne Room",
    "releaseDate": "2007-09-25",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Wolves in the Throne Room are brothers Aaron and Nathan Weaver from Olympia, Washington, who lived on a farm and drew inspiration from the forests of the Pacific Northwest. Two Hunters mixes black metal with long, atmospheric passages and guest female vocals. Their environmental, anti-industrial outlook helped start a style called Cascadian black metal."
  },
  {
    "id": "alcest-souvenirs-d-un-autre-monde",
    "title": "Souvenirs d'un autre monde",
    "artist": "Alcest",
    "releaseDate": "2007-08-13",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Alcest is the project of French musician Neige, who said he had visions of a fairy-like other world as a child. Souvenirs d'un autre monde mixes black metal with shoegaze, creating a dreamy, wistful sound. It helped create the genre later called blackgaze, which influenced bands like Deafheaven."
  },
  {
    "id": "linkin-park-minutes-to-midnight",
    "title": "Minutes to Midnight",
    "artist": "Linkin Park",
    "releaseDate": "2007-05-14",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After two huge nu-metal albums, Linkin Park spent over a year working with producer Rick Rubin and threw away much of the material they wrote. Minutes to Midnight moves toward alternative rock and ballads, with songs about war and politics. \"What I've Done\" appeared in the first Transformers film, and \"Shadow of the Day\" showed their gentler side."
  },
  {
    "id": "bullet-for-my-valentine-the-poison",
    "title": "The Poison",
    "artist": "Bullet for My Valentine",
    "releaseDate": "2005-10-03",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bullet for My Valentine were a Welsh band from Bridgend who mixed metalcore with classic heavy metal guitar solos. The Poison, their debut, includes \"Tears Don't Fall\" and \"All These Things I Hate.\" They became one of the leading bands of the 2000s metalcore wave."
  },
  {
    "id": "gojira-from-mars-to-sirius",
    "title": "From Mars to Sirius",
    "artist": "Gojira",
    "releaseDate": "2005-09-27",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Gojira are a French band led by brothers Joe and Mario Duplantier, who grew up on the Atlantic coast. From Mars to Sirius is a concept album about bringing life back to a dying planet, with whales as a central symbol. Its crushing riffs and environmental themes made them heroes in metal. In 2024 they played at the opening ceremony of the Paris Olympics."
  },
  {
    "id": "avenged-sevenfold-city-of-evil",
    "title": "City of Evil",
    "artist": "Avenged Sevenfold",
    "releaseDate": "2005-06-06",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Avenged Sevenfold came from Huntington Beach, California, and began as a metalcore band. For City of Evil, singer M. Shadows took vocal lessons and dropped his screaming for full singing, while guitarist Synyster Gates played elaborate, classic heavy metal solos. \"Bat Country,\" whose title comes from Fear and Loathing in Las Vegas, became their breakthrough hit."
  },
  {
    "id": "system-of-a-down-mezmerize",
    "title": "Mezmerize",
    "artist": "System of a Down",
    "releaseDate": "2005-05-17",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "System of a Down were Armenian American musicians from Los Angeles, and they often wrote about the Armenian genocide and US politics. Mezmerize, the first half of a double album completed by Hypnotize, includes \"B.Y.O.B.,\" an anti-war song, which won a Grammy. Both halves debuted at number one the same year."
  },
  {
    "id": "boris-pink",
    "title": "Pink",
    "artist": "Boris",
    "releaseDate": "2005",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Boris are a Japanese trio from Tokyo who mix heavy drone, stoner rock and punk. Pink, their best-known album, combines fuzzy rock songs with towering walls of guitar noise. Its release in the US on Southern Lord made them cult heroes abroad, and they later collaborated with Sunn O)))."
  },
  {
    "id": "isis-panopticon",
    "title": "Panopticon",
    "artist": "Isis",
    "releaseDate": "2004-10-19",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Isis were a Boston band, later based in Los Angeles, led by Aaron Turner, who also ran the label Hydra Head. Panopticon is named after a prison design by philosopher Jeremy Bentham, where prisoners can always be watched, and it is about government surveillance. Its long songs move between quiet, shimmering guitars and heavy crescendos."
  },
  {
    "id": "mastodon-leviathan",
    "title": "Leviathan",
    "artist": "Mastodon",
    "releaseDate": "2004-08-31",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Mastodon formed in Atlanta, and their second album is a concept album based on Herman Melville's novel Moby-Dick, which singer and bassist Troy Sanders and guitarist Brent Hinds connected to their own struggles. \"Blood and Thunder,\" with a guest appearance by Neurosis's Scott Kelly, became an anthem. The album helped make progressive sludge metal popular."
  },
  {
    "id": "lamb-of-god-ashes-of-the-wake",
    "title": "Ashes of the Wake",
    "artist": "Lamb of God",
    "releaseDate": "2004-08-31",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Lamb of God were from Richmond, Virginia, and played aggressive groove metal. Ashes of the Wake was their first album on a major label and includes lyrics criticizing the Iraq War. Its title track features guest guitarists Alex Skolnick of Testament and Chris Poland of Megadeth."
  },
  {
    "id": "nightwish-once",
    "title": "Once",
    "artist": "Nightwish",
    "releaseDate": "2004-06-07",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Nightwish were a Finnish band led by keyboardist Tuomas Holopainen, mixing heavy metal with orchestra, choirs and the operatic voice of Tarja Turunen. Once was recorded with the London Session Orchestra and includes \"Nemo,\" their biggest hit. Turunen was fired from the band by letter after the tour."
  },
  {
    "id": "slipknot-vol-3-the-subliminal-verses",
    "title": "Vol. 3: (The Subliminal Verses)",
    "artist": "Slipknot",
    "releaseDate": "2004-05-25",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Slipknot are a nine-member band from Des Moines, Iowa, who perform in masks and matching jumpsuits. For their third album, they worked with producer Rick Rubin in a Los Angeles mansion once linked to Harry Houdini, which the band said was haunted. The album added melody and acoustic moments, and \"Before I Forget\" won a Grammy."
  },
  {
    "id": "killswitch-engage-the-end-of-heartache",
    "title": "The End of Heartache",
    "artist": "Killswitch Engage",
    "releaseDate": "2004-05-11",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Killswitch Engage were from Massachusetts and helped define metalcore, mixing screamed and clean vocals. The End of Heartache was the first album with singer Howard Jones, and its title track appeared in the film Resident Evil: Apocalypse and was nominated for a Grammy."
  },
  {
    "id": "linkin-park-meteora",
    "title": "Meteora",
    "artist": "Linkin Park",
    "releaseDate": "2003-03-25",
    "genre": "Metal",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Linkin Park named their second album after Meteora, a group of Greek monasteries built on top of towering rock pillars. Much of it was written on the road, some of it on the tour bus. \"Numb,\" about feeling pressure to live up to someone else's expectations, became one of the band's most loved songs. Later, \"Numb/Encore,\" a mash-up with Jay-Z, won a Grammy."
  },
  {
    "id": "evanescence-fallen",
    "title": "Fallen",
    "artist": "Evanescence",
    "releaseDate": "2003-03-04",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Amy Lee and Ben Moody met as teenagers at a youth camp in Little Rock, Arkansas, when Moody heard her playing Meat Loaf on the piano. Their label insisted on adding a male rap vocal to \"Bring Me to Life,\" sung by Paul McCoy of 12 Stones. Moody quit in the middle of the tour that followed. Fallen's gothic mix of piano, strings and heavy guitars sold millions, and the band won the Grammy for Best New Artist."
  },
  {
    "id": "sleep-dopesmoker",
    "title": "Dopesmoker",
    "artist": "Sleep",
    "releaseDate": "2003",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Sleep were a doom metal trio from San Jose who signed to a major label and recorded a single hour-long song about marijuana smokers on a pilgrimage. The label refused to release it, and the band broke up. The full recording was finally released in 2003 as Dopesmoker, and it became a doom metal monument."
  },
  {
    "id": "agalloch-the-mantle",
    "title": "The Mantle",
    "artist": "Agalloch",
    "releaseDate": "2002-08-13",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Agalloch were a band from Portland, Oregon, who mixed black metal with acoustic folk guitar, post-rock and the atmosphere of the Pacific Northwest forests. The Mantle is a long, melancholy album about nature, solitude and death. It became one of the most influential records in atmospheric metal."
  },
  {
    "id": "meshuggah-nothing",
    "title": "Nothing",
    "artist": "Meshuggah",
    "releaseDate": "2002-08-06",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Meshuggah came from Umeå, Sweden, and built their music on complex, interlocking polyrhythms that seem to fight against the steady pulse of the drums. Nothing slowed down their tempos for heavier, more hypnotic grooves, and the band later re-recorded its guitars on eight-string instruments. Their sound inspired a whole subgenre called djent."
  },
  {
    "id": "system-of-a-down-toxicity",
    "title": "Toxicity",
    "artist": "System of a Down",
    "releaseDate": "2001-09-04",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "System of a Down were four Armenian-American musicians from Los Angeles, and they often used their music to demand recognition of the Armenian genocide. Toxicity mixes thrash, Armenian folk melodies and absurd humor. It debuted at number one in the US on the week of the September 11 attacks, after which \"Chop Suey!,\" with its lyrics about death and suicide, was pulled from many radio stations."
  },
  {
    "id": "converge-jane-doe",
    "title": "Jane Doe",
    "artist": "Converge",
    "releaseDate": "2001-09-04",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Converge came from the Boston area, and Jane Doe is a chaotic, emotional album about the end of singer Jacob Bannon's relationship. It mixes hardcore punk and metal with sudden time changes and harsh screaming. Bannon, a graphic artist, designed the famous cover of a pale woman's face. It became a landmark of metalcore."
  },
  {
    "id": "slipknot-iowa",
    "title": "Iowa",
    "artist": "Slipknot",
    "releaseDate": "2001-08-28",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Iowa, named after Slipknot's home state, is one of the heaviest albums ever to reach the top three in the US. The band said they were in a dark place during recording, with drug problems and internal conflicts. Singer Corey Taylor has said he was suicidal at the time. Songs like \"People = Shit\" and \"Left Behind\" captured that anger."
  },
  {
    "id": "tool-lateralus",
    "title": "Lateralus",
    "artist": "Tool",
    "releaseDate": "2001-05-15",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tool are known for complex time signatures and mystical themes. In the title track of Lateralus, the syllables of Maynard James Keenan's vocals follow the Fibonacci sequence, a number pattern found in nature. The album's art, with layers of transparent anatomical images, was made by artist Alex Grey. For years Tool refused to put their music on streaming services, finally relenting in 2019."
  },
  {
    "id": "rammstein-mutter",
    "title": "Mutter",
    "artist": "Rammstein",
    "releaseDate": "2001-04-02",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Rammstein formed in Berlin after the fall of the Berlin Wall, and several members grew up in East Germany. They sing in German and are famous for shows full of fire and pyrotechnics. Mutter, meaning \"mother,\" has a cover photo of a preserved fetus, and \"Sonne\" was first written as entrance music for boxer Vitali Klitschko. \"Feuer frei!\" appeared in the film xXx."
  },
  {
    "id": "opeth-blackwater-park",
    "title": "Blackwater Park",
    "artist": "Opeth",
    "releaseDate": "2001-02-27",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Opeth are a Swedish band led by Mikael Åkerfeldt, who blends death metal growls with clean singing, acoustic guitars and progressive rock. Blackwater Park was produced by Steven Wilson of Porcupine Tree, who brought layered textures and a cleaner sound. The title comes from a little-known 1970s German rock band. It became the album that introduced Opeth to a wider audience."
  },
  {
    "id": "linkin-park-hybrid-theory",
    "title": "Hybrid Theory",
    "artist": "Linkin Park",
    "releaseDate": "2000-10-24",
    "genre": "Metal",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Linkin Park mixed metal guitars, hip-hop beats and turntables with the screams of Chester Bennington and the raps of Mike Shinoda. Bennington drew on his childhood trauma and struggles with addiction, giving songs like \"Crawling\" and \"In the End\" raw emotion that resonated with millions of teenagers. Hybrid Theory became the best-selling debut album of the 21st century. Bennington died in 2017."
  },
  {
    "id": "limp-bizkit-chocolate-starfish-and-the-hot-dog-flavored-water",
    "title": "Chocolate Starfish and the Hot Dog Flavored Water",
    "artist": "Limp Bizkit",
    "releaseDate": "2000-10-17",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Limp Bizkit formed in Jacksonville, Florida, led by Fred Durst, who was also an executive at their label. The album's strange title was a joke about Durst being called an \"asshole\" and strange flavored bottled waters. It sold over a million copies in its first week, a record for a rock album at the time, with hits like \"Rollin'\" and \"My Way.\""
  },
  {
    "id": "electric-wizard-dopethrone",
    "title": "Dopethrone",
    "artist": "Electric Wizard",
    "releaseDate": "2000-09-25",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Electric Wizard came from Dorset, England, and played extremely slow, heavy doom metal inspired by horror films and 1970s occult culture. Dopethrone was recorded while the band was struggling with poverty and drug use, and its murky, distorted sound is part of its power. It became a cult classic of stoner doom."
  },
  {
    "id": "cave-in-jupiter",
    "title": "Jupiter",
    "artist": "Cave In",
    "releaseDate": "2000-08-08",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Cave In were a band from Methuen, Massachusetts, who started out playing chaotic metalcore. On Jupiter, singer Stephen Brodsky replaced his screams with melodic singing, and the band moved toward spacey alternative rock. The change surprised fans but made Jupiter a cult classic. Bassist Caleb Scofield died in a car accident in 2018."
  },
  {
    "id": "deftones-white-pony",
    "title": "White Pony",
    "artist": "Deftones",
    "releaseDate": "2000-06-20",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Deftones came from Sacramento and were grouped with nu metal, but White Pony showed how far beyond it they could go, adding shoegaze, trip-hop and new wave textures. Chino Moreno's lyrics are dreamlike and cryptic. \"Change (In the House of Flies)\" became their biggest hit, and \"Elite\" won a Grammy. Its influence on heavy music grew for decades."
  },
  {
    "id": "papa-roach-infest",
    "title": "Infest",
    "artist": "Papa Roach",
    "releaseDate": "2000-04-25",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Papa Roach formed in Vacaville, California, and named themselves after singer Jacoby Shaddix's grandfather, Howard Roatch. Infest mixes rap verses with heavy guitar riffs. \"Last Resort,\" inspired by a friend's suicide attempt, became one of the defining songs of nu metal and remains widely streamed."
  },
  {
    "id": "disturbed-the-sickness",
    "title": "The Sickness",
    "artist": "Disturbed",
    "releaseDate": "2000-03-07",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Disturbed came from Chicago, and singer David Draiman had studied to be a rabbi before turning to metal. The Sickness mixes nu metal grooves with Draiman's distinctive staccato vocals. \"Down with the Sickness,\" with its famous \"ooh-wah-ah-ah-ah\" cry, became an enduring metal anthem."
  },
  {
    "id": "botch-we-are-the-romans",
    "title": "We Are the Romans",
    "artist": "Botch",
    "releaseDate": "1999-11-09",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Botch were a band from Tacoma, Washington, who mixed hardcore punk with complex metal rhythms and dissonant guitars. We Are the Romans, their second and final album, is full of jagged time signatures and lyrics by singer Dave Verellen. They broke up in 2002, but the album became one of the most influential records in the style called mathcore."
  },
  {
    "id": "the-dillinger-escape-plan-calculating-infinity",
    "title": "Calculating Infinity",
    "artist": "The Dillinger Escape Plan",
    "releaseDate": "1999-09-28",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "The Dillinger Escape Plan were a band from New Jersey who mixed hardcore punk with jazz fusion and very complicated time signatures. Calculating Infinity is chaotic and technically dazzling. Their wild live shows, including members breathing fire, became legendary. They helped define mathcore."
  },
  {
    "id": "slipknot-slipknot",
    "title": "Slipknot",
    "artist": "Slipknot",
    "releaseDate": "1999-06-29",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Slipknot were nine musicians from Des Moines, Iowa, who wore horror masks and matching jumpsuits with numbers instead of names. They said the masks were about making the music more important than the faces. Their self-titled debut, produced by Ross Robinson, is chaotic and furious, with songs like \"Wait and Bleed\" and \"Spit It Out.\" Its success turned the band into a global phenomenon."
  },
  {
    "id": "korn-follow-the-leader",
    "title": "Follow the Leader",
    "artist": "Korn",
    "releaseDate": "1998-08-18",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Korn came from Bakersfield, California, and singer Jonathan Davis wrote raw songs about childhood abuse and bullying. Follow the Leader was the album that made them stars, with \"Freak on a Leash,\" whose animated video won a Grammy. The CD starts with 12 short silent tracks, so the music begins on track 13. It helped turn nu metal into a mainstream sensation."
  },
  {
    "id": "system-of-a-down-system-of-a-down",
    "title": "System of a Down",
    "artist": "System of a Down",
    "releaseDate": "1998-06-30",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "System of a Down's debut was produced by Rick Rubin and introduced their mix of aggressive metal, Armenian folk melodies and absurd humor. Singer Serj Tankian's voice swung from operatic to manic. \"Sugar\" and \"Spiders\" made the band known, and they opened for Slayer and Metallica."
  },
  {
    "id": "gorguts-obscura",
    "title": "Obscura",
    "artist": "Gorguts",
    "releaseDate": "1998-06-23",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Gorguts were a death metal band from Quebec led by Luc Lemay. They wrote Obscura years before it came out, but labels found its dissonant, chaotic music too strange. When it finally appeared, many fans hated it, but it later became a model for avant-garde death metal. Drummer Steve MacDonald died in 2002, and the band broke up for years."
  },
  {
    "id": "deftones-around-the-fur",
    "title": "Around the Fur",
    "artist": "Deftones",
    "releaseDate": "1997-10-28",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Deftones formed in Sacramento, California, when the members were teenagers. Around the Fur mixes crushing guitar riffs with dreamy, whispered singing from Chino Moreno, who loved the Smiths and the Cure as much as metal. \"My Own Summer (Shove It)\" and \"Be Quiet and Drive (Far Away)\" set them apart from other nu metal bands."
  },
  {
    "id": "rammstein-sehnsucht",
    "title": "Sehnsucht",
    "artist": "Rammstein",
    "releaseDate": "1997-08-22",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Rammstein's second album, Sehnsucht, meaning \"longing,\" made them known outside Germany. Director David Lynch used two of their songs in his film Lost Highway. \"Du hast\" plays with the German words for \"you have\" and \"you hate,\" building to a wedding vow refused. Its booming, industrial sound became known as Neue Deutsche Härte."
  },
  {
    "id": "type-o-negative-october-rust",
    "title": "October Rust",
    "artist": "Type O Negative",
    "releaseDate": "1996-08-20",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Type O Negative were a Brooklyn band led by Peter Steele, a towering bassist with a deep voice who also worked for the New York City parks department. October Rust mixes gothic rock with doom metal and dark humor, including a cover of Neil Young's \"Cinnamon Girl.\" Steele died in 2010."
  },
  {
    "id": "neurosis-through-silver-in-blood",
    "title": "Through Silver in Blood",
    "artist": "Neurosis",
    "releaseDate": "1996-04-02",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Neurosis began as a hardcore punk band in Oakland, California, in the 1980s. Over time they slowed down and grew heavier, adding tribal drums, samples and keyboards. Through Silver in Blood is a punishing, apocalyptic album that helped invent the style later called post-metal. Their concerts were accompanied by disturbing films projected behind the band."
  },
  {
    "id": "sepultura-roots",
    "title": "Roots",
    "artist": "Sepultura",
    "releaseDate": "1996-02-20",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sepultura were a thrash band from Belo Horizonte, Brazil, and on Roots they explored their country's Indigenous and Afro-Brazilian heritage. The band traveled to Mato Grosso to record with the Xavante people, and used Brazilian percussion throughout. Producer Ross Robinson gave it a down-tuned groove. Singer Max Cavalera left the band soon after."
  },
  {
    "id": "tool-nima",
    "title": "Ænima",
    "artist": "Tool",
    "releaseDate": "1996",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ænima is dedicated to comedian Bill Hicks, whom the band admired and who died of cancer in 1994. The title is a pun combining Carl Jung's idea of the anima with an enema. The title track imagines Los Angeles being washed into the ocean in a disaster. The album won the band a Grammy for Best Metal Performance for \"Ænema.\""
  },
  {
    "id": "at-the-gates-slaughter-of-the-soul",
    "title": "Slaughter of the Soul",
    "artist": "At the Gates",
    "releaseDate": "1995-11-14",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "At the Gates were from Gothenburg, Sweden, and Slaughter of the Soul helped define the \"Gothenburg sound\" of melodic death metal, combining fast, catchy guitar harmonies with harsh vocals. The band broke up soon after, but the album became a blueprint for metalcore bands in the US."
  },
  {
    "id": "death-symbolic",
    "title": "Symbolic",
    "artist": "Death",
    "releaseDate": "1995-03-21",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Death were led by Chuck Schuldiner from Florida, often called the father of death metal. Over the years he steered the band toward more melodic, technical and philosophical music. Symbolic, with lyrics about memory and humanity, is regarded as one of his finest works. Schuldiner died of brain cancer in 2001 at age 34."
  },
  {
    "id": "ulver-bergtatt",
    "title": "Bergtatt",
    "artist": "Ulver",
    "releaseDate": "1995",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Ulver formed in Oslo around singer Kristoffer Rygg. Their debut, Bergtatt, which means \"taken into the mountain,\" tells a Norwegian folk tale about a girl lured into the forest by mysterious spirits. It blends black metal with acoustic folk passages and choral singing. Ulver later abandoned metal for electronic music and experimental styles."
  },
  {
    "id": "korn-korn",
    "title": "Korn",
    "artist": "Korn",
    "releaseDate": "1994-10-11",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Korn came from Bakersfield, California, and helped invent nu metal with seven-string guitars tuned very low and hip-hop rhythms. Singer Jonathan Davis had worked at a coroner's office, and the album deals with bullying and childhood abuse. The final track, \"Daddy,\" ends with Davis breaking down in tears, and he has rarely performed it."
  },
  {
    "id": "kyuss-welcome-to-sky-valley",
    "title": "Welcome to Sky Valley",
    "artist": "Kyuss",
    "releaseDate": "1994-06-28",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Kyuss were from Palm Desert, California, where they played \"generator parties\" in the desert, powering their amps with gasoline generators. Welcome to Sky Valley is heavy, fuzzy and psychedelic, and helped define stoner rock. Guitarist Josh Homme later formed Queens of the Stone Age."
  },
  {
    "id": "mayhem-de-mysteriis-dom-sathanas",
    "title": "De Mysteriis Dom Sathanas",
    "artist": "Mayhem",
    "releaseDate": "1994-05-24",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mayhem were at the center of Norway's early black metal scene, which was linked to church burnings and violence. Their singer Dead died by suicide in 1991, and in 1993 guitarist Euronymous was murdered by Varg Vikernes, who plays bass on this album. Euronymous's family asked that Vikernes's parts be removed, but they stayed. It is considered a defining black metal record."
  },
  {
    "id": "pantera-far-beyond-driven",
    "title": "Far Beyond Driven",
    "artist": "Pantera",
    "releaseDate": "1994-03-22",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Pantera were a Texas band who began as a glam metal group before reinventing themselves with a heavier groove metal sound. Far Beyond Driven, one of the heaviest albums ever to debut at number one in the US, includes a cover of Black Sabbath's \"Planet Caravan.\" Guitarist Dimebag Darrell was shot and killed on stage in 2004."
  },
  {
    "id": "emperor-in-the-nightside-eclipse",
    "title": "In the Nightside Eclipse",
    "artist": "Emperor",
    "releaseDate": "1994-02-21",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Emperor were teenagers from Norway when they recorded In the Nightside Eclipse, adding grand keyboard layers to black metal. Around the time of its release, drummer Faust was convicted of murder and guitarist Samoth of burning a church, part of the crimes connected to the Norwegian black metal scene. The album is considered a landmark of symphonic black metal."
  },
  {
    "id": "darkthrone-transilvanian-hunger",
    "title": "Transilvanian Hunger",
    "artist": "Darkthrone",
    "releaseDate": "1994-02-17",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Darkthrone were part of the early 1990s Norwegian black metal scene. By Transilvanian Hunger, the band had shrunk to a duo, and drummer Fenriz played all the instruments. Its hypnotic, deliberately raw sound, recorded on a home four-track, became a model for black metal. The album's original sleeve carried an anti-Semitic phrase that the band later apologized for."
  },
  {
    "id": "sepultura-chaos-a-d",
    "title": "Chaos A.D.",
    "artist": "Sepultura",
    "releaseDate": "1993-10-19",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Sepultura were a Brazilian band from Belo Horizonte, led by brothers Max and Igor Cavalera. Chaos A.D. slowed down their thrash metal and added tribal drums and political lyrics about Brazilian prisons and social injustice, including a massacre at Carandiru prison. It paved the way for their landmark album Roots."
  },
  {
    "id": "carcass-heartwork",
    "title": "Heartwork",
    "artist": "Carcass",
    "releaseDate": "1993-10-18",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Carcass were from Liverpool and started out as a gory grindcore band, with lyrics full of medical terms. On Heartwork, they moved toward melodic death metal, with catchy riffs and guitar solos. Its cover features a sculpture by H.R. Giger. It influenced the melodic death metal of Sweden."
  },
  {
    "id": "melvins-houdini",
    "title": "Houdini",
    "artist": "Melvins",
    "releaseDate": "1993-09-21",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Melvins were a band from Montesano, Washington, led by Buzz Osborne, who introduced Kurt Cobain to punk rock. Their slow, sludgy sound influenced grunge. Houdini, their first album for a major label, was partly produced by Cobain. They have remained cult favorites, releasing dozens of albums."
  },
  {
    "id": "cynic-focus",
    "title": "Focus",
    "artist": "Cynic",
    "releaseDate": "1993-09-14",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Cynic were a band from Miami who mixed death metal with jazz fusion and robotic, vocoder-treated vocals. Focus was so ahead of its time that many metal fans did not know what to make of it. The band broke up soon after. Two members later came out as gay, rare in metal at the time."
  },
  {
    "id": "rage-against-the-machine-rage-against-the-machine",
    "title": "Rage Against the Machine",
    "artist": "Rage Against the Machine",
    "releaseDate": "1992-11-03",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Rage Against the Machine fused metal riffs with hip-hop and radical politics. Its cover is a photo of Vietnamese monk Thích Quảng Đức burning himself to death in 1963 to protest the persecution of Buddhists. Guitarist Tom Morello created DJ-like sounds with his guitar. In 2009 a fan campaign made \"Killing in the Name\" the UK's Christmas number one."
  },
  {
    "id": "cannibal-corpse-tomb-of-the-mutilated",
    "title": "Tomb of the Mutilated",
    "artist": "Cannibal Corpse",
    "releaseDate": "1992-09-22",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Cannibal Corpse were a death metal band from Buffalo, New York, known for gory lyrics and graphic covers. Tomb of the Mutilated was banned in several countries. The band appeared in the film Ace Ventura: Pet Detective, after Jim Carrey, a fan, requested them. They became the best-selling death metal band ever."
  },
  {
    "id": "megadeth-countdown-to-extinction",
    "title": "Countdown to Extinction",
    "artist": "Megadeth",
    "releaseDate": "1992-07-14",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Countdown to Extinction was Megadeth's most commercial album, with shorter, catchier songs and polished production. Its title track, about the hunting of endangered animals, won an award from the Humane Society. \"Symphony of Destruction\" became a hit. It reached number two in the US."
  },
  {
    "id": "dream-theater-images-and-words",
    "title": "Images and Words",
    "artist": "Dream Theater",
    "releaseDate": "1992-07-07",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Dream Theater were formed by students at Berklee College of Music, including guitarist John Petrucci and drummer Mike Portnoy. Images and Words was their first album with singer James LaBrie, and \"Pull Me Under\" became an unlikely MTV hit. Its complex, technical songs made them leaders of progressive metal."
  },
  {
    "id": "iron-maiden-fear-of-the-dark",
    "title": "Fear of the Dark",
    "artist": "Iron Maiden",
    "releaseDate": "1992-05-11",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Fear of the Dark was Iron Maiden's ninth album and the last with singer Bruce Dickinson before he left to pursue a solo career; he returned in 1999. It was also the first Maiden album cover not painted by Derek Riggs. The title track, about a fear of darkness, became one of their biggest live songs, with crowds singing along to the guitar melody."
  },
  {
    "id": "pantera-vulgar-display-of-power",
    "title": "Vulgar Display of Power",
    "artist": "Pantera",
    "releaseDate": "1992-02-25",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Pantera started as a glam metal band in Texas before reinventing themselves with a harder, groove-based sound. Vulgar Display of Power features the crushing riffs of guitarist Dimebag Darrell and the shouts of Phil Anselmo, on songs like \"Walk\" and \"Mouth for War\". The cover shows a man being punched in the face. Dimebag was shot and killed on stage in 2004."
  },
  {
    "id": "ozzy-osbourne-no-more-tears",
    "title": "No More Tears",
    "artist": "Ozzy Osbourne",
    "releaseDate": "1991-09-17",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "No More Tears was made after Ozzy Osbourne got sober. Guitarist Zakk Wylde wrote much of the music, and Lemmy of Motörhead co-wrote several songs, including \"Mama, I'm Coming Home,\" a ballad to Ozzy's wife Sharon. The title track, with its long instrumental section, became one of Ozzy's best-known songs."
  },
  {
    "id": "metallica-metallica",
    "title": "Metallica",
    "artist": "Metallica",
    "releaseDate": "1991-08-12",
    "genre": "Metal",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "For their fifth album, known as the Black Album for its all-black cover, Metallica hired producer Bob Rock and slowed down to make heavier, groovier songs with room to breathe. The long, tense sessions coincided with divorces for several members. Longtime fans accused them of selling out, but \"Enter Sandman,\" \"The Unforgiven\" and \"Nothing Else Matters\" turned Metallica into one of the biggest bands on Earth."
  },
  {
    "id": "slayer-seasons-in-the-abyss",
    "title": "Seasons in the Abyss",
    "artist": "Slayer",
    "releaseDate": "1990-10-09",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Seasons in the Abyss combined the speed of Slayer's Reign in Blood with the slower, heavier style of South of Heaven. It includes \"Dead Skin Mask,\" about serial killer Ed Gein, and \"War Ensemble.\" The title track's video was filmed at the pyramids in Egypt."
  },
  {
    "id": "megadeth-rust-in-peace",
    "title": "Rust in Peace",
    "artist": "Megadeth",
    "releaseDate": "1990-09-24",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Dave Mustaine formed Megadeth after being fired from Metallica in 1983. After years of addiction and lineup changes, he got sober and recruited guitar virtuoso Marty Friedman. Rust in Peace is a technical thrash album about war and politics. \"Holy Wars... The Punishment Due\" was inspired by the conflict in Northern Ireland, and \"Hangar 18\" is about secret alien bodies."
  },
  {
    "id": "judas-priest-painkiller",
    "title": "Painkiller",
    "artist": "Judas Priest",
    "releaseDate": "1990-09-17",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Painkiller was Judas Priest's fastest, heaviest album, recorded with new drummer Scott Travis. During the same period, the band went on trial in Reno, Nevada, accused of hiding subliminal messages in an earlier album that supposedly led two young men to shoot themselves. The case was dismissed. Singer Rob Halford left the band soon after the Painkiller tour."
  },
  {
    "id": "pantera-cowboys-from-hell",
    "title": "Cowboys from Hell",
    "artist": "Pantera",
    "releaseDate": "1990-07-24",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Cowboys from Hell was the album where Pantera dropped their glam rock past and found their tough, groove-based sound. Dimebag Darrell's sharp, twisting riffs and Phil Anselmo's growl made songs like the title track and \"Cemetery Gates\" metal classics. It led directly to their breakthrough with Vulgar Display of Power."
  },
  {
    "id": "godflesh-streetcleaner",
    "title": "Streetcleaner",
    "artist": "Godflesh",
    "releaseDate": "1989-11-13",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Godflesh were Justin Broadrick, a former member of Napalm Death, and bassist G.C. Green, from Birmingham, England. They used a drum machine instead of a drummer, creating cold, mechanical, crushing music. Streetcleaner is a bleak album that helped invent industrial metal and influenced bands like Korn and Fear Factory."
  },
  {
    "id": "motley-crue-dr-feelgood",
    "title": "Dr. Feelgood",
    "artist": "Mötley Crüe",
    "releaseDate": "1989-09-01",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mötley Crüe were a Los Angeles band famous for wild excess. Bassist Nikki Sixx nearly died of a heroin overdose in 1987, and the band got sober before recording Dr. Feelgood with producer Bob Rock. It became their only US number one album, with hits like \"Kickstart My Heart,\" inspired by Sixx's overdose."
  },
  {
    "id": "morbid-angel-altars-of-madness",
    "title": "Altars of Madness",
    "artist": "Morbid Angel",
    "releaseDate": "1989-05-12",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Morbid Angel were a death metal band from Tampa, Florida, which became a center of the genre. Altars of Madness, their debut, combined blistering speed with complex guitar work by Trey Azagthoth. It is considered one of the most influential death metal albums ever made."
  },
  {
    "id": "bathory-blood-fire-death",
    "title": "Blood Fire Death",
    "artist": "Bathory",
    "releaseDate": "1988-10-08",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Bathory was the project of a Swedish musician known as Quorthon, who never revealed much about himself. Blood Fire Death moved away from raw black metal toward epic songs about Norse mythology and Vikings, helping create Viking metal. The cover uses a painting of the god Thor's wild hunt by Norwegian artist Peter Nicolai Arbo."
  },
  {
    "id": "metallica-and-justice-for-all",
    "title": "...And Justice for All",
    "artist": "Metallica",
    "releaseDate": "1988-08-25",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "...And Justice for All was Metallica's first album after bassist Cliff Burton's death, with new bassist Jason Newsted, whose bass is famously almost inaudible in the mix. The songs attack corruption, censorship and war. \"One,\" inspired by Dalton Trumbo's novel Johnny Got His Gun about a badly wounded soldier, was Metallica's first music video and won a Grammy."
  },
  {
    "id": "voivod-dimension-hatross",
    "title": "Dimension Hatröss",
    "artist": "Voivod",
    "releaseDate": "1988-06-13",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Voivod were a band from Jonquière, Quebec, who mixed thrash metal with progressive rock and science fiction. Dimension Hatröss is a concept album about a scientist who creates a universe in his lab. Drummer Away drew the band's artwork. Guitarist Piggy's unusual chords inspired many experimental metal musicians."
  },
  {
    "id": "napalm-death-scum",
    "title": "Scum",
    "artist": "Napalm Death",
    "releaseDate": "1987-07-01",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Napalm Death formed in Birmingham, England, and invented grindcore, an extreme mix of hardcore punk and metal with very short songs and blast beats. Scum includes \"You Suffer,\" which lasts about one second and is listed by Guinness as the shortest song ever recorded. Its lyrics attacked capitalism and racism."
  },
  {
    "id": "king-diamond-abigail",
    "title": "Abigail",
    "artist": "King Diamond",
    "releaseDate": "1987-06-23",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "After Mercyful Fate split, King Diamond started his own band. Abigail is a horror concept album set in 1845, about a couple who move into a mansion and are haunted by the ghost of a stillborn child. Its theatrical storytelling and falsetto vocals made it a landmark of horror metal."
  },
  {
    "id": "anthrax-among-the-living",
    "title": "Among the Living",
    "artist": "Anthrax",
    "releaseDate": "1987-03-22",
    "genre": "Metal",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Anthrax were a New York thrash band who loved comic books and Stephen King. Among the Living takes its title track from King's novel The Stand, and \"I Am the Law\" is about comic-book hero Judge Dredd. \"Indians\" addresses the mistreatment of Native Americans. Their skate-punk style set them apart from the darker thrash bands of the era."
  },
  {
    "id": "slayer-reign-in-blood",
    "title": "Reign in Blood",
    "artist": "Slayer",
    "releaseDate": "1986-10-07",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Slayer signed with Rick Rubin's Def Jam label, home to rappers like the Beastie Boys, and Rubin gave the thrash band a clean, punishing sound. Reign in Blood blasts through ten songs in under 29 minutes. Its opener, \"Angel of Death,\" describes the crimes of Nazi doctor Josef Mengele, which led to accusations of Nazi sympathy that the band denied. Columbia refused to distribute it."
  },
  {
    "id": "megadeth-peace-sells-but-who-s-buying",
    "title": "Peace Sells... but Who's Buying?",
    "artist": "Megadeth",
    "releaseDate": "1986-09-19",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Dave Mustaine formed Megadeth after being fired from Metallica in 1983, determined to play faster and heavier. Peace Sells... but Who's Buying? mixes thrash metal with political lyrics. The title track's bass line was used as the theme of MTV News. The cover shows the band's skeletal mascot, Vic Rattlehead, in front of the United Nations building."
  },
  {
    "id": "candlemass-epicus-doomicus-metallicus",
    "title": "Epicus Doomicus Metallicus",
    "artist": "Candlemass",
    "releaseDate": "1986-06-10",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Candlemass were a Swedish band led by bassist and songwriter Leif Edling, who loved Black Sabbath's slowest, heaviest songs. Their debut album, sung by Johan Längquist, combines crushing slow riffs with operatic vocals. Its title gave a name to the style called epic doom metal, and \"Solitude\" became a classic of the genre."
  },
  {
    "id": "metallica-master-of-puppets",
    "title": "Master of Puppets",
    "artist": "Metallica",
    "releaseDate": "1986-03-03",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Metallica's third album is about control: by drugs in the title track, by war, by religion and by the people in power. It was recorded in Copenhagen, Denmark, with producer Flemming Rasmussen. Six months after its release, bassist Cliff Burton was killed when the band's tour bus crashed in Sweden. In 2022, \"Master of Puppets\" was featured in Stranger Things, and a new generation discovered it."
  },
  {
    "id": "saint-vitus-born-too-late",
    "title": "Born Too Late",
    "artist": "Saint Vitus",
    "releaseDate": "1986",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Saint Vitus were a doom metal band from Los Angeles who played slow, Black Sabbath-style riffs at a time when metal was getting faster. Born Too Late was their first album with singer Scott \"Wino\" Weinrich, and its title track became an anthem for outsiders who felt they belonged to another era."
  },
  {
    "id": "celtic-frost-to-mega-therion",
    "title": "To Mega Therion",
    "artist": "Celtic Frost",
    "releaseDate": "1985-10-27",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Celtic Frost were a Swiss band led by Tom G. Warrior, who had previously played in the crude band Hellhammer. To Mega Therion features a cover by Swiss artist H.R. Giger, who designed the creature in the film Alien, and adds French horn and timpani to dark, heavy metal. It influenced death metal and black metal."
  },
  {
    "id": "pentagram-relentless",
    "title": "Relentless",
    "artist": "Pentagram",
    "releaseDate": "1985",
    "genre": "Metal",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Pentagram were formed in Virginia in 1971 by singer Bobby Liebling and were among the first American doom metal bands, but they struggled for years without releasing an album. Relentless, their first, finally came out in 1985. Liebling's long battle with addiction was shown in the documentary Last Days Here."
  },
  {
    "id": "iron-maiden-powerslave",
    "title": "Powerslave",
    "artist": "Iron Maiden",
    "releaseDate": "1984-09-03",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Powerslave is wrapped in ancient Egyptian imagery, with a pharaoh's tomb on its cover, and the title track imagines a dying god-king. It ends with \"Rime of the Ancient Mariner,\" a nearly 14-minute retelling of Samuel Taylor Coleridge's poem. \"Aces High\" describes a World War II pilot in the Battle of Britain. The tour that followed lasted almost a year."
  },
  {
    "id": "metallica-ride-the-lightning",
    "title": "Ride the Lightning",
    "artist": "Metallica",
    "releaseDate": "1984-07-27",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ride the Lightning was recorded in Copenhagen when Metallica were young and broke. They expanded their thrash sound with acoustic guitars and longer songs. \"Fade to Black\" was written after their gear was stolen and is one of the first metal ballads about suicide. \"For Whom the Bell Tolls\" takes its title from Ernest Hemingway's novel about the Spanish Civil War."
  },
  {
    "id": "mercyful-fate-melissa",
    "title": "Melissa",
    "artist": "Mercyful Fate",
    "releaseDate": "1983-10-30",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mercyful Fate were a Danish band led by King Diamond, who wore black and white face paint and sang in a dramatic falsetto. Melissa, their debut album, is full of occult themes and complex twin-guitar riffs. Metallica later recorded a medley of their songs, and the band influenced black metal."
  },
  {
    "id": "metallica-kill-em-all",
    "title": "Kill 'Em All",
    "artist": "Metallica",
    "releaseDate": "1983-07-25",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Metallica formed in Los Angeles when drummer Lars Ulrich, a Danish tennis player's son, placed an ad seeking musicians. Just before recording their debut, they fired guitarist Dave Mustaine for drinking and replaced him with Kirk Hammett. Kill 'Em All, recorded in New York on a tiny budget, helped launch thrash metal with songs like \"Seek & Destroy.\""
  },
  {
    "id": "dio-holy-diver",
    "title": "Holy Diver",
    "artist": "Dio",
    "releaseDate": "1983-05-25",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Ronnie James Dio sang with Rainbow and Black Sabbath before starting his own band. Holy Diver is full of fantasy imagery of dragons, rainbows and demons, delivered in his powerful voice. Dio popularized the \"devil horns\" hand gesture in metal, which he said he learned from his Italian grandmother as a way to ward off the evil eye."
  },
  {
    "id": "iron-maiden-piece-of-mind",
    "title": "Piece of Mind",
    "artist": "Iron Maiden",
    "releaseDate": "1983-05-16",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Piece of Mind was Iron Maiden's first album with drummer Nicko McBrain. It includes \"The Trooper,\" about the Charge of the Light Brigade in the Crimean War, and songs inspired by the films Where Eagles Dare and Quest for Fire and Frank Herbert's novel Dune. The band's interest in history and literature set them apart from other metal bands."
  },
  {
    "id": "judas-priest-screaming-for-vengeance",
    "title": "Screaming for Vengeance",
    "artist": "Judas Priest",
    "releaseDate": "1982-07-17",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Judas Priest were from Birmingham, England, and helped create the leather-and-studs look of heavy metal. Screaming for Vengeance includes \"You've Got Another Thing Comin',\" which became their biggest American hit. Singer Rob Halford later came out as gay in 1998, a brave move in the metal world."
  },
  {
    "id": "iron-maiden-the-number-of-the-beast",
    "title": "The Number of the Beast",
    "artist": "Iron Maiden",
    "releaseDate": "1982-03-22",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "The Number of the Beast was Iron Maiden's first album with singer Bruce Dickinson, whose operatic voice made them stars. Bassist Steve Harris wrote the title track after a nightmare he had following a late-night viewing of Damien: Omen II. Religious groups in the US accused the band of satanism and burned their records, which only boosted their fame. \"Run to the Hills\" tells of the conquest of Native Americans."
  },
  {
    "id": "venom-black-metal",
    "title": "Black Metal",
    "artist": "Venom",
    "releaseDate": "1982",
    "genre": "Metal",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Venom were a band from Newcastle, England, who played raw, crude heavy metal with Satanic imagery, partly as a joke. Their second album gave a name to an entire genre, black metal. Their primitive sound and image influenced thrash bands like Metallica and the Norwegian black metal scene."
  },
  {
    "id": "motorhead-ace-of-spades",
    "title": "Ace of Spades",
    "artist": "Motörhead",
    "releaseDate": "1980-11-08",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Lemmy Kilmister founded Motörhead after being fired from the space rock band Hawkwind following a drug arrest in Canada. Motörhead played loud, fast and dirty, bridging punk and metal. The title track of Ace of Spades uses gambling as a metaphor for living on the edge. Lemmy, famous for his mutton chops and Rickenbacker bass, led the band until his death in 2015."
  },
  {
    "id": "ozzy-osbourne-blizzard-of-ozz",
    "title": "Blizzard of Ozz",
    "artist": "Ozzy Osbourne",
    "releaseDate": "1980-09-20",
    "genre": "Metal",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After being fired from Black Sabbath for his drinking and drug use, Ozzy Osbourne was rescued by Sharon Arden, who managed him and later became his wife. He formed a new band with young guitar prodigy Randy Rhoads, whose classical-influenced playing defined songs like \"Crazy Train\" and \"Mr. Crowley.\" Rhoads was killed in a plane crash in 1982 at age 25."
  },
  {
    "id": "black-sabbath-heaven-and-hell",
    "title": "Heaven and Hell",
    "artist": "Black Sabbath",
    "releaseDate": "1980-04-25",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After Black Sabbath fired Ozzy Osbourne in 1979, they hired Ronnie James Dio, who had sung with Rainbow. Heaven and Hell brought a more epic, melodic style to the band, and Dio popularized the \"devil horns\" hand gesture, which he said came from his Italian grandmother's sign against the evil eye."
  },
  {
    "id": "judas-priest-british-steel",
    "title": "British Steel",
    "artist": "Judas Priest",
    "releaseDate": "1980-04-14",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Judas Priest recorded British Steel at Tittenhurst Park, the English country house that once belonged to John Lennon and was then owned by Ringo Starr. They used breaking glass, cutlery and other household objects as sound effects. The album's short, punchy songs, like \"Breaking the Law\" and \"Living After Midnight,\" made it their commercial breakthrough and a key record of the New Wave of British Heavy Metal."
  },
  {
    "id": "iron-maiden-iron-maiden",
    "title": "Iron Maiden",
    "artist": "Iron Maiden",
    "releaseDate": "1980-04-14",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Iron Maiden were founded in east London by bassist Steve Harris, who wrote most of their songs. Their debut, with singer Paul Di'Anno, mixes punk energy with galloping twin-guitar metal. Its cover introduced Eddie, the zombie mascot who appears on all of their albums. It helped launch the New Wave of British Heavy Metal."
  },
  {
    "id": "black-sabbath-master-of-reality",
    "title": "Master of Reality",
    "artist": "Black Sabbath",
    "releaseDate": "1971-07-21",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "On Master of Reality, Tony Iommi tuned his guitar down to ease the pain in his injured fingertips, and the result was a heavier, sludgier sound. \"Sweet Leaf\" opens with Iommi coughing after a smoke. \"Children of the Grave\" is an anti-war anthem. The album became a blueprint for doom metal and stoner rock."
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
    "id": "black-sabbath-black-sabbath",
    "title": "Black Sabbath",
    "artist": "Black Sabbath",
    "releaseDate": "1970-02-13",
    "genre": "Metal",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Black Sabbath's debut was recorded in a single day and released on Friday the 13th. The band took their name from a Boris Karloff horror film, reasoning that if people paid to be scared at the movies, they might pay for scary music. The title track opens with rain, a church bell and a slow, menacing riff built on the tritone, a musical interval once called \"the devil's interval.\" It is often called the first heavy metal album."
  },
  {
    "id": "rosalia-lux",
    "title": "LUX",
    "artist": "Rosalía",
    "releaseDate": "2025-11-07",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "For LUX, Rosalía worked with the London Symphony Orchestra and wrote songs drawing on the lives of female saints and mystics from different religions. Divided into four movements, it is sung in 13 languages. The album mixes classical arrangements and choral writing with her pop instincts. It was a striking turn from the club sounds of MOTOMAMI."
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
  },
  {
    "id": "mabe-fratti-sentir-que-no-sabes",
    "title": "Sentir que no sabes",
    "artist": "Mabe Fratti",
    "releaseDate": "2024-09-20",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Mabe Fratti is a cellist and singer from Guatemala who lives in Mexico City and is part of its experimental music scene. Sentir que no sabes, meaning \"to feel that you don't know,\" mixes cello, horns and pop melodies in surprising ways. It was named one of the best albums of the year by several critics."
  },
  {
    "id": "shakira-las-mujeres-ya-no-lloran",
    "title": "Las Mujeres Ya No Lloran",
    "artist": "Shakira",
    "releaseDate": "2024-03-22",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Las Mujeres Ya No Lloran, meaning \"women don't cry anymore,\" was Shakira's first album in seven years, made after her very public breakup with footballer Gerard Piqué. It includes \"Bzrp Music Sessions, Vol. 53,\" a diss track aimed at Piqué, which broke YouTube records. It won the Grammy for Best Latin Pop Album."
  },
  {
    "id": "bad-bunny-nadie-sabe-lo-que-va-a-pasar-manana",
    "title": "Nadie Sabe Lo Que Va a Pasar Mañana",
    "artist": "Bad Bunny",
    "releaseDate": "2023-10-13",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "After the bright summer of Un Verano Sin Ti, Bad Bunny returned to the hard Latin trap of his early days with Nadie Sabe Lo Que Va a Pasar Mañana (\"Nobody Knows What Will Happen Tomorrow\"). Many songs push back at critics and gossip about his fame and his personal life. It features old-school collaborators like Arcángel and Mora."
  },
  {
    "id": "tainy-data",
    "title": "DATA",
    "artist": "Tainy",
    "releaseDate": "2023-06-29",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Tainy is a Puerto Rican producer who started working with Luny Tunes as a teenager and later produced many of Bad Bunny's hits. DATA, his first album as a lead artist, brings together artists from reggaeton, indie and pop, including Bad Bunny, Julieta Venegas and Kali Uchis."
  },
  {
    "id": "peso-pluma-genesis",
    "title": "Génesis",
    "artist": "Peso Pluma",
    "releaseDate": "2023-06-22",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Peso Pluma grew up in Guadalajara and became the face of corridos tumbados, a new style mixing Mexican regional music with trap. Génesis followed his breakout hit \"Ella Baila Sola\" with Eslabon Armado. It reached the top three of the Billboard 200, a historic moment for Mexican regional music, and made him one of the most-streamed artists in the world."
  },
  {
    "id": "grupo-frontera-el-comienzo",
    "title": "El Comienzo",
    "artist": "Grupo Frontera",
    "releaseDate": "2023-05-26",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Grupo Frontera are a band from Edinburg, Texas, near the Mexican border, who play norteño and cumbia. They became famous for a cumbia cover of Morat's \"No Se Va,\" and their collaboration with Bad Bunny, \"un x100to,\" became a huge hit. El Comienzo, their debut album, made them stars."
  },
  {
    "id": "eslabon-armado-desvelado",
    "title": "Desvelado",
    "artist": "Eslabon Armado",
    "releaseDate": "2023-04-28",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Eslabon Armado are a young group from Patterson, California, led by singer Pedro Tovar, playing regional Mexican music with guitars, requinto and bass. Their collaboration with Peso Pluma, \"Ella Baila Sola,\" became the first regional Mexican song to reach the top five of the Billboard Hot 100 and topped Spotify's global chart."
  },
  {
    "id": "fuerza-regida-pa-las-baby-s-y-belikeada",
    "title": "Pa Las Baby's y Belikeada",
    "artist": "Fuerza Regida",
    "releaseDate": "2023-03-03",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Fuerza Regida are a band from San Bernardino, California, led by singer Jesús Ortiz Paz, known as JOP. They play corridos tumbados, a modern style of Mexican music mixing traditional corridos with urban attitude. Their success helped bring regional Mexican music to the top of global streaming charts."
  },
  {
    "id": "karol-g-manana-sera-bonito",
    "title": "Mañana Será Bonito",
    "artist": "Karol G",
    "releaseDate": "2023-02-24",
    "genre": "Latin",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Karol G grew up in Medellín, Colombia, and wrote Mañana Será Bonito (\"Tomorrow Will Be Beautiful\") after a painful breakup. The album moves from sadness to self-love, and \"TQG,\" a duet with Shakira, became an empowerment anthem. It was the first all-Spanish album by a woman to reach number one on the Billboard 200, and it won the Grammy for Best Música Urbana Album."
  },
  {
    "id": "rauw-alejandro-saturno",
    "title": "Saturno",
    "artist": "Rauw Alejandro",
    "releaseDate": "2022-11-11",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Rauw Alejandro grew up in Puerto Rico and played soccer before focusing on music. Saturno is a space-themed album mixing reggaeton with 1980s synth-pop and futuristic sounds. He became known for his dancing as much as his singing, and the album continued his streak of hits."
  },
  {
    "id": "natalia-lafourcade-de-todas-las-flores",
    "title": "De Todas las Flores",
    "artist": "Natalia Lafourcade",
    "releaseDate": "2022-10-28",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "De Todas las Flores was Natalia Lafourcade's first album of original songs in seven years. Recorded live with a small band, it is about grief, motherhood and nature, inspired partly by the death of loved ones and the birth of her son. It won the Latin Grammy for Album of the Year."
  },
  {
    "id": "lucrecia-dalt-ay",
    "title": "¡Ay!",
    "artist": "Lucrecia Dalt",
    "releaseDate": "2022-10-14",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Lucrecia Dalt is a Colombian musician based in Berlin who once worked as a civil engineer. ¡Ay! is a strange, beautiful album that uses bolero, mambo and son, the music she heard growing up, in an experimental setting. It tells a science-fiction story about an alien being who arrives on Earth and learns about human feelings."
  },
  {
    "id": "hermanos-gutierrez-el-bueno-y-el-malo",
    "title": "El Bueno y el Malo",
    "artist": "Hermanos Gutiérrez",
    "releaseDate": "2022-10-14",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Hermanos Gutiérrez are brothers Alejandro and Estevan, born in Switzerland to an Ecuadorian mother and a Swiss father. They play instrumental guitar music inspired by spaghetti westerns and Latin American folk. El Bueno y el Malo was produced by Dan Auerbach of the Black Keys and released on his label, Easy Eye Sound."
  },
  {
    "id": "feid-feliz-cumpleanos-ferxxo-te-pirateamos-el-album",
    "title": "Feliz Cumpleaños Ferxxo Te Pirateamos el Álbum",
    "artist": "Feid",
    "releaseDate": "2022-06-30",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Feid grew up in Medellín and wrote songs for other stars before his own career took off. This album, playfully titled to suggest it had been pirated, mixes reggaeton with romantic melodies. Feid's love of the color green became his trademark. Songs like \"Feliz Cumpleaños Ferxxo\" and \"Normal\" made him one of reggaeton's biggest names."
  },
  {
    "id": "bad-bunny-un-verano-sin-ti",
    "title": "Un Verano Sin Ti",
    "artist": "Bad Bunny",
    "releaseDate": "2022-05-06",
    "genre": "Latin",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "Un Verano Sin Ti (\"A Summer Without You\") is Bad Bunny's beach album, mixing reggaeton, dembow, bachata, indie pop and Caribbean rhythms into a soundtrack for a Puerto Rican summer. Songs move between partying and heartbreak, and \"El Apagón\" protests power outages and gentrification on the island. It was the most-streamed album in the world on Spotify in both 2022 and 2023, and the first all-Spanish album nominated for the Grammy for Album of the Year."
  },
  {
    "id": "rosalia-motomami",
    "title": "MOTOMAMI",
    "artist": "Rosalía",
    "releaseDate": "2022-03-18",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "The title of MOTOMAMI combines \"moto\" and \"mami,\" representing two sides of Rosalía: speed and strength, and vulnerability. The album jumps from reggaeton and bachata to jazz and experimental noise. She performed songs in a tour filmed vertically like TikTok videos. It won the Latin Grammy for Album of the Year and was praised as one of the boldest pop albums of the decade."
  },
  {
    "id": "silvana-estrada-marchita",
    "title": "Marchita",
    "artist": "Silvana Estrada",
    "releaseDate": "2022-01-21",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Silvana Estrada grew up in Veracruz, Mexico, the daughter of instrument makers, and plays the Venezuelan cuatro, a small four-string guitar. Marchita, meaning \"withered,\" is a quiet album about heartbreak, sung in her powerful, folk-inspired voice. She won the Latin Grammy for Best New Artist in 2022."
  },
  {
    "id": "rauw-alejandro-vice-versa",
    "title": "Vice Versa",
    "artist": "Rauw Alejandro",
    "releaseDate": "2021-06-25",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Rauw Alejandro played soccer in Puerto Rico before deciding to pursue music, and he is known for his dancing as much as his singing. Vice Versa mixes reggaeton with 1980s synth-pop and R&B. \"Todo de Ti,\" with a roller-skating video, became a worldwide hit. He was later engaged to Rosalía, though the couple split in 2023."
  },
  {
    "id": "c-tangana-el-madrileno",
    "title": "El Madrileño",
    "artist": "C. Tangana",
    "releaseDate": "2021-02-26",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "C. Tangana is Antón Álvarez Alfaro, a rapper from Madrid who reinvented himself by mixing flamenco, rumba, bolero and Latin American folk with modern production. El Madrileño features legends like Jorge Drexler, Gipsy Kings and Toquinho. Its acclaimed Tiny Desk concert featured a dinner-table performance."
  },
  {
    "id": "bad-bunny-el-ultimo-tour-del-mundo",
    "title": "El Último Tour del Mundo",
    "artist": "Bad Bunny",
    "releaseDate": "2020-11-27",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Made during the COVID-19 lockdowns, El Último Tour del Mundo (\"The Last Tour in the World\") explores loneliness, heartbreak and a world on pause, with more rock and alternative sounds than Bad Bunny had used before. It became the first entirely Spanish-language album to reach number one on the Billboard 200."
  },
  {
    "id": "kali-uchis-sin-miedo-del-amor-y-otros-demonios",
    "title": "Sin Miedo (del Amor y Otros Demonios)",
    "artist": "Kali Uchis",
    "releaseDate": "2020-11-18",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Kali Uchis was born in Virginia and raised partly in Colombia. Her first Spanish-language album, Sin Miedo, draws on bolero, reggaeton and dream pop. \"Telepatía,\" a soft love song about long-distance connection, went viral on TikTok and became one of her biggest hits, introducing her to millions of new listeners."
  },
  {
    "id": "lido-pimienta-miss-colombia",
    "title": "Miss Colombia",
    "artist": "Lido Pimienta",
    "releaseDate": "2020-04-17",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Lido Pimienta is a Colombian-Canadian artist of Afro-Indigenous Wayuu descent who moved to Canada as a young woman. Miss Colombia takes its title from the 2015 Miss Universe pageant, when the host mistakenly crowned Miss Colombia. She uses it to explore her complicated love for her country, recording with musicians from San Basilio de Palenque, a town founded by escaped slaves."
  },
  {
    "id": "camilo-por-primera-vez",
    "title": "Por Primera Vez",
    "artist": "Camilo",
    "releaseDate": "2020-04-17",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Camilo is a Colombian singer who became famous on a TV talent show as a teenager. With his curled mustache, he became a star with sweet romantic pop. Por Primera Vez includes \"Vida de Rico\" and \"Tutu,\" and its songs often celebrate his relationship with his wife, Evaluna Montaner."
  },
  {
    "id": "bad-bunny-yhlqmdlg",
    "title": "YHLQMDLG",
    "artist": "Bad Bunny",
    "releaseDate": "2020-02-29",
    "genre": "Latin",
    "popularity": "legendary",
    "addedOn": "2026-12-04",
    "history": "The title stands for \"Yo Hago Lo Que Me Da La Gana,\" or \"I do whatever I want,\" a statement of independence from an artist who refused to follow industry rules, including singing in English to cross over. The album is a love letter to the perreo dance music of Puerto Rican clubs, and \"Safaera\" packs a whirlwind of samples and beat changes into five minutes. Bad Bunny had said he might retire after it."
  },
  {
    "id": "myke-towers-easy-money-baby",
    "title": "Easy Money Baby",
    "artist": "Myke Towers",
    "releaseDate": "2020-01-24",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Myke Towers grew up in Río Piedras, Puerto Rico, and started writing raps as a teenager. He built his following with mixtapes on SoundCloud and YouTube. Easy Money Baby, his debut studio album, mixes Latin trap and reggaeton, with his fast, smooth flow, and \"La Playa\" became a summer hit."
  },
  {
    "id": "cuco-para-mi",
    "title": "Para Mí",
    "artist": "Cuco",
    "releaseDate": "2019-07-26",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Cuco is Omar Banos, a Mexican-American musician from Hawthorne, California, who started releasing dreamy bedroom-pop songs online as a teenager. He sings in English and Spanish over soft synths and trumpet. Para Mí, his debut album, is about love, drugs and anxiety, and it made him a hero for a young Chicano audience."
  },
  {
    "id": "j-balvin-and-bad-bunny-oasis",
    "title": "Oasis",
    "artist": "J Balvin & Bad Bunny",
    "releaseDate": "2019-06-28",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "J Balvin from Colombia and Bad Bunny from Puerto Rico were already superstars when they surprised fans with Oasis, a short collaborative album of eight songs. It mixes reggaeton, trap and sunny pop, with \"Qué Pretendes\" becoming a hit. The two also performed together at the Super Bowl halftime show the next year with Shakira and Jennifer Lopez."
  },
  {
    "id": "sech-suenos",
    "title": "Sueños",
    "artist": "Sech",
    "releaseDate": "2019-05-17",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Sech is a singer from Panama, a country with deep roots in reggae en español, which influenced reggaeton. Sueños includes \"Otro Trago,\" which became a huge hit, especially in its remix with Ozuna, Anuel AA, Darell and Nicky Jam."
  },
  {
    "id": "karol-g-ocean",
    "title": "Ocean",
    "artist": "Karol G",
    "releaseDate": "2019-05-03",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Karol G grew up in Medellín, Colombia, and struggled for years to break through in the male-dominated reggaeton scene. Ocean includes \"Culpables\" and \"Créeme\" with Maluma, and later that year her song \"Tusa\" with Nicki Minaj became a global hit. It established her as a leading voice of reggaeton."
  },
  {
    "id": "helado-negro-this-is-how-you-smile",
    "title": "This Is How You Smile",
    "artist": "Helado Negro",
    "releaseDate": "2019-03-08",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Helado Negro is Roberto Carlos Lange, who was born in Florida to Ecuadorian parents. His gentle, bilingual songs blend folk, electronic sounds and soft, warm vocals. This Is How You Smile is a reflection on identity and belonging as a brown person in America, including \"Running,\" with memories of his family and childhood."
  },
  {
    "id": "luis-fonsi-vida",
    "title": "Vida",
    "artist": "Luis Fonsi",
    "releaseDate": "2019-02-01",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Luis Fonsi was a Puerto Rican balladeer with a long career when he teamed up with reggaeton star Daddy Yankee on \"Despacito\" in 2017. A remix featuring Justin Bieber made it the first mostly Spanish-language song to top the Billboard Hot 100 since \"Macarena,\" and its video became the most-watched on YouTube at the time. Vida collected it with his other recent hits."
  },
  {
    "id": "ana-frango-eletrico-little-electric-chicken-heart",
    "title": "Little Electric Chicken Heart",
    "artist": "Ana Frango Elétrico",
    "releaseDate": "2019",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Ana Frango Elétrico is a singer, painter and producer from Rio de Janeiro who released her first album while still a student. Little Electric Chicken Heart, recorded with a band of young musicians, blends MPB, jazz and 1970s soul with a playful, quirky style."
  },
  {
    "id": "combo-chimbita-ahomale",
    "title": "Ahomale",
    "artist": "Combo Chimbita",
    "releaseDate": "2019",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Combo Chimbita are a New York band of Colombian heritage who call their music \"tropical futurism.\" Led by singer Carolina Oliveros, they mix cumbia and Afro-Caribbean rhythms with psychedelic synths and heavy guitars. Ahomale is a tribute to ancestors and to the strength of women."
  },
  {
    "id": "bad-bunny-x-100pre",
    "title": "X 100PRE",
    "artist": "Bad Bunny",
    "releaseDate": "2018-12-24",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Benito Martínez Ocasio worked as a supermarket bagger in Puerto Rico while uploading songs to SoundCloud. His debut album, released on Christmas Eve 2018, mixed Latin trap and reggaeton with pop punk and 1980s synths. Its title is slang for \"forever.\" It showed his willingness to break genre rules and to sing about vulnerability and masculinity in unexpected ways."
  },
  {
    "id": "mon-laferte-norma",
    "title": "Norma",
    "artist": "Mon Laferte",
    "releaseDate": "2018-11-09",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mon Laferte grew up in Viña del Mar, Chile, and moved to Mexico, where she became a star. Norma, named after a woman, tells the story of a love affair from beginning to end in the style of 1950s and 1960s bolero, mambo and cumbia. She recorded it live in one take at Capitol Studios in Los Angeles, with all the musicians playing together."
  },
  {
    "id": "rosalia-el-mal-querer",
    "title": "El Mal Querer",
    "artist": "Rosalía",
    "releaseDate": "2018-11-02",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Rosalía studied flamenco for years at the Catalonia College of Music in Barcelona, and El Mal Querer began as her graduation project. It is based on Flamenca, an anonymous 13th-century Occitan novel about a jealous husband who imprisons his wife. Each song is a chapter, blending flamenco singing and handclaps with hip-hop and R&B production. \"Malamente\" made her an international star."
  },
  {
    "id": "ozuna-aura",
    "title": "Aura",
    "artist": "Ozuna",
    "releaseDate": "2018-08-24",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ozuna grew up in Puerto Rico, raised by his grandmother after his father, a dancer for reggaeton artist Vico C, was killed. He became known for a smooth, melodic voice that set him apart from rougher reggaeton singers. Aura includes collaborations with Cardi B and Akon, and the same year he joined DJ Snake, Selena Gomez and Cardi B on the global hit \"Taki Taki.\""
  },
  {
    "id": "anuel-aa-real-hasta-la-muerte",
    "title": "Real Hasta la Muerte",
    "artist": "Anuel AA",
    "releaseDate": "2018-07-17",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Anuel AA was a rising star of Latin trap in Puerto Rico when he was arrested in 2016 for gun possession and sentenced to prison. His fans turned \"Free Anuel\" into a slogan. He released his debut album Real Hasta la Muerte on the day he walked out of prison, and it became a huge success, making him one of the biggest names in reggaeton and Latin trap."
  },
  {
    "id": "j-balvin-vibras",
    "title": "Vibras",
    "artist": "J Balvin",
    "releaseDate": "2018-05-25",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "J Balvin grew up in Medellín, Colombia, and spent time in the US as an exchange student before making reggaeton his career. Vibras pushed his colorful, laid-back style worldwide. \"Mi Gente,\" made with French producer Willy William, became a global hit, and a remix with Beyoncé donated proceeds to hurricane relief. Balvin insisted on singing in Spanish rather than switching to English."
  },
  {
    "id": "maluma-f-a-m-e",
    "title": "F.A.M.E.",
    "artist": "Maluma",
    "releaseDate": "2018-05-18",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Maluma grew up in Medellín, Colombia, and played youth soccer before turning to music. His name comes from the first letters of the names of his mother, father and sister. F.A.M.E. includes collaborations with Prince Royce and Jason Derulo."
  },
  {
    "id": "ozuna-odisea",
    "title": "Odisea",
    "artist": "Ozuna",
    "releaseDate": "2017-08-25",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ozuna grew up in San Juan, Puerto Rico, raised by his grandmother after his father, a dancer, was killed when Ozuna was three. His debut Odisea mixed reggaeton and Latin trap with a romantic, high-pitched singing style. It spent most of a year at number one on Billboard's Top Latin Albums chart, one of the longest runs in the chart's history."
  },
  {
    "id": "shakira-el-dorado",
    "title": "El Dorado",
    "artist": "Shakira",
    "releaseDate": "2017-05-26",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Shakira made El Dorado after the birth of her second son with Spanish footballer Gerard Piqué. The album mixes reggaeton, pop and Colombian rhythms, with \"Chantaje\" featuring Maluma and \"La Bicicleta\" with Carlos Vives. It won the Grammy for Best Latin Pop Album."
  },
  {
    "id": "juana-molina-halo",
    "title": "Halo",
    "artist": "Juana Molina",
    "releaseDate": "2017-05-05",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Juana Molina was a famous comedy actress on Argentine television in the 1990s before quitting to make music, a decision that puzzled her fans. Her songs build layers of looped voices, guitars and electronics. Halo draws on Argentine folklore about the \"luz mala,\" a mysterious light said to appear in the countryside."
  },
  {
    "id": "residente-residente",
    "title": "Residente",
    "artist": "Residente",
    "releaseDate": "2017-03-31",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Residente is René Pérez Joglar, the rapper of Calle 13. For his first solo album, he took a DNA test and traveled to the places where his ancestors came from, including Siberia, Ghana and Armenia, recording with local musicians. The album, accompanied by a documentary, explores identity and shared humanity."
  },
  {
    "id": "nicky-jam-fenix",
    "title": "Fénix",
    "artist": "Nicky Jam",
    "releaseDate": "2017-01-20",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Nicky Jam was a reggaeton star in the early 2000s but fell into drug addiction and moved to Colombia to start over. He made a huge comeback with \"El Perdón\" with Enrique Iglesias. Fénix, named after the phoenix that rises from its ashes, includes \"Hasta el Amanecer\" and reflects his rebirth."
  },
  {
    "id": "j-balvin-energia",
    "title": "Energía",
    "artist": "J Balvin",
    "releaseDate": "2016-06-24",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Energía was the album that made J Balvin one of the faces of the reggaeton boom. His smooth, melodic flow on hits like \"Ginza\" and \"Safari,\" with Pharrell Williams, showed how reggaeton could become global pop while staying in Spanish. Balvin later spoke openly about his struggles with depression and anxiety during this period of rising fame."
  },
  {
    "id": "bomba-estereo-amanecer",
    "title": "Amanecer",
    "artist": "Bomba Estéreo",
    "releaseDate": "2015-04-17",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Bomba Estéreo came from Bogotá and mix cumbia and other Colombian rhythms with electronic beats and reggae. On Amanecer, singer Li Saumet's \"Soy Yo\" became a celebration of self-acceptance, with a video of a confident young girl that went viral. The album took Colombian electronic music to international audiences."
  },
  {
    "id": "natalia-lafourcade-hasta-la-raiz",
    "title": "Hasta la Raíz",
    "artist": "Natalia Lafourcade",
    "releaseDate": "2015-03-17",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Mexican singer Natalia Lafourcade grew up in Veracruz and studied music from a young age. Hasta la Raíz (\"To the Root\") is about going back to one's origins, mixing pop with Mexican folk and son jarocho. The title song became an anthem of identity, and the album won several Latin Grammys and a Grammy."
  },
  {
    "id": "ibeyi-ibeyi",
    "title": "Ibeyi",
    "artist": "Ibeyi",
    "releaseDate": "2015-02-13",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ibeyi are French-Cuban twin sisters Lisa-Kaindé and Naomi Díaz, daughters of Cuban percussionist Anga Díaz, who played with Buena Vista Social Club. Their name means twins in Yoruba. Their debut, released on XL Recordings, mixes electronic beats, piano and cajón with songs in English and Yoruba, and is full of grief for their father and sister."
  },
  {
    "id": "nicola-cruz-prender-el-alma",
    "title": "Prender el Alma",
    "artist": "Nicola Cruz",
    "releaseDate": "2015",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Nicola Cruz is a producer from Ecuador who blends slow electronic beats with Andean flutes, percussion and chants. His style was called \"Andes step.\" Prender el Alma, meaning \"to light up the soul,\" his debut album, became a key record of a new wave of electronic music inspired by South American folk traditions."
  },
  {
    "id": "romeo-santos-formula-vol-2",
    "title": "Fórmula, Vol. 2",
    "artist": "Romeo Santos",
    "releaseDate": "2014-02-25",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Romeo Santos grew up in the Bronx to a Dominican father and Puerto Rican mother and was the singer of Aventura, the group that brought bachata to a young American audience. On his second solo album, he mixed bachata with R&B and invited guests like Nicki Minaj and Carlos Santana. \"Propuesta Indecente\" became one of the most-watched Latin videos ever, and he later sold out Yankee Stadium two nights in a row."
  },
  {
    "id": "chancha-via-circuito-amansara",
    "title": "Amansara",
    "artist": "Chancha Vía Circuito",
    "releaseDate": "2014",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Chancha Vía Circuito is Pedro Canale, a producer from the suburbs of Buenos Aires. He became a leader of the digital cumbia movement, mixing slow cumbia rhythms with Andean folk music and atmospheric electronic sounds. Amansara, meaning \"to tame,\" is a calm, mystical album inspired by nature and the Andes."
  },
  {
    "id": "marc-anthony-3-0",
    "title": "3.0",
    "artist": "Marc Anthony",
    "releaseDate": "2013-07-23",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Marc Anthony is a Puerto Rican singer from New York who became the best-selling salsa artist of all time. 3.0 was his first salsa album in years, and \"Vivir Mi Vida,\" adapted from the French song \"C'est la vie\" by Khaled, became a joyful hit about enjoying life."
  },
  {
    "id": "carla-morrison-dejenme-llorar",
    "title": "Déjenme llorar",
    "artist": "Carla Morrison",
    "releaseDate": "2012",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Carla Morrison grew up in Tecate, Baja California, on the US-Mexico border, and spent time in Arizona as a teenager. Déjenme llorar, meaning \"let me cry,\" is a set of tender, heartbroken songs sung in her delicate voice. It won the Latin Grammy for Best Alternative Music Album."
  },
  {
    "id": "calle-13-entren-los-que-quieran",
    "title": "Entren Los Que Quieran",
    "artist": "Calle 13",
    "releaseDate": "2010-11-23",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Calle 13 were Puerto Rican stepbrothers René Pérez (Residente) and Eduardo Cabra (Visitante), known for political, witty lyrics. Entren Los Que Quieran includes \"Latinoamérica,\" a sweeping anthem about the shared history and resistance of Latin American peoples. The album won many Latin Grammys."
  },
  {
    "id": "enrique-iglesias-euphoria",
    "title": "Euphoria",
    "artist": "Enrique Iglesias",
    "releaseDate": "2010-07-05",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Enrique Iglesias is the son of Spanish singer Julio Iglesias, but he hid his identity early in his career, recording a demo under a fake name so he would not be judged as his father's son. Euphoria was his first bilingual album, split between Spanish and English songs. \"Cuando Me Enamoro\" with Juan Luis Guerra and \"I Like It\" became hits."
  },
  {
    "id": "prince-royce-prince-royce",
    "title": "Prince Royce",
    "artist": "Prince Royce",
    "releaseDate": "2010-03-02",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Prince Royce is Geoffrey Royce Rojas, a Bronx-born singer of Dominican and Puerto Rican descent. His debut includes a bachata version of Ben E. King's \"Stand by Me,\" which became a hit. He brought bachata to a younger generation and won many Latin music awards."
  },
  {
    "id": "rita-indiana-y-los-misterios-el-juidero",
    "title": "El juidero",
    "artist": "Rita Indiana y los Misterios",
    "releaseDate": "2010",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Rita Indiana is a writer and musician from Santo Domingo, Dominican Republic. With her band Los Misterios, she mixed merengue with electronic music, rock and Caribbean rhythms, and \"La hora de volvé,\" about the Dominican diaspora, became a hit. She later stepped back from music to write acclaimed novels."
  },
  {
    "id": "ana-tijoux-1977",
    "title": "1977",
    "artist": "Ana Tijoux",
    "releaseDate": "2009",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Ana Tijoux was born in France in 1977 to Chilean parents exiled during Augusto Pinochet's dictatorship, and moved to Chile as a teenager. Her album 1977 tells her own story, and its title track became famous after it was used in the TV series Breaking Bad. She became one of Latin America's most respected rappers."
  },
  {
    "id": "don-omar-king-of-kings",
    "title": "King of Kings",
    "artist": "Don Omar",
    "releaseDate": "2006-05-23",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Don Omar grew up in Puerto Rico and was a preacher in his youth before turning to reggaeton. King of Kings, with hits like \"Angelito\" and \"Salió el Sol,\" became the highest-charting reggaeton album on the Billboard 200 at the time. Its success helped bring reggaeton into the American mainstream alongside Daddy Yankee."
  },
  {
    "id": "juanes-mi-sangre",
    "title": "Mi Sangre",
    "artist": "Juanes",
    "releaseDate": "2004-09-28",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Juanes grew up in Medellín, Colombia, and played in a metal band called Ekhymosis before going solo. Mi Sangre includes \"La Camisa Negra,\" a catchy song about heartbreak that became a hit around the world. Juanes is known for his activism, including a campaign to remove landmines in Colombia."
  },
  {
    "id": "daddy-yankee-barrio-fino",
    "title": "Barrio Fino",
    "artist": "Daddy Yankee",
    "releaseDate": "2004-07-13",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Daddy Yankee grew up in a public housing project in San Juan, Puerto Rico, and was nearly killed by a stray bullet as a teenager, which ended his dream of playing baseball. Barrio Fino took reggaeton from the island's underground to the world, led by \"Gasolina,\" a high-energy party anthem. It became one of the best-selling Latin albums of the decade."
  },
  {
    "id": "julieta-venegas-si",
    "title": "Sí",
    "artist": "Julieta Venegas",
    "releaseDate": "2003-03-04",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Julieta Venegas grew up in Tijuana, Mexico, and plays the accordion, an instrument rarely associated with pop. Sí, produced by Cachorro López, is a bright, sweet pop album that made her a star across Latin America, with \"Andar Conmigo\" and \"Lento.\""
  },
  {
    "id": "aventura-we-broke-the-rules",
    "title": "We Broke the Rules",
    "artist": "Aventura",
    "releaseDate": "2002-04-16",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Aventura were four young men from the Bronx of Dominican descent who modernized bachata by mixing it with R&B and hip-hop and singing in Spanglish. We Broke the Rules includes \"Obsesión,\" which became a massive hit in Europe and Latin America. Singer Romeo Santos later became a solo star."
  },
  {
    "id": "bebel-gilberto-tanto-tempo",
    "title": "Tanto Tempo",
    "artist": "Bebel Gilberto",
    "releaseDate": "2000",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Bebel Gilberto is the daughter of João Gilberto and singer Miúcha. Tanto Tempo blends bossa nova with gentle electronic beats, produced with Suba, a Serbian producer living in Brazil who died in a fire shortly before the album was released. It became one of the best-selling Brazilian albums in the US."
  },
  {
    "id": "shakira-donde-estan-los-ladrones",
    "title": "Dónde Están los Ladrones?",
    "artist": "Shakira",
    "releaseDate": "1998-09-29",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Shakira grew up in Barranquilla, Colombia, with a Lebanese father, and that heritage shows in the Middle Eastern sound of \"Ojos Así.\" The album's title, \"Where are the thieves?,\" came after a suitcase containing her handwritten lyrics was stolen at Bogotá airport, forcing her to rewrite. Its rock-influenced Latin pop made her one of the biggest stars in Latin America."
  },
  {
    "id": "ricky-martin-vuelve",
    "title": "Vuelve",
    "artist": "Ricky Martin",
    "releaseDate": "1998-02-10",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Ricky Martin joined the Puerto Rican boy band Menudo at 12 and later became an actor on the US soap General Hospital. Vuelve includes \"La Copa de la Vida,\" the anthem of the 1998 World Cup. His electrifying performance of it at the 1999 Grammys made him an overnight star in the US and helped start the late-1990s Latin pop boom."
  },
  {
    "id": "manu-chao-clandestino",
    "title": "Clandestino",
    "artist": "Manu Chao",
    "releaseDate": "1998",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "After his band Mano Negra broke up, French-Spanish singer Manu Chao traveled through Latin America with a portable recording setup. Clandestino was built from those recordings, sung in Spanish, French, English and Portuguese. Its songs are about migrants and people living without papers. Despite little promotion, it became a word-of-mouth hit around the world."
  },
  {
    "id": "buena-vista-social-club-buena-vista-social-club",
    "title": "Buena Vista Social Club",
    "artist": "Buena Vista Social Club",
    "releaseDate": "1997-09-16",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "American guitarist Ry Cooder went to Havana in 1996 to record with Cuban and Malian musicians, but the Malian players could not get visas. Instead, producer Juan de Marcos González gathered elderly Cuban musicians, many forgotten since the 1950s, including Compay Segundo and singer Ibrahim Ferrer, who had been shining shoes. Recorded in six days, the album and Wim Wenders' documentary made them global stars."
  },
  {
    "id": "molotov-donde-jugaran-las-ninas",
    "title": "¿Dónde Jugarán las Niñas?",
    "artist": "Molotov",
    "releaseDate": "1997-07-15",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Molotov are a Mexican rock band who mix rap, funk and metal, singing in Spanish and English. Their debut's title parodies Maná's album ¿Dónde Jugarán los Niños?, and its cover showed a schoolgirl's legs, which caused stores to refuse to sell it. Their song \"Gimme Tha Power\" became an anthem against government corruption."
  },
  {
    "id": "shakira-pies-descalzos",
    "title": "Pies Descalzos",
    "artist": "Shakira",
    "releaseDate": "1995-10-06",
    "genre": "Latin",
    "popularity": "mega",
    "addedOn": "2026-12-04",
    "history": "Shakira grew up in Barranquilla, Colombia, and released two albums as a young teenager that flopped. Pies Descalzos, which means \"bare feet,\" was the first album she wrote and produced with real creative control, blending rock and pop with Arabic and Colombian influences. Its success made her a star across Latin America, and she named her children's charity after it."
  },
  {
    "id": "selena-amor-prohibido",
    "title": "Amor Prohibido",
    "artist": "Selena",
    "releaseDate": "1994-03-13",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Selena Quintanilla grew up in Texas speaking English and learned Spanish to sing Tejano music, the Mexican-American style her family band played. Amor Prohibido mixed Tejano with cumbia and pop, and songs like \"Bidi Bidi Bom Bom\" made her the Queen of Tejano. In March 1995, she was murdered by the former president of her fan club, at age 23, just as she was about to cross over to English-language pop."
  },
  {
    "id": "cafe-tacvba-re",
    "title": "Re",
    "artist": "Café Tacvba",
    "releaseDate": "1994",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Café Tacvba came from Ciudad Satélite, a suburb of Mexico City. On Re, each song jumps to a different genre, from punk and ska to norteño, bolero and Mexican folk. The band used traditional instruments alongside electric guitars, mixing Mexican identity with rock. Re is often called one of the most important albums in Latin American rock."
  },
  {
    "id": "gloria-estefan-mi-tierra",
    "title": "Mi Tierra",
    "artist": "Gloria Estefan",
    "releaseDate": "1993-06-22",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Gloria Estefan was born in Havana and moved to Miami as a child. She led the Miami Sound Machine, but on Mi Tierra she paid tribute to the Cuban music of her parents' generation, recording with Cuban musicians in exile. It won the first Grammy for Best Tropical Latin Album and became one of the best-selling Spanish-language albums."
  },
  {
    "id": "toto-la-momposina-la-candela-viva",
    "title": "La Candela Viva",
    "artist": "Totó la Momposina",
    "releaseDate": "1993",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Totó la Momposina is a Colombian singer from a family of musicians on the Caribbean coast. She dedicated her career to preserving the music of Afro-Colombian and Indigenous communities, such as cumbia and bullerengue, in their traditional forms. La Candela Viva was released on Peter Gabriel's label Real World and introduced her to the world."
  },
  {
    "id": "mana-donde-jugaran-los-ninos",
    "title": "¿Dónde Jugarán los Niños?",
    "artist": "Maná",
    "releaseDate": "1992-10-27",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Maná came from Guadalajara, Mexico, and their breakthrough album ¿Dónde Jugarán los Niños? (\"Where Will the Children Play?\") mixed pop rock with lyrics about the environment and love. Songs like \"Oye Mi Amor\" and \"Vivir Sin Aire\" made them stars across Latin America. It became one of the best-selling Spanish-language rock albums ever."
  },
  {
    "id": "caifanes-el-silencio",
    "title": "El Silencio",
    "artist": "Caifanes",
    "releaseDate": "1992",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Caifanes were a Mexico City rock band led by Saúl Hernández, known for their dark, gothic-influenced sound and Mexican themes. El Silencio was produced by Adrian Belew, guitarist for King Crimson, who pushed them toward richer textures. It is often ranked among the most important albums of Mexican rock."
  },
  {
    "id": "luis-miguel-romance",
    "title": "Romance",
    "artist": "Luis Miguel",
    "releaseDate": "1991-11-19",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Luis Miguel was already a teen idol in Mexico when he decided to record classic boleros, the romantic ballads of his parents' generation, produced with composer Armando Manzanero. Many feared young fans would not care, but Romance became a phenomenon and revived the bolero for a new generation. It sold millions of copies and began a series of bolero albums."
  },
  {
    "id": "juan-luis-guerra-y-440-bachata-rosa",
    "title": "Bachata Rosa",
    "artist": "Juan Luis Guerra y 440",
    "releaseDate": "1990-12-11",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Juan Luis Guerra studied at Berklee College of Music in Boston before returning to the Dominican Republic. Bachata Rosa took bachata, a guitar music once looked down upon as music of the poor, and gave it poetic lyrics and polished production. \"Burbujas de Amor\" and \"Bachata Rosa\" became classics, and the album won a Grammy."
  },
  {
    "id": "soda-stereo-cancion-animal",
    "title": "Canción Animal",
    "artist": "Soda Stereo",
    "releaseDate": "1990-08-07",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Soda Stereo were the biggest band in Latin American rock, led by Argentine singer and guitarist Gustavo Cerati. Canción Animal was a turn toward heavier, guitar-driven rock inspired by 1970s classic rock. \"De Música Ligera\" became one of the most famous Spanish-language rock songs ever. Cerati fell into a coma in 2010 after a stroke and died in 2014."
  },
  {
    "id": "astor-piazzolla-tango-zero-hour",
    "title": "Tango: Zero Hour",
    "artist": "Astor Piazzolla",
    "releaseDate": "1986",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Astor Piazzolla was an Argentine bandoneon player who grew up partly in New York, where he heard jazz and classical music. He revolutionized tango, adding classical and jazz elements, and traditionalists attacked him for it. Tango: Zero Hour, with his quintet, was considered by Piazzolla himself to be the best record he ever made."
  },
  {
    "id": "ruben-blades-y-seis-del-solar-buscando-america",
    "title": "Buscando América",
    "artist": "Rubén Blades y Seis del Solar",
    "releaseDate": "1984",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Rubén Blades is a Panamanian singer and lawyer who later ran for president of Panama. On Buscando América he formed a new band without horns, using synthesizers and vibraphone, and wrote salsa songs about politics. \"El Padre Antonio y el Monaguillo Andrés\" tells the story of a priest killed during Mass, inspired by the murder of Archbishop Óscar Romero in El Salvador."
  },
  {
    "id": "juan-gabriel-recuerdos-ii",
    "title": "Recuerdos II",
    "artist": "Juan Gabriel",
    "releaseDate": "1984",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Juan Gabriel grew up in poverty in Ciudad Juárez, Mexico, spending part of his childhood in an orphanage. He became one of the most important songwriters in Latin music, writing hundreds of songs. Recuerdos II includes \"Querida,\" which spent a year at number one in Mexico, and \"Caray.\" He died in 2016."
  },
  {
    "id": "charly-garcia-clics-modernos",
    "title": "Clics Modernos",
    "artist": "Charly García",
    "releaseDate": "1983",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Charly García was the leading figure of Argentine rock and had already led the bands Sui Generis and Serú Girán. He recorded Clics Modernos in New York just as Argentina's military dictatorship ended. It moves into synth-pop and funk, and \"Los Dinosaurios\" refers to the thousands of people who disappeared under the regime."
  },
  {
    "id": "los-jaivas-alturas-de-machu-picchu",
    "title": "Alturas de Machu Picchu",
    "artist": "Los Jaivas",
    "releaseDate": "1981",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Los Jaivas were a Chilean band who mixed rock with Andean folk instruments. After the 1973 coup in Chile, they went into exile in Argentina and then France. Alturas de Machu Picchu sets poet Pablo Neruda's famous poem to music, and they filmed a concert among the ruins of Machu Picchu. It became one of the most important Latin American rock albums."
  },
  {
    "id": "joyce-feminina",
    "title": "Feminina",
    "artist": "Joyce",
    "releaseDate": "1980",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Joyce Moreno is a Brazilian singer, guitarist and songwriter who started her career in the late 1960s, at a time when few women in Brazil wrote their own songs. Feminina celebrates womanhood with intricate guitar playing and joyful melodies. Its song \"Aldeia de Ogum\" became a favorite of DJs in Europe, introducing her to a new audience."
  },
  {
    "id": "willie-colon-and-ruben-blades-siembra",
    "title": "Siembra",
    "artist": "Willie Colón & Rubén Blades",
    "releaseDate": "1978",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Trombonist Willie Colón and Panamanian singer-songwriter Rubén Blades made Siembra for New York's Fania Records. It brought social commentary to salsa, criticizing consumerism and calling for Latin American unity. \"Pedro Navaja\" tells the story of a street hustler, inspired by \"Mack the Knife.\" It became one of the best-selling salsa albums ever."
  },
  {
    "id": "tom-ze-estudando-o-samba",
    "title": "Estudando o Samba",
    "artist": "Tom Zé",
    "releaseDate": "1976",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Tom Zé was part of the Tropicália movement in Brazil, but his music was too strange for wide success, and he fell into obscurity. Estudando o Samba deconstructs samba with unusual instruments like typewriters and floor polishers. In the 1990s, David Byrne found the album in a Rio record shop, reissued his music, and revived his career."
  },
  {
    "id": "hector-lavoe-la-voz",
    "title": "La Voz",
    "artist": "Héctor Lavoe",
    "releaseDate": "1975",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Héctor Lavoe grew up in Ponce, Puerto Rico, and moved to New York as a teenager, where he became the voice of Willie Colón's salsa band. La Voz was his first solo album for Fania Records, and his witty improvisations and nasal tone earned him the nickname \"El Cantante de los Cantantes.\" His later life was marked by tragedy and addiction."
  },
  {
    "id": "tim-maia-racional-vol-1",
    "title": "Racional Vol. 1",
    "artist": "Tim Maia",
    "releaseDate": "1975",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Tim Maia was a giant of Brazilian soul who had lived in the US as a young man. In 1974 he joined a religious sect called Universo em Desencanto, gave up drugs and alcohol, and made two albums praising its teachings. When he left the sect, he disowned the records and tried to keep them out of circulation. Decades later they were reissued and celebrated as funk classics."
  },
  {
    "id": "silvio-rodriguez-dias-y-flores",
    "title": "Días y flores",
    "artist": "Silvio Rodríguez",
    "releaseDate": "1975",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Silvio Rodríguez was a Cuban singer-songwriter and a leader of the Nueva Trova movement, which blended folk with politics and poetry. Días y flores, his first studio album, includes \"Sueño con serpientes\" and \"Santiago de Chile,\" written after the 1973 coup. His songs became anthems across Latin America."
  },
  {
    "id": "celia-cruz-and-johnny-pacheco-celia-and-johnny",
    "title": "Celia & Johnny",
    "artist": "Celia Cruz & Johnny Pacheco",
    "releaseDate": "1974",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Celia Cruz left Cuba after the 1959 revolution and was never allowed to return. In New York, she teamed with Dominican bandleader Johnny Pacheco for Celia & Johnny, which launched her as the Queen of Salsa. \"Quimbara\" became one of her signature songs, and her cry of \"¡Azúcar!\" became famous."
  },
  {
    "id": "elis-regina-and-antonio-carlos-jobim-elis-and-tom",
    "title": "Elis & Tom",
    "artist": "Elis Regina & Antônio Carlos Jobim",
    "releaseDate": "1974",
    "genre": "Latin",
    "popularity": "hit",
    "addedOn": "2026-12-04",
    "history": "Elis & Tom brought together Brazil's greatest singer, Elis Regina, and Antônio Carlos Jobim, the composer of \"The Girl from Ipanema.\" Recorded in Los Angeles, it includes a famous version of \"Águas de Março,\" where the two sing and laugh together. It is often called one of the greatest Brazilian albums ever."
  },
  {
    "id": "jorge-ben-a-tabua-de-esmeralda",
    "title": "A Tábua de Esmeralda",
    "artist": "Jorge Ben",
    "releaseDate": "1974",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Jorge Ben was one of Brazil's most beloved songwriters, famous for mixing samba with rock and soul, and wrote \"Mas Que Nada.\" A Tábua de Esmeralda is named after the Emerald Tablet, a legendary alchemy text attributed to Hermes Trismegistus, and its songs mix alchemy, history and love. It is often called his masterpiece."
  },
  {
    "id": "cartola-cartola",
    "title": "Cartola",
    "artist": "Cartola",
    "releaseDate": "1974",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Cartola was a samba composer from Rio de Janeiro and a founder of the samba school Mangueira. He spent years in obscurity, working as a car washer, until he was rediscovered and recorded his first album at 66. Its songs, like \"Alvorada,\" are considered among the greatest in samba."
  },
  {
    "id": "pescado-rabioso-artaud",
    "title": "Artaud",
    "artist": "Pescado Rabioso",
    "releaseDate": "1973",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Pescado Rabioso was the band of Argentine rock poet Luis Alberto Spinetta, though Artaud was essentially his solo record. Inspired by the French writer Antonin Artaud, it was originally released in an unusual irregularly shaped cover. Its delicate acoustic and electric songs are often ranked as the greatest album in Argentine rock history."
  },
  {
    "id": "marcos-valle-previsao-do-tempo",
    "title": "Previsão do Tempo",
    "artist": "Marcos Valle",
    "releaseDate": "1973",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Marcos Valle was a bossa nova composer who wrote the classic \"Summer Samba.\" On Previsão do Tempo, meaning \"weather forecast,\" he moved toward funk and soul with the band that later became Azymuth. The cover shows him underwater, as if Rio had flooded. It is one of the most celebrated records of 1970s Brazilian pop."
  },
  {
    "id": "secos-and-molhados-secos-and-molhados",
    "title": "Secos & Molhados",
    "artist": "Secos & Molhados",
    "releaseDate": "1973",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Secos & Molhados were a Brazilian rock band who wore face paint, years before Kiss made it famous. Singer Ney Matogrosso had a powerful, high voice and an androgynous style that challenged Brazil's military dictatorship. Their debut album sold over a million copies in Brazil, setting a record at the time."
  },
  {
    "id": "milton-nascimento-and-lo-borges-clube-da-esquina",
    "title": "Clube da Esquina",
    "artist": "Milton Nascimento & Lô Borges",
    "releaseDate": "1972",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Clube da Esquina (\"Corner Club\") came from a group of friends who met on a street corner in Belo Horizonte, Brazil. Milton Nascimento and Lô Borges, then just 20, led this double album that mixes Brazilian folk, jazz and Beatles-influenced rock. It is often voted the greatest Brazilian album of all time."
  },
  {
    "id": "novos-baianos-acabou-chorare",
    "title": "Acabou Chorare",
    "artist": "Novos Baianos",
    "releaseDate": "1972",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Novos Baianos were a hippie collective from Bahia who lived together in a commune. Encouraged by bossa nova pioneer João Gilberto, they blended rock with samba and choro. Acabou Chorare, named after something Gilberto's daughter said, captures their joyful sound. It is often ranked as one of the best Brazilian albums."
  },
  {
    "id": "caetano-veloso-transa",
    "title": "Transa",
    "artist": "Caetano Veloso",
    "releaseDate": "1972",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Caetano Veloso recorded Transa in London, where he lived in exile after being arrested by Brazil's military government. Singing in English and Portuguese, he mixed Brazilian rhythms with reggae and rock, and wrote about homesickness. He returned to Brazil soon after. It is now considered one of his finest works."
  },
  {
    "id": "arthur-verocai-arthur-verocai",
    "title": "Arthur Verocai",
    "artist": "Arthur Verocai",
    "releaseDate": "1972",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Arthur Verocai was a respected arranger in Rio de Janeiro who worked with stars like Jorge Ben. His only solo album of the era blends soul, jazz, bossa nova and lush strings, but it was a commercial failure and he went back to arranging and advertising work. Years later, hip-hop producers discovered it, and artists like MF DOOM and Ludacris sampled it."
  },
  {
    "id": "lo-borges-lo-borges",
    "title": "Lô Borges",
    "artist": "Lô Borges",
    "releaseDate": "1972",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Lô Borges was only 20 and had just co-led the landmark album Clube da Esquina with Milton Nascimento when he recorded his own debut. It is often called the \"disco do tênis,\" or \"sneaker album,\" because of the worn sneakers on its cover. Its dreamy mix of Beatles-influenced pop and Brazilian music made it a cult classic."
  },
  {
    "id": "gilberto-gil-expresso-2222",
    "title": "Expresso 2222",
    "artist": "Gilberto Gil",
    "releaseDate": "1972",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Gilberto Gil was arrested by Brazil's military government in 1968 and forced into exile in London with Caetano Veloso. When he returned home in 1972, he recorded Expresso 2222, which mixes the music of northeastern Brazil, like forró, with rock. Gil later became Brazil's Minister of Culture."
  },
  {
    "id": "fania-all-stars-live-at-the-cheetah",
    "title": "Live at the Cheetah",
    "artist": "Fania All-Stars",
    "releaseDate": "1972",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "The Fania All-Stars were a supergroup of salsa musicians from Fania Records, including Willie Colón, Héctor Lavoe and Ray Barretto. Their 1971 concert at the Cheetah club in New York was filmed for the documentary Our Latin Thing, which helped spread salsa around the world. The live album captures the excitement of that night."
  },
  {
    "id": "victor-jara-el-derecho-de-vivir-en-paz",
    "title": "El Derecho de Vivir en Paz",
    "artist": "Víctor Jara",
    "releaseDate": "1971",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Víctor Jara was a Chilean singer, theater director and supporter of Salvador Allende's socialist government. The title song of this album was written in solidarity with the people of Vietnam. Days after the 1973 military coup, Jara was arrested, tortured and killed in a Santiago stadium, which now bears his name. Decades later, former officers were convicted for his murder."
  },
  {
    "id": "chico-buarque-construcao",
    "title": "Construção",
    "artist": "Chico Buarque",
    "releaseDate": "1971",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Chico Buarque was a Brazilian singer-songwriter who had gone into exile in Italy during the military dictatorship. Construção is a bold album that criticized the regime through clever lyrics that got past censors. The title track tells the story of a construction worker who falls to his death, with every line ending in a word of the same rhythm."
  },
  {
    "id": "eddie-palmieri-vamonos-pa-l-monte",
    "title": "Vámonos Pa'l Monte",
    "artist": "Eddie Palmieri",
    "releaseDate": "1971",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Eddie Palmieri is a pianist from New York, of Puerto Rican descent, known for adding jazz harmonies and long improvisations to salsa. Vámonos Pa'l Monte features his brother Charlie on organ, an unusual sound in salsa. Palmieri became the first Latino to win a Grammy for a Latin recording."
  },
  {
    "id": "mercedes-sosa-mujeres-argentinas",
    "title": "Mujeres Argentinas",
    "artist": "Mercedes Sosa",
    "releaseDate": "1969",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Mercedes Sosa was an Argentine folk singer known as \"La Negra\" and a voice of the Nueva Canción movement. Mujeres Argentinas, written by composer Ariel Ramírez and historian Félix Luna, is a series of portraits of famous Argentine women. It includes \"Alfonsina y el mar,\" about the poet Alfonsina Storni, which became one of Sosa's most beloved songs."
  },
  {
    "id": "os-brazoes-os-brazoes",
    "title": "Os Brazões",
    "artist": "Os Brazões",
    "releaseDate": "1969",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Os Brazões were a Brazilian band from Rio de Janeiro who played wild, fuzzy psychedelic rock mixed with samba rhythms and percussion. They worked as a backing band for Tropicália singer Gal Costa. Their only album, released at the height of Brazil's military dictatorship, was forgotten for decades before reissues made it a collectors' favorite."
  },
  {
    "id": "gal-costa-gal-costa",
    "title": "Gal Costa",
    "artist": "Gal Costa",
    "releaseDate": "1969",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Gal Costa was a Brazilian singer who rose to fame with the Tropicália movement alongside Caetano Veloso and Gilberto Gil. Her first solo album mixes bossa nova with psychedelic rock and sweet pop. While Veloso and Gil were in exile, she became the face of Tropicália in Brazil. She died in 2022."
  },
  {
    "id": "various-artists-tropicalia-ou-panis-et-circencis",
    "title": "Tropicália ou Panis et Circencis",
    "artist": "Various Artists",
    "releaseDate": "1968",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "In 1968, under Brazil's military dictatorship, a group of musicians including Caetano Veloso, Gilberto Gil, Gal Costa and Os Mutantes made a manifesto album. Tropicália mixed Brazilian music with psychedelic rock and avant-garde ideas, mocking both conservative tradition and the regime. Veloso and Gil were later arrested and forced into exile."
  },
  {
    "id": "os-mutantes-os-mutantes",
    "title": "Os Mutantes",
    "artist": "Os Mutantes",
    "releaseDate": "1968",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Os Mutantes were siblings Arnaldo and Sérgio Dias Baptista with singer Rita Lee, from São Paulo. Their debut mixed Beatles-style psychedelia with Brazilian rhythms and wild studio tricks. Sérgio's homemade guitar effects were built by their older brother. Decades later, Kurt Cobain and Beck championed them, bringing them new fans abroad."
  },
  {
    "id": "ray-barretto-acid",
    "title": "Acid",
    "artist": "Ray Barretto",
    "releaseDate": "1968",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Ray Barretto was a conga player from New York who played on many jazz and soul records. Acid mixes Latin boogaloo with jazz and soul, with a raw, funky sound. It captures the energy of New York's Latin music scene in the late 1960s, just before salsa took over."
  },
  {
    "id": "joe-bataan-riot",
    "title": "Riot!",
    "artist": "Joe Bataan",
    "releaseDate": "1968",
    "genre": "Latin",
    "popularity": "underground",
    "addedOn": "2026-12-04",
    "history": "Joe Bataan was a Filipino and African American singer from Spanish Harlem who spent time in reform school before turning to music. Riot! mixes Latin boogaloo with doo-wop and soul, and its mix of street toughness and sweet ballads made him a hero in New York's Latino neighborhoods."
  },
  {
    "id": "violeta-parra-las-ultimas-composiciones",
    "title": "Las Últimas Composiciones",
    "artist": "Violeta Parra",
    "releaseDate": "1966",
    "genre": "Latin",
    "popularity": "rising",
    "addedOn": "2026-12-04",
    "history": "Violeta Parra traveled across Chile collecting folk songs and was a key figure in the Nueva Canción movement. Las Últimas Composiciones, her final album, includes \"Gracias a la Vida,\" a song of gratitude that became famous across Latin America, especially through Mercedes Sosa's version. Parra took her own life the following year."
  },
  {
    "id": "joao-gilberto-chega-de-saudade",
    "title": "Chega de Saudade",
    "artist": "João Gilberto",
    "releaseDate": "1959",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "João Gilberto was a Brazilian guitarist and singer who developed a new, quiet way of playing samba rhythms on guitar while singing softly. Chega de Saudade, with songs by Antônio Carlos Jobim, launched bossa nova. Gilberto was a perfectionist known for eccentric behavior, including stopping concerts if the audience made noise."
  },
  {
    "id": "tito-puente-dance-mania",
    "title": "Dance Mania",
    "artist": "Tito Puente",
    "releaseDate": "1958",
    "genre": "Latin",
    "popularity": "cult",
    "addedOn": "2026-12-04",
    "history": "Tito Puente was a New York-born timbales player of Puerto Rican descent who became the \"King of Mambo\" at the Palladium Ballroom, where dancers of all backgrounds came together. Dance Mania captured his big band at its peak, with fiery rhythms and brass. It is one of the best-selling Latin albums of the 1950s."
  }
];
