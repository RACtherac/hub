import type { Unit } from "../../src/types/warhammer";

export const astraMilitarumUnits: Unit[] = [

  {
    id: "attilan-rough-riders",
    name: "Attilan Rough Riders",
    faction: "astra-militarum",
    category: "mounted",
    stats: { movement: '12"', toughness: "4", save: "4+", wounds: "2", leadership: "7+", objectiveControl: "1" },
    points: 60,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 60, 10: 120 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 65, 10: 125 } },
    defaultWargear: [
      { id: "arr-lasgun", name: "Lasgun", image: "", profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "arr-laspistol", name: "Laspistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "arr-hunting-lance", name: "Hunting lance", image: "", profiles: [
        { profileName: "Frag tip", range: "Melee", attacks: "D6", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["LANCE"] },
        { profileName: "Melta tip", range: "Melee", attacks: "1", skill: "3+", strength: "9", ap: "-4", damage: "D6", keywords: ["LANCE"] },
      ] },
      { id: "arr-steeds-hooves", name: "Steed's hooves", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["EXTRA ATTACKS"] }] },
    ],
    wargear: [
      { id: "arr-goad-lance", name: "Goad lance", image: "", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["LANCE"] }] },
      { id: "arr-power-sabre", name: "Power sabre", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
    ],
    abilities: [
      {
        name: "Horsemasters",
        description: "This unit is eligible to shoot and declare a charge in a turn in which it Fell Back.",
      },
    ],
    ledBy: ["lord-solar-leontus"],
  },

  {
    id: "death-riders",
    name: "Death Riders",
    faction: "astra-militarum",
    category: "mounted",
    stats: { movement: '10"', toughness: "4", save: "4+", wounds: "2", leadership: "7+", objectiveControl: "1" },
    points: 60,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 60, 10: 110 },
    image5: "/Warhammerimages/Astra militarium/death riders5.png",
    image10: "/Warhammerimages/Astra militarium/Death riders10.png",
    abilities: [
      {
        name: "Screening Line",
        description: "In your opponent's Movement phase, if an enemy unit ends a move within 8\" of this unit, if this unit is not within Engagement Range of one or more enemy units, this unit can make a Normal move of up to 6\".",
      },
    ],
    defaultWargear: [
      { id: "death-rider-lascarbine", name: "Death Rider lascarbine", image: "", profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["ASSAULT"] }] },
      { id: "frag-lance", name: "Frag lance", image: "", profiles: [{ range: "Melee", attacks: "D6", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["LANCE"] }] },
      { id: "power-sabre", name: "Power sabre", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "steeds-savage-claws", name: "Steed's savage claws", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "4", ap: "-1", damage: "1", keywords: ["EXTRA ATTACKS"] }] },
    ],
    wargear: [],
    ledBy: ["lord-marshal-dreir","lord-solar-leontus"],
  },

  {
    id: "mukaali-riders",
    name: "Mukaali Riders",
    faction: "astra-militarum",
    category: "mounted",
    points: 110,
    defaultWargear: [
      { id: "laspistol", name: "Laspistol", image: "" },
      { id: "hunting-lance", name: "Hunting lance", image: "" },
      { id: "stomping-feet", name: "Stomping feet", image: "" },
    ],
    wargear: [
      { id: "flamer", name: "Flamer", image: "" },
      { id: "grenade-launcher-frag", name: "Grenade launcher – frag", image: "" },
      { id: "grenade-launcher-krak", name: "Grenade launcher – krak", image: "" },
      { id: "meltagun", name: "Meltagun", image: "" },
      { id: "plasma-gun-standard", name: "Plasma gun – standard", image: "" },
      { id: "plasma-gun-supercharge", name: "Plasma gun – supercharge", image: "" },
      { id: "chainsword", name: "Chainsword", image: "" },
      { id: "power-weapon", name: "Power weapon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "tauros-assault-vehicle",
    name: "Tauros Assault Vehicle",
    faction: "astra-militarum",
    category: "mounted",
    points: 50,
    defaultWargear: [
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "armoured-frame", name: "Armoured frame", image: "" },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
      { id: "tauros-grenade-launcher-frag", name: "Tauros grenade launcher – frag", image: "" },
      { id: "tauros-grenade-launcher-krak", name: "Tauros grenade launcher – krak", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "tauros-venator",
    name: "Tauros Venator",
    faction: "astra-militarum",
    category: "mounted",
    points: 55,
    defaultWargear: [
      { id: "twin-multi-laser", name: "Twin multi-laser", image: "" },
      { id: "armoured-frame", name: "Armoured frame", image: "" },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
      { id: "twin-lascannon", name: "Twin lascannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "cadian-shock-troops",
    name: "Cadian Shock Troops",
    faction: "astra-militarum",
    category: "battleline",
    stats: { movement: '6"', toughness: "3", save: "5+", wounds: "1", leadership: "7+", objectiveControl: "2" },
    points: 70,
    modelCountOptions: [10, 20],
    pointsByModelCount: { 10: 70, 20: 145 },
    abilities: [
      {
        name: "Shock Troops",
        description: "At the end of your Command phase, if this unit is within range of an objective marker you control, that objective marker remains under your control until your opponent's Level of Control over that objective marker is greater than yours at the end of a phase.",
      },
      {
        name: "Vox-caster",
        description: "Each time you target the bearer's unit with a Stratagem, roll one D6, adding 1 to the result if there are one or more friendly OFFICER models within 6\": on a 5+, you gain 1CP.",
        requiresNote: "cadian-vox-caster-note",
      },
    ],
    defaultWargear: [
      { id: "lasgun", name: "Lasgun", image: "", profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "laspistol", name: "Laspistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "flamer", name: "Flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      {
        id: "grenade-launcher",
        name: "Grenade launcher",
        image: "",
        profiles: [
          { profileName: "Frag", range: '24"', attacks: "D3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] },
          { profileName: "Krak", range: '24"', attacks: "1", skill: "4+", strength: "9", ap: "-2", damage: "D3" },
        ],
      },
      { id: "meltagun", name: "Meltagun", image: "", profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      {
        id: "plasma-gun",
        name: "Plasma gun",
        image: "",
        profiles: [
          { profileName: "Standard", range: '24"', attacks: "1", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["RAPID FIRE 1"] },
          { profileName: "Supercharge", range: '24"', attacks: "1", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "RAPID FIRE 1"] },
        ],
      },
      { id: "bolt-pistol", name: "Bolt pistol", image: "", sergeantOnly: true, profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "sgt-chainsword", name: "Chainsword", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
      { id: "sergeants-autogun", name: "Sergeant's autogun", image: "", sergeantOnly: true, profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargearGroups: [
      ["bolt-pistol", "sergeants-autogun"],
      ["sgt-chainsword", "sergeants-autogun"],
    ],
    sergeantOptionGroups: [
      { label: "Sergeant Wargear", ids: ["bolt-pistol", "sgt-chainsword", "sergeants-autogun"] },
    ],
    noteGroupLimitsByModelCount: { "cadian-special-weapons": { 10: 2, 20: 4 } },
    notes: [
      {
        id: "cadian-vox-caster-note",
        text: "Vox-caster",
        checkbox: true,
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/vox-caster.png",
      },
      {
        id: "cadian-flamer-note",
        text: "Flamer",
        checkbox: true,
        weaponId: "flamer",
        noteGroup: "cadian-special-weapons",
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/flamer.png",
      },
      {
        id: "cadian-grenade-launcher-note",
        text: "Grenade launcher",
        checkbox: true,
        weaponId: "grenade-launcher",
        noteGroup: "cadian-special-weapons",
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/grenade-launcher.png",
      },
      {
        id: "cadian-meltagun-note",
        text: "Meltagun",
        checkbox: true,
        weaponId: "meltagun",
        noteGroup: "cadian-special-weapons",
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/meltagun.png",
      },
      {
        id: "cadian-plasma-gun-note",
        text: "Plasma gun",
        checkbox: true,
        weaponId: "plasma-gun",
        noteGroup: "cadian-special-weapons",
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/plasma-gun.png",
      },
    ],
    ledBy: ["cadian-castellan","cadian-command-squad","commissar","commissar-graves-on-foot","commissar-yarrick","lord-solar-leontus","ministorum-priest","nork-deddog","ogryn-bodyguard","primaris-psyker","tech-priest-enginseer","ursula-creed","inquisitor","inquisitor-coteaz","inquisitor-draxus","inquisitor-greyfax"],
  },

  {
    id: "catachan-jungle-fighters",
    name: "Catachan Jungle Fighters",
    faction: "astra-militarum",
    category: "battleline",
    stats: { movement: '6"', toughness: "3", save: "5+", wounds: "1", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ['SCOUTS 6"'],
    points: 70,
    modelCountOptions: [10, 20],
    pointsByModelCount: { 10: 70, 20: 135 },
    abilities: [
      {
        name: "Jungle Fighters",
        description: "Each time a model in this unit makes a melee attack, if this unit made a Charge move or was charged this turn, add 1 to the Wound roll.",
      },
      {
        name: "Vox-caster",
        description: "Each time you target the bearer's unit with a Stratagem, roll one D6, adding 1 to the result if there are one or more friendly OFFICER models within 6\": on a 5+, you gain 1CP.",
        requiresNote: "catachan-vox-caster-note",
      },
    ],
    defaultWargear: [
      { id: "lasgun", name: "Lasgun", image: "", profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "laspistol", name: "Laspistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "flamer", name: "Flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
    ],
    notes: [
      {
        id: "catachan-vox-caster-note",
        text: "Vox-caster",
        checkbox: true,
        maxCountByModelCount: { 10: 1, 20: 2 },
      },
      {
        // 1 flamer per 5 models
        id: "catachan-flamer-note",
        text: "Flamer",
        checkbox: true,
        weaponId: "flamer",
        maxCountByModelCount: { 10: 2, 20: 4 },
      },
    ],
    ledBy: ["catachan-command-squad","commissar","commissar-graves-on-foot","commissar-yarrick","lord-solar-leontus","ministorum-priest","nork-deddog","ogryn-bodyguard","primaris-psyker","tech-priest-enginseer","inquisitor","inquisitor-coteaz","inquisitor-draxus","inquisitor-greyfax"],
  },

  {
    id: "death-korps-of-krieg",
    name: "Death Korps Of Krieg",
    faction: "astra-militarum",
    category: "battleline",
    stats: { movement: '6"', toughness: "3", save: "5+", wounds: "1", leadership: "7+", objectiveControl: "2" },
    points: 70,
    modelCountOptions: [10, 20],
    pointsByModelCount: { 10: 70, 20: 135 },
    defaultWargear: [
      { id: "lasgun", name: "Lasgun", image: "", profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "laspistol", name: "Laspistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "chainsword", name: "Chainsword", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargearLabel: "Kriegsmen Wargear",
    wargear: [
      { id: "flamer", name: "Flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      {
        id: "grenade-launcher",
        name: "Grenade launcher",
        image: "",
        profiles: [
          { profileName: "Frag", range: '24"', attacks: "D3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] },
          { profileName: "Krak", range: '24"', attacks: "1", skill: "4+", strength: "9", ap: "-2", damage: "D3" },
        ],
      },
      { id: "long-las", name: "Long-las", image: "", profiles: [{ range: '36"', attacks: "1", skill: "4+", strength: "4", ap: "-2", damage: "2", keywords: ["HEAVY", "PRECISION"] }] },
      { id: "meltagun", name: "Meltagun", image: "", profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      {
        id: "plasma-gun",
        name: "Plasma gun",
        image: "",
        profiles: [
          { profileName: "Standard", range: '24"', attacks: "1", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["RAPID FIRE 1"] },
          { profileName: "Supercharge", range: '24"', attacks: "1", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "RAPID FIRE 1"] },
        ],
      },
      { id: "bolt-pistol", name: "Bolt pistol", image: "", sergeantOnly: true, profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      {
        id: "plasma-pistol",
        name: "Plasma pistol",
        image: "",
        sergeantOnly: true,
        profiles: [
          { profileName: "Standard", range: '12"', attacks: "1", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
          { profileName: "Supercharge", range: '12"', attacks: "1", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
        ],
      },
      { id: "wm-chainsword", name: "Chainsword", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
      { id: "power-sword", name: "Power weapon", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "4", ap: "-2", damage: "1" }] },
      {
        id: "boltgun-and-ccw",
        name: "Boltgun & close combat weapon",
        image: "",
        sergeantOnly: true,
        profiles: [
          { profileName: "Boltgun", range: '24"', attacks: "1", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] },
          { profileName: "Close combat weapon", range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" },
        ],
      },
    ],
    wargearGroups: [
      ["bolt-pistol", "plasma-pistol", "boltgun-and-ccw"],
      ["wm-chainsword", "power-sword", "boltgun-and-ccw"],
    ],
    sergeantOptionGroups: [
      { label: "Watchmaster Wargear", ids: ["bolt-pistol", "plasma-pistol", "wm-chainsword", "power-sword", "boltgun-and-ccw"] },
    ],
    noteGroupLimitsByModelCount: { "krieg-special-weapons": { 10: 2, 20: 4 } },
    notes: [
      {
        id: "medi-pack-note",
        text: "Medi-pack",
        checkbox: true,
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/medi-pack.png",
      },
      {
        id: "krieg-vox-caster-note",
        text: "Vox-caster",
        checkbox: true,
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/vox-caster.png",
      },
      {
        id: "krieg-flamer-note",
        text: "Flamer",
        checkbox: true,
        weaponId: "flamer",
        noteGroup: "krieg-special-weapons",
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/flamer.png",
      },
      {
        id: "krieg-grenade-launcher-note",
        text: "Grenade launcher",
        checkbox: true,
        weaponId: "grenade-launcher",
        noteGroup: "krieg-special-weapons",
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/grenade-launcher.png",
      },
      {
        id: "krieg-long-las-note",
        text: "Long-las",
        checkbox: true,
        weaponId: "long-las",
        noteGroup: "krieg-special-weapons",
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/long-las.png",
      },
      {
        id: "krieg-meltagun-note",
        text: "Meltagun",
        checkbox: true,
        weaponId: "meltagun",
        noteGroup: "krieg-special-weapons",
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/meltagun.png",
      },
      {
        id: "krieg-plasma-gun-note",
        text: "Plasma gun",
        checkbox: true,
        weaponId: "plasma-gun",
        noteGroup: "krieg-special-weapons",
        maxCountByModelCount: { 10: 1, 20: 2 },
        image: "/Warhammerimages/AstraMilitarum/plasma-gun.png",
      },
    ],
    abilities: [
      {
        name: "Grim Demeanour",
        description: "Each time a model in this unit makes an attack, add 1 to the Hit roll if this unit is below its Starting Strength, and add 1 to the Wound roll as well if this unit is Below Half-strength.",
      },
      {
        name: "Death Korps Medi-pack",
        description: "At the start of your Command phase, if the bearer's unit is below its Starting Strength, you can return up to D3 destroyed Death Korps Troopers to this unit (if this unit contains two models equipped with a Death Korps medi-pack, return up to D3+1 destroyed Death Korps Troopers to this unit instead).",
        requiresNote: "medi-pack-note",
      },
      {
        name: "Vox-caster",
        description: "Each time you target the bearer's unit with a Stratagem, roll one D6, adding 1 to the result if there are one or more friendly OFFICER models within 6\": on a 5+, you gain 1CP.",
        requiresNote: "krieg-vox-caster-note",
      },
    ],
    ledBy: ["commissar","commissar-graves-on-foot","commissar-yarrick","krieg-command-squad","lord-solar-leontus","ministorum-priest","nork-deddog","ogryn-bodyguard","primaris-psyker","tech-priest-enginseer","inquisitor","inquisitor-coteaz","inquisitor-draxus","inquisitor-greyfax"],
  },

  {
    id: "aegis-defence-line",
    name: "Aegis Defence Line",
    faction: "astra-militarum",
    category: "infantry",
    points: 145,
    defaultWargear: [],
    wargear: [],
    ledBy: [],
  },

  {
    id: "artillery-team",
    name: "Artillery Team",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '3"', toughness: "7", save: "3+", wounds: "10", leadership: "7+", objectiveControl: "3" },
    points: 95,
    modelCountOptions: [1],
    defaultSelectedWargear: ["heavy-mortar"],
    abilities: [
      {
        name: "Remorseless Barrage",
        description: "In your Shooting phase, after this model has shot, if one or more of those attacks made with an Indirect Fire weapon scored a hit against an enemy unit, that unit must take a Battle-shock test (if an INFANTRY unit is hit by one or more attacks made by a multiple rocket launcher, they must subtract 1 from their Battle-shock test when doing so).",
      },
    ],
    defaultWargear: [
      { id: "lasgun", name: "Lasgun", image: "", profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "crew-close-combat-weapons", name: "Crew close combat weapons", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "heavy-mortar", name: "Heavy mortar", image: "", profiles: [{ range: '48"', attacks: "D6+3", skill: "5+", strength: "8", ap: "-1", damage: "2", keywords: ["BLAST", "HEAVY", "INDIRECT FIRE"] }] },
      { id: "siege-cannon", name: "Siege cannon", image: "", profiles: [{ range: '48"', attacks: "D6", skill: "5+", strength: "12", ap: "-2", damage: "3", keywords: ["BLAST", "HEAVY", "INDIRECT FIRE"] }] },
      { id: "heavy-quad-launcher", name: "Heavy quad launcher", image: "", profiles: [{ range: '48"', attacks: "2D6", skill: "5+", strength: "5", ap: "0", damage: "1", keywords: ["BLAST", "HEAVY", "INDIRECT FIRE", "TWIN-LINKED"] }] },
      { id: "multiple-rocket-launcher", name: "Multiple rocket launcher", image: "", profiles: [{ range: '48"', attacks: "D6+3", skill: "5+", strength: "2", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 3+", "BLAST", "HEAVY", "INDIRECT FIRE"] }] },
    ],
    wargearGroups: [["heavy-mortar", "siege-cannon", "heavy-quad-launcher", "multiple-rocket-launcher"]],
    ledBy: [],
  },

  {
    id: "bullgryn-squad",
    name: "Bullgryn Squad",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '6"', toughness: "6", save: "3+", wounds: "3", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ["FEEL NO PAIN 6+"],
    points: 90,
    modelCountOptions: [3, 6],
    pointsByModelCount: { 3: 90, 6: 200 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 3: 120, 6: 230 } },
    abilities: [
      {
        name: "Wall of Muscle",
        description: "Each time an attack is allocated to a model in this unit, subtract 1 from the Damage characteristic of that attack.",
      },
    ],
    defaultWargear: [
      {
        id: "bullgryn-close-combat-weapon",
        name: "Close combat weapon",
        image: "",
        profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "0", damage: "1" }],
      },
    ],
    wargear: [
      {
        id: "bullgryn-grenadier-gauntlet",
        name: "Grenadier gauntlet",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3, 6: 6 },
        maxCountReducedByWargear: ["bullgryn-maul"],
        profiles: [{ range: '18"', attacks: "D6", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] }],
      },
      {
        id: "bullgryn-maul",
        name: "Bullgryn maul",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3, 6: 6 },
        maxCountReducedByWargear: ["bullgryn-grenadier-gauntlet"],
        profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "7", ap: "-1", damage: "2" }],
      },
      {
        id: "bullgryn-slabshield",
        name: "Slabshield",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3, 6: 6 },
        maxCountReducedByWargear: ["bullgryn-brute-shield"],
        note: "The bearer has a Wounds characteristic of 4.",
      },
      {
        id: "bullgryn-brute-shield",
        name: "Brute shield",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3, 6: 6 },
        maxCountReducedByWargear: ["bullgryn-slabshield"],
        note: "The bearer has a 4+ invulnerable save.",
      },
    ],
    ledBy: [],
  },

  {
    id: "cadian-heavy-weapons-squad",
    name: "Cadian Heavy Weapons Squad",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '6"', toughness: "3", save: "5+", wounds: "2", leadership: "7+", objectiveControl: "2" },
    points: 65,
    modelCountOptions: [3],
    abilities: [
      {
        name: "Covering Fire",
        description: "Each time you target this unit with the Fire Overwatch Stratagem, while resolving that Stratagem, hits are scored on unmodified Hit rolls of 5+, or on unmodified Hit rolls of 4+ instead if this unit is within 6\" of one or more friendly PLATOON units.",
      },
      {
        name: "Embarking",
        description: "While embarked within a TRANSPORT, each model takes up the space of 2 models, and each weapon equipped by these models is considered to be 2 models' weapons for the purposes of the Firing Deck ability.",
      },
    ],
    defaultWargear: [
      {
        id: "chws-laspistol",
        name: "Laspistol",
        image: "",
        profiles: [{ range: '12"', attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "chws-close-combat-weapons",
        name: "Weapons team close combat weapons",
        image: "",
        profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1" }],
      },
    ],
    wargear: [
      {
        id: "chws-heavy-bolter",
        name: "Heavy bolter",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3, 5: 3 },
        maxCountReducedByWargear: ["chws-autocannon", "chws-lascannon", "chws-missile-launcher", "chws-mortar"],
        profiles: [{ range: '36"', attacks: "3", skill: "5+", strength: "5", ap: "-1", damage: "2", keywords: ["HEAVY", "SUSTAINED HITS 1"] }],
      },
      {
        id: "chws-autocannon",
        name: "Autocannon",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3, 5: 3 },
        maxCountReducedByWargear: ["chws-heavy-bolter", "chws-lascannon", "chws-missile-launcher", "chws-mortar"],
        profiles: [{ range: '48"', attacks: "2", skill: "5+", strength: "9", ap: "-1", damage: "3", keywords: ["HEAVY"] }],
      },
      {
        id: "chws-lascannon",
        name: "Lascannon",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3, 5: 3 },
        maxCountReducedByWargear: ["chws-heavy-bolter", "chws-autocannon", "chws-missile-launcher", "chws-mortar"],
        profiles: [{ range: '48"', attacks: "1", skill: "5+", strength: "12", ap: "-3", damage: "D6+1", keywords: ["HEAVY"] }],
      },
      {
        id: "chws-missile-launcher",
        name: "Missile launcher",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3, 5: 3 },
        maxCountReducedByWargear: ["chws-heavy-bolter", "chws-autocannon", "chws-lascannon", "chws-mortar"],
        profiles: [
          { profileName: "Frag", range: '48"', attacks: "D6", skill: "5+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST", "HEAVY"] },
          { profileName: "Krak", range: '48"', attacks: "1", skill: "5+", strength: "9", ap: "-2", damage: "D6", keywords: ["HEAVY"] },
        ],
      },
      {
        id: "chws-mortar",
        name: "Mortar",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3, 5: 3 },
        maxCountReducedByWargear: ["chws-heavy-bolter", "chws-autocannon", "chws-lascannon", "chws-missile-launcher"],
        profiles: [{ range: '48"', attacks: "D6", skill: "5+", strength: "5", ap: "0", damage: "1", keywords: ["BLAST", "HEAVY", "INDIRECT FIRE"] }],
      },
    ],
    transportSlots: 2,
    ledBy: [],
  },

  {
    id: "cadian-recon-squad",
    name: "Cadian Recon Squad",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '6"', toughness: "3", save: "5+", wounds: "1", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ["INFILTRATORS", "STEALTH"],
    points: 80,
    modelCountOptions: [10],
    abilities: [
      {
        name: "Independent Operatives",
        description: "Each time an Order is issued to this unit, that Order affects this unit until a new Order is issued to this unit, or until this unit becomes Battle-shocked, or until the battle ends (whichever happens first).",
      },
      {
        name: "Vox-caster",
        description: "Each time you target the bearer's unit with a Stratagem, roll one D6, adding 1 to the result if there are one or more friendly OFFICER models within 6\": on a 5+, you gain 1CP.",
        requiresNote: "recon-vox-note",
      },
      {
        name: "Vox-relay Beacon",
        description: "At the start of the battle, you can set up one Vox-relay Beacon token for this unit anywhere on the battlefield that is not in your opponent's deployment zone. While a friendly ASTRA MILITARUM REGIMENT unit is within 6\" of that token, OFFICER units from your army can issue orders to that REGIMENT unit as if the OFFICER unit was within 6\" of it. At the end of every phase, if an enemy unit is within 1\" of a Vox-relay Beacon token you set up, that token is removed from the battlefield.",
        requiresNote: "recon-vox-note",
      },
    ],
    defaultWargear: [
      { id: "recon-lasgun", name: "Lasgun", image: "", profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["ASSAULT", "RAPID FIRE 1"] }] },
      { id: "recon-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "recon-autostubber", name: "Autostubber", image: "", profiles: [{ range: '24"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "recon-plasma-gun", name: "Plasma gun", image: "", profiles: [
        { profileName: "Standard", range: '24"', attacks: "1", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["RAPID FIRE 1"] },
        { profileName: "Supercharge", range: '24"', attacks: "1", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "RAPID FIRE 1"] },
      ]},
      { id: "recon-meltagun", name: "Meltagun", image: "", profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      { id: "recon-long-las", name: "Long-las", image: "", profiles: [{ range: '36"', attacks: "1", skill: "4+", strength: "4", ap: "-2", damage: "2", keywords: ["HEAVY", "PRECISION"] }] },
      { id: "recon-missile-launcher", name: "Missile launcher", image: "", profiles: [
        { profileName: "Frag", range: '48"', attacks: "D6", skill: "5+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST", "HEAVY"] },
        { profileName: "Krak", range: '48"', attacks: "1", skill: "5+", strength: "9", ap: "-2", damage: "D6", keywords: ["HEAVY"] },
      ]},
      { id: "recon-laspistol", name: "Laspistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
    ],
    notes: [
      {
        id: "recon-autostubber-note",
        text: "One Recon Trooper can replace their lasgun with 1 autostubber.",
        checkbox: true,
        weaponId: "recon-autostubber",
      },
      {
        id: "recon-special-weapon-note",
        text: "One Recon Trooper can replace their lasgun with one of the following:",
        checkbox: true,
        weaponIds: ["recon-plasma-gun", "recon-meltagun"],
      },
      {
        id: "recon-long-las-note",
        text: "Up to one Recon Trooper can replace their lasgun with 1 long-las.",
        checkbox: true,
        weaponId: "recon-long-las",
      },
      {
        id: "recon-vox-note",
        text: "One Recon Trooper equipped with a lasgun can be equipped with 1 vox-caster and 1 vox-relay beacon.",
        checkbox: true,
      },
      // "You can select one of the following options": a second long-las OR a weapons team
      {
        id: "recon-long-las-2-note",
        text: "Option: up to one more Recon Trooper can replace their lasgun with 1 long-las.",
        checkbox: true,
        weaponId: "recon-long-las",
        exclusiveWith: "recon-weapons-team-note",
      },
      {
        id: "recon-weapons-team-note",
        text: "Option: weapons team — one model takes 1 laspistol, another takes 1 missile launcher and 1 laspistol (both replace lasguns).",
        checkbox: true,
        triggersWargear: ["recon-missile-launcher", "recon-laspistol"],
        exclusiveWith: "recon-long-las-2-note",
      },
    ],
    ledBy: [],
  },

  {
    id: "catachan-heavy-weapons-squad",
    name: "Catachan Heavy Weapons Squad",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '6"', toughness: "3", save: "5+", wounds: "2", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ['SCOUTS 6"'],
    points: 70,
    modelCountOptions: [3],
    abilities: [
      {
        name: "Bring it Down!",
        description: "Each time a model in this unit makes a ranged attack that targets a MONSTER or VEHICLE unit, re-roll a Hit roll of 1 and re-roll a Wound roll of 1.",
      },
      {
        name: "Embarking",
        description: "While embarked within a TRANSPORT, each model takes up the space of 2 models, and each weapon equipped by these models is considered to be 2 models' weapons for the purposes of the Firing Deck ability.",
      },
    ],
    defaultWargear: [
      { id: "lasgun", name: "Lasgun", image: "", profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "weapons-team-close-combat-weapons", name: "Weapons team close combat weapons", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      {
        id: "heavy-bolter",
        name: "Heavy bolter",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3 },
        maxCountReducedByWargear: ["autocannon", "lascannon", "missile-launcher", "mortar"],
        profiles: [{ range: '36"', attacks: "3", skill: "5+", strength: "5", ap: "-1", damage: "2", keywords: ["HEAVY", "SUSTAINED HITS 1"] }],
      },
      {
        id: "autocannon",
        name: "Autocannon",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3 },
        maxCountReducedByWargear: ["heavy-bolter", "lascannon", "missile-launcher", "mortar"],
        profiles: [{ range: '48"', attacks: "2", skill: "5+", strength: "9", ap: "-1", damage: "3", keywords: ["HEAVY"] }],
      },
      {
        id: "lascannon",
        name: "Lascannon",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3 },
        maxCountReducedByWargear: ["heavy-bolter", "autocannon", "missile-launcher", "mortar"],
        profiles: [{ range: '48"', attacks: "1", skill: "5+", strength: "12", ap: "-3", damage: "D6+1", keywords: ["HEAVY"] }],
      },
      {
        id: "missile-launcher",
        name: "Missile launcher",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3 },
        maxCountReducedByWargear: ["heavy-bolter", "autocannon", "lascannon", "mortar"],
        profiles: [
          { profileName: "Frag", range: '48"', attacks: "D6", skill: "5+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST", "HEAVY"] },
          { profileName: "Krak", range: '48"', attacks: "1", skill: "5+", strength: "9", ap: "-2", damage: "D6", keywords: ["HEAVY"] },
        ],
      },
      {
        id: "mortar",
        name: "Mortar",
        image: "",
        countable: true,
        maxCountByModelCount: { 3: 3 },
        maxCountReducedByWargear: ["heavy-bolter", "autocannon", "lascannon", "missile-launcher"],
        profiles: [{ range: '48"', attacks: "D6", skill: "5+", strength: "5", ap: "0", damage: "1", keywords: ["BLAST", "HEAVY", "INDIRECT FIRE"] }],
      },
    ],
    transportSlots: 2,
    ledBy: [],
  },

  {
    id: "death-korps-grenadier-squad",
    name: "Death Korps Grenadier Squad",
    faction: "astra-militarum",
    category: "infantry",
    points: 110,
    defaultWargear: [
      { id: "sergeant-s-pistol", name: "Sergeant's pistol", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
      { id: "sergeant-s-close-combat-weapon", name: "Sergeant's close combat weapon", image: "" },
    ],
    wargear: [
      { id: "flamer", name: "Flamer", image: "" },
      { id: "grenade-launcher-frag", name: "Grenade launcher – frag", image: "" },
      { id: "grenade-launcher-krak", name: "Grenade launcher – krak", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "meltagun", name: "Meltagun", image: "" },
      { id: "plasma-gun-standard", name: "Plasma gun – standard", image: "" },
      { id: "plasma-gun-supercharge", name: "Plasma gun – supercharge", image: "" },
      { id: "sniper-rifle", name: "Sniper rifle", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "earthshaker-platform",
    name: "Earthshaker Platform",
    faction: "astra-militarum",
    category: "infantry",
    points: 110,
    defaultWargear: [
      { id: "earthshaker-cannon", name: "Earthshaker cannon", image: "" },
      { id: "close-combat-weapons", name: "Close combat weapons", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "elysian-sniper-squad",
    name: "Elysian Sniper Squad",
    faction: "astra-militarum",
    category: "infantry",
    points: 65,
    defaultWargear: [
      { id: "lasgun", name: "Lasgun", image: "" },
      { id: "sniper-rifle", name: "Sniper rifle", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "field-ordnance-battery",
    name: "Field Ordnance Battery",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '3"', toughness: "5", save: "4+", wounds: "6", leadership: "7+", objectiveControl: "2" },
    points: 90,
    modelCountOptions: [2],
    abilities: [
      {
        name: "Rearm, Reload, Fire",
        description: "While this unit is being affected by an Order, provided it Remained Stationary this turn, all Heavy weapons equipped by models in this unit have the [SUSTAINED HITS 1] ability.",
      },
    ],
    defaultWargear: [
      {
        id: "fob-lasgun",
        name: "Lasgun",
        image: "",
        profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }],
      },
      {
        id: "fob-laspistol",
        name: "Laspistol",
        image: "",
        profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "fob-close-combat-weapons",
        name: "Battery close combat weapons",
        image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "3", ap: "0", damage: "1" }],
      },
    ],
    wargear: [
      {
        id: "fob-malleus-rocket-launcher",
        name: "Malleus rocket launcher",
        image: "",
        countable: true,
        maxCountByModelCount: { 2: 2, 5: 2 },
        maxCountReducedByWargear: ["fob-bombast-field-gun", "fob-heavy-lascannon"],
        profiles: [{ range: '48"', attacks: "D6+6", skill: "5+", strength: "6", ap: "-1", damage: "1", keywords: ["BLAST", "HEAVY"] }],
      },
      {
        id: "fob-bombast-field-gun",
        name: "Bombast field gun",
        image: "",
        points: 10,
        countable: true,
        maxCountByModelCount: { 2: 2, 5: 2 },
        maxCountReducedByWargear: ["fob-malleus-rocket-launcher", "fob-heavy-lascannon"],
        profiles: [{ range: '48"', attacks: "D6", skill: "5+", strength: "7", ap: "-1", damage: "2", keywords: ["BLAST", "HEAVY", "INDIRECT FIRE"] }],
      },
      {
        id: "fob-heavy-lascannon",
        name: "Heavy lascannon",
        image: "",
        countable: true,
        maxCountByModelCount: { 2: 2, 5: 2 },
        maxCountReducedByWargear: ["fob-malleus-rocket-launcher", "fob-bombast-field-gun"],
        profiles: [{ range: '48"', attacks: "2", skill: "5+", strength: "14", ap: "-3", damage: "D6+1", keywords: ["HEAVY"] }],
      },
    ],
    ledBy: [],
  },

  {
    id: "heavy-mortar-team",
    name: "Heavy Mortar Team",
    faction: "astra-militarum",
    category: "infantry",
    points: 50,
    defaultWargear: [
      { id: "heavy-mortar", name: "Heavy mortar", image: "" },
      { id: "close-combat-weapons", name: "Close combat weapons", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "heavy-quad-launcher-team",
    name: "Heavy Quad Launcher Team",
    faction: "astra-militarum",
    category: "infantry",
    points: 50,
    defaultWargear: [
      { id: "heavy-quad-launcher", name: "Heavy quad launcher", image: "" },
      { id: "close-combat-weapons", name: "Close combat weapons", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "hydra-platform",
    name: "Hydra Platform",
    faction: "astra-militarum",
    category: "infantry",
    points: 95,
    defaultWargear: [
      { id: "hydra-quad-autocannon", name: "Hydra quad autocannon", image: "" },
      { id: "close-combat-weapons", name: "Close combat weapons", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "kasrkin",
    name: "Kasrkin",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '6"', toughness: "3", save: "4+", wounds: "1", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ['SCOUTS 6"'],
    points: 105,
    laterUnitsPoints: { fromUnit: 3, points: 120 },
    modelCountOptions: [10],
    defaultWargear: [
      {
        id: "hot-shot-lasgun",
        name: "Hot-shot lasgun",
        image: "",
        profiles: [{ range: '24"', attacks: "1", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["RAPID FIRE 1"] }],
      },
      {
        id: "close-combat-weapon",
        name: "Close combat weapon",
        image: "",
        profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: [] }],
      },
    ],
    wargear: [
      {
        id: "hot-shot-laspistol",
        name: "Hot-shot laspistol",
        image: "",
        profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "bolt-pistol",
        name: "Bolt pistol",
        image: "",
        sergeantOnly: true,
        profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "flamer",
        name: "Flamer",
        image: "",
        profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }],
      },
      {
        id: "grenade-launcher",
        name: "Grenade launcher",
        image: "",
        profiles: [
          { profileName: "Frag", range: '24"', attacks: "D3", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] },
          { profileName: "Krak", range: '24"', attacks: "1", skill: "3+", strength: "9", ap: "-2", damage: "D3", keywords: [] },
        ],
      },
      {
        id: "hot-shot-marksman-rifle",
        name: "Hot-shot marksman rifle",
        image: "",
        profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "4", ap: "-2", damage: "3", keywords: ["HEAVY", "PRECISION"] }],
      },
      {
        id: "hot-shot-volley-gun",
        name: "Hot-shot volley gun",
        image: "",
        profiles: [{ range: '30"', attacks: "2", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }],
      },
      {
        id: "meltagun",
        name: "Meltagun",
        image: "",
        profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }],
      },
      {
        id: "plasma-gun",
        name: "Plasma gun",
        image: "",
        profiles: [
          { profileName: "Standard", range: '24"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["RAPID FIRE 1"] },
          { profileName: "Supercharge", range: '24"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "RAPID FIRE 1"] },
        ],
      },
      {
        id: "plasma-pistol",
        name: "Plasma pistol",
        image: "",
        sergeantOnly: true,
        profiles: [
          { profileName: "Standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
          { profileName: "Supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
        ],
      },
      {
        id: "sgt-chainsword",
        name: "Chainsword",
        image: "",
        sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: [] }],
      },
      {
        id: "power-weapon",
        name: "Power weapon",
        image: "",
        sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "4", ap: "-2", damage: "1", keywords: [] }],
      },
    ],
    wargearGroups: [
      ["bolt-pistol", "plasma-pistol"],
      ["sgt-chainsword", "power-weapon"],
    ],
    noteGroupLimits: { "special-weapons": 4 },
    notes: [
      {
        id: "vox-caster-note",
        text: "Vox-caster",
        checkbox: true,
        image: "/Warhammerimages/AstraMilitarum/vox-caster.png",
      },
      {
        id: "laspistol-melta-mine-note",
        text: "1 hot-shot laspistol & 1 melta mine",
        checkbox: true,
        weaponId: "hot-shot-laspistol",
        image: "/Warhammerimages/AstraMilitarum/melta-mine.png",
      },
      {
        id: "marksman-rifle-note",
        text: "Hot-shot marksman rifle",
        checkbox: true,
        weaponId: "hot-shot-marksman-rifle",
        image: "/Warhammerimages/AstraMilitarum/hot-shot-marksman-rifle.png",
      },
      {
        id: "flamer-note",
        text: "Flamer",
        checkbox: true,
        weaponId: "flamer",
        noteGroup: "special-weapons",
        maxCountByModelCount: { 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/flamer.png",
      },
      {
        id: "grenade-launcher-note",
        text: "Grenade launcher",
        checkbox: true,
        weaponId: "grenade-launcher",
        noteGroup: "special-weapons",
        maxCountByModelCount: { 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/grenade-launcher.png",
      },
      {
        id: "hot-shot-volley-gun-note",
        text: "Hot-shot volley gun",
        checkbox: true,
        weaponId: "hot-shot-volley-gun",
        noteGroup: "special-weapons",
        maxCountByModelCount: { 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/hot-shot-volley-gun.png",
      },
      {
        id: "meltagun-note",
        text: "Meltagun",
        checkbox: true,
        weaponId: "meltagun",
        noteGroup: "special-weapons",
        maxCountByModelCount: { 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/meltagun.png",
      },
      {
        id: "plasma-gun-note",
        text: "Plasma gun",
        checkbox: true,
        weaponId: "plasma-gun",
        noteGroup: "special-weapons",
        maxCountByModelCount: { 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/plasma-gun.png",
      },
    ],
    abilities: [
      {
        name: "Warrior Elite",
        description: "Once per battle round, at the start of any phase, you can select one Order to affect this unit until the start of your next Command phase, in addition to any other Orders issued to this unit by an OFFICER model this battle round.",
      },
      {
        name: "Vox-caster",
        description: "Each time you target the bearer's unit with a Stratagem, roll one D6, adding 1 to the result if there are one or more friendly OFFICER models within 6\": on a 5+, you gain 1CP.",
        requiresNote: "vox-caster-note",
      },
      {
        name: "Melta Mine",
        description: "Once per battle, at the start of any phase, you can select one enemy unit within 3\" of the bearer and roll one D6: on a 2+, that enemy unit suffers D3 mortal wounds, or 2D3 mortal wounds instead if it is a VEHICLE unit.",
        requiresNote: "laspistol-melta-mine-note",
      },
    ],
    ledBy: ["cadian-castellan","commissar","commissar-graves-on-foot","commissar-yarrick","lord-solar-leontus","ministorum-priest","primaris-psyker","tech-priest-enginseer","ursula-creed"],
  },

  {
    id: "krieg-combat-engineers",
    name: "Krieg Combat Engineers",
    faction: "astra-militarum",
    category: "infantry",
    modelCountOptions: [5, 10],
    image5: "/Warhammerimages/Astra militarium/combat enginer-5.png",
    image10: "/Warhammerimages/Astra militarium/combat enginer-10.png",
    stats: { movement: '6"', toughness: "3", save: "4+", wounds: "1", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ['SCOUTS 6"'],
    points: 65,
    pointsByModelCount: { 5: 65, 10: 95 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 75, 10: 105 } },
    defaultWargear: [],
    wargear: [
      {
        id: "eng-autopistol",
        name: "Autopistol",
        image: "",
        countable: true,
        maxCountByModelCount: { 5: 4, 10: 9 },
        maxCountReducedByWargear: ["eng-combat-shotgun", "eng-flamer", "eng-remote-mine"],
        profiles: [
          { range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] },
          { profileName: "Trench club", range: "Melee", attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1" },
        ],
      },
      {
        id: "eng-combat-shotgun",
        name: "Combat shotgun",
        image: "/Warhammerimages/Astra militarium/Kreig combat shotgun.png",
        countable: true,
        maxCountByModelCount: { 5: 4, 10: 9 },
        maxCountReducedByWargear: ["eng-autopistol", "eng-flamer", "eng-remote-mine"],
        profiles: [
          { range: '12"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["ASSAULT"] },
          { profileName: "Close combat weapon", range: "Melee", attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1" },
        ],
      },
      {
        id: "eng-flamer",
        name: "Flamer",
        image: "/Warhammerimages/Astra militarium/Kreig combat flamer.png",
        countable: true,
        maxCountByModelCount: { 5: 1, 10: 1 },
        profiles: [
          { range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] },
          { profileName: "Close combat weapon", range: "Melee", attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1" },
        ],
      },
      {
        // Bearer keeps its autopistol and swaps the trench club for a close combat weapon
        id: "eng-remote-mine",
        name: "Remote Mine",
        image: "/Warhammerimages/Astra militarium/combat enginer mine.png",
        countable: true,
        maxCountByModelCount: { 5: 1, 10: 1 },
        profiles: [
          { profileName: "Autopistol", range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] },
          { profileName: "Close combat weapon", range: "Melee", attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1" },
        ],
        note: "Once per battle, at the start of your Shooting phase, you can select one enemy unit within 9\" of and visible to the bearer and roll one D6: on a 3+, that enemy unit suffers D3 mortal wounds, or 2D3 mortal wounds instead if it is a VEHICLE or FORTIFICATIONS unit. Designer's Note: Place a Remote Mine token next to the unit, removing it once this ability has been used.",
      },
      {
        id: "eng-sgt-autopistol",
        name: "Autopistol",
        image: "",
        sergeantOnly: true,
        profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "eng-sgt-bolt-pistol",
        name: "Bolt pistol",
        image: "",
        sergeantOnly: true,
        profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "eng-sgt-hand-flamer",
        name: "Hand flamer",
        image: "",
        sergeantOnly: true,
        profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "3", ap: "0", damage: "1", keywords: ["IGNORES COVER", "PISTOL", "TORRENT"] }],
      },
      {
        id: "eng-sgt-plasma-pistol",
        name: "Plasma pistol",
        image: "/Warhammerimages/Astra militarium/Kreig plasma pistol.png",
        sergeantOnly: true,
        profiles: [
          { profileName: "Standard", range: '12"', attacks: "1", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
          { profileName: "Supercharge", range: '12"', attacks: "1", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
        ],
      },
      {
        id: "eng-sgt-trench-club",
        name: "Trench club",
        image: "",
        sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1" }],
      },
      {
        id: "eng-sgt-chainsword",
        name: "Chainsword",
        image: "/Warhammerimages/Astra militarium/Kreig chainsword.png",
        sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "3", ap: "0", damage: "1" }],
      },
      {
        id: "eng-sgt-power-weapon",
        name: "Power weapon",
        image: "",
        sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "4", ap: "-2", damage: "1" }],
      },
    ],
    wargearGroups: [
      ["eng-sgt-autopistol", "eng-sgt-bolt-pistol", "eng-sgt-hand-flamer", "eng-sgt-plasma-pistol"],
      ["eng-sgt-trench-club", "eng-sgt-chainsword", "eng-sgt-power-weapon"],
    ],
    sergeantOptionGroups: [
      { label: "Watchmaster Ranged", ids: ["eng-sgt-autopistol", "eng-sgt-bolt-pistol", "eng-sgt-hand-flamer", "eng-sgt-plasma-pistol"] },
      { label: "Watchmaster Melee", ids: ["eng-sgt-trench-club", "eng-sgt-chainsword", "eng-sgt-power-weapon"] },
    ],
    defaultSelectedWargear: ["eng-sgt-autopistol", "eng-sgt-trench-club"],
    abilities: [
      {
        name: "Grenadiers",
        description: "Once per turn, you can target this unit with the Explosives Stratagem for 0CP.",
      },
    ],
    ledBy: ["commissar","commissar-graves-on-foot","commissar-yarrick","krieg-command-squad","lord-solar-leontus","ministorum-priest","nork-deddog","ogryn-bodyguard","primaris-psyker","tech-priest-enginseer"],
  },

  {
    id: "krieg-heavy-weapons-squad",
    name: "Krieg Heavy Weapons Squad",
    faction: "astra-militarum",
    category: "infantry",
    modelStats: [
      { name: "Heavy Weapons Gunner", stats: { movement: '4"', toughness: "3", save: "4+", wounds: "2", leadership: "7+", objectiveControl: "1" } },
      { name: "Fire Coordinator", stats: { movement: '6"', toughness: "3", save: "5+", wounds: "1", leadership: "7+", objectiveControl: "1" } },
    ],
    points: 70,
    modelCountOptions: [4],
    image: "",
    abilities: [
      {
        name: "Final Duty",
        description: "While the Fire Coordinator model is on the battlefield, each time a Heavy Weapons Gunner model is destroyed, roll one D6: on a 3+, do not remove it from play. The destroyed model can shoot after the attacking model's unit has finished making its attacks, and is then removed from play.",
      },
      {
        name: "Embarking",
        description: "While embarked within a TRANSPORT, each Heavy Weapons Gunner model takes up the space of 2 models, and each weapon equipped by these models is considered to be 2 models' weapons for the purposes of the Firing Deck ability.",
      },
    ],
    defaultWargear: [
      {
        id: "khws-laspistol",
        name: "Laspistol",
        image: "",
        profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "khws-close-combat-weapon",
        name: "Close combat weapon",
        image: "",
        profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }],
      },
    ],
    wargear: [
      {
        id: "khws-lascannon",
        name: "Lascannon",
        image: "",
        countable: true,
        maxCountByModelCount: { 4: 3, 5: 3 },
        maxCountReducedByWargear: ["khws-krieg-heavy-flamer", "khws-twin-krieg-heavy-stubber"],
        profiles: [{ range: '48"', attacks: "1", skill: "5+", strength: "12", ap: "-3", damage: "D6+1", keywords: ["HEAVY"] }],
      },
      {
        id: "khws-krieg-heavy-flamer",
        name: "Krieg heavy flamer",
        image: "",
        points: 5,
        countable: true,
        maxCountByModelCount: { 4: 3, 5: 3 },
        maxCountReducedByWargear: ["khws-lascannon", "khws-twin-krieg-heavy-stubber"],
        profiles: [{ range: '18"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "2", keywords: ["IGNORES COVER", "TORRENT"] }],
      },
      {
        id: "khws-twin-krieg-heavy-stubber",
        name: "Twin Krieg heavy stubber",
        image: "",
        countable: true,
        maxCountByModelCount: { 4: 3, 5: 3 },
        maxCountReducedByWargear: ["khws-lascannon", "khws-krieg-heavy-flamer"],
        profiles: [{ range: '48"', attacks: "3", skill: "5+", strength: "6", ap: "-1", damage: "1", keywords: ["HEAVY", "RAPID FIRE 3", "TWIN-LINKED"] }],
      },
    ],
    transportSlots: 2,
    ledBy: [],
  },

  {
    id: "manticore-platform",
    name: "Manticore Platform",
    faction: "astra-militarum",
    category: "infantry",
    points: 95,
    defaultWargear: [
      { id: "storm-eagle-rockets", name: "Storm eagle rockets", image: "" },
      { id: "close-combat-weapons", name: "Close combat weapons", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "munitorum-servitors",
    name: "Munitorum Servitors",
    faction: "astra-militarum",
    category: "infantry",
    points: 35,
    defaultWargear: [
      { id: "servitor-s-servo-arm", name: "Servitor's servo-arm", image: "" },
    ],
    wargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "multi-melta", name: "Multi-melta", image: "" },
      { id: "plasma-cannon-standard", name: "Plasma cannon – standard", image: "" },
      { id: "plasma-cannon-supercharge", name: "Plasma cannon – supercharge", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "ogryn-squad",
    name: "Ogryn Squad",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '6"', toughness: "6", save: "5+", wounds: "3", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ["FEEL NO PAIN 6+"],
    points: 60,
    modelCountOptions: [3, 6],
    pointsByModelCount: { 3: 60, 6: 120 },
    abilities: [
      {
        name: "Point-blank Barrage",
        description: "Each time a model in this unit makes a ranged attack that targets the closest eligible target, improve the Armour Penetration characteristic of that attack by 1.",
      },
    ],
    defaultWargear: [
      {
        id: "ripper-gun",
        name: "Ripper gun",
        image: "",
        profiles: [
          { profileName: "Ranged", range: '18"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["RAPID FIRE 3"] },
          { profileName: "Melee", range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-1", damage: "1" },
        ],
      },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "quartermaster-cadre-squad",
    name: "Quartermaster Cadre Squad",
    faction: "astra-militarum",
    category: "infantry",
    points: 45,
    defaultWargear: [
      { id: "quartermaster-s-pistol", name: "Quartermaster's pistol", image: "" },
      { id: "quartermaster-s-close-combat-weapon", name: "Quartermaster's close combat weapon", image: "" },
    ],
    wargear: [
      { id: "medical-scalpels", name: "Medical scalpels", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "rapier-laser-destroyer-battery",
    name: "Rapier Laser Destroyer Battery",
    faction: "astra-militarum",
    category: "infantry",
    points: 70,
    defaultWargear: [
      { id: "laser-destroyer", name: "Laser destroyer", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "ratlings",
    name: "Ratlings",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '6"', toughness: "2", save: "6+", wounds: "1", leadership: "8+", objectiveControl: "1" },
    coreAbilities: ["INFILTRATORS", "STEALTH"],
    points: 60,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 60, 10: 100 },
    defaultWargear: [
      { id: "ratlings-sniper-rifle", name: "Sniper rifle", image: "", profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "4", ap: "-2", damage: "2", keywords: ["HEAVY", "PRECISION"] }] },
      { id: "ratlings-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "5+", strength: "2", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "ratlings-tankstopper-rifle", name: "Tankstopper rifle", image: "", showForModelCounts: [10], profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "9", ap: "-3", damage: "D6", keywords: ["HEAVY"] }] },
      { id: "ratlings-demolition-gear", name: "Demolition gear", image: "", showForModelCounts: [10], note: "Demolition Gear: The bearer's unit has the GRENADES keyword." },
      { id: "ratlings-battlemutt", name: "Ratling Battlemutt", image: "", showForModelCounts: [10], note: "Ratling Battlemutt: Once per battle, when this unit is selected to shoot, it can use this ability. If it does, until the end of the phase, ranged weapons equipped by models in this unit have the [LETHAL HITS] ability. Designer's Note: Place a Ratling Battlemutt token next to the unit, removing it once this ability has been used." },
    ],
    abilities: [
      {
        name: "Shoot Sharp and Scarper",
        description: "In your Shooting phase, after this unit has shot, if it is not within Engagement Range of any enemy units, it can make a Normal move as if it were your Movement phase. If it does, until the end of the turn, this unit is not eligible to declare a charge.",
      },
    ],
    ledBy: [],
  },

  {
    id: "regimental-attach-s",
    name: "Regimental Attach S",
    faction: "astra-militarum",
    category: "infantry",
    points: 40,
    defaultWargear: [
      { id: "laspistol", name: "Laspistol", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "astropath-s-stave", name: "Astropath's stave", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "sabre-weapons-battery",
    name: "Sabre Weapons Battery",
    faction: "astra-militarum",
    category: "infantry",
    points: 45,
    defaultWargear: [
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "twin-autocannon", name: "Twin autocannon", image: "" },
      { id: "twin-heavy-stubber", name: "Twin heavy stubber", image: "" },
      { id: "twin-lascannon", name: "Twin lascannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "tempestus-aquilons",
    name: "Tempestus Aquilons",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '6"', toughness: "3", save: "4+", wounds: "1", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE"],
    points: 95,
    modelCountOptions: [10],
    pointsByModelCount: { 10: 95 },
    defaultWargear: [
      { id: "ta-hot-shot-lascarbine", name: "Hot-shot lascarbine", image: "", profiles: [{ range: '18"', attacks: "2", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["ASSAULT"] }] },
      { id: "ta-sentry-flamer", name: "Sentry flamer", image: "", profiles: [{ range: '12"', attacks: "D6+3", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "ta-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "ta-sentry-hot-shot-volley-gun", name: "Sentry hot-shot volley gun", image: "", sergeantOnly: true, wargearGroup: "ta-sentry-weapon", profiles: [{ range: '30"', attacks: "4", skill: "4+", strength: "4", ap: "-1", damage: "1", keywords: ["RAPID FIRE 4"] }] },
      { id: "ta-sentry-grenade-launcher", name: "Sentry grenade launcher", image: "", sergeantOnly: true, wargearGroup: "ta-sentry-weapon", profiles: [
        { profileName: "Frag", range: '24"', attacks: "D3+3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] },
        { profileName: "Krak", range: '24"', attacks: "2", skill: "4+", strength: "9", ap: "-2", damage: "D3" },
      ] },
      { id: "ta-sgt-chainsword", name: "Chainsword", image: "", sergeantOnly: true, wargearGroup: "ta-sgt-lascarbine", profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
      { id: "ta-sgt-power-weapon", name: "Power weapon", image: "", sergeantOnly: true, wargearGroup: "ta-sgt-lascarbine", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "ta-sgt-hot-shot-laspistol-melee", name: "Hot-shot laspistol", image: "", sergeantOnly: true, wargearGroup: "ta-sgt-lascarbine", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "ta-bolt-pistol", name: "Bolt pistol", image: "", sergeantOnly: true, wargearGroup: "ta-sgt-pistol", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "ta-sgt-hot-shot-laspistol-pistol", name: "Hot-shot laspistol", image: "", sergeantOnly: true, wargearGroup: "ta-sgt-pistol", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "ta-melta-carbine", name: "Melta carbine", image: "", countable: true, maxCountByModelCount: { 10: 1 }, maxCountReducedByWargear: ["ta-plasma-carbine"], profiles: [{ range: '10"', attacks: "1", skill: "3+", strength: "9", ap: "-4", damage: "D6", keywords: ["ASSAULT", "MELTA 2"] }] },
      { id: "ta-plasma-carbine", name: "Plasma carbine", image: "", countable: true, maxCountByModelCount: { 10: 1 }, maxCountReducedByWargear: ["ta-melta-carbine"], profiles: [
        { profileName: "Standard", range: '18"', attacks: "2", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["ASSAULT"] },
        { profileName: "Supercharge", range: '18"', attacks: "2", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["ASSAULT", "HAZARDOUS"] },
      ] },
      { id: "ta-hot-shot-long-las", name: "Hot-shot long-las", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "4", ap: "-2", damage: "3", keywords: ["HEAVY", "PRECISION"] }] },
      { id: "ta-2x-hot-shot-laspistols", name: "2× Hot-shot laspistols", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "ta-squad-hot-shot-laspistol", name: "Hot-shot laspistol", image: "", countable: true, maxCountByModelCount: { 10: 2 }, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
    ],
    wargearGroups: [
      ["ta-sentry-hot-shot-volley-gun", "ta-sentry-grenade-launcher"],
      ["ta-sgt-chainsword", "ta-sgt-power-weapon", "ta-sgt-hot-shot-laspistol-melee"],
      ["ta-bolt-pistol", "ta-sgt-hot-shot-laspistol-pistol"],
    ],
    abilities: [
      {
        name: "Precision Drop",
        description: "In your Movement phase, when this unit is set up on the battlefield using the Deep Strike ability, it can perform a precision drop. If it does, this unit can be set up anywhere on the battlefield that is more than 6\" horizontally away from all enemy units, but until the end of the turn, it is not eligible to declare a charge.",
      },
      {
        name: "Servo-sentry",
        description: "When this unit is set up on the battlefield using the Deep Strike ability, the Tempestor Aquilon can shoot with its sentry weapon (its sentry flamer, sentry grenade launcher or sentry hot-shot volley gun).",
      },
    ],
    ledBy: [],
  },

  {
    id: "tempestus-scions",
    name: "Tempestus Scions",
    faction: "astra-militarum",
    category: "infantry",
    stats: { movement: '6"', toughness: "3", save: "4+", wounds: "1", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE"],
    points: 75,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 75, 10: 150 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 85, 10: 160 } },
    abilities: [
      {
        name: "Storm Troopers",
        description: "Each time a model in this unit makes an attack, re-roll a Wound roll of 1. If the target of that attack is an enemy unit within range of an objective marker, you can re-roll the Wound roll instead.",
      },
      {
        name: "Vox-caster",
        description: "Each time you target the bearer's unit with a Stratagem, roll one D6, adding 1 to the result if there are one or more friendly OFFICER models within 6\": on a 5+, you gain 1CP.",
        requiresNote: "scions-vox-caster-note",
      },
    ],
    defaultWargear: [
      { id: "hot-shot-lasgun", name: "Hot-shot lasgun", image: "", profiles: [{ range: '24"', attacks: "1", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "hot-shot-laspistol", name: "Hot-shot laspistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "chainsword", name: "Chainsword", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "flamer", name: "Flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      {
        id: "grenade-launcher",
        name: "Grenade launcher",
        image: "",
        profiles: [
          { profileName: "Frag", range: '24"', attacks: "D3", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] },
          { profileName: "Krak", range: '24"', attacks: "1", skill: "3+", strength: "9", ap: "-2", damage: "D3" },
        ],
      },
      { id: "hot-shot-volley-gun", name: "Hot-shot volley gun", image: "", profiles: [{ range: '30"', attacks: "2", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "meltagun", name: "Meltagun", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      {
        id: "plasma-gun",
        name: "Plasma gun",
        image: "",
        profiles: [
          { profileName: "Standard", range: '24"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["RAPID FIRE 1"] },
          { profileName: "Supercharge", range: '24"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "RAPID FIRE 1"] },
        ],
      },
      { id: "power-fist", name: "Power fist", image: "", sergeantOnly: true, replacesDefaultWargear: ["chainsword"], profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "-2", damage: "2" }] },
      { id: "power-weapon", name: "Power weapon", image: "", sergeantOnly: true, replacesDefaultWargear: ["chainsword"], profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "bolt-pistol", name: "Bolt pistol", image: "", sergeantOnly: true, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      {
        id: "plasma-pistol",
        name: "Plasma pistol",
        image: "",
        sergeantOnly: true,
        profiles: [
          { profileName: "Standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
          { profileName: "Supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
        ],
      },
    ],
    wargearGroups: [
      ["power-fist", "power-weapon"],
      ["bolt-pistol", "plasma-pistol"],
    ],
    sergeantOptionGroups: [
      { label: "Tempestor Wargear", ids: ["power-fist", "power-weapon", "bolt-pistol", "plasma-pistol"] },
    ],
    noteGroupLimitsByModelCount: { "scions-special-weapons": { 5: 2, 10: 4 } },
    notes: [
      {
        id: "scions-vox-caster-note",
        text: "1 hot-shot laspistol & 1 vox-caster",
        checkbox: true,
        weaponId: "hot-shot-laspistol",
        image: "/Warhammerimages/AstraMilitarum/vox-caster.png",
      },
      {
        id: "scions-flamer-note",
        text: "Flamer",
        checkbox: true,
        weaponId: "flamer",
        noteGroup: "scions-special-weapons",
        maxCountByModelCount: { 5: 1, 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/flamer.png",
      },
      {
        id: "scions-grenade-launcher-note",
        text: "Grenade launcher",
        checkbox: true,
        weaponId: "grenade-launcher",
        noteGroup: "scions-special-weapons",
        maxCountByModelCount: { 5: 1, 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/grenade-launcher.png",
      },
      {
        id: "scions-hot-shot-volley-gun-note",
        text: "Hot-shot volley gun",
        checkbox: true,
        weaponId: "hot-shot-volley-gun",
        noteGroup: "scions-special-weapons",
        maxCountByModelCount: { 5: 1, 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/hot-shot-volley-gun.png",
      },
      {
        id: "scions-meltagun-note",
        text: "Meltagun",
        checkbox: true,
        weaponId: "meltagun",
        noteGroup: "scions-special-weapons",
        maxCountByModelCount: { 5: 1, 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/meltagun.png",
      },
      {
        id: "scions-plasma-gun-note",
        text: "Plasma gun",
        checkbox: true,
        weaponId: "plasma-gun",
        noteGroup: "scions-special-weapons",
        maxCountByModelCount: { 5: 1, 10: 2 },
        image: "/Warhammerimages/AstraMilitarum/plasma-gun.png",
      },
    ],
    ledBy: ["commissar","commissar-graves-on-foot","commissar-yarrick","militarum-tempestus-command-squad","ministorum-priest","primaris-psyker"],
  },

  {
    id: "arkurian-stormhammer",
    name: "Arkurian Stormhammer",
    faction: "astra-militarum",
    category: "vehicle",
    points: 480,
    defaultWargear: [
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "multi-laser", name: "Multi-laser", image: "" },
      { id: "stormhammer-cannon", name: "Stormhammer cannon", image: "" },
      { id: "twin-battle-cannon", name: "Twin battle cannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "armageddon-pattern-medusa",
    name: "Armageddon Pattern Medusa",
    faction: "astra-militarum",
    category: "vehicle",
    points: 105,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "medusa-siege-cannon", name: "Medusa siege cannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "armoured-sentinels",
    name: "Armoured Sentinels",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '8"', toughness: "8", save: "2+", wounds: "7", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE 1"],
    points: 65,
    modelCountOptions: [1, 2],
    pointsByModelCount: { 1: 65, 2: 120 },
    abilities: [
      {
        name: "Mobile Hunter-killers",
        description: "Each time a model in this unit makes an attack that targets a MONSTER or VEHICLE unit, you can re-roll the Wound roll.",
      },
    ],
    defaultWargear: [
      { id: "multi-laser", name: "Multi-laser", image: "", profiles: [{ range: '36"', attacks: "4", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
      {
        id: "close-combat-weapon",
        name: "Close combat weapon",
        image: "",
        profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "6", ap: "0", damage: "1", keywords: [] }],
      },
    ],
    wargear: [
      {
        id: "autocannon",
        name: "Autocannon",
        image: "",
        profiles: [{ range: '48"', attacks: "2", skill: "4+", strength: "9", ap: "-1", damage: "3", keywords: [] }],
      },
      {
        id: "heavy-flamer",
        name: "Heavy flamer",
        image: "",
        profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }],
      },
      {
        id: "lascannon",
        name: "Lascannon",
        image: "",
        profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1", keywords: [] }],
      },
      {
        id: "missile-launcher",
        name: "Missile launcher",
        image: "",
        profiles: [
          { profileName: "Frag", range: '48"', attacks: "D6", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST", "HEAVY"] },
          { profileName: "Krak", range: '48"', attacks: "1", skill: "4+", strength: "9", ap: "-2", damage: "D6", keywords: ["HEAVY"] },
        ],
      },
      {
        id: "plasma-cannon",
        name: "Plasma cannon",
        image: "",
        profiles: [
          { profileName: "Standard", range: '36"', attacks: "D3", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST"] },
          { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["BLAST", "HAZARDOUS"] },
        ],
      },
      {
        id: "sentinel-chainsaw",
        name: "Sentinel chainsaw",
        image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "-1", damage: "1", keywords: [] }],
      },
      {
        id: "hunter-killer-missile",
        name: "Hunter-killer missile",
        image: "",
        note: "One Shot: The bearer can only shoot with this weapon once per battle.",
        profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }],
      },
    ],
    notes: [
      {
        id: "armoured-autocannon-note",
        text: "1 autocannon",
        checkbox: true,
        weaponId: "autocannon",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/AstraMilitarum/autocannon.png",
      },
      {
        id: "armoured-heavy-flamer-note",
        text: "1 heavy flamer",
        checkbox: true,
        weaponId: "heavy-flamer",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/AstraMilitarum/heavy-flamer.png",
      },
      {
        id: "armoured-lascannon-note",
        text: "1 lascannon",
        checkbox: true,
        weaponId: "lascannon",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/AstraMilitarum/lascannon.png",
      },
      {
        id: "armoured-missile-launcher-note",
        text: "1 missile launcher",
        checkbox: true,
        weaponId: "missile-launcher",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/AstraMilitarum/missile-launcher.png",
      },
      {
        id: "armoured-plasma-cannon-note",
        text: "1 plasma cannon",
        checkbox: true,
        weaponId: "plasma-cannon",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/AstraMilitarum/plasma-cannon.png",
      },
      {
        id: "armoured-sentinel-chainsaw-note",
        text: "Sentinel chainsaw",
        checkbox: true,
        weaponId: "sentinel-chainsaw",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/AstraMilitarum/sentinel-chainsaw.png",
      },
      {
        id: "armoured-hunter-killer-missile-note",
        text: "Hunter-killer missile",
        checkbox: true,
        weaponId: "hunter-killer-missile",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/AstraMilitarum/hunter-killer-missile.png",
      },
    ],
    noteGroupLimitsByModelCount: { "main-weapon": { 1: 1, 2: 2 } },
    ledBy: [],
  },

  {
    id: "atlas-recovery-vehicle",
    name: "Atlas Recovery Vehicle",
    faction: "astra-militarum",
    category: "vehicle",
    points: 80,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "avenger-strike-fighter",
    name: "Avenger Strike Fighter",
    faction: "astra-militarum",
    category: "vehicle",
    points: 130,
    defaultWargear: [
      { id: "avenger-bolt-cannon", name: "Avenger bolt cannon", image: "" },
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "baneblade",
    name: "Baneblade",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '12"', toughness: "13", save: "2+", wounds: "24", leadership: "7+", objectiveControl: "8" },
    coreAbilities: ["DEADLY DEMISE D6+2"],
    points: 415,
    laterUnitsPoints: { fromUnit: 2, points: 450 },
    defaultWargear: [
      { id: "bb-baneblade-cannon", name: "Baneblade cannon", image: "", profiles: [{ range: '72"', attacks: "3D6", skill: "4+", strength: "12", ap: "-2", damage: "3", keywords: ["BLAST"] }] },
      { id: "bb-coaxial-autocannon", name: "Coaxial autocannon", image: "", profiles: [{ range: '48"', attacks: "2", skill: "4+", strength: "9", ap: "-1", damage: "3" }] },
      { id: "bb-demolisher-cannon", name: "Demolisher cannon", image: "", profiles: [{ range: '24"', attacks: "D6+3", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["BLAST"] }] },
      { id: "bb-heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "bb-armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapons (pick 1)
      { id: "bb-hull-heavy-flamer", name: "2 twin heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "bb-hull-twin-heavy-bolter", name: "2 twin heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      // Optional sponsons (pick 1)
      { id: "bb-sponson-twin-heavy-bolter", name: "2 lascannons & 2 twin heavy bolters", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy bolter", range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] },
      ]},
      { id: "bb-sponson-twin-heavy-flamer", name: "2 lascannons & 2 twin heavy flamers", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy flamer", range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] },
      ]},
    ],
    wargearGroups: [
      ["bb-hull-heavy-flamer", "bb-hull-twin-heavy-bolter"],
      ["bb-sponson-twin-heavy-bolter", "bb-sponson-twin-heavy-flamer"],
    ],
    defaultSelectedWargear: ["bb-hull-heavy-flamer"],
    ledBy: [],
    abilities: [
      {
        name: "Rolling Fortress",
        description: "Each time a ranged attack is allocated to an ASTRA MILITARUM model from your army, if that model is not fully visible to every model in the attacking unit because of this BANEBLADE model, that model has the Benefit of Cover against that attack.",
      },
      {
        name: "Damaged: 1-8 Wounds Remaining",
        description: "While this model has 1-8 wounds remaining, subtract 4 from its Objective Control characteristic and each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
  },

  {
    id: "banesword",
    name: "Banesword",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '12"', toughness: "13", save: "2+", wounds: "24", leadership: "7+", objectiveControl: "8" },
    coreAbilities: ["DEADLY DEMISE D6+2"],
    points: 415,
    laterUnitsPoints: { fromUnit: 2, points: 450 },
    defaultSelectedWargear: ["twin-heavy-flamer"],
    abilities: [
      {
        name: "Armour Obliteration",
        description: "Each time an attack made with this model's quake cannon destroys an enemy model that has the Deadly Demise ability, that model's Deadly Demise ability inflicts mortal wounds on a D6 roll of 3+ instead of on a 6.",
      },
      {
        name: "Damaged: 1-8 Wounds Remaining",
        description: "While this model has 1-8 wounds remaining, subtract 4 from its Objective Control characteristic and each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "quake-cannon", name: "Quake cannon", image: "", profiles: [{ range: '72"', attacks: "D6+6", skill: "4+", strength: "16", ap: "-4", damage: "4", keywords: ["BLAST", "IGNORES COVER"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapons (pick 1)
      { id: "twin-heavy-flamer", name: "2 twin heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "twin-heavy-bolter", name: "2 twin heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      // Optional sponsons (pick 1)
      { id: "bs-sponson-twin-heavy-bolter", name: "2 lascannons & 2 twin heavy bolters", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy bolter", range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] },
      ]},
      { id: "bs-sponson-twin-heavy-flamer", name: "2 lascannons & 2 twin heavy flamers", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy flamer", range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] },
      ]},
    ],
    wargearGroups: [
      ["twin-heavy-flamer", "twin-heavy-bolter"],
      ["bs-sponson-twin-heavy-bolter", "bs-sponson-twin-heavy-flamer"],
    ],
    ledBy: [],
  },

  {
    id: "basilisk",
    name: "Basilisk",
    faction: "astra-militarum",
    category: "vehicle",
    points: 140,
    abilities: [
      {
        name: "Earthshaker Rounds",
        description: "In your Shooting phase, after this model has shot, if one or more of those attacks made with its earthshaker cannon scored a hit against an enemy INFANTRY unit, until the start of your next Shooting phase, that unit is shaken. While a unit is shaken, subtract 2\" from its Move characteristic and subtract 2 from Charge rolls made for it.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      {
        id: "basilisk-earthshaker-cannon",
        name: "Earthshaker cannon",
        image: "",
        profiles: [{ range: '240"', attacks: "D6+3", skill: "4+", strength: "8", ap: "-2", damage: "2", keywords: ["BLAST", "INDIRECT FIRE"] }],
      },
      {
        id: "basilisk-armoured-tracks",
        name: "Armoured tracks",
        image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }],
      },
    ],
    wargear: [
      {
        id: "basilisk-heavy-bolter",
        name: "Heavy bolter",
        image: "",
        profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }],
      },
      {
        id: "basilisk-heavy-flamer",
        name: "Heavy flamer",
        image: "",
        profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }],
      },
      {
        id: "basilisk-hunter-killer-missile",
        name: "Hunter-killer missile",
        image: "",
        profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }],
      },
    ],
    wargearGroups: [
      ["basilisk-heavy-bolter", "basilisk-heavy-flamer"],
    ],
    ledBy: [],
  },

  {
    id: "carnodon",
    name: "Carnodon",
    faction: "astra-militarum",
    category: "vehicle",
    points: 160,
    defaultWargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "carnodon-twin-autocannon", name: "Carnodon twin autocannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "carnodon-twin-lascannon", name: "Carnodon twin lascannon", image: "" },
      { id: "carnodon-twin-multi-laser", name: "Carnodon twin multi-laser", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "militarum-multi-laser", name: "Militarum Multi-laser", image: "" },
      { id: "volkite-caliver", name: "Volkite caliver", image: "" },
      { id: "volkite-culverin", name: "Volkite culverin", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "colossus",
    name: "Colossus",
    faction: "astra-militarum",
    category: "vehicle",
    points: 160,
    defaultWargear: [
      { id: "colossus-siege-mortar", name: "Colossus siege mortar", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "cyclops-demolition-vehicle",
    name: "Cyclops Demolition Vehicle",
    faction: "astra-militarum",
    category: "vehicle",
    points: 25,
    defaultWargear: [],
    wargear: [],
    ledBy: [],
  },

  {
    id: "deathstrike",
    name: "Deathstrike",
    faction: "astra-militarum",
    category: "vehicle",
    points: 145,
    defaultWargear: [
      { id: "deathstrike-missile", name: "Deathstrike missile", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "dominus-armoured-siege-bombard",
    name: "Dominus Armoured Siege Bombard",
    faction: "astra-militarum",
    category: "vehicle",
    points: 325,
    defaultWargear: [
      { id: "dominus-triple-bombard", name: "Dominus triple bombard", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "elysian-drop-sentinel",
    name: "Elysian Drop Sentinel",
    faction: "astra-militarum",
    category: "vehicle",
    points: 85,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "multi-melta", name: "Multi-melta", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "griffon-mortar-carrier",
    name: "Griffon Mortar Carrier",
    faction: "astra-militarum",
    category: "vehicle",
    points: 115,
    defaultWargear: [
      { id: "griffon-heavy-mortar", name: "Griffon heavy mortar", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "hades-breaching-drill",
    name: "Hades Breaching Drill",
    faction: "astra-militarum",
    category: "vehicle",
    points: 110,
    defaultWargear: [
      { id: "melta-cutter-drill", name: "Melta-cutter drill", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "hellhammer",
    name: "Hellhammer",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '12"', toughness: "13", save: "2+", wounds: "24", leadership: "7+", objectiveControl: "8" },
    coreAbilities: ["DEADLY DEMISE D6+2"],
    points: 385,
    laterUnitsPoints: { fromUnit: 2, points: 415 },
    defaultSelectedWargear: ["twin-heavy-flamer"],
    abilities: [
      {
        name: "Close-quarters Warfare",
        description: "This model does not suffer the penalty to its Hit rolls for making ranged attacks while enemy units are within Engagement Range of it.",
      },
      {
        name: "Damaged: 1-8 Wounds Remaining",
        description: "While this model has 1-8 wounds remaining, subtract 4 from its Objective Control characteristic and each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "hellhammer-cannon", name: "Hellhammer cannon", image: "", profiles: [{ range: '30"', attacks: "4D6", skill: "4+", strength: "7", ap: "-1", damage: "2", keywords: ["BLAST", "IGNORES COVER"] }] },
      { id: "coaxial-autocannon", name: "Coaxial autocannon", image: "", profiles: [{ range: '48"', attacks: "2", skill: "4+", strength: "9", ap: "-1", damage: "3" }] },
      { id: "demolisher-cannon", name: "Demolisher cannon", image: "", profiles: [{ range: '24"', attacks: "D6+3", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["BLAST"] }] },
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapons (pick 1)
      { id: "twin-heavy-flamer", name: "2 twin heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "twin-heavy-bolter", name: "2 twin heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      // Optional sponsons (pick 1)
      { id: "hh-sponson-twin-heavy-bolter", name: "2 lascannons & 2 twin heavy bolters", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy bolter", range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] },
      ]},
      { id: "hh-sponson-twin-heavy-flamer", name: "2 lascannons & 2 twin heavy flamers", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy flamer", range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] },
      ]},
    ],
    wargearGroups: [
      ["twin-heavy-flamer", "twin-heavy-bolter"],
      ["hh-sponson-twin-heavy-bolter", "hh-sponson-twin-heavy-flamer"],
    ],
    ledBy: [],
  },

  {
    id: "hellhound",
    name: "Hellhound",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "10", save: "2+", wounds: "11", leadership: "7+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE D6"],
    points: 115,
    laterUnitsPoints: { fromUnit: 3, points: 125 },
    defaultSelectedWargear: ["inferno-cannon", "heavy-flamer"],
    abilities: [
      {
        name: "Flush Them Out",
        description: "In your Shooting phase, after this model has shot, select one enemy unit that was hit by one or more of those attacks. Until the start of your next Shooting phase, that unit is scattered. While a unit is scattered, it cannot have the Benefit of Cover.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Turret weapon (pick 1)
      { id: "inferno-cannon", name: "Inferno cannon", image: "", profiles: [{ range: '18"', attacks: "2D6", skill: "N/A", strength: "6", ap: "-2", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "chem-cannon", name: "Chem cannon", image: "", profiles: [{ range: '12"', attacks: "D6+1", skill: "N/A", strength: "2", ap: "-2", damage: "2", keywords: ["ANTI-INFANTRY 2+", "TORRENT"] }] },
      { id: "melta-cannon", name: "Melta cannon", image: "", profiles: [{ range: '18"', attacks: "D3", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["BLAST", "MELTA 4"] }] },
      // Hull weapon (pick 1)
      { id: "heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "multi-melta", name: "Multi-melta", image: "", profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      // Optional
      { id: "hellhound-hunter-killer-missile", name: "Hunter-killer missile", image: "", note: "One Shot: The bearer can only shoot with this weapon once per battle.", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    wargearGroups: [
      ["inferno-cannon", "chem-cannon", "melta-cannon"],
      ["heavy-flamer", "heavy-bolter", "multi-melta"],
    ],
    ledBy: [],
  },

  {
    id: "hippogriff-afv",
    name: "Hippogriff AFV",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '12"', toughness: "8", save: "3+", wounds: "7", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE 1"],
    points: 70,
    modelCountOptions: [1, 2],
    pointsByModelCount: { 1: 70, 2: 140 },
    defaultSelectedWargear: ["hippogriff-heavy-stubber", "hippogriff-vigilator-cannon"],
    abilities: [
      {
        name: "Convoy Escort Vehicle",
        description: "In your Shooting phase, after this unit has shot, it can make a Normal move of up to D6\". If it does, until the end of the turn, this unit is not eligible to declare a charge.",
      },
    ],
    defaultWargear: [
      {
        id: "hippogriff-armoured-hull",
        name: "Armoured hull",
        image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "5", ap: "0", damage: "1" }],
      },
    ],
    wargear: [
      {
        id: "hippogriff-heavy-stubber",
        name: "Heavy stubber",
        image: "",
        profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["ASSAULT", "RAPID FIRE 3"] }],
      },
      {
        id: "hippogriff-meltagun",
        name: "Meltagun",
        image: "",
        profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["ASSAULT", "MELTA 2"] }],
      },
      {
        id: "hippogriff-vigilator-cannon",
        name: "Vigilator cannon",
        image: "",
        profiles: [{ range: '36"', attacks: "D6", skill: "4+", strength: "8", ap: "-1", damage: "2", keywords: ["ASSAULT", "BLAST"] }],
      },
      {
        id: "hippogriff-chiron-gatling-cannon",
        name: "Chiron gatling cannon",
        image: "",
        profiles: [{ range: '24"', attacks: "12", skill: "4+", strength: "5", ap: "0", damage: "1", keywords: ["ASSAULT"] }],
      },
      {
        id: "hippogriff-lascannon",
        name: "Lascannon",
        image: "",
        profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1", keywords: ["ASSAULT"] }],
      },
      {
        id: "hippogriff-melta-cannon",
        name: "Melta cannon",
        image: "",
        profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["ASSAULT", "MELTA 2"] }],
      },
    ],
    wargearGroups: [
      ["hippogriff-heavy-stubber", "hippogriff-meltagun"],
      ["hippogriff-vigilator-cannon", "hippogriff-chiron-gatling-cannon", "hippogriff-lascannon", "hippogriff-melta-cannon"],
    ],
    ledBy: [],
  },

  {
    id: "hydra",
    name: "Hydra",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "9", save: "3+", wounds: "11", leadership: "7+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE D3"],
    points: 90,
    defaultSelectedWargear: ["hydra-heavy-bolter"],
    abilities: [
      {
        name: "Flak Battery",
        description: "Each time this model makes an attack that targets a unit that can FLY, you can re-roll the Hit roll.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      {
        id: "hydra-autocannon",
        name: "Hydra autocannon",
        image: "",
        profiles: [{ range: '72"', attacks: "4", skill: "4+", strength: "9", ap: "-1", damage: "3", keywords: ["ANTI-FLY 2+", "TWIN-LINKED"] }],
      },
      {
        id: "hydra-armoured-tracks",
        name: "Armoured tracks",
        image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }],
      },
    ],
    wargear: [
      {
        id: "hydra-heavy-bolter",
        name: "Heavy bolter",
        image: "",
        profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }],
      },
      {
        id: "hydra-heavy-flamer",
        name: "Heavy flamer",
        image: "",
        profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }],
      },
      {
        id: "hydra-hunter-killer-missile",
        name: "Hunter-killer missile",
        image: "",
        note: "One Shot: The bearer can only shoot with this weapon once per battle.",
        profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }],
      },
    ],
    wargearGroups: [
      ["hydra-heavy-bolter", "hydra-heavy-flamer"],
    ],
    ledBy: [],
  },

  {
    id: "leman-russ-battle-tank",
    name: "Leman Russ Battle Tank",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "11", save: "2+", wounds: "13", leadership: "7+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE D3"],
    points: 160,
    laterUnitsPoints: { fromUnit: 3, points: 175 },
    defaultSelectedWargear: ["lascannon"],
    abilities: [
      {
        name: "Armoured Spearhead",
        description: "Each time this model makes an attack that targets an enemy unit, re-roll a Hit roll of 1 and, if that unit is within range of an objective marker you do not control, you can re-roll the Hit roll instead.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "leman-russ-battle-cannon", name: "Leman Russ battle cannon", image: "", profiles: [{ range: '48"', attacks: "D6+3", skill: "4+", strength: "10", ap: "-1", damage: "3", keywords: ["BLAST"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "7", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapon (pick 1)
      { id: "lascannon", name: "Lascannon", image: "", points: 5, profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
      { id: "heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      // Sponson weapons (pick 1 pair); multi-meltas and plasma cannons cost 5 pts each (10 per pair)
      { id: "lrbt-heavy-bolter-sponson", name: "2 heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "lrbt-heavy-flamer-sponson", name: "2 heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "multi-melta", name: "2 multi-meltas", image: "", points: 10, profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      { id: "lrbt-plasma-cannon-sponson", name: "2 plasma cannons", image: "", points: 10, profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["BLAST", "HAZARDOUS"] },
      ]},
      // Pintle weapon (pick 1)
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      // Optional
      { id: "lrbt-hunter-killer-missile", name: "Hunter-killer missile", image: "", note: "One Shot: The bearer can only shoot with this weapon once per battle.", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    wargearGroups: [
      ["lascannon", "heavy-bolter", "heavy-flamer"],
      ["lrbt-heavy-bolter-sponson", "lrbt-heavy-flamer-sponson", "multi-melta", "lrbt-plasma-cannon-sponson"],
      ["heavy-stubber", "storm-bolter"],
    ],
    ledBy: [],
  },

  {
    id: "leman-russ-demolisher",
    name: "Leman Russ Demolisher",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "11", save: "2+", wounds: "13", leadership: "7+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE D3"],
    points: 160,
    laterUnitsPoints: { fromUnit: 3, points: 175 },
    defaultSelectedWargear: ["lascannon"],
    abilities: [
      {
        name: "Line-breaker",
        description: "When making ranged attacks with its demolisher battle cannon, this model can target enemy units within Engagement Range of it (provided no other friendly units are also within Engagement Range of that enemy unit). In addition, when making ranged attacks, this model does not suffer the penalty to its Hit rolls for being within Engagement Range of one or more enemy units.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "demolisher-battle-cannon", name: "Demolisher battle cannon", image: "", profiles: [{ range: '24"', attacks: "D6+1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["BLAST"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "7", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapon (pick 1)
      { id: "lascannon", name: "Lascannon", image: "", points: 5, profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
      { id: "heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      // Sponson weapons (pick 1 pair); multi-meltas and plasma cannons cost 5 pts each (10 per pair)
      { id: "lrd-heavy-bolter-sponson", name: "2 heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "lrd-heavy-flamer-sponson", name: "2 heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "multi-melta", name: "2 multi-meltas", image: "", points: 10, profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      { id: "lrd-plasma-cannon-sponson", name: "2 plasma cannons", image: "", points: 10, profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["BLAST", "HAZARDOUS"] },
      ]},
      // Pintle weapon (pick 1)
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      // Optional
      { id: "lrd-hunter-killer-missile", name: "Hunter-killer missile", image: "", note: "One Shot: The bearer can only shoot with this weapon once per battle.", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    wargearGroups: [
      ["lascannon", "heavy-bolter", "heavy-flamer"],
      ["lrd-heavy-bolter-sponson", "lrd-heavy-flamer-sponson", "multi-melta", "lrd-plasma-cannon-sponson"],
      ["heavy-stubber", "storm-bolter"],
    ],
    ledBy: [],
  },

  {
    id: "leman-russ-eradicator",
    name: "Leman Russ Eradicator",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "11", save: "2+", wounds: "13", leadership: "7+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE D3"],
    points: 145,
    laterUnitsPoints: { fromUnit: 3, points: 160 },
    defaultSelectedWargear: ["lascannon"],
    abilities: [
      {
        name: "Urban Warfare",
        description: "Each time a ranged attack targets this model, if this model has the Benefit of Cover against that attack, subtract 1 from the Damage characteristic of that attack.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "eradicator-nova-cannon", name: "Eradicator nova cannon", image: "", profiles: [{ range: '36"', attacks: "D3+6", skill: "4+", strength: "7", ap: "-1", damage: "2", keywords: ["BLAST", "IGNORES COVER"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "7", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapon (pick 1)
      { id: "lascannon", name: "Lascannon", image: "", points: 5, profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
      { id: "heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      // Sponson weapons (pick 1 pair); multi-meltas and plasma cannons cost 5 pts each (10 per pair)
      { id: "lre-heavy-bolter-sponson", name: "2 heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "lre-heavy-flamer-sponson", name: "2 heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "multi-melta", name: "2 multi-meltas", image: "", points: 10, profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      { id: "lre-plasma-cannon-sponson", name: "2 plasma cannons", image: "", points: 10, profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["BLAST", "HAZARDOUS"] },
      ]},
      // Pintle weapon (pick 1)
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      // Optional
      { id: "lre-hunter-killer-missile", name: "Hunter-killer missile", image: "", note: "One Shot: The bearer can only shoot with this weapon once per battle.", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    wargearGroups: [
      ["lascannon", "heavy-bolter", "heavy-flamer"],
      ["lre-heavy-bolter-sponson", "lre-heavy-flamer-sponson", "multi-melta", "lre-plasma-cannon-sponson"],
      ["heavy-stubber", "storm-bolter"],
    ],
    ledBy: [],
  },

  {
    id: "leman-russ-executioner",
    name: "Leman Russ Executioner",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "11", save: "2+", wounds: "13", leadership: "7+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE D3"],
    points: 145,
    laterUnitsPoints: { fromUnit: 3, points: 160 },
    defaultSelectedWargear: ["lascannon"],
    abilities: [
      {
        name: "Gung-ho Executioners",
        description: "Each time this model makes an attack with its executioner plasma cannon that targets a unit that is Below Half-strength, add 1 to the Hit roll.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "executioner-plasma-cannon", name: "Executioner plasma cannon", image: "", profiles: [
        { profileName: "Standard", range: '36"', attacks: "D6+3", skill: "4+", strength: "7", ap: "-2", damage: "2", keywords: ["BLAST"] },
        { profileName: "Supercharge", range: '36"', attacks: "D6+3", skill: "4+", strength: "8", ap: "-3", damage: "3", keywords: ["BLAST", "HAZARDOUS"] },
      ]},
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "7", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapon (pick 1)
      { id: "lascannon", name: "Lascannon", image: "", points: 5, profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
      { id: "heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      // Sponson weapons (pick 1 pair); multi-meltas and plasma cannons cost 5 pts each (10 per pair)
      { id: "lrex-heavy-bolter-sponson", name: "2 heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "lrex-heavy-flamer-sponson", name: "2 heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "multi-melta", name: "2 multi-meltas", image: "", points: 10, profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      { id: "lrex-plasma-cannon-sponson", name: "2 plasma cannons", image: "", points: 10, profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["BLAST", "HAZARDOUS"] },
      ]},
      // Pintle weapon (pick 1)
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      // Optional
      { id: "lrex-hunter-killer-missile", name: "Hunter-killer missile", image: "", note: "One Shot: The bearer can only shoot with this weapon once per battle.", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    wargearGroups: [
      ["lascannon", "heavy-bolter", "heavy-flamer"],
      ["lrex-heavy-bolter-sponson", "lrex-heavy-flamer-sponson", "multi-melta", "lrex-plasma-cannon-sponson"],
      ["heavy-stubber", "storm-bolter"],
    ],
    ledBy: [],
  },

  {
    id: "leman-russ-exterminator",
    name: "Leman Russ Exterminator",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "11", save: "2+", wounds: "13", leadership: "7+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE D3"],
    points: 160,
    laterUnitsPoints: { fromUnit: 3, points: 175 },
    defaultSelectedWargear: ["lascannon"],
    abilities: [
      {
        name: "Withering Hail",
        description: "In your Shooting phase, after this model has shot, select one enemy unit hit by one or more of those attacks made with its exterminator autocannon. Until the end of the phase, each time a friendly ASTRA MILITARUM unit makes an attack that targets that enemy unit, improve the Armour Penetration characteristic of that attack by 1. The same enemy unit can only be affected by this ability once per phase.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "exterminator-autocannon", name: "Exterminator autocannon", image: "", profiles: [{ range: '48"', attacks: "4", skill: "4+", strength: "9", ap: "-1", damage: "3", keywords: ["RAPID FIRE 4", "TWIN-LINKED"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "7", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapon (pick 1)
      { id: "lascannon", name: "Lascannon", image: "", points: 5, profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
      { id: "heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      // Sponson weapons (pick 1 pair); multi-meltas and plasma cannons cost 5 pts each (10 per pair)
      { id: "lrx-heavy-bolter-sponson", name: "2 heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "lrx-heavy-flamer-sponson", name: "2 heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "multi-melta", name: "2 multi-meltas", image: "", points: 10, profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      { id: "lrx-plasma-cannon-sponson", name: "2 plasma cannons", image: "", points: 10, profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["BLAST", "HAZARDOUS"] },
      ]},
      // Pintle weapon (pick 1)
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      // Optional
      { id: "lrx-hunter-killer-missile", name: "Hunter-killer missile", image: "", note: "One Shot: The bearer can only shoot with this weapon once per battle.", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    wargearGroups: [
      ["lascannon", "heavy-bolter", "heavy-flamer"],
      ["lrx-heavy-bolter-sponson", "lrx-heavy-flamer-sponson", "multi-melta", "lrx-plasma-cannon-sponson"],
      ["heavy-stubber", "storm-bolter"],
    ],
    ledBy: [],
  },

  {
    id: "leman-russ-punisher",
    name: "Leman Russ Punisher",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "11", save: "2+", wounds: "13", leadership: "7+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE D3"],
    points: 130,
    laterUnitsPoints: { fromUnit: 3, points: 145 },
    defaultSelectedWargear: ["lascannon"],
    abilities: [
      {
        name: "Mow Down the Enemy",
        description: "Each time this model makes an attack with its punisher gatling cannon that targets an enemy unit (excluding MONSTERS and VEHICLES), that attack has the [DEVASTATING WOUNDS] ability.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "punisher-gatling-cannon", name: "Punisher gatling cannon", image: "", profiles: [{ range: '24"', attacks: "20", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "7", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapon (pick 1)
      { id: "lascannon", name: "Lascannon", image: "", points: 5, profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
      { id: "heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      // Sponson weapons (pick 1 pair); multi-meltas and plasma cannons cost 5 pts each (10 per pair)
      { id: "lrp-heavy-bolter-sponson", name: "2 heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "lrp-heavy-flamer-sponson", name: "2 heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "multi-melta", name: "2 multi-meltas", image: "", points: 10, profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      { id: "lrp-plasma-cannon-sponson", name: "2 plasma cannons", image: "", points: 10, profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["BLAST", "HAZARDOUS"] },
      ]},
      // Pintle weapon (pick 1)
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      // Optional
      { id: "lrp-hunter-killer-missile", name: "Hunter-killer missile", image: "", note: "One Shot: The bearer can only shoot with this weapon once per battle.", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    wargearGroups: [
      ["lascannon", "heavy-bolter", "heavy-flamer"],
      ["lrp-heavy-bolter-sponson", "lrp-heavy-flamer-sponson", "multi-melta", "lrp-plasma-cannon-sponson"],
      ["heavy-stubber", "storm-bolter"],
    ],
    ledBy: [],
  },

  {
    id: "leman-russ-vanquisher",
    name: "Leman Russ Vanquisher",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "11", save: "2+", wounds: "13", leadership: "7+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE D3"],
    points: 130,
    laterUnitsPoints: { fromUnit: 3, points: 145 },
    defaultSelectedWargear: ["lascannon"],
    abilities: [
      {
        name: "Tank-killer",
        description: "Each time this model makes a ranged attack with its vanquisher battle cannon that targets a MONSTER or VEHICLE unit, you can re-roll the Wound roll.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "vanquisher-battle-cannon", name: "Vanquisher battle cannon", image: "", profiles: [{ range: '72"', attacks: "1", skill: "4+", strength: "18", ap: "-4", damage: "D6+6", keywords: ["HEAVY"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "7", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapon (pick 1)
      { id: "lascannon", name: "Lascannon", image: "", points: 5, profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
      { id: "heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      // Sponson weapons (pick 1 pair); multi-meltas and plasma cannons cost 5 pts each (10 per pair)
      { id: "lrv-heavy-bolter-sponson", name: "2 heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "lrv-heavy-flamer-sponson", name: "2 heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "multi-melta", name: "2 multi-meltas", image: "", points: 10, profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
      { id: "lrv-plasma-cannon-sponson", name: "2 plasma cannons", image: "", points: 10, profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "4+", strength: "8", ap: "-3", damage: "2", keywords: ["BLAST", "HAZARDOUS"] },
      ]},
      // Pintle weapon (pick 1)
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      // Optional
      { id: "lrv-hunter-killer-missile", name: "Hunter-killer missile", image: "", note: "One Shot: The bearer can only shoot with this weapon once per battle.", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    wargearGroups: [
      ["lascannon", "heavy-bolter", "heavy-flamer"],
      ["lrv-heavy-bolter-sponson", "lrv-heavy-flamer-sponson", "multi-melta", "lrv-plasma-cannon-sponson"],
      ["heavy-stubber", "storm-bolter"],
    ],
    ledBy: [],
  },

  {
    id: "macharius",
    name: "Macharius",
    faction: "astra-militarum",
    category: "vehicle",
    points: 310,
    defaultWargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "macharius-twin-battle-cannon", name: "Macharius twin battle cannon", image: "" },
      { id: "twin-heavy-stubber", name: "Twin heavy stubber", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "macharius-omega",
    name: "Macharius Omega",
    faction: "astra-militarum",
    category: "vehicle",
    points: 310,
    defaultWargear: [
      { id: "omega-pattern-plasma-blastgun-standard", name: "Omega-pattern plasma blastgun – standard", image: "" },
      { id: "omega-pattern-plasma-blastgun-supercharge", name: "Omega-pattern plasma blastgun – supercharge", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "macharius-vanquisher",
    name: "Macharius Vanquisher",
    faction: "astra-militarum",
    category: "vehicle",
    points: 285,
    defaultWargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "macharius-twin-vanquisher-cannon", name: "Macharius twin vanquisher cannon", image: "" },
      { id: "twin-heavy-stubber", name: "Twin heavy stubber", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "macharius-vulcan",
    name: "Macharius Vulcan",
    faction: "astra-militarum",
    category: "vehicle",
    points: 310,
    defaultWargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "macharius-vulcan-mega-bolter", name: "Macharius vulcan mega-bolter", image: "" },
      { id: "twin-heavy-stubber", name: "Twin heavy stubber", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "malcador",
    name: "Malcador",
    faction: "astra-militarum",
    category: "vehicle",
    points: 250,
    defaultWargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "malcador-battle-cannon", name: "Malcador battle cannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "malcador-annihilator",
    name: "Malcador Annihilator",
    faction: "astra-militarum",
    category: "vehicle",
    points: 270,
    defaultWargear: [
      { id: "demolisher-cannon", name: "Demolisher cannon", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "malcador-twin-lascannon", name: "Malcador twin lascannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "malcador-defender",
    name: "Malcador Defender",
    faction: "astra-militarum",
    category: "vehicle",
    points: 310,
    defaultWargear: [
      { id: "demolisher-cannon", name: "Demolisher cannon", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "malcador-infernus",
    name: "Malcador Infernus",
    faction: "astra-militarum",
    category: "vehicle",
    points: 235,
    defaultWargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "inferno-gun", name: "Inferno gun", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "manticore",
    name: "Manticore",
    faction: "astra-militarum",
    category: "vehicle",
    points: 165,
    defaultWargear: [
      { id: "manticore-heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "manticore-storm-eagle-rockets", name: "Storm eagle rockets", image: "", profiles: [{ range: '120"', attacks: "D6", skill: "4+", strength: "7", ap: "-2", damage: "3", keywords: ["ANTI-INFANTRY 2+", "BLAST", "INDIRECT FIRE"] }] },
      { id: "manticore-armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "manticore-heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }], replacesDefaultWargear: ["manticore-heavy-bolter"] },
      { id: "manticore-hunter-killer-missile", name: "Hunter-killer missile", image: "", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    abilities: [
      {
        name: "Furious Barrage",
        description: "In your Shooting phase, after this model has shot, select one enemy unit (excluding MONSTERS and VEHICLES) that was hit by one or more of those attacks made with this model's storm eagle rockets. Until the start of your next Shooting phase, that enemy unit is staggered. While a unit is staggered, subtract 1 from the Objective Control characteristic of models in that unit (to a minimum of 1).",
      },
      {
        name: "DAMAGED: 1-4 WOUNDS REMAINING",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "marauder-bomber",
    name: "Marauder Bomber",
    faction: "astra-militarum",
    category: "vehicle",
    points: 345,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "marauder-destroyer",
    name: "Marauder Destroyer",
    faction: "astra-militarum",
    category: "vehicle",
    points: 375,
    defaultWargear: [
      { id: "assault-cannon", name: "Assault cannon", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "marauder-nose-autocannons", name: "Marauder nose autocannons", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "hellstrike-missile-rack", name: "Hellstrike missile rack", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "praetor",
    name: "Praetor",
    faction: "astra-militarum",
    category: "vehicle",
    points: 275,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "praetor-launcher-firestorm", name: "Praetor launcher – firestorm", image: "" },
      { id: "praetor-launcher-foehammer", name: "Praetor launcher – foehammer", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "rogal-dorn-battle-tank",
    name: "Rogal Dorn Battle Tank",
    faction: "astra-militarum",
    category: "vehicle",
    image: "/Warhammerimages/Astra militarium/Rogal dorn battle tank.png",
    stats: { movement: '10"', toughness: "12", save: "2+", wounds: "18", leadership: "7+", objectiveControl: "5" },
    coreAbilities: ["DEADLY DEMISE D6"],
    points: 260,
    laterUnitsPoints: { fromUnit: 2, points: 275 },
    defaultWargear: [
      { id: "rdbt-heavy-stubber-default", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      {
        id: "armoured-tracks",
        name: "Armoured tracks",
        image: "",
        profiles: [
          {
            range: "Melee",
            attacks: "6",
            skill: "4+",
            strength: "7",
            ap: "0",
            damage: "1",
            keywords: [],
          },
        ],
      },
    ],
    wargear: [
      {
        id: "castigator-gatling-cannon",
        name: "Castigator gatling cannon",
        image: "",
        profiles: [
          {
            range: '24"',
            attacks: "12",
            skill: "4+",
            strength: "5",
            ap: "0",
            damage: "1",
            keywords: [],
          },
        ],
      },
      {
        id: "pulveriser-cannon",
        name: "Pulveriser cannon",
        image: "",
        profiles: [
          {
            profileName: "Blast",
            range: '24"',
            attacks: "D6",
            skill: "4+",
            strength: "9",
            ap: "-3",
            damage: "3",
            keywords: ["BLAST"],
          },
        ],
      },
      {
        id: "meltagun",
        name: "Meltagun",
        image: "",
        profiles: [
          {
            range: '12"',
            attacks: "1",
            skill: "4+",
            strength: "9",
            ap: "-4",
            damage: "D6",
            keywords: ["MELTA 2"],
          },
        ],
      },
      {
        id: "heavy-bolter",
        name: "Heavy bolter",
        image: "",
        profiles: [
          {
            range: '36"',
            attacks: "3",
            skill: "4+",
            strength: "5",
            ap: "-1",
            damage: "2",
            keywords: ["SUSTAINED HITS 1"],
          },
        ],
      },
      {
        id: "heavy-stubber",
        name: "Heavy stubber",
        image: "",
        profiles: [
          {
            range: '36"',
            attacks: "3",
            skill: "4+",
            strength: "4",
            ap: "0",
            damage: "1",
            keywords: ["RAPID FIRE 3"],
          },
        ],
      },
      {
        id: "multi-melta",
        name: "Multi-melta",
        image: "",
        profiles: [
          {
            range: '18"',
            attacks: "2",
            skill: "4+",
            strength: "9",
            ap: "-4",
            damage: "D6",
            keywords: ["MELTA 2"],
          },
        ],
      },
      {
        id: "twin-battle-cannon",
        name: "Twin battle cannon",
        image: "",
        profiles: [
          {
            range: '48"',
            attacks: "D6+3",
            skill: "4+",
            strength: "10",
            ap: "-1",
            damage: "3",
            keywords: ["BLAST", "TWIN-LINKED"],
          },
        ],
      },
      {
        id: "oppressor-cannon-and-coaxial-autocannon",
        name: "Oppressor cannon & Coaxial autocannon",
        image: "",
        profiles: [
          {
            profileName: "Oppressor cannon",
            range: '72"',
            attacks: "D6+3",
            skill: "4+",
            strength: "12",
            ap: "-2",
            damage: "3",
            keywords: ["BLAST"],
          },
          {
            profileName: "Coaxial autocannon",
            range: '48"',
            attacks: "2",
            skill: "4+",
            strength: "9",
            ap: "-1",
            damage: "3",
            keywords: [],
          },
        ],
      },
    ],
    notes: [
      {
        id: "castigator-cannon-note",
        text: "Castigator gatling cannon",
        checkbox: true,
        weaponId: "castigator-gatling-cannon",
        exclusiveWith: "pulveriser-cannon-note",
        image: "/Warhammerimages/AstraMilitarum/castigator-gatling-cannon.png",
      },
      {
        id: "pulveriser-cannon-note",
        text: "Pulveriser cannon",
        checkbox: true,
        weaponId: "pulveriser-cannon",
        exclusiveWith: "castigator-cannon-note",
        image: "/Warhammerimages/AstraMilitarum/pulveriser-cannon.png",
      },
      {
        id: "meltagun-note",
        text: "2 meltaguns",
        checkbox: true,
        weaponId: "meltagun",
        exclusiveWith: "heavy-stubbers-note",
        noteGroup: "sponson-weapons",
        image: "/Warhammerimages/AstraMilitarum/meltagun.png",
      },
      {
        id: "heavy-bolter-note",
        text: "2 heavy bolters",
        checkbox: true,
        weaponId: "heavy-bolter",
        exclusiveWith: "multi-meltas-note",
        noteGroup: "sponson-weapons",
        image: "/Warhammerimages/AstraMilitarum/heavy-bolter.png",
      },
      {
        id: "heavy-stubbers-note",
        text: "2 additional heavy stubbers",
        checkbox: true,
        weaponId: "heavy-stubber",
        exclusiveWith: "meltagun-note",
        noteGroup: "sponson-weapons",
        image: "/Warhammerimages/AstraMilitarum/heavy-stubber.png",
      },
      {
        id: "multi-meltas-note",
        text: "2 multi-meltas",
        checkbox: true,
        weaponId: "multi-melta",
        exclusiveWith: "heavy-bolter-note",
        noteGroup: "sponson-weapons",
        image: "/Warhammerimages/AstraMilitarum/multi-melta.png",
      },
      {
        id: "twin-battle-cannon-note",
        text: "Twin battle cannon",
        checkbox: true,
        weaponId: "twin-battle-cannon",
        exclusiveWith: "oppressor-cannon-note",
        image: "/Warhammerimages/AstraMilitarum/twin-battle-cannon.png",
      },
      {
        id: "oppressor-cannon-note",
        text: "Oppressor cannon & Coaxial autocannon",
        checkbox: true,
        weaponId: "oppressor-cannon-and-coaxial-autocannon",
        exclusiveWith: "twin-battle-cannon-note",
        image: "/Warhammerimages/AstraMilitarum/oppressor-cannon.png",
      },
    ],
    noteGroupLimits: { "sponson-weapons": 2 },
    abilities: [
      {
        name: "Ablative Plating",
        description: "Once per battle, when an attack is allocated to this model, you change the Damage characteristic of that attack to 0.",
      },
      {
        name: "Damaged: 1-6 Wounds Remaining",
        description: "While this model has 1-6 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "salamander-command-vehicle",
    name: "Salamander Command Vehicle",
    faction: "astra-militarum",
    category: "vehicle",
    points: 80,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "salamander-scout-vehicle",
    name: "Salamander Scout Vehicle",
    faction: "astra-militarum",
    category: "vehicle",
    points: 95,
    defaultWargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "scout-sentinels",
    name: "Scout Sentinels",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '10"', toughness: "7", save: "3+", wounds: "7", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE 1", 'SCOUTS 9"'],
    points: 55,
    modelCountOptions: [1, 2],
    pointsByModelCount: { 1: 55, 2: 100 },
    image1: "/Warhammerimages/Astra militarium/Scout Sentinal-1.png",
    image2: "/Warhammerimages/Astra militarium/Scout Sentinal-2.png",
    defaultWargear: [
      {
        id: "close-combat-weapon",
        name: "Close combat weapon",
        image: "",
        profiles: [
          {
            range: "Melee",
            attacks: "2",
            skill: "4+",
            strength: "6",
            ap: "0",
            damage: "1",
            keywords: [],
          },
        ],
      },
    ],
    wargear: [
      {
        id: "autocannon",
        name: "Autocannon",
        image: "/Warhammerimages/Astra militarium/SSAC.png",
        profiles: [
          {
            range: '48"',
            attacks: "2",
            skill: "4+",
            strength: "9",
            ap: "-1",
            damage: "3",
            keywords: [],
          },
        ],
      },
      {
        id: "heavy-flamer",
        name: "Heavy flamer",
        image: "/Warhammerimages/Astra militarium/SSHF.png",
        profiles: [
          {
            range: '12"',
            attacks: "D6",
            skill: "N/A",
            strength: "5",
            ap: "-1",
            damage: "1",
            keywords: ["IGNORES COVER", "TORRENT"],
          },
        ],
      },
      {
        id: "lascannon",
        name: "Lascannon",
        image: "/Warhammerimages/Astra militarium/SSL.png",
        profiles: [
          {
            range: '48"',
            attacks: "1",
            skill: "4+",
            strength: "12",
            ap: "-3",
            damage: "D6+1",
            keywords: [],
          },
        ],
      },
      {
        id: "missile-launcher",
        name: "Missile launcher",
        image: "/Warhammerimages/Astra militarium/SSML.png",
        profiles: [
          {
            profileName: "Frag",
            range: '48"',
            attacks: "D6",
            skill: "4+",
            strength: "4",
            ap: "0",
            damage: "1",
            keywords: ["BLAST", "HEAVY"],
          },
          {
            profileName: "Krak",
            range: '48"',
            attacks: "1",
            skill: "4+",
            strength: "9",
            ap: "-2",
            damage: "D6",
            keywords: ["HEAVY"],
          },
        ],
      },
      {
        id: "multi-laser",
        name: "Multi-laser",
        image: "/Warhammerimages/Astra militarium/SSMLA.png",
        profiles: [
          {
            range: '36"',
            attacks: "4",
            skill: "4+",
            strength: "6",
            ap: "0",
            damage: "1",
            keywords: [],
          },
        ],
      },
      {
        id: "plasma-cannon",
        name: "Plasma cannon",
        image: "/Warhammerimages/Astra militarium/SSHP.png",
        profiles: [
          {
            profileName: "Standard",
            range: '36"',
            attacks: "D3",
            skill: "4+",
            strength: "7",
            ap: "-2",
            damage: "1",
            keywords: ["BLAST"],
          },
          {
            profileName: "Supercharge",
            range: '36"',
            attacks: "D3",
            skill: "4+",
            strength: "8",
            ap: "-3",
            damage: "2",
            keywords: ["BLAST", "HAZARDOUS"],
          },
        ],
      },
      {
        id: "sentinel-chainsaw",
        name: "Sentinel chainsaw",
        image: "/Warhammerimages/Astra militarium/SSC.png",
        profiles: [
          {
            range: "Melee",
            attacks: "3",
            skill: "4+",
            strength: "6",
            ap: "-1",
            damage: "1",
            keywords: [],
          },
        ],
      },
      {
        id: "hunter-killer-missile",
        name: "Hunter-killer missile",
        image: "/Warhammerimages/Astra militarium/Scout Sentinal HKM.png",
        note: "One Shot: The bearer can only shoot with this weapon once per battle.",
        profiles: [
          {
            range: '48"',
            attacks: "1",
            skill: "4+",
            strength: "14",
            ap: "-3",
            damage: "D6",
            keywords: ["ONE SHOT"],
          },
        ],
      },
    ],
    notes: [
      {
        id: "autocannon-note",
        text: "1 autocannon",
        checkbox: true,
        weaponId: "autocannon",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/Astra militarium/SSAC.png",
      },
      {
        id: "heavy-flamer-note",
        text: "1 heavy flamer",
        checkbox: true,
        weaponId: "heavy-flamer",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/Astra militarium/SSHF.png",
      },
      {
        id: "lascannon-note",
        text: "1 lascannon",
        checkbox: true,
        weaponId: "lascannon",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/Astra militarium/SSL.png",
      },
      {
        id: "missile-launcher-note",
        text: "1 missile launcher",
        checkbox: true,
        weaponId: "missile-launcher",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/Astra militarium/SSML.png",
      },
      {
        id: "multi-laser-note",
        text: "1 multi-laser",
        checkbox: true,
        weaponId: "multi-laser",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/Astra militarium/SSMLA.png",
      },
      {
        id: "plasma-cannon-note",
        text: "1 plasma cannon",
        checkbox: true,
        weaponId: "plasma-cannon",
        noteGroup: "main-weapon",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/Astra militarium/SSHP.png",
      },
      {
        id: "sentinel-chainsaw-note",
        text: "Sentinel chainsaw",
        checkbox: true,
        weaponId: "sentinel-chainsaw",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/Astra militarium/SSC.png",
      },
      {
        id: "hunter-killer-missile-note",
        text: "Hunter-killer missile",
        checkbox: true,
        weaponId: "hunter-killer-missile",
        maxCountByModelCount: { 1: 1, 2: 2 },
        image: "/Warhammerimages/Astra militarium/Scout Sentinal HKM.png",
      },
    ],
    noteGroupLimitsByModelCount: { "main-weapon": { 1: 1, 2: 2 } },
    abilities: [
      {
        name: "Daring Recon",
        description: "At the start of your Shooting phase, select one enemy unit within 18\" of and visible to this unit. Until the end of the phase, each time a friendly ASTRA MILITARUM model makes an attack that targets that unit, re-roll a Hit roll of 1.",
      },
    ],
    ledBy: [],
  },

  {
    id: "sentinel-powerlifter",
    name: "Sentinel Powerlifter",
    faction: "astra-militarum",
    category: "vehicle",
    points: 55,
    defaultWargear: [
      { id: "powerlifter", name: "Powerlifter", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "shadowsword",
    name: "Shadowsword",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '12"', toughness: "13", save: "2+", wounds: "24", leadership: "7+", objectiveControl: "8" },
    coreAbilities: ["DEADLY DEMISE D6+2"],
    points: 375,
    laterUnitsPoints: { fromUnit: 2, points: 405 },
    defaultSelectedWargear: ["twin-heavy-flamer"],
    abilities: [
      {
        name: "Titan-killer",
        description: "Each time this model makes a ranged attack with its volcano cannon that targets a MONSTER or VEHICLE unit, that attack has the [DEVASTATING WOUNDS] ability.",
      },
      {
        name: "Damaged: 1-8 Wounds Remaining",
        description: "While this model has 1-8 wounds remaining, subtract 4 from its Objective Control characteristic and each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "volcano-cannon", name: "Volcano cannon", image: "", profiles: [{ range: '96"', attacks: "D3+1", skill: "4+", strength: "24", ap: "-5", damage: "12", keywords: ["BLAST", "HEAVY"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapons (pick 1)
      { id: "twin-heavy-flamer", name: "2 twin heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "twin-heavy-bolter", name: "2 twin heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      // Optional sponsons (pick 1)
      { id: "ss-sponson-twin-heavy-bolter", name: "2 lascannons & 2 twin heavy bolters", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy bolter", range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] },
      ]},
      { id: "ss-sponson-twin-heavy-flamer", name: "2 lascannons & 2 twin heavy flamers", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy flamer", range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] },
      ]},
    ],
    wargearGroups: [
      ["twin-heavy-flamer", "twin-heavy-bolter"],
      ["ss-sponson-twin-heavy-bolter", "ss-sponson-twin-heavy-flamer"],
    ],
    ledBy: [],
  },

  {
    id: "stormblade",
    name: "Stormblade",
    faction: "astra-militarum",
    category: "vehicle",
    points: 415,
    defaultWargear: [
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
      { id: "twin-heavy-flamer", name: "Twin heavy flamer", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "stormsword",
    name: "Stormsword",
    faction: "astra-militarum",
    category: "vehicle",
    stats: { movement: '12"', toughness: "13", save: "2+", wounds: "24", leadership: "7+", objectiveControl: "8" },
    coreAbilities: ["DEADLY DEMISE D6+2"],
    points: 430,
    laterUnitsPoints: { fromUnit: 2, points: 465 },
    defaultSelectedWargear: ["twin-heavy-flamer"],
    abilities: [
      {
        name: "Concussive Wave",
        description: "In your Shooting phase, just after selecting a target for this model's Stormsword siege cannon, roll one D6 for the target unit and every other unit within 3\" of that unit: on a 5+, the unit being rolled for is struck by a concussive wave. After this model has finished making its attacks against that target unit this phase, each unit struck by a concussive wave suffers D3 mortal wounds.",
      },
      {
        name: "Damaged: 1-8 Wounds Remaining",
        description: "While this model has 1-8 wounds remaining, subtract 4 from its Objective Control characteristic and each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "stormsword-siege-cannon", name: "Stormsword siege cannon", image: "", profiles: [{ range: '48"', attacks: "D6+6", skill: "4+", strength: "16", ap: "-4", damage: "D6+2", keywords: ["BLAST", "IGNORES COVER"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapons (pick 1)
      { id: "twin-heavy-flamer", name: "2 twin heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "6", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "twin-heavy-bolter", name: "2 twin heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      // Optional sponsons (pick 1)
      { id: "ssw-sponson-twin-heavy-bolter", name: "2 lascannons & 2 twin heavy bolters", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy bolter", range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] },
      ]},
      { id: "ssw-sponson-twin-heavy-flamer", name: "2 lascannons & 2 twin heavy flamers", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy flamer", range: '12"', attacks: "D6", skill: "N/A", strength: "6", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] },
      ]},
    ],
    wargearGroups: [
      ["twin-heavy-flamer", "twin-heavy-bolter"],
      ["ssw-sponson-twin-heavy-bolter", "ssw-sponson-twin-heavy-flamer"],
    ],
    ledBy: [],
  },

  {
    id: "stygies-destroyer-tank-hunter",
    name: "Stygies Destroyer Tank Hunter",
    faction: "astra-militarum",
    category: "vehicle",
    points: 180,
    defaultWargear: [
      { id: "stygies-laser-destroyer", name: "Stygies laser destroyer", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "tarantula-battery",
    name: "Tarantula Battery",
    faction: "astra-militarum",
    category: "vehicle",
    points: 40,
    defaultWargear: [
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "twin-lascannon", name: "Twin lascannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "trojan-support-vehicle",
    name: "Trojan Support Vehicle",
    faction: "astra-militarum",
    category: "vehicle",
    points: 80,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "valdor",
    name: "Valdor",
    faction: "astra-militarum",
    category: "vehicle",
    points: 285,
    defaultWargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "valdor-neutron-laser", name: "Valdor neutron laser", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "voss-pattern-lightning",
    name: "Voss Pattern Lightning",
    faction: "astra-militarum",
    category: "vehicle",
    points: 130,
    defaultWargear: [
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "lightning-hellstrike-rack", name: "Lightning hellstrike rack", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "vulture-gunship",
    name: "Vulture Gunship",
    faction: "astra-militarum",
    category: "vehicle",
    points: 225,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "multiple-rocket-pod", name: "Multiple rocket pod", image: "" },
      { id: "vulture-hellstrike-rack", name: "Vulture hellstrike rack", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "vulture-gatling-cannon", name: "Vulture gatling cannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "wyvern",
    name: "Wyvern",
    faction: "astra-militarum",
    category: "vehicle",
    points: 110,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "wyvern-quad-stormshard-mortar", name: "Wyvern quad stormshard mortar", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "aquila-lander",
    name: "Aquila Lander",
    faction: "astra-militarum",
    category: "transport",
    points: 120,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "multi-laser", name: "Multi-laser", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "arvus-lighter",
    name: "Arvus Lighter",
    faction: "astra-militarum",
    category: "transport",
    points: 95,
    defaultWargear: [
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "banehammer",
    name: "Banehammer",
    faction: "astra-militarum",
    category: "transport",
    stats: { movement: '12"', toughness: "13", save: "2+", wounds: "24", leadership: "7+", objectiveControl: "8" },
    coreAbilities: ["DEADLY DEMISE D6+2", "FIRING DECK 6"],
    points: 385,
    laterUnitsPoints: { fromUnit: 2, points: 420 },
    transportCapacity: 26,
    defaultSelectedWargear: ["twin-heavy-flamer"],
    abilities: [
      {
        name: "Tremor Quake",
        description: "In your Shooting phase, just after selecting a target for this model's tremor cannon, the target unit and every other enemy INFANTRY unit within 3\" of that unit must take a Battle-shock test.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 26 ASTRA MILITARUM INFANTRY models. Each OGRYN model takes up the space of 3 models. It cannot transport ARTILLERY models.",
      },
      {
        name: "Damaged: 1-8 Wounds Remaining",
        description: "While this model has 1-8 wounds remaining, subtract 4 from its Objective Control characteristic and each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "tremor-cannon", name: "Tremor cannon", image: "", profiles: [{ range: '36"', attacks: "2D6+3", skill: "4+", strength: "12", ap: "-2", damage: "3", keywords: ["BLAST"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapons (pick 1)
      { id: "twin-heavy-flamer", name: "2 twin heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "twin-heavy-bolter", name: "2 twin heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      // Optional sponsons (pick 1)
      { id: "bh-sponson-twin-heavy-bolter", name: "2 lascannons & 2 twin heavy bolters", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy bolter", range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] },
      ]},
      { id: "bh-sponson-twin-heavy-flamer", name: "2 lascannons & 2 twin heavy flamers", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy flamer", range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] },
      ]},
    ],
    wargearGroups: [
      ["twin-heavy-flamer", "twin-heavy-bolter"],
      ["bh-sponson-twin-heavy-bolter", "bh-sponson-twin-heavy-flamer"],
    ],
    ledBy: [],
  },

  {
    id: "centaur-light-carrier",
    name: "Centaur Light Carrier",
    faction: "astra-militarum",
    category: "transport",
    points: 40,
    defaultWargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "centaur-rsv",
    name: "Centaur RSV",
    faction: "astra-militarum",
    category: "transport",
    points: 65,
    laterUnitsPoints: { fromUnit: 4, points: 75 },
    stats: { movement: '12"', toughness: "7", save: "3+", wounds: "10", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE D3", "FIRING DECK 12"],
    transportCapacity: 12,
    abilities: [
      {
        name: "Rapid Strike Vehicle",
        description: "While one or more units are embarked within this model, unless this model is Battle-shocked, add 1 to this model's Objective Control characteristic for every 3 models (rounding down) embarked within it.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 12 ASTRA MILITARUM INFANTRY models. Each OGRYN model takes up the space of 3 models. It cannot transport ARTILLERY models.",
      },
    ],
    defaultWargear: [
      {
        id: "pintle-mounted-heavy-stubber",
        name: "Pintle-mounted heavy stubber",
        image: "",
        profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }],
      },
      {
        id: "armoured-hull-centaur-rsv",
        name: "Armoured hull",
        image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }],
      },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "chimera",
    name: "Chimera",
    faction: "astra-militarum",
    category: "transport",
    points: 75,
    laterUnitsPoints: { fromUnit: 4, points: 85 },
    stats: { movement: '10"', toughness: "9", save: "3+", wounds: "11", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE D3", "FIRING DECK 2"],
    transportCapacity: 12,
    defaultSelectedWargear: ["heavy-bolter", "multi-laser"],
    abilities: [
      {
        name: "Mobile Command Vehicle",
        description: "In your Command phase, one OFFICER model embarked within this TRANSPORT can issue Orders even though it is not on the battlefield. When doing so, measure distances to and from this TRANSPORT.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 12 ASTRA MILITARUM INFANTRY models. Each OGRYN model takes up the space of 3 models. It cannot transport ARTILLERY models.",
      },
    ],
    defaultWargear: [
      { id: "lasgun-array", name: "Lasgun array", image: "", profiles: [{ range: '24"', attacks: "6", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["RAPID FIRE 6"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapon (pick 1)
      { id: "heavy-bolter", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-flamer", name: "Heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      // Turret weapon (pick 1)
      { id: "multi-laser", name: "Multi-laser", image: "", profiles: [{ range: '36"', attacks: "4", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
      { id: "chimera-turret-heavy-bolter", name: "Heavy bolter (replaces multi-laser)", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "chimera-turret-heavy-flamer", name: "Heavy flamer (replaces multi-laser)", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      // Optional pintle weapon (pick 1)
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "chimera-hunter-killer-missile", name: "Hunter-killer missile", image: "", profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "14", ap: "-3", damage: "D6", keywords: ["ONE SHOT"] }] },
    ],
    wargearGroups: [
      ["heavy-bolter", "heavy-flamer"],
      ["multi-laser", "chimera-turret-heavy-bolter", "chimera-turret-heavy-flamer"],
      ["heavy-stubber", "storm-bolter"],
    ],
    ledBy: [],
  },

  {
    id: "crassus",
    name: "Crassus",
    faction: "astra-militarum",
    category: "transport",
    points: 180,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "doomhammer",
    name: "Doomhammer",
    faction: "astra-militarum",
    category: "transport",
    stats: { movement: '12"', toughness: "13", save: "2+", wounds: "24", leadership: "7+", objectiveControl: "8" },
    coreAbilities: ["DEADLY DEMISE D6+2", "FIRING DECK 12"],
    points: 380,
    laterUnitsPoints: { fromUnit: 2, points: 410 },
    transportCapacity: 26,
    defaultSelectedWargear: ["twin-heavy-flamer"],
    abilities: [
      {
        name: "Close-range Titan Killer",
        description: "Each time this model's magma cannon targets a MONSTER or VEHICLE unit, that target is always considered to be within half range of that weapon.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 26 ASTRA MILITARUM INFANTRY models. Each OGRYN model takes up the space of 3 models. It cannot transport ARTILLERY models.",
      },
      {
        name: "Damaged: 1-8 Wounds Remaining",
        description: "While this model has 1-8 wounds remaining, subtract 4 from its Objective Control characteristic and each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "magma-cannon", name: "Magma cannon", image: "", profiles: [{ range: '24"', attacks: "D6+3", skill: "4+", strength: "12", ap: "-4", damage: "D6", keywords: ["BLAST", "MELTA 6"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapons (pick 1)
      { id: "twin-heavy-flamer", name: "2 twin heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "twin-heavy-bolter", name: "2 twin heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      // Optional sponsons (pick 1)
      { id: "dh-sponson-twin-heavy-bolter", name: "2 lascannons & 2 twin heavy bolters", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy bolter", range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] },
      ]},
      { id: "dh-sponson-twin-heavy-flamer", name: "2 lascannons & 2 twin heavy flamers", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy flamer", range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] },
      ]},
    ],
    wargearGroups: [
      ["twin-heavy-flamer", "twin-heavy-bolter"],
      ["dh-sponson-twin-heavy-bolter", "dh-sponson-twin-heavy-flamer"],
    ],
    ledBy: [],
  },

  {
    id: "gorgon-heavy-transport",
    name: "Gorgon Heavy Transport",
    faction: "astra-militarum",
    category: "transport",
    points: 275,
    defaultWargear: [
      { id: "gorgon-mortar", name: "Gorgon mortar", image: "" },
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "twin-heavy-stubber", name: "Twin heavy stubber", image: "" },
      { id: "landing-ramp", name: "Landing ramp", image: "" },
    ],
    wargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "heavy-flamer", name: "Heavy flamer", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "minotaur",
    name: "Minotaur",
    faction: "astra-militarum",
    category: "transport",
    points: 225,
    defaultWargear: [
      { id: "minotaur-twin-earthshaker-cannon", name: "Minotaur twin earthshaker cannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "storm-chimera",
    name: "Storm Chimera",
    faction: "astra-militarum",
    category: "transport",
    points: 90,
    defaultWargear: [
      { id: "autocannon", name: "Autocannon", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-stubber", name: "Heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "stormlord",
    name: "Stormlord",
    faction: "astra-militarum",
    category: "transport",
    stats: { movement: '12"', toughness: "13", save: "2+", wounds: "24", leadership: "7+", objectiveControl: "8" },
    coreAbilities: ["DEADLY DEMISE D6+2", "FIRING DECK 12"],
    points: 395,
    laterUnitsPoints: { fromUnit: 2, points: 430 },
    transportCapacity: 40,
    defaultSelectedWargear: ["twin-heavy-flamer"],
    abilities: [
      {
        name: "Mount Up!",
        description: "At the end of your opponent's Movement phase, if there are no models currently embarked within this TRANSPORT, you can select one friendly ASTRA MILITARUM INFANTRY unit (excluding ARTILLERY units) that is wholly within 6\" of this TRANSPORT. Unless that unit is within Engagement Range of one or more enemy units, it can embark within this TRANSPORT.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 40 ASTRA MILITARUM INFANTRY models. Each OGRYN model takes up the space of 3 models. It cannot transport ARTILLERY models.",
      },
      {
        name: "Damaged: 1-8 Wounds Remaining",
        description: "While this model has 1-8 wounds remaining, subtract 4 from its Objective Control characteristic and each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "vulcan-mega-bolter", name: "Vulcan mega-bolter", image: "", profiles: [{ range: '48"', attacks: "20", skill: "4+", strength: "6", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-stubber", name: "Heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Hull weapons (pick 1)
      { id: "twin-heavy-flamer", name: "2 twin heavy flamers", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "twin-heavy-bolter", name: "2 twin heavy bolters", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      // Optional sponsons (pick 1)
      { id: "sl-sponson-twin-heavy-bolter", name: "2 lascannons & 2 twin heavy bolters", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy bolter", range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] },
      ]},
      { id: "sl-sponson-twin-heavy-flamer", name: "2 lascannons & 2 twin heavy flamers", image: "", profiles: [
        { profileName: "Lascannon", range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" },
        { profileName: "Twin heavy flamer", range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] },
      ]},
    ],
    wargearGroups: [
      ["twin-heavy-flamer", "twin-heavy-bolter"],
      ["sl-sponson-twin-heavy-bolter", "sl-sponson-twin-heavy-flamer"],
    ],
    ledBy: [],
  },

  {
    id: "taurox",
    name: "Taurox",
    faction: "astra-militarum",
    category: "transport",
    points: 65,
    laterUnitsPoints: { fromUnit: 4, points: 75 },
    stats: { movement: '12"', toughness: "8", save: "3+", wounds: "10", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE D3"],
    transportCapacity: 12,
    abilities: [
      {
        name: "Rapid Deployment",
        description: "Units can disembark from this TRANSPORT after it has Advanced. Units that do so make a shock disembark move (Core Rules, 18.07) for that disembarkation.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 12 ASTRA MILITARUM INFANTRY models. Each OGRYN model takes up the space of 3 models. It cannot transport ARTILLERY models.",
      },
    ],
    defaultWargear: [
      { id: "twin-autocannon", name: "Twin autocannon", image: "", profiles: [{ range: '48"', attacks: "2", skill: "4+", strength: "9", ap: "-1", damage: "3", keywords: ["TWIN-LINKED"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
    ],
    ledBy: [],
  },

  {
    id: "taurox-prime",
    name: "Taurox Prime",
    faction: "astra-militarum",
    category: "transport",
    points: 75,
    laterUnitsPoints: { fromUnit: 4, points: 85 },
    stats: { movement: '12"', toughness: "8", save: "3+", wounds: "10", leadership: "7+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE D3"],
    transportCapacity: 12,
    defaultSelectedWargear: ["taurox-battle-cannon", "twin-taurox-hot-shot-volley-gun"],
    abilities: [
      {
        name: "Transport Support",
        description: "In your Shooting phase, after this model has shot, select one enemy unit that was hit by one or more of those attacks. Until the end of the phase, each time a model that disembarked from this TRANSPORT this turn makes an attack that targets that enemy unit, you can re-roll the Hit roll.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 12 MILITARUM TEMPESTUS INFANTRY or ASTRA MILITARUM INFANTRY CHARACTER models.",
      },
    ],
    defaultWargear: [
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [
      // Main gun (pick 1)
      { id: "taurox-battle-cannon", name: "Taurox battle cannon", image: "", profiles: [{ range: '48"', attacks: "D6", skill: "3+", strength: "8", ap: "-1", damage: "2", keywords: ["BLAST"] }] },
      { id: "taurox-gatling-cannon", name: "Taurox gatling cannon", image: "", profiles: [{ range: '24"', attacks: "8", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["DEVASTATING WOUNDS", "TWIN-LINKED"] }] },
      { id: "taurox-missile-launcher", name: "Taurox missile launcher", image: "", profiles: [
        { profileName: "Frag", range: '48"', attacks: "D6", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST", "TWIN-LINKED"] },
        { profileName: "Krak", range: '48"', attacks: "1", skill: "3+", strength: "9", ap: "-2", damage: "D6", keywords: ["TWIN-LINKED"] },
      ]},
      // Secondary gun (pick 1)
      { id: "twin-taurox-hot-shot-volley-gun", name: "Twin Taurox hot-shot volley gun", image: "", profiles: [{ range: '30"', attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["RAPID FIRE 3", "TWIN-LINKED"] }] },
      { id: "taurox-prime-twin-autocannon", name: "Twin autocannon", image: "", profiles: [{ range: '48"', attacks: "2", skill: "3+", strength: "9", ap: "-1", damage: "3", keywords: ["TWIN-LINKED"] }] },
      // Optional
      { id: "taurox-prime-storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
    ],
    wargearGroups: [
      ["taurox-battle-cannon", "taurox-gatling-cannon", "taurox-missile-launcher"],
      ["twin-taurox-hot-shot-volley-gun", "taurox-prime-twin-autocannon"],
    ],
    ledBy: [],
  },

  {
    id: "valkyrie",
    name: "Valkyrie",
    faction: "astra-militarum",
    category: "transport",
    points: 170,
    laterUnitsPoints: { fromUnit: 3, points: 180 },
    stats: { movement: '14"', toughness: "10", save: "2+", wounds: "14", leadership: "7+", objectiveControl: "-" },
    coreAbilities: ["DEADLY DEMISE D6", "HOVER"],
    defaultSelectedWargear: ["valkyrie-multi-laser", "valkyrie-hellstrike-missiles"],
    abilities: [
      {
        name: "Airborne Insertion",
        description: "At the end of your opponent's Movement phase, one or more units embarked within this TRANSPORT can disembark from it.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 12 ASTRA MILITARUM INFANTRY models. Each OGRYN model takes up the space of 3 models. It cannot transport ARTILLERY models.",
      },
      {
        name: "Damaged: 1-5 Wounds Remaining",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      {
        id: "valkyrie-armoured-hull",
        name: "Armoured hull",
        image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }],
      },
    ],
    wargear: [
      {
        id: "valkyrie-multi-laser",
        name: "Multi-laser",
        image: "",
        profiles: [{ range: '36"', attacks: "4", skill: "4+", strength: "6", ap: "0", damage: "1" }],
      },
      {
        id: "valkyrie-lascannon",
        name: "Lascannon",
        image: "",
        profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }],
      },
      {
        id: "valkyrie-hellstrike-missiles",
        name: "Hellstrike missiles",
        image: "",
        profiles: [{ range: '48"', attacks: "1", skill: "4+", strength: "10", ap: "-3", damage: "D6", keywords: ["ANTI-FLY 2+"] }],
      },
      {
        id: "valkyrie-multiple-rocket-pod",
        name: "2 multiple rocket pods",
        image: "",
        profiles: [{ range: '36"', attacks: "D6", skill: "4+", strength: "6", ap: "0", damage: "1", keywords: ["BLAST"] }],
      },
      {
        id: "valkyrie-heavy-bolter",
        name: "2 heavy bolters",
        image: "",
        profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }],
      },
    ],
    wargearGroups: [
      ["valkyrie-multi-laser", "valkyrie-lascannon"],
      ["valkyrie-hellstrike-missiles", "valkyrie-multiple-rocket-pod"],
    ],
    transportCapacity: 12,
    ledBy: [],
  },

  {
    id: "valkyrie-sky-talon",
    name: "Valkyrie Sky Talon",
    faction: "astra-militarum",
    category: "transport",
    points: 185,
    defaultWargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "hellstrike-missile", name: "Hellstrike missile", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "multiple-rocket-pod", name: "Multiple rocket pod", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "vendetta-gunship",
    name: "Vendetta Gunship",
    faction: "astra-militarum",
    category: "transport",
    points: 255,
    defaultWargear: [
      { id: "vendetta-twin-lascannon", name: "Vendetta twin lascannon", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "vendetta-hellstrike-rack", name: "Vendetta hellstrike rack", image: "" },
    ],
    ledBy: [],
  },

];
