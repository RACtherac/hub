// Epic Heroes are unique: an army can include each one at most once.
// Maps a unit/character id to a hero key. Variants of the same hero
// (e.g. Ahriman on foot and on a Disc) share a key so they count as one.
// Ids match the data served by the API (scripts/output).
const EPIC_HEROES: Record<string, string> = {
  // Adepta Sororitas
  "aestred-thurga-and-agathae-dolan": "aestred-thurga-and-agathae-dolan",
  "celestian-sacresant-aveline": "celestian-sacresant-aveline",
  "daemonifuge": "daemonifuge",
  "junith-eruita": "junith-eruita",
  "morvenn-vahl": "morvenn-vahl",
  "saint-celestine": "saint-celestine",
  "triumph-of-saint-katherine": "triumph-of-saint-katherine",

  // Adeptus Custodes
  "aleya": "aleya",
  "trajann-valoris": "trajann-valoris",
  "valerian": "valerian",

  // Adeptus Mechanicus
  "belisarius-cawl": "belisarius-cawl",
  "thulia-ghuld": "thulia-ghuld",

  // Aeldari (Khaarseth, Prince Yriel and Solitaire also appear in Drukhari)
  "amallyn-shadowguide": "amallyn-shadowguide",
  "asurmen": "asurmen",
  "khaarseth": "khaarseth",
  "avatar-of-khaine": "avatar-of-khaine",
  "baharroth": "baharroth",
  "eldrad-ulthran": "eldrad-ulthran",
  "fuegan": "fuegan",
  "illic-nightspear": "illic-nightspear",
  "irillyth": "irillyth",
  "jain-zar": "jain-zar",
  "karandras": "karandras",
  "lhykhis": "lhykhis",
  "lhykis": "lhykhis",
  "maugan-ra": "maugan-ra",
  "prince-yriel": "prince-yriel",
  "solitaire": "solitaire",
  "the-visarch": "the-visarch",
  "the-yncarne": "the-yncarne",
  "yvraine": "yvraine",

  // Astra Militarum
  "commissar-graves": "commissar-graves",
  "commissar-graves-on-foot": "commissar-graves",
  "commissar-yarrick": "commissar-yarrick",
  "gaunt-s-ghosts": "gaunt-s-ghosts",
  "iron-hand-straken": "iron-hand-straken",
  "lord-marshal-dreir": "lord-marshal-dreir",
  "lord-solar-leontus": "lord-solar-leontus",
  "nork-deddog": "nork-deddog",
  "rein-and-raus": "rein-and-raus",
  "sergeant-harker": "sergeant-harker",
  "sly-marbo": "sly-marbo",
  "ursula-creed": "ursula-creed",

  // Chaos Daemons
  "aetaos-rau-keres": "aetaos-rau-keres",
  "an-ggrath-the-unbound": "an-ggrath-the-unbound",
  "be-lakor": "be-lakor",
  "epidemius": "epidemius",
  "horticulous-slimux": "horticulous-slimux",
  "kairos-fateweaver": "kairos-fateweaver",
  "karanak": "karanak",
  "rotigus": "rotigus",
  "scabeiathrax-the-bloated": "scabeiathrax-the-bloated",
  "shalaxi-helbane": "shalaxi-helbane",
  "skarbrand": "skarbrand",
  "skulltaker": "skulltaker",
  "syll-esske": "syll-esske",
  "the-blue-scribes": "the-blue-scribes",
  "the-changeling": "the-changeling",
  "the-masque-of-slaanesh": "the-masque-of-slaanesh",
  "zarakynel": "zarakynel",

  // Chaos Space Marines
  "abaddon-the-despoiler": "abaddon-the-despoiler",
  "cypher": "cypher",
  "fabius-bile": "fabius-bile",
  "haarken-worldclaimer": "haarken-worldclaimer",
  "huron-blackheart": "huron-blackheart",
  "kravek-morne": "kravek-morne",
  "lucius-the-eternal": "lucius-the-eternal",
  "masters-of-the-maelstrom": "masters-of-the-maelstrom",
  "vashtorr-the-arkifane": "vashtorr-the-arkifane",

  // Death Guard (Rotigus also appears here, keyed under Chaos Daemons)
  "mortarion": "mortarion",
  "typhus": "typhus",

  // Drukhari
  "drazhar": "drazhar",
  "lady-malys": "lady-malys",
  "lelith-hesperax": "lelith-hesperax",
  "urien-rakarth": "urien-rakarth",

  // Emperor's Children
  "fulgrim": "fulgrim",

  // Grey Knights
  "brother-captain-stern": "brother-captain-stern",
  "castellan-crowe": "castellan-crowe",
  "grand-master-voldus": "grand-master-voldus",
  "kaldor-draigo": "kaldor-draigo",

  // Imperial Agents
  "callidus-assassin": "callidus-assassin",
  "culexus-assassin": "culexus-assassin",
  "eversor-assassin": "eversor-assassin",
  "vindicare-assassin": "vindicare-assassin",
  "inquisitor-coteaz": "inquisitor-coteaz",
  "inquisitor-draxus": "inquisitor-draxus",
  "inquisitor-eisenhorn": "inquisitor-eisenhorn",
  "inquisitor-greyfax": "inquisitor-greyfax",
  "inquisitor-karamazov": "inquisitor-karamazov",
  "inquisitor-kroyle": "inquisitor-kroyle",
  "janus-draik": "janus-draik",
  "neyam-shai-murad": "neyam-shai-murad",
  "ur-025": "ur-025",
  "watch-captain-artemis": "watch-captain-artemis",

  // Imperial Knights
  "canis-rex": "canis-rex",

  // Leagues of Votann
  "buri-aegnirsson": "buri-aegnirsson",
  "c3-9bthar-the-destined": "uthar-the-destined",

  // Necrons
  "anrakyr-the-traveller": "anrakyr-the-traveller",
  "c-tan-shard-of-the-deceiver": "c-tan-shard-of-the-deceiver",
  "c-tan-shard-of-the-nightbringer": "c-tan-shard-of-the-nightbringer",
  "c-tan-shard-of-the-void-dragon": "c-tan-shard-of-the-void-dragon",
  "illuminor-szeras": "illuminor-szeras",
  "imotekh-the-stormlord": "imotekh-the-stormlord",
  "nemesor-zahndrekh": "nemesor-zahndrekh",
  "orikan-the-diviner": "orikan-the-diviner",
  "the-silent-king": "the-silent-king",
  "trazyn-the-infinite": "trazyn-the-infinite",
  "vargard-obyron": "vargard-obyron",

  // Orks
  "boss-snikrot": "boss-snikrot",
  "boss-zagstruk": "boss-zagstruk",
  "da-red-gobbo-with-icon-of-da-revolushun": "da-red-gobbo",
  "ghazghkull-thraka": "ghazghkull-thraka",
  "kaptin-badrukk": "kaptin-badrukk",
  "mad-dok-grotsnik": "mad-dok-grotsnik",
  "mozrog-skragbad": "mozrog-skragbad",
  "ufthak-blackhawk": "ufthak-blackhawk",
  "wazdakka-gutsmek": "wazdakka-gutsmek",
  "zodgrod-wortsnagga": "zodgrod-wortsnagga",

  // Space Marines
  "korsarro-khan": "korsarro-khan",
  "lion-el-jonson": "lion-el-jonson",
  "roboute-guilliman": "roboute-guilliman",
  "suboden-khan": "suboden-khan",
  "caanok-var": "caanok-var",

  // T'au Empire
  "aun-shi": "aun-shi",
  "aun-va": "aun-va",
  "commander-farsight": "commander-farsight",
  "commander-shadowsun": "commander-shadowsun",
  "darkstrider": "darkstrider",
  "longstrike": "longstrike",
  "shas-o-r-alai": "shas-o-r-alai",

  // Thousand Sons
  "ahriman": "ahriman",
  "ahriman-on-disc-of-tzeentch": "ahriman",
  "magnus-the-red": "magnus-the-red",

  // Tyranids (Deathleaper also appears in Genestealer Cults)
  "deathleaper": "deathleaper",
  "old-one-eye": "old-one-eye",
  "the-red-terror": "the-red-terror",
  "the-swarmlord": "the-swarmlord",

  // World Eaters
  "angron": "angron",
  "kh-rn-the-betrayer": "kharn-the-betrayer",
  "lord-invocatus": "lord-invocatus",
};

export function epicHeroKey(id: string | undefined): string | undefined {
  return id ? EPIC_HEROES[id] : undefined;
}

export function isEpicHero(id: string | undefined): boolean {
  return epicHeroKey(id) !== undefined;
}
