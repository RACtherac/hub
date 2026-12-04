import type { Unit } from "../../src/types/warhammer";

export const spaceMarinesUnits: Unit[] = [

  {
    id: "invader-atv",
    name: "Invader ATVs",
    faction: "space-marines",
    category: "mounted",
    modelCountOptions: [1, 2],
    points: 65,
    pointsByModelCount: { 1: 65, 2: 130 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 1: 75, 2: 140 } },
    imageCredit: "Oscar Hugosson",
    stats: { movement: '10"', toughness: "6", save: "3+", wounds: "8", leadership: "6+", objectiveControl: "2" },
    abilities: [
      {
        name: "Aggressive Reconnaissance",
        description: "In your Shooting phase, this unit's ranged attacks that target an enemy unit that is not within 6\" of any other enemy units have +1 to Wound rolls.",
      },
    ],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "twin-bolt-rifle", name: "Twin bolt rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["TWIN-LINKED", "ASSAULT", "RAPID FIRE 2"] }] },
      { id: "armoured-impact", name: "Armoured impact", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "multi-melta", name: "► Multi-melta", image: "", points: 5, note: "Replaces that model's onslaught gatling cannon. 5 pts each.", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, profiles: [{ range: '18"', attacks: "2", skill: "3+", strength: "10", ap: "-3", damage: "D3+2", keywords: ["MELTA 3"] }] },
      { id: "onslaught-gatling-cannon", name: "► Onslaught gatling cannon", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, linkedCounterId: "multi-melta", profiles: [{ range: '24"', attacks: "8", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["DEVASTATING WOUNDS: non-MONSTER/VEHICLE"] }] },
    ],
    ledBy: [],
  },

  {
    id: "outrider-squad",
    name: "Outrider Squad",
    faction: "space-marines",
    category: "mounted",
    modelCountOptions: [3, 6],
    points: 80,
    pointsByModelCount: { 3: 80, 6: 160 },
    stats: { movement: '12"', toughness: "6", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "2" },
    attachableUnits: ["invader-atv"],
    imageCredit: "Oscar Hugosson",
    abilities: [
      {
        name: "Full-throttle Assault",
        description: "If this unit made a charge move this turn, this unit's:\n• Thunder hammer weapons have +1 to Hit rolls and [SUSTAINED HITS 1].\n• Other melee weapons have +1 D and [SUSTAINED HITS 1].",
      },
    ],
    defaultWargear: [
      { id: "heavy-bolt-pistol", name: "Heavy Bolt Pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "twin-bolt-rifle", name: "Twin Bolt Rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["TWIN-LINKED", "ASSAULT", "RAPID FIRE 2"] }] },
      { id: "astartes-chainsword", name: "Chainsword", image: "/Warhammerimages/SpaceMarine/Space marine chainsword.png", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1" }] },
    ],
    wargearGroups: [
      ["power-weapon", "thunder-hammer"],
    ],
    wargear: [
      { id: "plasma-pistol", name: "► Plasma Pistol", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png", replacesDefaultWargear: ["heavy-bolt-pistol"], countable: true, maxCountByModelCount: { 3: 1, 6: 2 }, profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "power-weapon", name: "Power Weapon", image: "/Warhammerimages/SpaceMarine/Power sword.png", sergeantOnly: true, replacesDefaultWargear: ["astartes-chainsword"], profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-2", damage: "1" }] },
      { id: "thunder-hammer", name: "Thunder Hammer", image: "", sergeantOnly: true, replacesDefaultWargear: ["astartes-chainsword"], profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "8", ap: "-2", damage: "3", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    ledBy: ["captain-on-bike","chaplain-on-bike","suboden-khan"],
  },

  {
    id: "assault-intercessor-squad",
    name: "Assault Intercessor Squad",
    faction: "space-marines",
    category: "battleline",
    image5: "/Warhammerimages/SpaceMarine/Assault intersessor5.png",
    image10: "/Warhammerimages/SpaceMarine/Assault-intersessor10.png",
    imageCredit: "Oscar Hugosson",
    points: 85,
    pointsByModelCount: { 5: 85, 10: 170 },
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "2" },
    abilities: [
      {
        name: "Targeted Intercession",
        description: "If this unit made a charge move this turn, this unit's melee attacks have +1 S and AP.",
      },
    ],
    defaultWargear: [
      {
        id: "heavy-bolt-pistol", name: "Heavy bolt pistol", image: "",
        profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "astartes-chainsword", name: "Chainsword", image: "/Warhammerimages/SpaceMarine/Space marine chainsword.png",
        profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1" }],
      },
    ],
    wargearGroups: [
      ["hand-flamer", "plasma-pistol"],
      ["power-fist", "power-weapon", "thunder-hammer"],
    ],
    wargear: [
      {
        id: "hand-flamer", name: "Hand flamer", image: "", sergeantOnly: true,
        profiles: [{ range: '9"', attacks: "3", skill: "-", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL", "TORRENT"] }],
      },
      {
        id: "plasma-pistol", name: "Plasma pistol", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png", sergeantOnly: true,
        profiles: [
          { profileName: "Standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
          { profileName: "Supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] },
        ],
      },
      {
        id: "power-fist", name: "Power fist", image: "", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }],
      },
      {
        id: "power-weapon", name: "Power weapon", image: "/Warhammerimages/SpaceMarine/Power sword.png", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-2", damage: "1" }],
      },
      {
        id: "thunder-hammer", name: "Thunder hammer", image: "", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "8", ap: "-2", damage: "3", keywords: ["DEVASTATING WOUNDS"] }],
      },
    ],
    ledBy: ["ancient","apothecary","captain","chaplain","judiciar","korsarro-khan","librarian","lieutenant","techmarine","inquisitor","inquisitor-coteaz","inquisitor-draxus","inquisitor-greyfax"],
  },

  {
    id: "heavy-intercessor-squad",
    name: "Heavy Intercessor Squad",
    faction: "space-marines",
    category: "battleline",
    modelCountOptions: [5, 10],
    points: 115,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "3", leadership: "6+", objectiveControl: "2" },
    pointsByModelCount: { 5: 115, 10: 230 },
    notes: [
      {
        id: "heavy-bolter-swap",
        text: "For every 5 models in this unit, 1 Heavy Intercessor's heavy bolt rifle can be replaced with 1 heavy bolter.",
        textByModelCount: { 10: "For every 5 models in this unit, 1 Heavy Intercessor's heavy bolt rifle can be replaced with 1 heavy bolter (2 in a unit of 10)." },
        checkbox: true,
        triggersWargear: ["heavy-bolter-hi"],
      },
    ],
    abilities: [
      {
        name: "Unyielding in the Face of the Foe",
        description: "While this unit is controlling an objective, this unit has +1 to save rolls.",
      },
    ],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "heavy-bolt-rifle", name: "Heavy bolt rifle", image: "", profiles: [{ range: '30"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["HEAVY", "RAPID FIRE 1"] }] },
      { id: "close-combat-weapon", name: "Ceramite fists", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "heavy-bolter-hi", name: "Heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["HEAVY", "SUSTAINED HITS 1", "RAPID FIRE 2"] }] },
    ],
    ledBy: ["apothecary-biologis","captain-in-gravis-armour","inquisitor","inquisitor-coteaz","inquisitor-draxus","inquisitor-greyfax"],
  },

  {
    id: "intercessor-squad",
    name: "Intercessor Squad",
    faction: "space-marines",
    category: "battleline",
    image5: "/Warhammerimages/SpaceMarine/intercessor5.png",
    image10: "/Warhammerimages/SpaceMarine/intercessor10.png",
    points: 85,
    pointsByModelCount: { 5: 85, 10: 170 },
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "2" },
    notes: [
      {
        id: "grenade-launcher-swap",
        text: "For every 5 models in this unit, 1 Intercessor model can be equipped with 1 Grenade Launcher",
        textByModelCount: { 10: "2 Intercessor models can be equipped with 1 Grenade Launcher each" },
        checkbox: true,
        image: "/Warhammerimages/SpaceMarine/Intercessor-granade.png",
        triggersWargear: ["astartes-grenade-launcher"],
      },
    ],
    abilities: [
      {
        name: "Bolter Discipline",
        description: "In your Shooting phase, if any of the following apply, this unit's ranged attacks have +1 to hit rolls:\n• This unit is within range of an objective.\n• The target of that attack is within range of an objective.",
      },
      {
        name: "Tactical Mainstay",
        description: "• Being engaged/battle-shocked does not prevent this unit from being eligible to start an action.\n• When this unit starts an action, that action does not prevent this unit from being eligible to shoot.",
      },
    ],
    defaultWargear: [
      {
        id: "bolt-pistol", name: "Bolt Pistol", image: "",
        profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "bolt-rifle", name: "► Bolt Rifle", image: "",
        profiles: [
          { profileName: "focused fire", range: '24"', attacks: "1", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["RAPID FIRE 1", "HEAVY"] },
          { profileName: "saturation", range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["ASSAULT", "RAPID FIRE 1"] },
        ],
      },
      {
        id: "knives-and-fists", name: "Knives and Fists", image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "0", damage: "1" }],
      },
    ],
    wargearGroups: [
      ["rifle-swap-chainsword", "hand-flamer", "plasma-pistol", "rifle-swap-power-weapon"],
      ["astartes-chainsword", "power-fist", "power-weapon", "thunder-hammer"],
    ],
    wargear: [
      {
        id: "astartes-grenade-launcher", name: "► Grenade Launcher", image: "",
        countable: true,
        maxCountByModelCount: { 5: 1, 10: 2 },
        profiles: [
          { profileName: "frag", range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["BLAST 1"] },
          { profileName: "krak", range: '24"', attacks: "1", skill: "3+", strength: "10", ap: "-2", damage: "3", keywords: ["RAPID FIRE 1"] },
        ],
      },
      {
        id: "rifle-swap-chainsword", name: "Chainsword", image: "/Warhammerimages/SpaceMarine/Space marine chainsword.png", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-1", damage: "1" }],
      },
      {
        id: "hand-flamer", name: "Hand Flamer", image: "", sergeantOnly: true,
        profiles: [{ range: '9"', attacks: "3", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL", "TORRENT"] }],
      },
      {
        id: "plasma-pistol", name: "► Plasma Pistol", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png", sergeantOnly: true,
        profiles: [
          { profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
          { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] },
        ],
      },
      {
        id: "rifle-swap-power-weapon", name: "Power Weapon", image: "/Warhammerimages/SpaceMarine/Power sword.png", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-2", damage: "1" }],
      },
      {
        id: "astartes-chainsword", name: "Chainsword", image: "/Warhammerimages/SpaceMarine/Space marine chainsword.png", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-1", damage: "1" }],
      },
      {
        id: "power-fist", name: "Power Fist", image: "", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }],
      },
      {
        id: "power-weapon", name: "Power Weapon", image: "/Warhammerimages/SpaceMarine/Power sword.png", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-2", damage: "1" }],
      },
      {
        id: "thunder-hammer", name: "Thunder Hammer", image: "", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "8", ap: "-2", damage: "3", keywords: ["DEVASTATING WOUNDS"] }],
      },
    ],
    ledBy: ["ancient","apothecary","captain","chaplain","judiciar","korsarro-khan","librarian","lieutenant","techmarine","inquisitor","inquisitor-coteaz","inquisitor-draxus","inquisitor-greyfax"],
  },

  {
    id: "tactical-squad",
    name: "Tactical Squad",
    faction: "space-marines",
    category: "battleline",
    points: 140,
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "" },
      { id: "boltgun", name: "Boltgun", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: ["ancient","apothecary","captain","chaplain","judiciar","korsarro-khan","librarian","lieutenant","techmarine","inquisitor","inquisitor-coteaz","inquisitor-draxus","inquisitor-greyfax"],
  },

  {
    id: "aggressor-squad",
    name: "Aggressor Squad",
    faction: "space-marines",
    modelCountOptions: [3, 6],
    category: "infantry",
    points: 90,
    pointsByModelCount: { 3: 90, 6: 180 },
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "3", leadership: "6+", objectiveControl: "1" },
    abilities: [
      {
        name: "Close-quarters Firestorm",
        description: "This unit's attacks that target an enemy unit within 9\" of this unit have +1 S.",
      },
    ],
    defaultWargear: [
      {
        id: "flamestorm-gauntlets", name: "Flamestorm gauntlets", image: "",
        profiles: [
          { profileName: "close quarters", range: '12"', attacks: "3", skill: "N/A", strength: "4", ap: "-1", damage: "1", keywords: ["PISTOL", "TORRENT", "TWIN-LINKED"] },
          { profileName: "ranged", range: '12"', attacks: "3", skill: "N/A", strength: "4", ap: "-1", damage: "1", keywords: ["TWIN-LINKED", "TORRENT", "BLAST 2"] },
        ],
      },
      {
        id: "twin-power-fists", name: "Twin power fists", image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2", keywords: ["TWIN-LINKED"] }],
      },
    ],
    wargear: [
      {
        id: "auto-boltstorm-gauntlets", name: "Auto boltstorm gauntlets + fragstorm grenade launcher", image: "",
        note: "All models swap their flamestorm gauntlets.",
        replacesDefaultWargear: ["flamestorm-gauntlets"],
        linkedWargear: ["fragstorm-grenade-launcher"],
        profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL", "TWIN-LINKED"] }],
      },
      {
        id: "fragstorm-grenade-launcher", name: "Fragstorm grenade launcher", image: "/Warhammerimages/SpaceMarine/Intercessor-granade.png",
        note: "Comes with the auto boltstorm gauntlets.",
        profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["BLAST 1"] }],
      },
    ],
    ledBy: ["captain-in-gravis-armour", "apothecary-biologis"],
  },

  {
    id: "assault-intercessors-with-jump-packs",
    name: "Assault Intercessors With Jump Packs",
    faction: "space-marines",
    category: "infantry",
    image5: "/Warhammerimages/SpaceMarine/assault-intercessor-with-jump-pack-squad-5.png",
    image10: "/Warhammerimages/SpaceMarine/assault-intercessor-with-jump-pack-squad-10.png.png",
    imageCredit: "Oscar",
    points: 95,
    transportSlots: 2,
    pointsByModelCount: { 5: 95, 10: 190 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 105, 10: 200 } },
    stats: { movement: '12"', toughness: "5", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE"],
    abilities: [
      {
        name: "Hammer of Wrath",
        description: "When this unit ends a charge move, you can select one enemy unit engaged with this unit. For each model in this unit engaged with that enemy unit, roll one D6:\n• On a 4+, that enemy unit suffers 1 mortal wound.",
      },
    ],
    defaultWargear: [
      {
        id: "heavy-bolt-pistol", name: "Heavy bolt pistol", image: "",
        profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "astartes-chainsword", name: "Astartes chainsword", image: "/Warhammerimages/SpaceMarine/Space marine chainsword.png",
        profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1" }],
      },
    ],
    wargearGroups: [
      ["hand-flamer", "plasma-pistol"],
      ["power-weapon", "power-fist"],
    ],
    wargear: [
      {
        id: "hand-flamer", name: "Hand flamer", image: "", sergeantOnly: true,
        profiles: [{ range: '9"', attacks: "3", skill: "N/A", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL", "TORRENT"] }],
      },
      {
        id: "plasma-pistol", name: "Plasma pistol", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png", sergeantOnly: true,
        profiles: [
          { profileName: "Standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
          { profileName: "Supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] },
        ],
      },
      {
        id: "trooper-plasma-pistol", name: "► Plasma pistol (Assault Intercessor)", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png",
        note: "1 per 5 models replaces their heavy bolt pistol.",
        replacesDefaultWargear: ["heavy-bolt-pistol"], countable: true, maxCountByModelCount: { 5: 1, 10: 2 },
        profiles: [
          { profileName: "Standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
          { profileName: "Supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] },
        ],
      },
      {
        id: "power-weapon", name: "Power weapon", image: "/Warhammerimages/SpaceMarine/Power sword.png", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-2", damage: "1" }],
      },
      {
        id: "power-fist", name: "Power fist", image: "", sergeantOnly: true,
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }],
      },
    ],
    ledBy: ["captain-with-jump-pack", "chaplain-with-jump-pack"],
  },

  {
    id: "bladeguard-veteran-squad",
    name: "Bladeguard Veteran Squad",
    faction: "space-marines",
    modelCountOptions: [3, 6],
    image3: "/Warhammerimages/SpaceMarine/Bladeguard-3.png",
    imageCredit: "Oscar",
    category: "infantry",
    points: 90,
    pointsByModelCount: { 3: 90, 6: 180 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 3: 110, 6: 200 } },
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "3", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    abilities: [
      {
        name: "Bladeguard (Once per turn, per unit)",
        description: "In the Fight phase, when this unit is selected to fight or when an enemy unit targets this unit, you can select one of the following:\n• This unit's melee attacks have +1 to Hit rolls.\n• Or: Attacks that target this unit have -1 to Hit rolls.",
      },
    ],
    defaultWargear: [
      { id: "heavy-bolt-pistol", name: "Heavy bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "master-crafted-power-weapon", name: "Master-crafted power sword", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-2", damage: "2" }] },
    ],
    wargear: [
      { id: "neo-volkite-pistol", name: "Neo-volkite pistol", image: "", sergeantOnly: true, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "0", damage: "2", keywords: ["PISTOL", "DEVASTATING WOUNDS"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png", sergeantOnly: true, profiles: [
        { profileName: "Standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
        { profileName: "Supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] },
      ]},
    ],
    wargearGroups: [["neo-volkite-pistol", "plasma-pistol"]],
    ledBy: ["apothecary","bladeguard-ancient","captain","chaplain","judiciar","korsarro-khan","lieutenant"],
  },

  {
    id: "centurion-assault-squad",
    name: "Centurion Assault Squad",
    faction: "space-marines",
    category: "infantry",
    points: 150,
    defaultWargear: [
      { id: "centurion-bolters", name: "Centurion bolters", image: "" },
      { id: "twin-flamer", name: "Twin flamer", image: "" },
      { id: "siege-drills", name: "Siege drills", image: "" },
    ],
    wargear: [
      { id: "twin-meltagun", name: "Twin meltagun", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "centurion-devastator-squad",
    name: "Centurion Devastator Squad",
    faction: "space-marines",
    category: "infantry",
    points: 165,
    defaultWargear: [
      { id: "centurion-bolters", name: "Centurion bolters", image: "" },
      { id: "grav-cannon", name: "Grav-cannon", image: "" },
      { id: "centurion-fists", name: "Centurion fists", image: "" },
    ],
    wargear: [
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "twin-lascannon", name: "Twin lascannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "company-heroes",
    name: "Company Heroes",
    faction: "space-marines",
    category: "infantry",
    image: "/Warhammerimages/SpaceMarine/Company Heros.png",
    points: 125,
    laterUnitsPoints: { fromUnit: 3, points: 145 },
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "2" },
    modelCountOptions: [4],
    notes: [
      { id: "disclaimer", text: "⚠ You must attach one CAPTAIN or CHAPTER MASTER model to this unit. If this is not possible, this unit does not take part in the battle and counts as having been destroyed." },
    ],
    defaultWargear: [
      { id: "master-crafted-bolt-pistol", name: "Master-crafted bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["PISTOL"] }] },
      { id: "master-crafted-bolt-rifle", name: "Master-crafted bolt rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["ASSAULT", "RAPID FIRE 1"] }] },
      { id: "master-crafted-heavy-bolter", name: "Master-crafted heavy bolter", image: "", profiles: [{ range: '36"', attacks: "4", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["ASSAULT", "RAPID FIRE 2", "HEAVY", "SUSTAINED HITS 1"] }] },
      { id: "combat-knife", name: "Combat knife", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-1", damage: "1" }] },
      { id: "master-crafted-power-weapon", name: "Master-crafted power weapon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["PRECISION"] }] },
    ],
    abilities: [
      { name: "Raise the Banner", description: "At the end of your Movement phase, if this unit is controlling an objective, that objective is secured." },
      { name: "Command Squad", description: "Attacks that target this unit have -1 to wound rolls." },
    ],
    wargear: [],
    ledBy: ["apothecary","captain","lieutenant"],
  },

  {
    id: "desolation-squad",
    name: "Desolation Squad",
    faction: "space-marines",
    category: "infantry",
    points: 200,
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "" },
      { id: "castellan-launcher", name: "Castellan launcher", image: "" },
      { id: "superfrag-rocket-launcher", name: "Superfrag rocket launcher", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "superkrak-rocket-launcher", name: "Superkrak rocket launcher", image: "" },
      { id: "vengor-launcher", name: "Vengor launcher", image: "" },
    ],
    ledBy: ["ancient","apothecary","captain","korsarro-khan","librarian","lieutenant","techmarine"],
  },

  {
    id: "devastator-squad",
    name: "Devastator Squad",
    faction: "space-marines",
    category: "infantry",
    points: 120,
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "" },
      { id: "boltgun", name: "Boltgun", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [
      { id: "combi-weapon", name: "Combi-weapon", image: "" },
      { id: "grav-cannon", name: "Grav-cannon", image: "" },
      { id: "grav-pistol", name: "Grav-pistol", image: "" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "missile-launcher-frag", name: "Missile launcher – frag", image: "" },
      { id: "missile-launcher-krak", name: "Missile launcher – krak", image: "" },
      { id: "multi-melta", name: "Multi-melta", image: "" },
      { id: "plasma-cannon-standard", name: "Plasma cannon – standard", image: "" },
      { id: "plasma-cannon-supercharge", name: "Plasma cannon – supercharge", image: "" },
      { id: "plasma-pistol", name: "Plasma pistol", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png" },

      { id: "storm-bolter", name: "Storm bolter", image: "" },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "/Warhammerimages/SpaceMarine/Space marine chainsword.png" },
      { id: "power-fist", name: "Power fist", image: "" },
      { id: "power-weapon", name: "Power weapon", image: "/Warhammerimages/SpaceMarine/Power sword.png" },
      { id: "thunder-hammer", name: "Thunder hammer", image: "" },
    ],
    ledBy: ["ancient","apothecary","librarian","techmarine"],
  },

  {
    id: "eliminator-squad",
    name: "Eliminator Squad",
    faction: "space-marines",
    category: "infantry",
    modelCountOptions: [3],
    points: 85,
    stats: { movement: '8"', toughness: "4", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["INFILTRATORS", "STEALTH"],
    abilities: [
      {
        name: "Chameleoline Cloaks",
        description: "This unit has -3\" detection range.",
      },
      {
        name: "Special-issue Optics and Ammunition",
        description: "In your Shooting phase, when this unit is selected to shoot, you can select one of the following:\n• This unit's ranged attacks have [IGNORES COVER].\n• Or: Select one enemy unit within 24\" of this unit. That enemy unit has +6\" detection range until this unit has shot.",
      },
    ],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "bolt-sniper-rifle", name: "Bolt sniper rifle", image: "", profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "6", ap: "-2", damage: "3", keywords: ["HEAVY", "PRECISION"] }] },
      { id: "ceramite-fists", name: "Ceramite fists", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "instigator-bolt-carbine", name: "Instigator bolt carbine", image: "", sergeantOnly: true, profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-2", damage: "2", keywords: ["LETHAL HITS: non-MONSTER/VEHICLE", "RAPID FIRE 2", "PRECISION"] }] },
      { id: "las-fusil-sgt", name: "Las fusil", image: "", sergeantOnly: true, profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "10", ap: "-3", damage: "D3+3", keywords: ["HEAVY"] }] },
      { id: "las-fusil", name: "Las fusil (all Eliminators)", image: "", note: "Every Eliminator swaps their bolt sniper rifle.", replacesDefaultWargear: ["bolt-sniper-rifle"], profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "10", ap: "-3", damage: "D3+3", keywords: ["HEAVY"] }] },
    ],
    wargearGroups: [
      ["instigator-bolt-carbine", "las-fusil-sgt"],
    ],
    ledBy: ["captain-in-phobos-armour", "librarian-in-phobos-armour", "lieutenant-in-phobos-armour"],
  },

  {
    id: "eradicator-squad",
    name: "Eradicator Squad With Melta Rifles",
    faction: "space-marines",
    category: "infantry",
    modelCountOptions: [3, 6],
    pointsByModelCount: { 3: 90, 6: 180 },
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "melta-rifle", name: "Melta rifle", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "9", ap: "-4", damage: "D6", keywords: ["HEAVY", "MELTA 2"] }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "multi-melta", name: "Multi-melta", image: "", profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "9", ap: "-4", damage: "D6", keywords: ["HEAVY", "MELTA 2"] }], replacesDefaultWargear: ["melta-rifle"], countable: true, maxCountByModelCount: { 3: 1, 6: 2 } },
    ],
    abilities: [
      {
        name: "Total Obliteration",
        description: "Each time a ranged attack made by a model in this unit targets a MONSTER or VEHICLE model, you can re-roll the Hit roll, you can re-roll the Wound roll and you can re-roll the Damage roll.",
      },
    ],
    ledBy: ["apothecary-biologis", "captain-in-gravis-armour"],
  },

  {
    id: "eradicator-squad-with-heavy-bolters",
    name: "Eradicator Squad With Heavy Bolters",
    faction: "space-marines",
    category: "infantry",
    modelCountOptions: [3, 6],
    pointsByModelCount: { 3: 100, 6: 215 },
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt Pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "heavy-bolter", name: "Heavy Bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "RAPID FIRE 2", "HEAVY"] }] },
      { id: "ceramite-fists", name: "Ceramite Fists", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Overlapping Destruction",
        description: "In your Shooting phase, you can select one enemy unit. This unit’s Heavy Bolter weapons that target that enemy unit have [BLAST 1].",
      },
    ],
    ledBy: ["apothecary-biologis", "captain-in-gravis-armour"],
  },

  {
    id: "hellblaster-squad",
    name: "Hellblaster Squad",
    faction: "space-marines",
    category: "infantry",
    points: 110,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 110, 10: 220 },
    abilities: [
      {
        name: "For the Chapter!",
        description: "Each time a model in this unit is destroyed, roll one D6: on a 3+, do not remove it from play. The destroyed model can shoot after the attacking model's unit has finished making its attacks, and is then removed from play. When resolving these attacks, any Hazardous tests taken for that attack are automatically passed.\n\nDesigner's Note: This ability is triggered even when a model in this unit is destroyed as the result of failing a Hazardous test, meaning such a model may be able to shoot twice in the same phase.",
      },
    ],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "plasma-incinerator", name: "Plasma incinerator", image: "", profiles: [{ profileName: "standard", range: '24"', attacks: "2", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["ASSAULT", "HEAVY"] }, { profileName: "supercharge", range: '24"', attacks: "2", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["ASSAULT", "HAZARDOUS", "HEAVY"] }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "plasma-pistol", name: "Plasma pistol", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] }] },
    ],
    ledBy: ["ancient","apothecary","captain","chaplain","librarian","lieutenant"],
  },

  {
    id: "inceptor-squad",
    name: "Inceptor Squad",
    faction: "space-marines",
    modelCountOptions: [3, 6],
    category: "infantry",
    points: 130,
    pointsByModelCount: { 3: 130, 6: 260 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 3: 150, 6: 280 } },
    stats: { movement: '10"', toughness: "6", save: "3+", wounds: "3", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE"],
    abilities: [
      {
        name: "Meteoric Descent",
        description: "If this unit made an ingress move this turn, this unit's ranged attacks have +1 to Hit rolls.",
      },
      {
        name: "Parabolic Jetleap",
        description: "At the end of your opponent's Fight phase, if this unit is unengaged, you can place this unit in Strategic Reserves.",
      },
    ],
    defaultWargear: [
      {
        id: "assault-bolters", name: "Assault bolters", image: "",
        profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["ASSAULT", "TWIN-LINKED", "SUSTAINED HITS 2", "PISTOL"] }],
      },
      {
        id: "ceramite-fists", name: "Ceramite fists", image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "0", damage: "1" }],
      },
    ],
    wargear: [
      {
        id: "plasma-exterminators", name: "Plasma exterminators (all models)", image: "",
        note: "Every model swaps their assault bolters.",
        replacesDefaultWargear: ["assault-bolters"],
        profiles: [
          { profileName: "Standard", range: '18"', attacks: "2", skill: "3+", strength: "7", ap: "-2", damage: "2", keywords: ["ASSAULT", "PISTOL", "TWIN-LINKED"] },
          { profileName: "Supercharge", range: '18"', attacks: "2", skill: "3+", strength: "8", ap: "-3", damage: "3", keywords: ["PISTOL", "HAZARDOUS", "ASSAULT", "TWIN-LINKED"] },
        ],
      },
    ],
    ledBy: [],
  },

  {
    id: "incursor-squad",
    name: "Incursor Squad",
    faction: "space-marines",
    category: "infantry",
    points: 90,
    pointsByModelCount: { 5: 90, 10: 170 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 100, 10: 180 } },
    modelCountOptions: [5, 10],
    stats: { movement: '8"', toughness: "4", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["SCOUTS 6\""],
    abilities: [
      {
        name: "Divinator-class Auspexes (Once per phase, per unit)",
        description: "In your Shooting phase, when a friendly ADEPTUS ASTARTES unit is selected to shoot, you can use this ability. If you do, select one visible enemy unit within 18\" of this unit. That unit is scanned:\n• While a unit is scanned, ranged attacks that target that unit can re-roll Hit rolls of 1.",
      },
      {
        name: "Haywire Mine (Once per battle, per unit)",
        description: "In your Shooting phase, you can select one visible enemy unit within 6\" of this unit and roll one D6. On a 2+:\n• That enemy unit suffers D3 mortal wounds.\n• Or: If that enemy unit is a VEHICLE unit, that enemy unit suffers 2D3 mortal wounds.",
      },
    ],
    defaultWargear: [
      {
        id: "bolt-pistol", name: "Bolt pistol", image: "",
        profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "occulus-bolt-carbine", name: "Occulus bolt carbine", image: "",
        profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "ASSAULT"] }],
      },
      {
        id: "paired-combat-blades", name: "Paired combat blades", image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["SUSTAINED HITS 1"] }],
      },
    ],
    wargear: [],
    ledBy: ["captain-in-phobos-armour","librarian-in-phobos-armour","lieutenant-in-phobos-armour"],
  },

  {
    id: "infernus-squad",
    name: "Infernus Squad",
    faction: "space-marines",
    category: "infantry",
    modelCountOptions: [5, 10],
    points: 90,
    pointsByModelCount: { 5: 90, 10: 180 },
    abilities: [
      {
        name: "Incendiary Terror",
        description: "In your Shooting phase, after this unit has shot, you can select one enemy INFANTRY unit hit by one or more of those attacks made with a pyreblaster. That enemy unit must take a Battle-shock test, subtracting 1 from that test.",
      },
    ],
    defaultWargear: [
      {
        id: "bolt-pistol", name: "Bolt pistol", image: "",
        profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "pyreblaster", name: "Pyreblaster", image: "",
        profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }],
      },
      {
        id: "close-combat-weapon", name: "Close combat weapon", image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }],
      },
    ],
    wargear: [],
    ledBy: ["ancient","apothecary","captain","chaplain","judiciar","librarian","lieutenant"],
  },

  {
    id: "infiltrator-squad",
    name: "Infiltrator Squad",
    faction: "space-marines",
    category: "infantry",
    image5: "/Warhammerimages/SpaceMarine/infiltrator-5.png",
    image10: "/Warhammerimages/SpaceMarine/infiltrator-10.png",
    points: 85,
    pointsByModelCount: { 5: 85, 10: 150 },
    modelCountOptions: [5, 10],
    stats: { movement: '8"', toughness: "4", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["INFILTRATORS"],
    abilities: [
      {
        name: "Omni-scramblers",
        description: "In your Shooting phase, you can select one visible enemy unit within 18\" of this unit. That unit is detected:\n• While a unit is detected, that unit has +3\" detection range.",
      },
    ],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "marksman-bolt-carbine", name: "Marksman bolt carbine", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 1", "PRECISION"] }] },
      { id: "ceramite-fists", name: "Ceramite fists", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "helix-gauntlet", name: "Helix gauntlet", image: "/Warhammerimages/SpaceMarine/Helix gauntlet.png", note: "Helix Gauntlet (1 model): In your Command phase, this unit heals D3 wounds." },
    ],
    ledBy: ["captain-in-phobos-armour","librarian-in-phobos-armour","lieutenant-in-phobos-armour"],
  },

  {
    id: "reiver-squad",
    name: "Reiver Squad",
    faction: "space-marines",
    category: "infantry",
    points: 85,
    pointsByModelCount: { 5: 85, 10: 165 },
    modelCountOptions: [5, 10],
    stats: { movement: '8"', toughness: "4", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["SCOUTS 6\""],
    abilities: [
      {
        name: "Terror Troops (Aura)",
        description: "While an enemy model is within 3\" of this unit, that enemy model has -1 OC.",
      },
      {
        name: "Fearsome Assault",
        description: "At the start of the Fight phase, each enemy unit engaged with a unit with this ability makes a battle-shock roll, with -1 to that battle-shock roll.",
      },
    ],
    defaultWargear: [
      { id: "bolt-carbine", name: "Bolt carbine", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PRECISION", "ASSAULT"] }] },
      { id: "special-issue-bolt-pistol", name: "Special-issue bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-2", damage: "1", keywords: ["PISTOL", "PRECISION"] }] },
      { id: "combat-knife", name: "Monomolecular combat knife", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PRECISION"] }] },
    ],
    wargear: [
      { id: "reiver-grav-chute", name: "Grav-chutes", image: "", note: "Grav-chutes: This unit has Deep Strike." },
      { id: "grapnel-launcher", name: "Grapnel launchers", image: "", note: "Grapnel Launchers: When this unit makes a move, this unit can:\n• Move through all types of model.\n• Ignore all vertical distance for the purposes of how far this unit has moved." },
    ],
    ledBy: ["captain-in-phobos-armour","librarian-in-phobos-armour","lieutenant-in-phobos-armour","lieutenant-in-reiver-armour"],
  },

  {
    id: "scout-squad",
    name: "Scout Squad",
    faction: "space-marines",
    category: "infantry",
    points: 65,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 65, 10: 120 },
    stats: { movement: '6"', toughness: "4", save: "4+", wounds: "2", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["INFILTRATORS", "SCOUTS 6\""],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "boltgun", name: "Boltgun", image: "", profiles: [{ range: '24"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "combat-knife", name: "Combat knife", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "astartes-shotgun", name: "► Shotgun", image: "", note: "Any number of models (Sergeant included) can swap their boltgun.", replacesDefaultWargear: ["boltgun"], countable: true, maxCountByModelCount: { 5: 5, 10: 10 }, maxCountReducedByWargear: ["scout-sniper-rifle", "scout-heavy-bolter", "scout-missile-launcher"], profiles: [{ range: '18"', attacks: "2", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "BLAST 1"] }] },
      { id: "scout-sniper-rifle", name: "► Sniper rifle", image: "", note: "1 per 5 models swaps their boltgun.", replacesDefaultWargear: ["boltgun"], countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["HEAVY", "PRECISION"] }] },
      { id: "scout-heavy-bolter", name: "► Heavy bolter", image: "", note: "1 per 5 models: heavy bolter or missile launcher.", replacesDefaultWargear: ["boltgun"], countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["scout-missile-launcher"], profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "2", keywords: ["RAPID FIRE 2", "SUSTAINED HITS 1", "HEAVY"] }] },
      { id: "scout-missile-launcher", name: "► Missile launcher", image: "", note: "1 per 5 models: heavy bolter or missile launcher.", replacesDefaultWargear: ["boltgun"], countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["scout-heavy-bolter"], profiles: [
        { profileName: "Frag", range: '48"', attacks: "4", skill: "4+", strength: "4", ap: "-1", damage: "1", keywords: ["BLAST 1", "HEAVY"] },
        { profileName: "Krak", range: '48"', attacks: "1", skill: "4+", strength: "10", ap: "-2", damage: "D3+3" },
      ]},
      { id: "sgt-scout-chainsword", name: "Chainsword", image: "/Warhammerimages/SpaceMarine/Space marine chainsword.png", sergeantOnly: true, note: "Replaces the Sergeant's combat knife.", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1" }] },
    ],
    abilities: [
      {
        name: "Flexible Asset",
        description: "When this unit is selected to make an Advance/Fall Back move, that Advance/Fall Back move does not prevent this unit from being eligible to start an action.",
      },
    ],
    ledBy: ["captain-in-phobos-armour","librarian-in-phobos-armour"],
  },

  {
    id: "sternguard-veteran-squad",
    name: "Sternguard Veteran Squad",
    faction: "space-marines",
    category: "infantry",
    points: 105,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 105, 10: 210 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 120, 10: 225 } },
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "1" },
    abilities: [
      {
        name: "Veteran Marksmen",
        description: "This unit's ranged attacks can re-roll Hit rolls of 1.",
      },
    ],
    defaultWargear: [
      { id: "artificer-firearm", name: "Artificer firearm", image: "", profiles: [
        { profileName: "Infernus", range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["ASSAULT", "RAPID FIRE 2"] },
        { profileName: "Purgatus", range: '24"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "2", keywords: ["ASSAULT", "RAPID FIRE 1"] },
        { profileName: "Damnatus", range: '12"', attacks: "1", skill: "3+", strength: "9", ap: "-3", damage: "D3+2", keywords: ["ASSAULT", "MELTA 2"] },
      ]},
      { id: "sternguard-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "ceramite-fists", name: "Ceramite fists", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
      { id: "sgt-chainsword", name: "Chainsword (Sergeant)", image: "/Warhammerimages/SpaceMarine/Space marine chainsword.png", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "5", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "sgt-power-fist", name: "Power fist", image: "", sergeantOnly: true, replacesDefaultWargear: ["sgt-chainsword"], profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
      { id: "sgt-power-weapon", name: "Power weapon", image: "/Warhammerimages/SpaceMarine/Power sword.png", sergeantOnly: true, replacesDefaultWargear: ["sgt-chainsword"], profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-2", damage: "1" }] },
      { id: "sternguard-heavy-bolter", name: "► Heavy bolter", image: "", note: "1 per 5 models: heavy bolter or pyrecannon, replacing their artificer firearm.", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["pyrecannon"], profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["HEAVY", "RAPID FIRE 2", "SUSTAINED HITS 1"] }] },
      { id: "pyrecannon", name: "► Pyrecannon", image: "", note: "1 per 5 models: heavy bolter or pyrecannon, replacing their artificer firearm.", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["sternguard-heavy-bolter"], profiles: [{ range: '12"', attacks: "4", skill: "N/A", strength: "6", ap: "-1", damage: "1", keywords: ["BLAST 2", "TORRENT"] }] },
    ],
    wargearGroups: [["sgt-power-fist", "sgt-power-weapon"]],
    ledBy: ["captain", "chaplain", "korsarro-khan", "librarian", "ancient", "apothecary", "judiciar", "lieutenant"],
  },

  {
    id: "suppressor-squad",
    name: "Suppressor Squad",
    faction: "space-marines",
    category: "infantry",
    modelCountOptions: [3],
    points: 75,
    abilities: [
      {
        name: "Suppression Fire",
        description: "In your Shooting phase, after this unit has shot, select one enemy unit hit by one or more of those attacks made with an accelerator autocannon. Until the start of your next turn, while this unit is on the battlefield, that enemy unit is suppressed. While a unit is suppressed, each time a model in that unit makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      {
        id: "accelerator-autocannon", name: "Accelerator autocannon", image: "",
        profiles: [{ range: '48"', attacks: "3", skill: "4+", strength: "8", ap: "-1", damage: "2", keywords: ["HEAVY"] }],
      },
      {
        id: "bolt-pistol", name: "Bolt pistol", image: "",
        profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }],
      },
      {
        id: "close-combat-weapon", name: "Close combat weapon", image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }],
      },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "terminator-assault-squad",
    name: "Terminator Assault Squad",
    faction: "space-marines",
    category: "infantry",
    points: 170,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 170, 10: 340 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 210, 10: 380 } },
    transportSlots: 2,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "3", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE"],
    abilities: [
      {
        name: "Teleport Homer (Once per battle, per unit)",
        description: "At the start of the battle, you can set up one Teleport Homer token for this unit on the battlefield. If you do:\n• When you target this unit with the Rapid Ingress Stratagem, you can use that Teleport Homer token. If you do, that use is -1 CP, but when resolving that Stratagem, this unit must be set up within 3\" of that Teleport Homer token and not within 8\" of an enemy unit. That Teleport Homer token is then removed from the battlefield.\n• If an enemy unit ends a move within 1\" of that Teleport Homer token, that Teleport Homer token is removed from the battlefield.",
      },
      {
        name: "Terminatus Assault",
        description: "If this unit made a charge move this turn, this unit's:\n• Lightning claws weapons have [SUSTAINED HITS 1: non-MONSTER/VEHICLE].\n• Thunder hammer weapons have [SUSTAINED HITS 1: MONSTER/VEHICLE].",
      },
    ],
    defaultWargear: [],
    wargear: [
      { id: "thunder-hammer", name: "► Thunder hammer + storm shield", image: "", points: 5, note: "Storm Shield: This model has +1 W. 5 pts per model.", countable: true, maxCountByModelCount: { 5: 5, 10: 10 }, profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "3", keywords: ["DEVASTATING WOUNDS"] }] },
      { id: "twin-lightning-claws", name: "► Twin lightning claws", image: "", countable: true, maxCountByModelCount: { 5: 5, 10: 10 }, linkedCounterId: "thunder-hammer", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "5", ap: "-2", damage: "1", keywords: ["TWIN-LINKED"] }] },
    ],
    ledBy: ["caanok-var", "captain-in-terminator-armour", "chaplain-in-terminator-armour", "librarian-in-terminator-armour", "ancient-in-terminator-armour"],
  },

  {
    id: "terminator-squad",
    name: "Terminator Squad",
    faction: "space-marines",
    category: "infantry",
    points: 190,
    transportSlots: 2,
    pointsByModelCount: { 5: 190, 10: 380 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 230, 10: 420 } },
    modelCountOptions: [5, 10],
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "3", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE"],
    abilities: [
      {
        name: "Teleport Homer (Once per battle, per unit)",
        description: "At the start of the battle, you can set up one Teleport Homer token for this unit on the battlefield. If you do:\n• When you target this unit with the Rapid Ingress Stratagem, you can use that Teleport Homer token. If you do, that use is -1 CP, but when resolving that Stratagem, this unit must be set up within 3\" of that Teleport Homer token and not within 8\" of an enemy unit. That Teleport Homer token is then removed from the battlefield.\n• If an enemy unit ends a move within 1\" of that Teleport Homer token, that Teleport Homer token is removed from the battlefield.",
      },
      {
        name: "Fury of the First",
        description: "This unit's attacks that target a unit within 9\" of this unit have +1 AP.",
      },
    ],
    defaultSelectedWargear: ["sgt-power-fist"],
    defaultWargear: [
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
    ],
    wargear: [
      { id: "assault-cannon", name: "► Assault cannon", image: "", note: "1 per 5 models: assault cannon, heavy flamer or cyclone missile launcher.", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["heavy-flamer", "cyclone-missile-launcher-and-storm-bolter"], profiles: [{ range: '24"', attacks: "6", skill: "3+", strength: "6", ap: "-2", damage: "1", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "heavy-flamer", name: "► Heavy flamer", image: "", note: "1 per 5 models: assault cannon, heavy flamer or cyclone missile launcher.", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["assault-cannon", "cyclone-missile-launcher-and-storm-bolter"], profiles: [{ range: '12"', attacks: "3", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["TORRENT", "BLAST 2"] }] },
      { id: "cyclone-missile-launcher-and-storm-bolter", name: "► Cyclone missile launcher", image: "", points: 10, note: "1 per 5 models; that model keeps its storm bolter. 10 pts each.", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, maxCountReducedByWargear: ["assault-cannon", "heavy-flamer"], profiles: [
        { profileName: "Frag", range: '36"', attacks: "8", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["BLAST 2"] },
        { profileName: "Krak", range: '36"', attacks: "2", skill: "3+", strength: "10", ap: "-2", damage: "D3+3" },
      ]},
      { id: "chainfist", name: "► Chainfist", image: "", countable: true, maxCountByModelCount: { 5: 4, 10: 9 }, note: "Any number of Terminators can swap their power fist for a chainfist.", profiles: [
        { profileName: "Standard", range: "Melee", attacks: "2", skill: "4+", strength: "8", ap: "-2", damage: "2" },
        { profileName: "Hunter (MONSTER/VEHICLE only)", range: "Melee", attacks: "3", skill: "3+", strength: "12", ap: "-2", damage: "3" },
      ]},
      { id: "power-fist-count", name: "► Power fist", image: "", countable: true, maxCountByModelCount: { 5: 4, 10: 9 }, linkedCounterId: "chainfist", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
      { id: "sgt-power-fist", name: "Power fist", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
      { id: "sgt-chainfist", name: "Chainfist", image: "", sergeantOnly: true, profiles: [
        { profileName: "Standard", range: "Melee", attacks: "2", skill: "4+", strength: "8", ap: "-2", damage: "2" },
        { profileName: "Hunter (MONSTER/VEHICLE only)", range: "Melee", attacks: "3", skill: "3+", strength: "12", ap: "-2", damage: "3" },
      ]},
      { id: "sgt-power-weapon", name: "Power weapon", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-2", damage: "1" }] },
    ],
    wargearGroups: [["sgt-power-fist", "sgt-chainfist", "sgt-power-weapon"]],
    ledBy: ["ancient-in-terminator-armour","captain-in-terminator-armour","chaplain-in-terminator-armour","librarian-in-terminator-armour","caanok-var"],
  },

  {
    id: "vanguard-veteran-squad-with-jump-packs",
    name: "Vanguard Veteran Squad With Jump Packs",
    faction: "space-marines",
    category: "infantry",
    modelCountOptions: [5, 10],
    points: 110,
    pointsByModelCount: { 5: 110, 10: 220 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 130, 10: 240 } },
    stats: { movement: '12"', toughness: "5", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE"],
    abilities: [
      {
        name: "Vanguard Assault",
        description: "If this unit made a charge move this turn, this unit’s melee attacks have +1 A.",
      },
    ],
    defaultWargear: [
      { id: "heavy-bolt-pistol", name: "Heavy Bolt Pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "master-crafted-power-weapon", name: "Master-crafted Power Weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-2", damage: "2" }] },
      { id: "relic-blade", name: "Relic Blade (Sergeant)", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["CLEAVE 1", "LETHAL HITS: non-MONSTER/VEHICLE"] }] },
    ],
    wargearGroups: [
      ["power-fist", "thunder-hammer"],
    ],
    wargear: [
      { id: "power-fist", name: "Power Fist", image: "", sergeantOnly: true, replacesDefaultWargear: ["relic-blade"], profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
      { id: "thunder-hammer", name: "Thunder Hammer", image: "", sergeantOnly: true, replacesDefaultWargear: ["relic-blade"], profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "8", ap: "-2", damage: "3", keywords: ["DEVASTATING WOUNDS"] }] },
      { id: "sergeant-plasma-pistol", name: "► Plasma Pistol (Sergeant)", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png", sergeantOnly: true, profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "plasma-pistol", name: "► Plasma Pistol", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png", countable: true, maxCountByModelCount: { 5: 2, 10: 4 }, profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "combat-shield", name: "Combat Shield", image: "", countable: true, maxCountByModelCount: { 5: 5, 10: 10 }, maxCountReducedByWargear: ["plasma-pistol", "sergeant-plasma-pistol"], note: "Combat Shield: This model has 5+ InSv." },
    ],
    ledBy: ["captain-with-jump-pack","chaplain-with-jump-pack"],
  },

  {
    id: "astraeus",
    name: "Astraeus",
    faction: "space-marines",
    category: "vehicle",
    points: 525,
    defaultWargear: [
      { id: "astraeus-las-ripper", name: "Astraeus las-ripper", image: "" },
      { id: "ironhail-heavy-stubber", name: "Ironhail heavy stubber", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "twin-macro-accelerator-cannon", name: "Twin macro-accelerator cannon", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "plasma-eradicator-standard", name: "Plasma eradicator – standard", image: "" },
      { id: "plasma-eradicator-supercharge", name: "Plasma eradicator – supercharge", image: "" },
      { id: "twin-lascannon", name: "Twin lascannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "ballistus-dreadnought",
    name: "Ballistus Dreadnought",
    faction: "space-marines",
    category: "vehicle",
    image: "/Warhammerimages/SpaceMarine/Balistus dreadnought.png",
    points: 150,
    laterUnitsPoints: { fromUnit: 3, points: 170 },
    stats: { movement: '8"', toughness: "10", save: "2+", wounds: "12", leadership: "6+", objectiveControl: "4" },
    coreAbilities: ["DAMAGED 4", "DEADLY DEMISE D3"],
    defaultWargear: [
      { id: "ballistus-lascannon", name: "Ballistus lascannon", image: "", profiles: [{ range: '48"', attacks: "2", skill: "3+", strength: "12", ap: "-3", damage: "D3+3" }] },
      { id: "ballistus-missile-launcher", name: "Ballistus missile launcher", image: "", profiles: [
        { profileName: "Frag", range: '48"', attacks: "D6+6", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["BLAST 2"] },
        { profileName: "Krak", range: '48"', attacks: "2", skill: "3+", strength: "10", ap: "-2", damage: "D3+3" },
      ] },
      { id: "twin-storm-bolter", name: "Storm bolters", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 4"] }] },
      { id: "armoured-feet", name: "Armoured feet", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "7", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Ballistus Strike",
        description: "This unit's ranged attacks that target an enemy unit within 24\" of this unit have [SUSTAINED HITS 1].",
      },
    ],
    ledBy: [],
  },

  {
    id: "brutalis-dreadnought-ul",
    name: "Brutalis Dreadnought",
    faction: "space-marines",
    category: "vehicle",
    points: 160,
    laterUnitsPoints: { fromUnit: 3, points: 180 },
    stats: { movement: '10"', toughness: "10", save: "2+", wounds: "12", leadership: "6+", objectiveControl: "4" },
    coreAbilities: ["DAMAGED 4", "DEADLY DEMISE D3"],
    abilities: [
      {
        name: "Brutalis Charge (Once per phase, per unit)",
        description: "You can target this unit with the Crushing Impact Stratagem, regardless of any other uses of that Stratagem this phase. If you do:\n• That use is -1 CP.\n• That use does not prevent any uses of that Stratagem on other units this phase.",
      },
    ],
    defaultWargear: [
      { id: "twin-icarus-ironhail-heavy-stubber", name: "Twin Icarus ironhail heavy stubber", image: "", profiles: [
        { range: '36"', attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ANTI-FLY 3+", "RAPID FIRE 3", "TWIN-LINKED"] },
      ]},
    ],
    defaultSelectedWargear: ["brutalis-fists", "twin-heavy-bolter"],
    wargear: [
      { id: "brutalis-fists", name: "Brutalis fists + bolt rifles", image: "", note: "Default. Comes with the bolt rifles.", linkedWargear: ["brutalis-bolt-rifles"], profiles: [
        { range: "Melee", attacks: "6", skill: "3+", strength: "12", ap: "-3", damage: "D3+3", keywords: ["TWIN-LINKED"] },
      ]},
      { id: "brutalis-bolt-rifles", name: "Bolt rifles", image: "", note: "Comes with the Brutalis fists.", profiles: [
        { range: '24"', attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["TWIN-LINKED"] },
      ]},
      { id: "brutalis-talons", name: "Brutalis talons", image: "", note: "Replaces the bolt rifles and Brutalis fists.", profiles: [
        { range: "Melee", attacks: "8", skill: "3+", strength: "10", ap: "-2", damage: "2", keywords: ["SUSTAINED HITS 1: non-MONSTER/VEHICLE", "TWIN-LINKED", "CLEAVE 2"] },
      ]},
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "", note: "Default.", profiles: [
        { range: '36"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["TWIN-LINKED", "SUSTAINED HITS 1", "RAPID FIRE 2"] },
      ]},
      { id: "twin-multi-melta", name: "Twin multi-melta", image: "", note: "Replaces the twin heavy bolter.", profiles: [
        { range: '18"', attacks: "2", skill: "3+", strength: "10", ap: "-3", damage: "D3+2", keywords: ["TWIN-LINKED", "MELTA 3"] },
      ]},
    ],
    wargearGroups: [
      ["brutalis-fists", "brutalis-talons"],
      ["brutalis-bolt-rifles", "brutalis-talons"],
      ["twin-heavy-bolter", "twin-multi-melta"],
    ],
    ledBy: [],
  },

  {
    id: "dreadnought",
    name: "Dreadnought",
    faction: "space-marines",
    category: "vehicle",
    points: 135,
    abilities: [
      {
        name: "Wisdom of the Ancients",
        description: "Aura: While a friendly ADEPTUS ASTARTES INFANTRY unit is within 6\" of this model, each time a model in that unit makes an attack, re-roll a Hit roll of 1.",
      },
    ],
    wargearGroups: [
      ["assault-cannon", "heavy-plasma-cannon", "multi-melta", "twin-lascannon"],
      ["dreadnought-combat-weapon", "missile-launcher", "heavy-flamer"],
    ],
    wargear: [
      { id: "assault-cannon", name: "Assault cannon", image: "", profiles: [
        { range: '24"', attacks: "6", skill: "3+", strength: "6", ap: "0", damage: "1", keywords: ["DEVASTATING WOUNDS"] },
      ]},
      { id: "heavy-plasma-cannon", name: "Heavy plasma cannon", image: "", profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3", skill: "3+", strength: "7", ap: "-2", damage: "2", keywords: ["BLAST"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "3+", strength: "8", ap: "-3", damage: "3", keywords: ["BLAST", "HAZARDOUS"] },
      ]},
      { id: "multi-melta", name: "Multi-melta", image: "", profiles: [
        { range: '18"', attacks: "2", skill: "3+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] },
      ]},
      { id: "twin-lascannon", name: "Twin lascannon", image: "", profiles: [
        { range: '48"', attacks: "1", skill: "3+", strength: "12", ap: "-3", damage: "D6+1", keywords: ["TWIN-LINKED"] },
      ]},
      { id: "dreadnought-combat-weapon", name: "Dreadnought combat weapon", image: "", linkedWargear: ["storm-bolter"], profiles: [
        { range: "Melee", attacks: "5", skill: "3+", strength: "12", ap: "-2", damage: "3" },
      ]},
      { id: "missile-launcher", name: "Missile launcher", image: "", linkedWargear: ["close-combat-weapon"], profiles: [
        { profileName: "Frag", range: '48"', attacks: "D6", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] },
        { profileName: "Krak", range: '48"', attacks: "1", skill: "3+", strength: "9", ap: "-2", damage: "D6" },
      ]},
      { id: "heavy-flamer", name: "Heavy flamer", image: "", linkedWargear: ["dreadnought-combat-weapon"], profiles: [
        { range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] },
      ]},
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [
        { range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] },
      ]},
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [
        { range: "Melee", attacks: "5", skill: "3+", strength: "6", ap: "0", damage: "1" },
      ]},
    ],
    ledBy: [],
  },

  {
    id: "firestrike-servo-turrets",
    name: "Firestrike Servo Turrets",
    faction: "space-marines",
    category: "vehicle",
    points: 80,
    pointsByModelCount: { 1: 80, 2: 160 },
    modelCountOptions: [1, 2],
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "6", leadership: "6+", objectiveControl: "2" },
    abilities: [
      {
        name: "Sentinel Protocols (Once per phase, per unit)",
        description: "You can target this unit with the Fire Overwatch Stratagem, regardless of any other uses of that Stratagem this phase. If you do:\n• This unit's snap shooting attacks hit on unmodified Hit rolls of 4+ until that Stratagem is resolved.\n• That use does not prevent any uses of that Stratagem on other units this phase.",
      },
    ],
    defaultWargear: [
      { id: "twin-firestrike-las-talon", name: "Twin Firestrike las-talon", image: "", profiles: [
        { range: '36"', attacks: "2", skill: "2+", strength: "10", ap: "-3", damage: "D3+3", keywords: ["TWIN-LINKED"] },
      ]},
      { id: "hovering-bulk", name: "Hovering bulk", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "twin-firestrike-autocannon", name: "Twin Firestrike autocannon", image: "", replacesDefaultWargear: ["twin-firestrike-las-talon"], countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, profiles: [
        { range: '48"', attacks: "4", skill: "2+", strength: "9", ap: "-1", damage: "3", keywords: ["TWIN-LINKED", "RAPID FIRE 2"] },
      ]},
    ],
    ledBy: [],
  },

  {
    id: "gladiator-lancer",
    name: "Gladiator Lancer",
    faction: "space-marines",
    category: "vehicle",
    points: 160,
    abilities: [
      {
        name: "Aquilon Optics:",
        description: "Each time this model is selected to shoot, you can re-roll one Hit roll, you can re-roll one Wound roll and you can re-roll one Damage roll when resolving those attacks.",
      },
      {
        name: "DAMAGED: 1-4 WOUNDS REMAINING",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      }
    ],
    defaultWargear: [
      { id: "lancer-laser-destroyer", name: "Lancer laser destroyer", image: "", profiles: [{ range: '72"', attacks: "2", skill: "3+", strength: "14", ap: "-4", damage: "D6+3" }] },
      { id: "armoured-hull", name: "Armoured hull", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "fragstorm-grenade-launcher", name: "Fragstorm grenade launcher", image: "", profiles: [{ range: '18"', attacks: "D6", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] }] },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "icarus-rocket-pod", name: "Icarus rocket pod", image: "", profiles: [{ range: '24"', attacks: "D3", skill: "3+", strength: "8", ap: "-1", damage: "1", keywords: ["ANTI-FLY 2+"] }] },
      { id: "ironhail-heavy-stubber", name: "Ironhail heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["Rapid Fire 3"] }] },
    ],
    wargearGroups: [
      ["fragstorm-grenade-launcher", "storm-bolter"],
    ],
    ledBy: [],
  },

  {
    id: "gladiator-reaper",
    name: "Gladiator Reaper",
    faction: "space-marines",
    category: "vehicle",
    points: 160,
    defaultWargear: [
      { id: "tempest-bolter", name: "Tempest bolter", image: "" },
      { id: "twin-heavy-onslaught-gatling-cannon", name: "Twin heavy onslaught gatling cannon", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "icarus-rocket-pod", name: "Icarus rocket pod", image: "" },
      { id: "ironhail-heavy-stubber", name: "Ironhail heavy stubber", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "gladiator-valiant",
    name: "Gladiator Valiant",
    faction: "space-marines",
    category: "vehicle",
    points: 160,
    defaultWargear: [
      { id: "multi-melta", name: "Multi-melta", image: "" },
      { id: "twin-las-talon", name: "Twin las-talon", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "icarus-rocket-pod", name: "Icarus rocket pod", image: "" },
      { id: "ironhail-heavy-stubber", name: "Ironhail heavy stubber", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "hammerfall-bunker",
    name: "Hammerfall Bunker",
    faction: "space-marines",
    category: "vehicle",
    points: 175,
    defaultWargear: [
      { id: "hammerfall-heavy-bolter-array", name: "Hammerfall heavy bolter array", image: "" },
      { id: "hammerfall-missile-launcher-superfrag", name: "Hammerfall missile launcher – superfrag", image: "" },
      { id: "hammerfall-missile-launcher-superkrak", name: "Hammerfall missile launcher – superkrak", image: "" },
    ],
    wargear: [
      { id: "hammerfall-heavy-flamer-array", name: "Hammerfall heavy flamer array", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "invictor-tactical-warsuit",
    name: "Invictor Tactical Warsuit",
    faction: "space-marines",
    category: "vehicle",
    points: 125,
    defaultWargear: [
      { id: "fragstorm-grenade-launcher", name: "Fragstorm grenade launcher", image: "/Warhammerimages/SpaceMarine/Intercessor-granade.png" },
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "incendium-cannon", name: "Incendium cannon", image: "" },
      { id: "twin-ironhail-heavy-stubber", name: "Twin ironhail heavy stubber", image: "" },
      { id: "invictor-fist", name: "Invictor fist", image: "" },
    ],
    wargear: [
      { id: "twin-ironhail-autocannon", name: "Twin ironhail autocannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "predator-annihilator",
    name: "Predator Annihilator",
    faction: "space-marines",
    category: "vehicle",
    points: 135,
    defaultWargear: [
      { id: "predator-twin-lascannon", name: "Predator twin lascannon", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "predator-destructor",
    name: "Predator Destructor",
    faction: "space-marines",
    category: "vehicle",
    points: 140,
    defaultWargear: [
      { id: "predator-autocannon", name: "Predator autocannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "heavy-bolter", name: "Heavy bolter", image: "" },
      { id: "lascannon", name: "Lascannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "redemptor-dreadnought",
    name: "Redemptor Dreadnought",
    faction: "space-marines",
    category: "vehicle",
    points: 170,
    laterUnitsPoints: { fromUnit: 3, points: 190 },
    stats: { movement: '8"', toughness: "10", save: "2+", wounds: "12", leadership: "6+", objectiveControl: "4" },
    coreAbilities: ["DAMAGED 4", "DEADLY DEMISE D3"],
    defaultWargear: [
      { id: "redemptor-fist", name: "Redemptor fist", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "12", ap: "-3", damage: "D3+3" }] },
    ],
    defaultSelectedWargear: ["heavy-onslaught-gatling-cannon", "heavy-flamer", "twin-fragstorm-grenade-launcher"],
    wargear: [
      { id: "heavy-onslaught-gatling-cannon", name: "Heavy onslaught gatling cannon", image: "", note: "Default.", profiles: [{ range: '24"', attacks: "12", skill: "3+", strength: "6", ap: "-1", damage: "1", keywords: ["DEVASTATING WOUNDS: non-MONSTER/VEHICLE", "SUSTAINED HITS 2: non-MONSTER/VEHICLE"] }] },
      { id: "macro-plasma-incinerator", name: "Macro plasma incinerator", image: "", points: 10, note: "Replaces the heavy onslaught gatling cannon. +10 pts.", profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3+3", skill: "3+", strength: "9", ap: "-3", damage: "2", keywords: ["BLAST 1"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3+3", skill: "3+", strength: "10", ap: "-4", damage: "3", keywords: ["BLAST 1", "HAZARDOUS"] },
      ] },
      { id: "heavy-flamer", name: "Heavy flamer", image: "", note: "Default.", profiles: [{ range: '12"', attacks: "3", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["BLAST 2", "TORRENT"] }] },
      { id: "onslaught-gatling-cannon", name: "Onslaught gatling cannon", image: "", note: "Replaces the heavy flamer.", profiles: [{ range: '24"', attacks: "8", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["DEVASTATING WOUNDS: non-MONSTER/VEHICLE"] }] },
      { id: "twin-fragstorm-grenade-launcher", name: "Fragstorm grenade launchers", image: "", note: "Default.", profiles: [{ range: '18"', attacks: "6", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["BLAST 2"] }] },
      { id: "twin-storm-bolter", name: "Storm bolters", image: "", note: "Replaces the fragstorm grenade launchers.", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 4"] }] },
      { id: "icarus-rocket-pod", name: "Icarus rocket pod", image: "", profiles: [{ range: '24"', attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["ANTI-FLY 2+"] }] },
    ],
    wargearGroups: [
      ["heavy-onslaught-gatling-cannon", "macro-plasma-incinerator"],
      ["heavy-flamer", "onslaught-gatling-cannon"],
      ["twin-fragstorm-grenade-launcher", "twin-storm-bolter"],
    ],
    abilities: [
      {
        name: "Duty Eternal",
        description: "Attacks that target this unit with a S greater than this unit's T have -1 to Wound rolls.",
      },
    ],
    ledBy: [],
  },

  {
    id: "storm-speeder",
    name: "Storm Speeder",
    faction: "space-marines",
    category: "vehicle",
    modelCountOptions: [1],
    points: 105,
    abilities: [
      {
        name: "Purgation Run",
        description: "In your Shooting phase, when this unit has shot, you can use this ability. If you do: This unit can make a normal move of up to D6\". This unit is not eligible to declare a charge until the end of the turn.",
      },
    ],
    defaultWargear: [
      { id: "multi-melta", name: "Multi-melta", image: "", profiles: [{ range: '18"', attacks: "2", skill: "3+", strength: "10", ap: "-3", damage: "D3+2", keywords: ["MELTA 3"] }] },
      { id: "stormfury-missile-launcher", name: "Stormfury Missile Launcher", image: "", profiles: [{ range: '48"', attacks: "1", skill: "3+", strength: "10", ap: "-3", damage: "D3+3" }] },
      { id: "armoured-impact", name: "Armoured Impact", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargearGroups: [
      ["onslaught-gatling-cannon", "pyrecannon"],
    ],
    wargear: [
      { id: "onslaught-gatling-cannon", name: "Onslaught Gatling Cannon", image: "", profiles: [{ range: '24"', attacks: "8", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["DEVASTATING WOUNDS: NON-MONSTER/VEHICLE"] }] },
      { id: "pyrecannon", name: "Pyrecannon", image: "", profiles: [{ range: '12"', attacks: "4", skill: "N/A", strength: "6", ap: "-1", damage: "1", keywords: ["BLAST 2", "TORRENT"] }] },
    ],
    ledBy: [],
  },

  {
    id: "storm-speeder-hailstrike",
    name: "Storm Speeder Hailstrike",
    faction: "space-marines",
    category: "vehicle",
    points: 115,
    defaultWargear: [
      { id: "fragstorm-grenade-launcher", name: "Fragstorm grenade launcher", image: "/Warhammerimages/SpaceMarine/Intercessor-granade.png" },
      { id: "onslaught-gatling-cannon", name: "Onslaught gatling cannon", image: "" },
      { id: "twin-ironhail-heavy-stubber", name: "Twin ironhail heavy stubber", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "storm-speeder-hammerstrike",
    name: "Storm Speeder Hammerstrike",
    faction: "space-marines",
    category: "vehicle",
    points: 125,
    defaultWargear: [
      { id: "hammerstrike-missile-launcher", name: "Hammerstrike missile launcher", image: "" },
      { id: "krakstorm-grenade-launcher", name: "Krakstorm grenade launcher", image: "" },
      { id: "melta-destroyer", name: "Melta destroyer", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "storm-speeder-thunderstrike",
    name: "Storm Speeder Thunderstrike",
    faction: "space-marines",
    category: "vehicle",
    points: 150,
    defaultWargear: [
      { id: "stormfury-missiles", name: "Stormfury missiles", image: "" },
      { id: "thunderstrike-las-talon", name: "Thunderstrike las-talon", image: "" },
      { id: "twin-icarus-rocket-pod", name: "Twin Icarus rocket pod", image: "" },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "stormhawk-interceptor",
    name: "Stormhawk Interceptor",
    faction: "space-marines",
    category: "vehicle",
    points: 155,
    defaultWargear: [
      { id: "las-talon", name: "Las-talon", image: "" },
      { id: "skyhammer-missile-launcher", name: "Skyhammer missile launcher", image: "" },
      { id: "twin-assault-cannon", name: "Twin assault cannon", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "typhoon-missile-launcher-frag", name: "Typhoon missile launcher – frag", image: "" },
      { id: "typhoon-missile-launcher-krak", name: "Typhoon missile launcher – krak", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "stormtalon-gunship",
    name: "Stormtalon Gunship",
    faction: "space-marines",
    category: "vehicle",
    points: 165,
    defaultWargear: [
      { id: "skyhammer-missile-launcher", name: "Skyhammer missile launcher", image: "" },
      { id: "twin-assault-cannon", name: "Twin assault cannon", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "twin-lascannon", name: "Twin lascannon", image: "" },
      { id: "typhoon-missile-launcher-frag", name: "Typhoon missile launcher – frag", image: "" },
      { id: "typhoon-missile-launcher-krak", name: "Typhoon missile launcher – krak", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "vindicator",
    name: "Vindicator",
    faction: "space-marines",
    category: "vehicle",
    points: 185,
    defaultWargear: [
      { id: "demolisher-cannon", name: "Demolisher cannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "whirlwind",
    name: "Whirlwind",
    faction: "space-marines",
    category: "vehicle",
    points: 190,
    defaultWargear: [
      { id: "whirlwind-vengeance-launcher", name: "Whirlwind vengeance launcher", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "corvus-blackstar",
    name: "Corvus Blackstar",
    faction: "space-marines",
    category: "transport",
    modelCountOptions: [1],
    points: 180,
    transportCapacity: 12,
    abilities: [
      {
        name: "Blackstar Cluster Launcher",
        description: "In your Movement phase, when this unit ends a normal move, select up to one enemy unit this unit moved over during that move and roll six D6: For each 4+, that unit suffers 1 mortal wound.",
      },
      {
        name: "Auspex Array",
        description: "Ranged weapons equipped by the bearer have the [IGNORES COVER] ability.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 12 DEATHWATCH INFANTRY models. Each GRAVIS/JUMP PACK/TERMINATOR model takes up the space of 2 models.",
      },
    ],
    defaultWargear: [
      { id: "armoured-hull", name: "Armoured Hull", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargearGroups: [
      ["blackstar-rocket-launcher", "stormstrike-missile-launcher"],
      ["twin-assault-cannon", "twin-lascannon"],
    ],
    wargear: [
      { id: "blackstar-rocket-launcher", name: "2x Blackstar Rocket Launcher", image: "", profiles: [{ range: '30"', attacks: "4", skill: "3+", strength: "5", ap: "0", damage: "1", keywords: ["BLAST 1"] }] },
      { id: "stormstrike-missile-launcher", name: "2x Stormstrike Missile Launcher", image: "", profiles: [{ range: '48"', attacks: "1", skill: "3+", strength: "10", ap: "-2", damage: "3" }] },
      { id: "twin-assault-cannon", name: "Twin Assault Cannon", image: "", profiles: [{ range: '24"', attacks: "6", skill: "3+", strength: "6", ap: "-2", damage: "1", keywords: ["TWIN-LINKED", "SUSTAINED HITS 1"] }] },
      { id: "twin-lascannon", name: "Twin Lascannon", image: "", profiles: [{ range: '48"', attacks: "1", skill: "3+", strength: "12", ap: "-3", damage: "D3+3", keywords: ["TWIN-LINKED"] }] },
      { id: "hurricane-bolter", name: "Hurricane Bolter", image: "", profiles: [{ range: '24"', attacks: "6", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["TWIN-LINKED", "RAPID FIRE 6"] }] },
    ],
    ledBy: [],
  },

  {
    id: "drop-pod",
    name: "Drop Pod",
    faction: "space-marines",
    category: "transport",
    points: 60,
    laterUnitsPoints: { fromUnit: 4, points: 70 },
    stats: { movement: "-", toughness: "7", save: "3+", wounds: "8", leadership: "6+", objectiveControl: "-" },
    coreAbilities: ["DEADLY DEMISE 1", "DEEP STRIKE"],
    transportCapacity: 12,
    defaultWargear: [],
    wargear: [],
    abilities: [
      {
        name: "Drop Pod Assault",
        description: "• This unit must start the battle in Strategic Reserves.\n• In your first Movement phase, this unit can make an ingress move.\n• When this unit is set up, all units embarked within this unit must make a disembark/assault disembark move, and those units must be set up more than 8\" away from all enemy units.",
      },
      {
        name: "Deployment Complete",
        description: "When this unit is set up and all units embarked within it have disembarked, units cannot embark within this unit.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 12 ADEPTUS ASTARTES INFANTRY models. It cannot transport GRAVIS/JUMP PACK/TERMINATOR models.",
      },
    ],
    ledBy: [],
  },

  {
    id: "impulsor",
    name: "Impulsor",
    faction: "space-marines",
    category: "transport",
    points: 70,
    laterUnitsPoints: { fromUnit: 4, points: 80 },
    stats: { movement: '12"', toughness: "9", save: "3+", wounds: "11", leadership: "6+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE D3", "FIRING DECK 7"],
    transportCapacity: 7,
    defaultWargear: [
      { id: "impulsor-storm-bolters", name: "Storm bolters", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 4"] }] },
      { id: "impulsor-armoured-hull", name: "Armoured hull", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "fragstorm-grenade-launcher", name: "Fragstorm grenade launchers", image: "", profiles: [{ range: '18"', attacks: "6", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["BLAST 2"] }] },
      { id: "impulsor-ironhail-heavy-stubber", name: "Ironhail heavy stubber", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["RAPID FIRE 3"] }] },
      { id: "bellicatus-missile-array", name: "Bellicatus missile array", image: "", profiles: [
        { profileName: "Frag", range: '48"', attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["BLAST 1"] },
        { profileName: "Icarus", range: '48"', attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["ANTI-FLY 2+"] },
        { profileName: "Krak", range: '48"', attacks: "1", skill: "3+", strength: "10", ap: "-2", damage: "D3+3" },
      ] },
      { id: "ironhail-skytalon-array", name: "Ironhail skytalon array", image: "", profiles: [{ range: '36"', attacks: "6", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["RAPID FIRE 6"] }] },
      { id: "orbital-comms-array", name: "Orbital comms array", image: "", points: 10, note: "Orbital Comms Array: this unit has Scouts 6\"." },
      { id: "shield-dome", name: "Shield dome", image: "", note: "Shield Dome: this unit has a 5+ InSv." },
    ],
    notes: [
      { id: "fragstorm-grenade-launcher-note", text: "Replace storm bolters with fragstorm grenade launchers", checkbox: true, weaponId: "fragstorm-grenade-launcher", replacesDefaultWargear: "impulsor-storm-bolters" },
      { id: "ironhail-heavy-stubber-note", text: "Ironhail heavy stubber", checkbox: true, weaponId: "impulsor-ironhail-heavy-stubber" },
      { id: "bellicatus-missile-array-note", text: "Bellicatus missile array", checkbox: true, weaponId: "bellicatus-missile-array", noteGroup: "turret-option" },
      { id: "ironhail-skytalon-array-note", text: "Ironhail skytalon array", checkbox: true, weaponId: "ironhail-skytalon-array", noteGroup: "turret-option" },
      { id: "orbital-comms-array-note", text: "Orbital comms array (+10 pts)", checkbox: true, weaponId: "orbital-comms-array", noteGroup: "turret-option" },
      { id: "shield-dome-note", text: "Shield dome", checkbox: true, weaponId: "shield-dome", noteGroup: "turret-option" },
    ],
    noteGroupLimits: { "turret-option": 1 },
    abilities: [
      {
        name: "Rapid Disembarkation",
        description: "In your Movement phase, when this unit ends an advance move, units embarked within this unit can make a shock disembark move.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 7 ADEPTUS ASTARTES INFANTRY models. It cannot transport TERMINATOR/JUMP PACK models. Each GRAVIS model takes up the space of 2 models.",
      },
    ],
    ledBy: [],
  },

  {
    id: "land-raider",
    name: "Land Raider",
    faction: "space-marines",
    category: "transport",
    points: 240,
    defaultWargear: [
      { id: "godhammer-lascannon", name: "Godhammer lascannon", image: "" },
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
      { id: "multi-melta", name: "Multi-melta", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "land-raider-crusader",
    name: "Land Raider Crusader",
    faction: "space-marines",
    category: "transport",
    points: 220,
    defaultWargear: [
      { id: "hurricane-bolter", name: "Hurricane bolter", image: "" },
      { id: "twin-assault-cannon", name: "Twin assault cannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
      { id: "multi-melta", name: "Multi-melta", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "land-raider-redeemer",
    name: "Land Raider Redeemer",
    faction: "space-marines",
    category: "transport",
    points: 285,
    defaultWargear: [
      { id: "flamestorm-cannon", name: "Flamestorm cannon", image: "" },
      { id: "twin-assault-cannon", name: "Twin assault cannon", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
      { id: "multi-melta", name: "Multi-melta", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "razorback",
    name: "Razorback",
    faction: "space-marines",
    category: "transport",
    points: 95,
    defaultWargear: [
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "armoured-tracks", name: "Armoured tracks", image: "" },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "" },
      { id: "storm-bolter", name: "Storm bolter", image: "" },
      { id: "twin-lascannon", name: "Twin lascannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "repulsor",
    name: "Repulsor",
    faction: "space-marines",
    category: "transport",
    points: 180,
    defaultWargear: [
      { id: "heavy-onslaught-gatling-cannon", name: "Heavy onslaught gatling cannon", image: "" },
      { id: "hunter-slayer-missile", name: "Hunter-slayer missile", image: "" },
      { id: "repulsor-defensive-array", name: "Repulsor defensive array", image: "" },
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "las-talon", name: "Las-talon", image: "" },
      { id: "twin-lascannon", name: "Twin lascannon", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "repulsor-executioner",
    name: "Repulsor Executioner",
    faction: "space-marines",
    category: "vehicle",
    points: 260,
    laterUnitsPoints: { fromUnit: 3, points: 280 },
    stats: { movement: '10"', toughness: "12", save: "3+", wounds: "16", leadership: "6+", objectiveControl: "5" },
    coreAbilities: ["DAMAGED 6", "DEADLY DEMISE D6"],
    transportCapacity: 7,
    defaultWargear: [
      { id: "repulsor-executioner-defensive-array", name: "Defensive array", image: "", profiles: [{ range: '24"', attacks: "18", skill: "3+", strength: "5", ap: "-1", damage: "1" }] },
      { id: "heavy-onslaught-gatling-cannon", name: "Heavy onslaught gatling cannon", image: "", profiles: [{ range: '24"', attacks: "12", skill: "3+", strength: "6", ap: "-1", damage: "1", keywords: ["SUSTAINED HITS 2: non-MONSTER/VEHICLE", "DEVASTATING WOUNDS: non-MONSTER/VEHICLE"] }] },
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "RAPID FIRE 2", "TWIN-LINKED"] }] },
      { id: "armoured-hull", name: "Armoured hull", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    defaultSelectedWargear: ["heavy-laser-destroyer"],
    wargearGroups: [["heavy-laser-destroyer", "macro-plasma-incinerator"]],
    wargear: [
      { id: "heavy-laser-destroyer", name: "Heavy laser destroyer", image: "/Warhammerimages/SpaceMarine/heavy-laser-destroyer.png", points: 10, note: "Default weapon. +10 pts.", profiles: [{ range: '72"', attacks: "2", skill: "3+", strength: "16", ap: "-4", damage: "D6+4", keywords: ["DEVASTATING WOUNDS", "HEAVY"] }] },
      { id: "macro-plasma-incinerator", name: "Macro plasma incinerator", image: "/Warhammerimages/SpaceMarine/macro-plasma-incinerator.png", note: "Replaces the heavy laser destroyer.", profiles: [
        { profileName: "Standard", range: '36"', attacks: "D3+3", skill: "3+", strength: "9", ap: "-3", damage: "2", keywords: ["BLAST 1"] },
        { profileName: "Supercharge", range: '36"', attacks: "D3+3", skill: "3+", strength: "10", ap: "-4", damage: "3", keywords: ["HAZARDOUS", "BLAST 1"] },
      ] },
    ],
    abilities: [
      { name: "Executioner", description: "This unit's ranged attacks that target a unit not below half-strength have +1 to Hit rolls." },
      { name: "Transport", description: "This model has a transport capacity of 7 ADEPTUS ASTARTES INFANTRY models. It cannot transport JUMP PACK models. Each GRAVIS or TERMINATOR model takes up the space of 2 models." },
    ],
    ledBy: [],
  },

  {
    id: "rhino",
    name: "Rhino",
    faction: "space-marines",
    category: "transport",
    image: "/Warhammerimages/SpaceMarine/Rhino.png",
    points: 70,
    laterUnitsPoints: { fromUnit: 4, points: 80 },
    stats: { movement: '12"', toughness: "9", save: "3+", wounds: "10", leadership: "6+", objectiveControl: "2" },
    coreAbilities: ["DEADLY DEMISE D3", "FIRING DECK 2"],
    transportCapacity: 12,
    defaultWargear: [
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "armoured-tracks", name: "Armoured tracks", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "hunter-killer-missile", name: "Hunter-killer missile", image: "", profiles: [{ range: '48"', attacks: "1", skill: "2+", strength: "14", ap: "-3", damage: "D3+3", keywords: ["ONE SHOT"] }] },
    ],
    abilities: [
      {
        name: "Veiling Smoke (Once per phase, per unit)",
        description: "You can target this unit with the Smokescreen stratagem, regardless of any other uses of that stratagem this phase. If you do:\n• That use is -1 CP.\n• That use does not prevent any uses of that stratagem on other units this phase.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 12 ADEPTUS ASTARTES INFANTRY models. It cannot transport GRAVIS/JUMP PACK/TERMINATOR models.",
      },
    ],
    ledBy: [],
  },

  {
    id: "stormraven-gunship",
    name: "Stormraven Gunship",
    faction: "space-marines",
    category: "transport",
    points: 280,
    abilities: [
      {
        name: "Armoured Resilience",
        description: "Each time an attack is allocated to this model, subtract 1 from the Damage characteristic of that attack.",
      },
      {
        name: "Damaged: 1-5 Wounds Remaining",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "srg-stormstrike-missile-launcher", name: "Stormstrike missile launcher", image: "", profiles: [{ range: '48"', attacks: "1", skill: "3+", strength: "10", ap: "-2", damage: "3" }] },
      { id: "srg-armoured-hull", name: "Armoured hull", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "8", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "srg-twin-assault-cannon", name: "Twin assault cannon", image: "", profiles: [{ range: '24"', attacks: "6", skill: "3+", strength: "6", ap: "0", damage: "1", keywords: ["DEVASTATING WOUNDS", "TWIN-LINKED"] }] },
      {
        id: "srg-twin-heavy-plasma-cannon",
        name: "Twin heavy plasma cannon",
        image: "",
        profiles: [
          { profileName: "Standard", range: '36"', attacks: "D3", skill: "3+", strength: "7", ap: "-2", damage: "2", keywords: ["BLAST", "TWIN-LINKED"] },
          { profileName: "Supercharge", range: '36"', attacks: "D3", skill: "3+", strength: "8", ap: "-3", damage: "3", keywords: ["BLAST", "HAZARDOUS", "TWIN-LINKED"] },
        ],
      },
      { id: "srg-twin-lascannon", name: "Twin lascannon", image: "", profiles: [{ range: '48"', attacks: "1", skill: "3+", strength: "12", ap: "-3", damage: "D6+1", keywords: ["TWIN-LINKED"] }] },
      {
        id: "srg-typhoon-missile-launcher",
        name: "Typhoon missile launcher",
        image: "",
        profiles: [
          { profileName: "Frag", range: '48"', attacks: "2D6", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["BLAST"] },
          { profileName: "Krak", range: '48"', attacks: "2", skill: "3+", strength: "9", ap: "-2", damage: "D6" },
        ],
      },
      { id: "srg-twin-heavy-bolter", name: "Twin heavy bolter", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      { id: "srg-twin-multi-melta", name: "Twin multi-melta", image: "", profiles: [{ range: '18"', attacks: "2", skill: "3+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2", "TWIN-LINKED"] }] },
      { id: "srg-hurricane-bolter", name: "Hurricane bolter", image: "", profiles: [{ range: '24"', attacks: "6", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 6", "TWIN-LINKED"] }] },
    ],
    notes: [
      {
        id: "srg-twin-assault-cannon-note",
        text: "Twin assault cannon",
        checkbox: true,
        weaponId: "srg-twin-assault-cannon",
        noteGroup: "srg-turret",
        image: "",
      },
      {
        id: "srg-twin-heavy-plasma-cannon-note",
        text: "Twin heavy plasma cannon",
        checkbox: true,
        weaponId: "srg-twin-heavy-plasma-cannon",
        noteGroup: "srg-turret",
        image: "",
      },
      {
        id: "srg-twin-lascannon-note",
        text: "Twin lascannon",
        checkbox: true,
        weaponId: "srg-twin-lascannon",
        noteGroup: "srg-turret",
        image: "",
      },
      {
        id: "srg-typhoon-note",
        text: "Typhoon missile launcher",
        checkbox: true,
        weaponId: "srg-typhoon-missile-launcher",
        noteGroup: "srg-wing",
        image: "",
      },
      {
        id: "srg-twin-heavy-bolter-note",
        text: "Twin heavy bolter",
        checkbox: true,
        weaponId: "srg-twin-heavy-bolter",
        noteGroup: "srg-wing",
        image: "",
      },
      {
        id: "srg-twin-multi-melta-note",
        text: "Twin multi-melta",
        checkbox: true,
        weaponId: "srg-twin-multi-melta",
        noteGroup: "srg-wing",
        image: "",
      },
      {
        id: "srg-hurricane-bolter-note",
        text: "Hurricane bolter",
        checkbox: true,
        weaponId: "srg-hurricane-bolter",
        image: "",
      },
    ],
    noteGroupLimits: { "srg-turret": 1, "srg-wing": 1 },
    transportCapacity: 12,
    dreadnoughtTransportCapacity: 1,
    ledBy: [],
  },

  {
    id: "thunderhawk-gunship",
    name: "Thunderhawk Gunship",
    faction: "space-marines",
    category: "transport",
    points: 840,
    defaultWargear: [
      { id: "lascannon", name: "Lascannon", image: "" },
      { id: "thunderhawk-heavy-cannon", name: "Thunderhawk heavy cannon", image: "" },
      { id: "twin-heavy-bolter", name: "Twin heavy bolter", image: "" },
      { id: "armoured-hull", name: "Armoured hull", image: "" },
    ],
    wargear: [
      { id: "hellstrike-missile-battery", name: "Hellstrike missile battery", image: "" },
      { id: "turbo-laser-destructor", name: "Turbo-laser destructor", image: "" },
    ],
    ledBy: [],
  },

];
