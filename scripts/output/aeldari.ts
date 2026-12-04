import type { Unit } from "../../src/types/warhammer";

export const aeldariUnits: Unit[] = [

  {
    id: "corsair-cloud-dancer-band",
    name: "Corsair Cloud Dancer Band",
    faction: "aeldari",
    category: "mounted",
    points: 105,
    defaultWargear: [
      { id: "brace-of-pistols", name: "Brace of pistols", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "dark-lance", name: "Dark lance", image: "" },
      { id: "dissonance-cannon", name: "Dissonance cannon", image: "" },
      { id: "dissonance-pistol", name: "Dissonance pistol", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "splinter-cannon", name: "Splinter cannon", image: "" },
      { id: "void-sabre", name: "Void sabre", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "shining-spears",
    name: "Shining Spears",
    faction: "aeldari",
    category: "mounted",
    points: 120,
    defaultWargear: [
      { id: "laser-lance", name: "Laser lance", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
    ],
    wargear: [
      { id: "star-lance", name: "Star lance", image: "" },
      { id: "paragon-sabre", name: "Paragon sabre", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "shroud-runners",
    name: "Shroud Runners",
    faction: "aeldari",
    category: "mounted",
    points: 80,
    defaultWargear: [
      { id: "long-rifle", name: "Long rifle", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-pistol", name: "Shuriken pistol", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "skyweavers",
    name: "Skyweavers",
    faction: "aeldari",
    category: "mounted",
    points: 95,
    defaultWargear: [
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "star-bolas", name: "Star bolas", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "skyweaver-haywire-cannon", name: "Skyweaver haywire cannon", image: "" },
      { id: "zephyrglaive", name: "Zephyrglaive", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "warlock-skyrunners",
    name: "Warlock Skyrunners",
    faction: "aeldari",
    category: "mounted",
    points: 45,
    defaultWargear: [
      { id: "destructor", name: "Destructor", image: "" },
      { id: "shuriken-pistol", name: "Shuriken pistol", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "witchblade", name: "Witchblade", image: "" },
    ],
    wargear: [
      { id: "singing-spear", name: "Singing spear", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "windriders",
    name: "Windriders",
    faction: "aeldari",
    category: "mounted",
    points: 80,
    defaultWargear: [
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
    ],
    ledBy: ["farseer-skyrunner"],
  },

  {
    id: "ynnari-reavers",
    name: "Ynnari Reavers",
    faction: "aeldari",
    category: "mounted",
    points: 65,
    defaultWargear: [
      { id: "splinter-pistol", name: "Splinter pistol", image: "" },
      { id: "splinter-rifle", name: "Splinter rifle", image: "" },
      { id: "bladevanes", name: "Bladevanes", image: "" },
    ],
    wargear: [
      { id: "blaster", name: "Blaster", image: "" },
      { id: "heat-lance", name: "Heat lance", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "corsair-voidreavers",
    name: "Corsair Voidreavers",
    faction: "aeldari",
    category: "battleline",
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 65, 10: 110 },
    defaultWargear: [
      { id: "cv-shuriken-pistol", name: "Shuriken pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "cv-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
      { id: "cv-power-sword", name: "Power sword", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
    ],
    wargear: [
      { id: "cv-neuro-disruptor", name: "Neuro disruptor", image: "", sergeantOnly: true, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 2+", "ASSAULT", "PISTOL"] }] },
      { id: "cv-shuriken-rifle-sgt", name: "Shuriken rifle", image: "", sergeantOnly: true, profiles: [{ range: '24"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "RAPID FIRE 1"] }] },
      { id: "cv-mistshield", name: "Mistshield", image: "", sergeantOnly: true, note: "Mistshield: The bearer has a 4+ invulnerable save." },
      { id: "cv-shuriken-rifle", name: "Shuriken rifle", image: "", countable: true, maxCountByModelCount: { 5: 4, 10: 9 }, profiles: [{ range: '24"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "RAPID FIRE 1"] }] },
      { id: "cv-blaster", name: "Blaster", image: "", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["cv-shredder"], profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6+1", keywords: ["ASSAULT"] }] },
      { id: "cv-shredder", name: "Shredder", image: "", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["cv-blaster"], profiles: [{ range: '18"', attacks: "D6", skill: "N/A", strength: "6", ap: "0", damage: "1", keywords: ["ASSAULT", "TORRENT"] }] },
      { id: "cv-shuriken-cannon", name: "Shuriken cannon", image: "", countable: true, maxCountByModelCount: { 5: 0, 10: 1 }, maxCountReducedByWargear: ["cv-wraithcannon"], profiles: [{ range: '24"', attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["LETHAL HITS"] }] },
      { id: "cv-wraithcannon", name: "Wraithcannon", image: "", countable: true, maxCountByModelCount: { 5: 0, 10: 1 }, maxCountReducedByWargear: ["cv-shuriken-cannon"], profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "14", ap: "-4", damage: "D6+1" }] },
    ],
    wargearGroups: [
      ["cv-shuriken-pistol", "cv-neuro-disruptor", "cv-shuriken-rifle-sgt"],
    ],
    abilities: [
      {
        name: "Reavers of the Void",
        description: "Each time a model in this unit makes an attack, re-roll a Hit roll of 1. If the target of that attack is within range of an objective marker, you can re-roll the Hit roll instead.",
      },
    ],
    ledBy: ["khaarseth", "prince-yriel", "the-visarch", "yvraine"],
  },

  {
    id: "guardian-defenders",
    name: "Guardian Defenders",
    faction: "aeldari",
    category: "battleline",
    points: 100,
    defaultWargear: [
      { id: "shuriken-catapult", name: "Shuriken catapult", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "missile-launcher-starshot", name: "Missile launcher – starshot", image: "" },
      { id: "missile-launcher-sunburst", name: "Missile launcher – sunburst", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: ["autarch","eldrad-ulthran","farseer","the-visarch","warlock","yvraine"],
  },

  {
    id: "storm-guardians",
    name: "Storm Guardians",
    faction: "aeldari",
    category: "battleline",
    points: 100,
    defaultWargear: [
      { id: "shuriken-pistol", name: "Shuriken pistol", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "flamer", name: "Flamer", image: "" },
      { id: "fusion-gun", name: "Fusion gun", image: "" },
      { id: "power-sword", name: "Power sword", image: "" },
    ],
    ledBy: ["autarch","eldrad-ulthran","farseer","the-visarch","warlock","yvraine"],
  },

  {
    id: "ynnari-kabalite-warriors",
    name: "Ynnari Kabalite Warriors",
    faction: "aeldari",
    category: "battleline",
    points: 110,
    defaultWargear: [
      { id: "splinter-rifle", name: "Splinter rifle", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "blast-pistol", name: "Blast pistol", image: "" },
      { id: "blaster", name: "Blaster", image: "" },
      { id: "dark-lance", name: "Dark lance", image: "" },
      { id: "shredder", name: "Shredder", image: "" },
      { id: "splinter-cannon", name: "Splinter cannon", image: "" },
      { id: "splinter-pistol", name: "Splinter pistol", image: "" },
    ],
    ledBy: ["the-visarch","ynnari-archon","yvraine"],
  },

  {
    id: "ynnari-wyches",
    name: "Ynnari Wyches",
    faction: "aeldari",
    category: "battleline",
    points: 90,
    defaultWargear: [
      { id: "splinter-pistol", name: "Splinter pistol", image: "" },
      { id: "hekatarii-blade", name: "Hekatarii blade", image: "" },
    ],
    wargear: [
      { id: "blast-pistol", name: "Blast pistol", image: "" },
    ],
    ledBy: ["the-visarch","ynnari-succubus","yvraine"],
  },

  {
    id: "corsair-reaver-band",
    name: "Corsair Reaver Band",
    faction: "aeldari",
    category: "infantry",
    points: 125,
    defaultWargear: [
      { id: "brace-of-pistols", name: "Brace of pistols", image: "" },
      { id: "corsair-firearm", name: "Corsair firearm", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "aeldari-missile-launcher-starshot", name: "Aeldari missile launcher – starshot", image: "" },
      { id: "aeldari-missile-launcher-sunburst", name: "Aeldari missile launcher – sunburst", image: "" },
      { id: "blaster", name: "Blaster", image: "" },
      { id: "dark-lance", name: "Dark lance", image: "" },
      { id: "dissonance-pistol", name: "Dissonance pistol", image: "" },
      { id: "flamer", name: "Flamer", image: "" },
      { id: "fusion-gun", name: "Fusion gun", image: "" },
      { id: "shredder", name: "Shredder", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "splinter-cannon", name: "Splinter cannon", image: "" },
      { id: "void-sabre", name: "Void sabre", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "corsair-skyreaver-band",
    name: "Corsair Skyreavers",
    faction: "aeldari",
    category: "infantry",
    stats: { movement: '12"', toughness: "3", save: "5+", wounds: "1", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE", 'SCOUTS 7"'],
    points: 75,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 75, 10: 140 },
    defaultWargear: [
      { id: "csr-shuriken-pistol", name: "Shuriken pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "csr-corsair-blade", name: "Corsair blade", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
    ],
    wargear: [
      { id: "csr-blast-pistol", name: "Blast pistol", image: "", sergeantOnly: true, profiles: [{ range: '6"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "D3", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "csr-neuro-disruptor", name: "Neuro disruptor", image: "", sergeantOnly: true, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 2+", "ASSAULT", "PISTOL"] }] },
      { id: "csr-blaster", name: "Blaster & Close combat weapon", image: "", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["csr-flamer", "csr-fusion-gun", "csr-shredder"], combinedMaxByModelCount: { 5: 2, 10: 4 }, profiles: [
        { profileName: "Blaster", range: '18"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6+1", keywords: ["ASSAULT"] },
        { profileName: "Close combat weapon", range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "0", damage: "1" },
      ]},
      { id: "csr-flamer", name: "Flamer & Close combat weapon", image: "", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["csr-blaster", "csr-fusion-gun", "csr-shredder"], combinedMaxByModelCount: { 5: 2, 10: 4 }, profiles: [
        { profileName: "Flamer", range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["ASSAULT", "IGNORES COVER", "TORRENT"] },
        { profileName: "Close combat weapon", range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "0", damage: "1" },
      ]},
      { id: "csr-fusion-gun", name: "Fusion gun & Close combat weapon", image: "", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["csr-blaster", "csr-flamer", "csr-shredder"], combinedMaxByModelCount: { 5: 2, 10: 4 }, profiles: [
        { profileName: "Fusion gun", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6", keywords: ["ASSAULT", "MELTA 2"] },
        { profileName: "Close combat weapon", range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "0", damage: "1" },
      ]},
      { id: "csr-shredder", name: "Shredder & Close combat weapon", image: "", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["csr-blaster", "csr-flamer", "csr-fusion-gun"], combinedMaxByModelCount: { 5: 2, 10: 4 }, profiles: [
        { profileName: "Shredder", range: '18"', attacks: "D6", skill: "N/A", strength: "6", ap: "0", damage: "1", keywords: ["ASSAULT", "TORRENT"] },
        { profileName: "Close combat weapon", range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "0", damage: "1" },
      ]},
    ],
    wargearGroups: [
      ["csr-blast-pistol", "csr-neuro-disruptor"],
    ],
    sergeantOptionGroups: [
      { label: "Skyreaver Felarch: Replace shuriken pistol", ids: ["csr-blast-pistol", "csr-neuro-disruptor"] },
    ],
    abilities: [
      {
        name: "Raid and Run",
        description: "At the end of the Fight phase, if this unit was eligible to fight this phase, and is not within Engagement Range of one or more enemy units, it can make a Normal move of up to D3+3\". Otherwise, if this unit was eligible to fight this phase, this unit can make a Fall Back move of up to D3+3\".",
      },
    ],
    ledBy: [],
  },

  {
    id: "corsair-voidscarred",
    name: "Corsair Voidscarred",
    faction: "aeldari",
    category: "infantry",
    stats: { movement: '7"', toughness: "3", save: "4+", wounds: "1", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ['SCOUTS 7"'],
    points: 70,
    modelCountOptions: [5, 6, 7, 8, 9, 10],
    pointsByModelCount: { 5: 70, 6: 140, 7: 140, 8: 140, 9: 140, 10: 140 },
    defaultWargear: [
      { id: "cvs-shuriken-pistol", name: "Shuriken pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "cvs-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
      { id: "cvs-power-sword", name: "Power sword", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
    ],
    wargear: [
      { id: "cvs-neuro-disruptor", name: "Neuro disruptor", image: "", sergeantOnly: true, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 2+", "ASSAULT", "PISTOL"] }] },
      { id: "cvs-shuriken-rifle-sgt", name: "Shuriken rifle", image: "", sergeantOnly: true, profiles: [{ range: '24"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "RAPID FIRE 1"] }] },
      { id: "cvs-mistshield", name: "Mistshield", image: "", sergeantOnly: true, note: "Mistshield: The bearer has a 4+ invulnerable save." },
      { id: "cvs-shuriken-rifle", name: "Shuriken rifle", image: "", countable: true, maxCountByModelCount: { 5: 4, 6: 5, 7: 6, 8: 7, 9: 8, 10: 9 }, profiles: [{ range: '24"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "RAPID FIRE 1"] }] },
      { id: "cvs-blaster", name: "Blaster", image: "", countable: true, maxCountByModelCount: { 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 2 }, maxCountReducedByWargear: ["cvs-shredder"], profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6+1", keywords: ["ASSAULT"] }] },
      { id: "cvs-shredder", name: "Shredder", image: "", countable: true, maxCountByModelCount: { 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 2 }, maxCountReducedByWargear: ["cvs-blaster"], profiles: [{ range: '18"', attacks: "D6", skill: "N/A", strength: "6", ap: "0", damage: "1", keywords: ["ASSAULT", "TORRENT"] }] },
      { id: "cvs-shuriken-cannon", name: "Shuriken cannon", image: "", countable: true, maxCountByModelCount: { 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 1 }, maxCountReducedByWargear: ["cvs-wraithcannon"], profiles: [{ range: '24"', attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["LETHAL HITS"] }] },
      { id: "cvs-wraithcannon", name: "Wraithcannon", image: "", countable: true, maxCountByModelCount: { 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 1 }, maxCountReducedByWargear: ["cvs-shuriken-cannon"], profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "14", ap: "-4", damage: "D6+1" }] },
      { id: "cvs-long-rifle", name: "Long rifle", image: "", countable: true, maxCountByModelCount: { 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 1 }, profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "2", keywords: ["HEAVY", "PRECISION"] }] },
      { id: "cvs-fusion-pistol", name: "Fusion pistol", image: "", countable: true, maxCountByModelCount: { 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 1 }, profiles: [{ range: '6"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6", keywords: ["ASSAULT", "MELTA 2", "PISTOL"] }] },
      { id: "cvs-faolchu", name: "Faolchú", image: "", countable: true, maxCountByModelCount: { 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1 }, note: "Faolchú: Ranged weapons equipped by models in the bearer’s unit have the [IGNORES COVER] ability." },
      { id: "cvs-shade-runner", name: "Shade Runner – Paired Hekatarii blades", image: "", countable: true, maxCountByModelCount: { 5: 0, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1 }, profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "3", ap: "-2", damage: "1", keywords: ["TWIN-LINKED"] }] },
      { id: "cvs-way-seeker", name: "► Way Seeker – Executioner / Witch staff", image: "", countable: true, maxCountByModelCount: { 5: 0, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1 }, profiles: [{ profileName: "executioner", range: '18"', attacks: "3", skill: "3+", strength: "6", ap: "-2", damage: "D3", keywords: ["ANTI-INFANTRY 2+", "PSYCHIC"] }, { profileName: "witch staff", range: "Melee", attacks: "2", skill: "2+", strength: "3", ap: "0", damage: "D3", keywords: ["ANTI-INFANTRY 2+", "PSYCHIC"] }] },
      { id: "cvs-soul-weaver", name: "Soul Weaver – Channeller Stones", image: "", countable: true, maxCountByModelCount: { 5: 0, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1 }, note: "Channeller Stones: Once per turn, the first time a saving throw is failed for the bearer’s unit, change the Damage characteristic of that attack to 0." },
    ],
    wargearGroups: [
      ["cvs-neuro-disruptor", "cvs-shuriken-rifle-sgt"],
    ],
    abilities: [
      {
        name: "Piratical Raiders",
        description: "At the start of the battle, select one unit from your opponent’s army. Weapons equipped by models in this unit have the [LETHAL HITS] and [PRECISION] abilities while targeting that unit.",
      },
    ],
    ledBy: ["khaarseth", "prince-yriel", "the-visarch", "yvraine"],
  },

  {
    id: "d-cannon-platform",
    name: "D Cannon Platform",
    faction: "aeldari",
    category: "infantry",
    points: 125,
    defaultWargear: [
      { id: "d-cannon", name: "D-cannon", image: "" },
      { id: "shuriken-catapult", name: "Shuriken catapult", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "dark-reapers",
    name: "Dark Reapers",
    faction: "aeldari",
    category: "infantry",
    points: 90,
    defaultWargear: [
      { id: "reaper-launcher-starshot", name: "Reaper launcher – starshot", image: "" },
      { id: "reaper-launcher-starswarm", name: "Reaper launcher – starswarm", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "missile-launcher-starshot", name: "Missile launcher – starshot", image: "" },
      { id: "missile-launcher-sunburst", name: "Missile launcher – sunburst", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "tempest-launcher", name: "Tempest launcher", image: "" },
    ],
    ledBy: ["autarch","maugan-ra"],
  },

  {
    id: "dire-avengers",
    name: "Dire Avengers",
    faction: "aeldari",
    category: "infantry",
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 75, 10: 150 },
    defaultWargear: [
      { id: "da-avenger-shuriken-catapult", name: "Avenger shuriken catapult", image: "", profiles: [{ range: '18"', attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT"] }] },
      { id: "da-shuriken-pistol", name: "Shuriken pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "da-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Exarch melee options (replace Avenger shuriken catapult)
      { id: "da-exarch-diresword", name: "Diresword", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "da-exarch-power-glaive", name: "Power glaive", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-3", damage: "1" }] },
      // Exarch off-hand option (replace shuriken pistol)
      { id: "da-exarch-shimmershield", name: "Shimmershield", image: "", sergeantOnly: true, note: "The bearer has a 4+ invulnerable save." },
      // Aspect Shrine Token (note-linked ability item)
      { id: "da-aspect-shrine-token", name: "Aspect Shrine Token", image: "", note: "Once per battle for each Aspect Shrine token this unit has, you can change the result of one Hit roll or one Wound roll made for a model in this unit (excluding CHARACTER models) to an unmodified 6. Place an Aspect Shrine token next to the unit for each Aspect Shrine token it has, removing one each time this ability is used." },
    ],
    wargearGroups: [
      ["da-exarch-diresword", "da-exarch-power-glaive"],
    ],
    sergeantOptionGroups: [
      { label: "Exarch: Melee Options", ids: ["da-exarch-diresword", "da-exarch-power-glaive"] },
      { label: "Exarch: Off-hand", ids: ["da-exarch-shimmershield"] },
    ],
    notes: [
      {
        id: "da-aspect-shrine-token-note",
        text: "Aspect Shrine Token",
        checkbox: true,
        weaponId: "da-aspect-shrine-token",
      },
    ],
    abilities: [
      {
        name: "Bladestorm",
        description: "Ranged weapons equipped by models in this unit have the [SUSTAINED HITS 1] ability while targeting an enemy unit within half range.",
      },
    ],
    ledBy: ["asurmen","autarch"],
  },

  {
    id: "fire-dragons",
    name: "Fire Dragons",
    faction: "aeldari",
    category: "infantry",
    points: 110,
    defaultWargear: [
      { id: "dragon-fusion-gun", name: "Dragon fusion gun", image: "" },
      { id: "exarch-s-dragon-fusion-gun", name: "Exarch's Dragon fusion gun", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "dragon-fusion-pistol", name: "Dragon fusion pistol", image: "" },
      { id: "dragon-s-breath-flamer", name: "Dragon's breath flamer", image: "" },
      { id: "firepike", name: "Firepike", image: "" },
      { id: "dragon-axe", name: "Dragon axe", image: "" },
    ],
    ledBy: ["autarch","fuegan"],
  },

  {
    id: "howling-banshees",
    name: "Howling Banshees",
    faction: "aeldari",
    category: "infantry",
    points: 90,
    defaultWargear: [
      { id: "shuriken-pistol", name: "Shuriken pistol", image: "" },
      { id: "banshee-blade", name: "Banshee blade", image: "" },
    ],
    wargear: [
      { id: "triskele", name: "Triskele", image: "" },
      { id: "executioner", name: "Executioner", image: "" },
    ],
    ledBy: ["autarch","jain-zar"],
  },

  {
    id: "rangers",
    name: "Rangers",
    faction: "aeldari",
    category: "infantry",
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 55, 10: 110 },
    defaultWargear: [
      { id: "rangers-long-rifle", name: "Long rifle", image: "", profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "2", keywords: ["HEAVY", "PRECISION"] }] },
      { id: "rangers-shuriken-pistol", name: "Shuriken pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "rangers-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Path of the Outcast",
        description: "Once per turn, when an enemy unit ends a Normal, Advance or Fall Back move within 9\" of this unit, it can make a Normal move of up to D6\".",
      },
    ],
    ledBy: [],
  },

  {
    id: "shadow-spectres",
    name: "Shadow Spectres",
    faction: "aeldari",
    category: "infantry",
    points: 115,
    defaultWargear: [
      { id: "prism-rifle-dispersed", name: "Prism rifle – dispersed", image: "" },
      { id: "prism-rifle-focused", name: "Prism rifle – focused", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "shadow-weaver-platform",
    name: "Shadow Weaver Platform",
    faction: "aeldari",
    category: "infantry",
    points: 75,
    defaultWargear: [
      { id: "shadow-weaver", name: "Shadow weaver", image: "" },
      { id: "shuriken-catapult", name: "Shuriken catapult", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "striking-scorpions",
    name: "Striking Scorpions",
    faction: "aeldari",
    category: "infantry",
    points: 85,
    defaultWargear: [
      { id: "shuriken-pistol", name: "Shuriken pistol", image: "" },
      { id: "scorpion-chainsword", name: "Scorpion chainsword", image: "" },
      { id: "scorpion-s-claw", name: "Scorpion's claw", image: "" },
    ],
    wargear: [
      { id: "chainsabres", name: "Chainsabres", image: "" },
      { id: "biting-blade", name: "Biting blade", image: "" },
    ],
    ledBy: ["autarch"],
  },

  {
    id: "swooping-hawks",
    name: "Swooping Hawks",
    faction: "aeldari",
    category: "infantry",
    points: 85,
    defaultWargear: [
      { id: "hawk-s-talon", name: "Hawk's talon", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "exarch-s-lasblaster", name: "Exarch's lasblaster", image: "" },
      { id: "lasblaster", name: "Lasblaster", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "sunpistol", name: "Sunpistol", image: "" },
      { id: "power-sword", name: "Power sword", image: "" },
    ],
    ledBy: ["autarch-wayleaper","baharroth"],
  },

  {
    id: "troupe",
    name: "Troupe",
    faction: "aeldari",
    category: "infantry",
    stats: { movement: '8"', toughness: "3", save: "6+", wounds: "1", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    points: 85,
    modelCountOptions: [5, 6, 11, 12],
    pointsByModelCount: { 5: 85, 6: 100, 11: 190, 12: 205 },
    defaultWargear: [
      { id: "troupe-shuriken-pistol", name: "Shuriken pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "troupe-harlequins-blade", name: "Harlequin's blade", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    wargear: [
      { id: "troupe-harlequins-special-weapon", name: "Harlequin's special weapon", image: "", countable: true, maxCountByModelCount: { 5: 5, 6: 6, 11: 11, 12: 12 }, profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["DEVASTATING WOUNDS"] }] },
      { id: "troupe-power-sword", name: "Power sword", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1", keywords: ["DEVASTATING WOUNDS"] }] },
      { id: "troupe-neuro-disruptor", name: "Neuro disruptor", image: "", countable: true, maxCountByModelCount: { 5: 2, 6: 2, 11: 4, 12: 4 }, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 2+", "ASSAULT", "PISTOL"] }] },
      { id: "troupe-fusion-pistol", name: "Fusion pistol", image: "", countable: true, maxCountByModelCount: { 5: 2, 6: 2, 11: 4, 12: 4 }, profiles: [{ range: '6"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6", keywords: ["ASSAULT", "MELTA 2", "PISTOL"] }] },
    ],
    wargearGroups: [
      ["troupe-harlequins-blade", "troupe-harlequins-special-weapon"],
    ],
    sergeantOptionGroups: [
      { label: "Lead Player: Replace Harlequin's blade", ids: ["troupe-power-sword"] },
    ],
    abilities: [
      {
        name: "Dance of Death",
        description: "At the start of the Fight phase, select one of the following abilities for this unit to gain until the end of the phase:\n\nHero's Prowess: Each time a model in this unit makes an attack, re-roll a Hit roll of 1.\nVillain's Doom: Each time a model in this unit makes an attack, add 1 to the Wound roll.\nTrickster's Grace: Each time an attack targets this unit, subtract 1 from the Hit roll.",
      },
      {
        name: "Flip Belt",
        description: "Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore any vertical distance when determining the total distance the bearer can be moved during that move.",
      },
    ],
    ledBy: ["shadowseer", "troupe-master"],
  },

  {
    id: "vibro-cannon-platform",
    name: "Vibro Cannon Platform",
    faction: "aeldari",
    category: "infantry",
    points: 60,
    defaultWargear: [
      { id: "shuriken-catapult", name: "Shuriken catapult", image: "" },
      { id: "vibro-cannon", name: "Vibro cannon", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "warlock-conclave",
    name: "Warlock Conclave",
    faction: "aeldari",
    category: "infantry",
    points: 55,
    defaultWargear: [
      { id: "destructor", name: "Destructor", image: "" },
      { id: "shuriken-pistol", name: "Shuriken pistol", image: "" },
      { id: "witchblade", name: "Witchblade", image: "" },
    ],
    wargear: [
      { id: "singing-spear", name: "Singing spear", image: "" },
    ],
    ledBy: ["eldrad-ulthran","farseer"],
  },

  {
    id: "warp-spiders",
    name: "Warp Spiders",
    faction: "aeldari",
    category: "infantry",
    points: 95,
    defaultWargear: [
      { id: "death-spinner", name: "Death spinner", image: "" },
      { id: "exarch-s-death-spinner", name: "Exarch's death spinner", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "death-weavers", name: "Death weavers", image: "" },
      { id: "spinneret-rifle", name: "Spinneret rifle", image: "" },
      { id: "powerblade-array", name: "Powerblade array", image: "" },
      { id: "powerblades", name: "Powerblades", image: "" },
    ],
    ledBy: ["autarch-wayleaper","lhykhis"],
  },

  {
    id: "webway-gate",
    name: "Webway Gate",
    faction: "aeldari",
    category: "infantry",
    points: 105,
    defaultWargear: [],
    wargear: [],
    ledBy: [],
  },

  {
    id: "wraithblades",
    name: "Wraithblades",
    faction: "aeldari",
    category: "infantry",
    points: 170,
    defaultWargear: [
      { id: "ghostswords", name: "Ghostswords", image: "" },
    ],
    wargear: [
      { id: "ghostaxe", name: "Ghostaxe", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "wraithguard",
    name: "Wraithguard",
    faction: "aeldari",
    category: "infantry",
    points: 170,
    defaultWargear: [
      { id: "wraithcannon", name: "Wraithcannon", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "d-scythe", name: "D-scythe", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "ynnari-incubi",
    name: "Ynnari Incubi",
    faction: "aeldari",
    category: "infantry",
    points: 75,
    defaultWargear: [
      { id: "demiklaives-single-blade", name: "Demiklaives – single blade", image: "" },
      { id: "demiklaives-dual-blades", name: "Demiklaives – dual blades", image: "" },
      { id: "klaive", name: "Klaive", image: "" },
    ],
    wargear: [],
    ledBy: ["the-visarch","ynnari-archon","yvraine"],
  },

  {
    id: "cobra",
    name: "Cobra",
    faction: "aeldari",
    category: "vehicle",
    points: 415,
    defaultWargear: [
      { id: "d-impaler", name: "D-impaler", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "aeldari-missile-launcher-sunburst", name: "Aeldari missile launcher – sunburst", image: "" },
      { id: "aeldari-missile-launcher-starshot", name: "Aeldari missile launcher – starshot", image: "" },
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "crimson-hunter",
    name: "Crimson Hunter",
    faction: "aeldari",
    category: "vehicle",
    points: 160,
    defaultWargear: [
      { id: "pulse-laser", name: "Pulse laser", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "bright-lance", name: "Bright lance", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "fire-prism",
    name: "Fire Prism",
    faction: "aeldari",
    category: "vehicle",
    points: 160,
    defaultWargear: [
      { id: "prism-cannon-dispersed-pulse", name: "Prism cannon – dispersed pulse", image: "" },
      { id: "prism-cannon-focused-lances", name: "Prism cannon – focused lances", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "firestorm",
    name: "Firestorm",
    faction: "aeldari",
    category: "vehicle",
    points: 115,
    defaultWargear: [
      { id: "firestorm-scatter-laser", name: "Firestorm scatter laser", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "hemlock-wraithfighter",
    name: "Hemlock Wraithfighter",
    faction: "aeldari",
    category: "vehicle",
    points: 155,
    defaultWargear: [
      { id: "heavy-d-scythe", name: "Heavy D-scythe", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "hornet",
    name: "Hornet",
    faction: "aeldari",
    category: "vehicle",
    points: 100,
    defaultWargear: [
      { id: "hornet-pulse-laser", name: "Hornet pulse laser", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "aeldari-missile-launcher-starshot", name: "Aeldari missile launcher – starshot", image: "" },
      { id: "aeldari-missile-launcher-sunburst", name: "Aeldari missile launcher – sunburst", image: "" },
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "lynx",
    name: "Lynx",
    faction: "aeldari",
    category: "vehicle",
    points: 180,
    defaultWargear: [
      { id: "lynx-pulsar", name: "Lynx pulsar", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "aeldari-missile-launcher-sunburst", name: "Aeldari missile launcher – sunburst", image: "" },
      { id: "aeldari-missile-launcher-starshot", name: "Aeldari missile launcher – starshot", image: "" },
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "night-spinner",
    name: "Night Spinner",
    faction: "aeldari",
    category: "vehicle",
    points: 190,
    defaultWargear: [
      { id: "doomweaver", name: "Doomweaver", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "nightwing",
    name: "Nightwing",
    faction: "aeldari",
    category: "vehicle",
    points: 150,
    defaultWargear: [
      { id: "twin-bright-lance", name: "Twin bright lance", image: "" },
      { id: "twin-shuriken-cannon", name: "Twin shuriken cannon", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "phoenix",
    name: "Phoenix",
    faction: "aeldari",
    category: "vehicle",
    points: 175,
    defaultWargear: [
      { id: "phoenix-missile-array", name: "Phoenix missile array", image: "" },
      { id: "phoenix-pulse-laser", name: "Phoenix pulse laser", image: "" },
      { id: "twin-shuriken-cannon", name: "Twin shuriken cannon", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "scorpion",
    name: "Scorpion",
    faction: "aeldari",
    category: "vehicle",
    points: 410,
    defaultWargear: [
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "twin-scorpion-pulsar", name: "Twin Scorpion pulsar", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "aeldari-missile-launcher-sunburst", name: "Aeldari missile launcher – sunburst", image: "" },
      { id: "aeldari-missile-launcher-starshot", name: "Aeldari missile launcher – starshot", image: "" },
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "vampire-hunter",
    name: "Vampire Hunter",
    faction: "aeldari",
    category: "vehicle",
    points: 460,
    defaultWargear: [
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "twin-pulse-laser", name: "Twin pulse laser", image: "" },
      { id: "twin-vampire-pulsar", name: "Twin Vampire pulsar", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "voidweaver",
    name: "Voidweaver",
    faction: "aeldari",
    category: "vehicle",
    stats: { movement: '14"', toughness: "6", save: "4+", wounds: "6", leadership: "6+", objectiveControl: "2", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE 1", "STEALTH"],
    points: 115,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 115 },
    defaultWargear: [
      { id: "voidweaver-shuriken-cannon", name: "Shuriken cannon", image: "", profiles: [{ range: '24"', attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["LETHAL HITS"] }] },
      { id: "voidweaver-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "voidweaver-haywire-cannon", name: "Voidweaver haywire cannon", image: "", profiles: [{ range: '24"', attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "3", keywords: ["ANTI-VEHICLE 4+", "DEVASTATING WOUNDS"] }] },
      { id: "voidweaver-prismatic-cannon", name: "Prismatic cannon", image: "", profiles: [
        { profileName: "► Prismatic cannon – dispersed pulse", range: '24"', attacks: "2D6", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] },
        { profileName: "► Prismatic cannon – focused lances", range: '24"', attacks: "2", skill: "3+", strength: "12", ap: "-3", damage: "4" },
      ]},
    ],
    wargearGroups: [
      ["voidweaver-haywire-cannon", "voidweaver-prismatic-cannon"],
    ],
    defaultSelectedWargear: ["voidweaver-haywire-cannon"],
    abilities: [
      {
        name: "Polychromatic Camouflage",
        description: "This unit can only be selected as the target of a ranged attack if the attacking model is within 18\".",
      },
    ],
    ledBy: [],
  },

  {
    id: "vypers",
    name: "Vypers",
    faction: "aeldari",
    category: "vehicle",
    points: 65,
    defaultWargear: [
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "missile-launcher-starshot", name: "Missile launcher – starshot", image: "" },
      { id: "missile-launcher-sunburst", name: "Missile launcher – sunburst", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "war-walkers",
    name: "War Walkers",
    faction: "aeldari",
    category: "vehicle",
    points: 95,
    defaultWargear: [
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "war-walker-feet", name: "War Walker feet", image: "" },
    ],
    wargear: [
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "missile-launcher-starshot", name: "Missile launcher – starshot", image: "" },
      { id: "missile-launcher-sunburst", name: "Missile launcher – sunburst", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "warp-hunter",
    name: "Warp Hunter",
    faction: "aeldari",
    category: "vehicle",
    points: 145,
    defaultWargear: [
      { id: "d-flail-blast", name: "D-flail – blast", image: "" },
      { id: "d-flail-rift", name: "D-flail – rift", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "wasp-assault-walker",
    name: "Wasp Assault Walker",
    faction: "aeldari",
    category: "vehicle",
    points: 95,
    defaultWargear: [
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "wasp-feet", name: "Wasp feet", image: "" },
    ],
    wargear: [
      { id: "aeldari-missile-launcher-starshot", name: "Aeldari missile launcher – starshot", image: "" },
      { id: "aeldari-missile-launcher-sunburst", name: "Aeldari missile launcher – sunburst", image: "" },
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "phantom-titan",
    name: "Phantom Titan",
    faction: "aeldari",
    category: "monster",
    points: 2100,
    defaultWargear: [
      { id: "d-bombard", name: "D-bombard", image: "" },
      { id: "phantom-pulsar", name: "Phantom pulsar", image: "" },
      { id: "phantom-starcannon", name: "Phantom starcannon", image: "" },
      { id: "voidstorm-missile-launcher", name: "Voidstorm missile launcher", image: "" },
      { id: "phantom-feet", name: "Phantom feet", image: "" },
    ],
    wargear: [
      { id: "pulse-laser", name: "Pulse laser", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "revenant-titan",
    name: "Revenant Titan",
    faction: "aeldari",
    category: "monster",
    points: 1100,
    defaultWargear: [
      { id: "cloudburst-missile-launcher", name: "Cloudburst missile launcher", image: "" },
      { id: "revenant-pulsar", name: "Revenant pulsar", image: "" },
      { id: "sonic-lance", name: "Sonic lance", image: "" },
      { id: "revenant-feet", name: "Revenant feet", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "skathach-wraithknight",
    name: "Skathach Wraithknight",
    faction: "aeldari",
    category: "monster",
    points: 490,
    defaultWargear: [
      { id: "inferno-lance", name: "Inferno lance", image: "" },
      { id: "titanic-feet", name: "Titanic feet", image: "" },
    ],
    wargear: [
      { id: "deathshroud-cannon-dispersed", name: "Deathshroud cannon – dispersed", image: "" },
      { id: "deathshroud-cannon-focused", name: "Deathshroud cannon – focused", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "wraithknight",
    name: "Wraithknight",
    faction: "aeldari",
    category: "monster",
    points: 435,
    defaultWargear: [
      { id: "suncannon", name: "Suncannon", image: "" },
      { id: "titanic-feet", name: "Titanic feet", image: "" },
    ],
    wargear: [
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "wraithknight-with-ghostglaive",
    name: "Wraithknight With Ghostglaive",
    faction: "aeldari",
    category: "monster",
    points: 420,
    defaultWargear: [
      { id: "titanic-ghostglaive-strike", name: "Titanic ghostglaive – strike", image: "" },
      { id: "titanic-ghostglaive-sweep", name: "Titanic ghostglaive – sweep", image: "" },
    ],
    wargear: [
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "wraithlord",
    name: "Wraithlord",
    faction: "aeldari",
    category: "monster",
    points: 140,
    defaultWargear: [
      { id: "shuriken-catapult", name: "Shuriken catapult", image: "" },
      { id: "wraithbone-fists", name: "Wraithbone fists", image: "" },
    ],
    wargear: [
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "missile-launcher-starshot", name: "Missile launcher – starshot", image: "" },
      { id: "missile-launcher-sunburst", name: "Missile launcher – sunburst", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "wraithseer",
    name: "Wraithseer",
    faction: "aeldari",
    category: "monster",
    points: 160,
    defaultWargear: [
      { id: "destructor", name: "Destructor", image: "" },
      { id: "ghostspear-sweep", name: "Ghostspear – sweep", image: "" },
      { id: "ghostspear-strike", name: "Ghostspear – strike", image: "" },
    ],
    wargear: [
      { id: "aeldari-missile-launcher-sunburst", name: "Aeldari missile launcher – sunburst", image: "" },
      { id: "aeldari-missile-launcher-starshot", name: "Aeldari missile launcher – starshot", image: "" },
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
      { id: "wraithseer-d-cannon", name: "Wraithseer D-cannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "falcon",
    name: "Falcon",
    faction: "aeldari",
    category: "transport",
    points: 130,
    defaultWargear: [
      { id: "pulse-laser", name: "Pulse laser", image: "" },
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "bright-lance", name: "Bright lance", image: "" },
      { id: "missile-launcher-starshot", name: "Missile launcher – starshot", image: "" },
      { id: "missile-launcher-sunburst", name: "Missile launcher – sunburst", image: "" },
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "starcannon", name: "Starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "starweaver",
    name: "Starweaver",
    faction: "aeldari",
    category: "transport",
    stats: { movement: '14"', toughness: "6", save: "4+", wounds: "6", leadership: "6+", objectiveControl: "2", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE 1", "FIRING DECK 6"],
    points: 70,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 70 },
    laterUnitsPoints: { fromUnit: 4, points: 80 },
    transportCapacity: 6,
    defaultWargear: [
      { id: "starweaver-shuriken-cannon", name: "Shuriken cannon", image: "", profiles: [{ range: '24"', attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["LETHAL HITS"] }] },
      { id: "starweaver-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Rapid Embarkation",
        description: "At the end of the Fight phase, if there are no models currently embarked within this TRANSPORT, you can select one friendly HARLEQUINS INFANTRY unit that has 6 or fewer models that is wholly within 6\" of this TRANSPORT. Unless that unit is within Engagement Range of one or more enemy units, it can embark within this TRANSPORT. That unit can embark within this TRANSPORT in a turn it disembarked from this TRANSPORT.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 6 HARLEQUINS INFANTRY models.",
      },
    ],
    ledBy: [],
  },

  {
    id: "vampire-raider",
    name: "Vampire Raider",
    faction: "aeldari",
    category: "transport",
    points: 430,
    defaultWargear: [
      { id: "scatter-laser", name: "Scatter laser", image: "" },
      { id: "twin-pulse-laser", name: "Twin pulse laser", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "wave-serpent",
    name: "Wave Serpent",
    faction: "aeldari",
    category: "transport",
    points: 125,
    defaultWargear: [
      { id: "shuriken-cannon", name: "Shuriken cannon", image: "" },
      { id: "twin-shuriken-cannon", name: "Twin shuriken cannon", image: "" },
      { id: "twin-shuriken-catapult", name: "Twin shuriken catapult", image: "" },
      { id: "wraithbone-hull", name: "Wraithbone hull", image: "" },
    ],
    wargear: [
      { id: "twin-missile-launcher-starshot", name: "Twin missile launcher – starshot", image: "" },
      { id: "twin-missile-launcher-sunburst", name: "Twin missile launcher – sunburst", image: "" },
      { id: "twin-bright-lance", name: "Twin bright lance", image: "" },
      { id: "twin-scatter-laser", name: "Twin scatter laser", image: "" },
      { id: "twin-starcannon", name: "Twin starcannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "ynnari-raider",
    name: "Ynnari Raider",
    faction: "aeldari",
    category: "transport",
    points: 80,
    defaultWargear: [
      { id: "dark-lance", name: "Dark lance", image: "" },
      { id: "bladevanes", name: "Bladevanes", image: "" },
    ],
    wargear: [
      { id: "disintegrator-cannon", name: "Disintegrator cannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "ynnari-venom",
    name: "Ynnari Venom",
    faction: "aeldari",
    category: "transport",
    points: 70,
    defaultWargear: [
      { id: "splinter-cannon", name: "Splinter cannon", image: "" },
      { id: "twin-splinter-rifle", name: "Twin splinter rifle", image: "" },
      { id: "bladevanes", name: "Bladevanes", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "starfangs",
    name: "Starfangs",
    faction: "aeldari",
    category: "vehicle",
    stats: { movement: '14"', toughness: "6", save: "3+", wounds: "6", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE 1", 'SCOUTS 7"'],
    points: 70,
    modelCountOptions: [1, 2],
    pointsByModelCount: { 1: 70, 2: 140 },
    defaultWargear: [
      { id: "starfangs-disintegrator-cannon", name: "Disintegrator cannon", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "6", ap: "-3", damage: "2", keywords: ["ASSAULT"] }] },
      { id: "starfangs-grenade-launcher", name: "Starfang grenade launcher", image: "", profiles: [{ range: '36"', attacks: "D3", skill: "3+", strength: "6", ap: "-3", damage: "2", keywords: ["ASSAULT", "BLAST"] }] },
      { id: "starfangs-wraithbone-hull", name: "Wraithbone hull", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Hallucinogen Grenades",
        description: "At the start of your opponent's Shooting phase, this unit can use this ability. If it does, select one AELDARI INFANTRY unit from your army visible to and within 36\" of this unit: until the end of the phase, that unit has the Stealth ability.",
      },
    ],
    ledBy: [],
  },

];
