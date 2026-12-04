import type { Unit } from "../../src/types/warhammer";

export const tyranidsUnits: Unit[] = [

  {
    id: "gargoyles",
    name: "Gargoyles",
    faction: "tyranids",
    category: "battleline",
    modelCountOptions: [10, 20],
    points: 75,
    pointsByModelCount: { 10: 75, 20: 150 },
    stats: { movement: '12"', toughness: "3", save: "6+", wounds: "1", leadership: "8+", objectiveControl: "2" },
    coreAbilities: ["DEEP STRIKE"],
    abilities: [
      {
        name: "Winged Swarm",
        description: "In your Shooting phase, after this unit has shot, if it is not within Engagement Range of any enemy units, it can make a Normal move of up to 6\". If it does, until the end of the turn, this unit is not eligible to declare a charge.",
      },
    ],
    defaultWargear: [
      { id: "fleshborer", name: "Fleshborer", image: "", profiles: [{ range: '18"', attacks: "1", skill: "4+", strength: "5", ap: "0", damage: "1", keywords: ["ASSAULT"] }] },
      { id: "blinding-venom", name: "Blinding venom", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    ledBy: ["winged-tyranid-prime"],
  },

  {
    id: "hormagaunts",
    name: "Hormagaunts",
    faction: "tyranids",
    category: "battleline",
    modelCountOptions: [10, 20],
    points: 70,
    pointsByModelCount: { 10: 70, 20: 120 },
    stats: { movement: '10"', toughness: "3", save: "5+", wounds: "1", leadership: "8+", objectiveControl: "2" },
    abilities: [
      {
        name: "Bounding Leap",
        description: "This unit is eligible to declare a charge in a turn in which it Advanced.",
      },
    ],
    defaultWargear: [
      { id: "hormagaunt-talons", name: "Hormagaunt talons", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "3", ap: "-1", damage: "1" }] },
    ],
    wargear: [],
    ledBy: ["tyranid-prime"],
  },

  {
    id: "termagants",
    name: "Termagants",
    faction: "tyranids",
    category: "battleline",
    points: 55,
    modelCountOptions: [10, 20],
    pointsByModelCount: { 10: 55, 20: 110 },
    stats: { movement: '6"', toughness: "3", save: "5+", wounds: "1", leadership: "8+", objectiveControl: "2" },
    defaultWargear: [
      { id: "fleshborer", name: "Fleshborer", image: "", profiles: [{ range: '18"', attacks: "1", skill: "4+", strength: "5", ap: "0", damage: "1", keywords: ["ASSAULT"] }] },
      { id: "chitinous-claws-and-teeth", name: "Chitinous claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "termagant-devourer", name: "Termagant devourer", image: "", countable: true, maxCountByModelCount: { 10: 10, 20: 20 }, profiles: [{ range: '18"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1" }] },
      { id: "termagant-spinefists", name: "Termagant spinefists", image: "", countable: true, maxCountByModelCount: { 10: 10, 20: 20 }, profiles: [{ range: '12"', attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["ASSAULT", "PISTOL", "TWIN-LINKED"] }] },
      { id: "shardlauncher", name: "Shardlauncher", image: "", countable: true, maxCountByModelCount: { 10: 1, 20: 2 }, profiles: [{ range: '18"', attacks: "D3", skill: "4+", strength: "5", ap: "0", damage: "1", keywords: ["BLAST", "HEAVY"] }] },
      { id: "spike-rifle", name: "Spike rifle", image: "", countable: true, maxCountByModelCount: { 10: 1, 20: 2 }, profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "4", ap: "-1", damage: "1", keywords: ["HEAVY"] }] },
      { id: "strangleweb", name: "Strangleweb", image: "", countable: true, maxCountByModelCount: { 10: 1, 20: 2 }, profiles: [{ range: '18"', attacks: "D6", skill: "N/A", strength: "2", ap: "0", damage: "1", keywords: ["ASSAULT", "DEVASTATING WOUNDS", "TORRENT"] }] },
    ],
    notes: [
      {
        id: "devourer-swap",
        text: "All models can replace their fleshborer with Termagant devourers:",
        checkbox: true,
        image: "",
        triggersWargear: ["termagant-devourer"],
      },
      {
        id: "spinefists-swap",
        text: "All models can replace their fleshborer with Termagant spinefists:",
        checkbox: true,
        image: "",
        triggersWargear: ["termagant-spinefists"],
      },
      {
        id: "shardlauncher-swap",
        text: "For every 10 models in this unit, 1 model's ranged weapon can be replaced with 1 shardlauncher:",
        checkbox: true,
        image: "",
        triggersWargear: ["shardlauncher"],
      },
      {
        id: "spike-rifle-swap",
        text: "For every 10 models in this unit, 1 model's ranged weapon can be replaced with 1 spike rifle:",
        checkbox: true,
        image: "",
        triggersWargear: ["spike-rifle"],
      },
      {
        id: "strangleweb-swap",
        text: "For every 10 models in this unit, 1 model's ranged weapon can be replaced with 1 strangleweb:",
        checkbox: true,
        image: "",
        triggersWargear: ["strangleweb"],
      },
    ],
    abilities: [
      {
        name: "Skulking Horrors",
        description: "In your opponent's Movement phase, if an enemy unit ends a move within 8\" of this unit, if this unit is not within Engagement Range of one or more enemy units, this unit can make a Normal move of up to D6\".",
      },
    ],
    ledBy: ["tyranid-prime"],
  },

  {
    id: "barbgaunts",
    name: "Barbgaunts",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [5, 10],
    points: 50,
    pointsByModelCount: { 5: 50, 10: 100 },
    stats: { movement: '6"', toughness: "4", save: "4+", wounds: "2", leadership: "8+", objectiveControl: "1" },
    defaultWargear: [
      { id: "barblauncher", name: "Barblauncher", image: "", profiles: [{ range: '24"', attacks: "D6", skill: "4+", strength: "5", ap: "0", damage: "1", keywords: ["BLAST", "HEAVY"] }] },
      { id: "barbgaunt-chitinous-claws-and-teeth", name: "Chitinous claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Disruption Bombardment",
        description: "In your Shooting phase, after this unit has shot, select one enemy INFANTRY unit hit by one or more of those attacks. Until the end of your opponent's next turn, that enemy unit is disrupted. While a unit is disrupted, subtract 2 from its Move characteristic and subtract 2 from Advance and Charge rolls made for it.",
      },
    ],
    ledBy: [],
  },

  {
    id: "biovores",
    name: "Biovores",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [1, 2, 3],
    image1: "/Warhammerimages/Tyranids/Biovores1.png",
    image2: "/Warhammerimages/Tyranids/Biovores2.png",
    image3: "/Warhammerimages/Tyranids/Biovores3.png",
    points: 60,
    imageCredit: "Painted by Alana K.A",
    pointsByModelCount: { 1: 60, 2: 100, 3: 140 },
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "5", leadership: "8+", objectiveControl: "1" },
    coreAbilities: ["DEADLY DEMISE 1"],
    abilities: [
      {
        name: "Seed Spore Mines",
        description: "Once per turn, in your Shooting phase, when selected to shoot, one unit with this ability can use it instead of making any attacks with its ranged weapons. If it does, you can add one new SPORE MINES unit to your army and set it up anywhere on the battlefield that is wholly within 48\" of this unit and more than 8\" horizontally away from all enemy units. That SPORE MINES unit contains 1 model for each model in this unit.",
      },
    ],
    defaultWargear: [
      { id: "spore-mine-launcher", name: "Spore Mine launcher", image: "", profiles: [{ range: '48"', attacks: "D3", skill: "4+", strength: "6", ap: "-1", damage: "2", keywords: ["BLAST", "DEVASTATING WOUNDS", "HEAVY", "INDIRECT FIRE"] }] },
      { id: "chitin-barbed-limbs", name: "Chitin-barbed limbs", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "genestealers",
    name: "Genestealers",
    faction: "tyranids",
    category: "infantry",
    points: 75,
    pointsByModelCount: { 5: 75, 10: 140 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 85, 10: 150 } },
    modelCountOptions: [5, 10],
    stats: { movement: '8"', toughness: "4", save: "5+", wounds: "2", leadership: "7+", objectiveControl: "1", invulnerableSave: "5+" },
    coreAbilities: ['SCOUTS 8"'],
    abilities: [
      {
        name: "Vanguard Predator",
        description: "Each time a model in this unit makes an attack, re-roll a Hit roll of 1. If the target is within range of one or more objective markers, re-roll a Wound roll of 1 as well.",
      },
    ],
    defaultWargear: [
      { id: "genestealer-claws-and-talons", name: "Genestealer claws and talons", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "4", ap: "-2", damage: "1" }] },
    ],
    wargear: [],
    ledBy: ["broodlord"],
  },

  {
    id: "hive-guard",
    name: "Hive Guard",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [3, 6],
    points: 80,
    pointsByModelCount: { 3: 80, 6: 160 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 3: 90, 6: 170 } },
    stats: { movement: '6"', toughness: "7", save: "3+", wounds: "4", leadership: "8+", objectiveControl: "1" },
    defaultWargear: [
      { id: "hive-guard-chitinous-claws-and-teeth", name: "Chitinous claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "hive-guard-impaler-cannon", name: "Impaler cannon", image: "", countable: true, maxCountByModelCount: { 3: 3, 6: 6 }, linkedCounterId: "hive-guard-shockcannon", profiles: [{ range: '36"', attacks: "4", skill: "4+", strength: "5", ap: "-1", damage: "1", keywords: ["HEAVY", "INDIRECT FIRE"] }] },
      { id: "hive-guard-shockcannon", name: "Shockcannon", image: "", countable: true, maxCountByModelCount: { 3: 3, 6: 6 }, profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "7", ap: "-1", damage: "3", keywords: ["ANTI-VEHICLE 2+"] }] },
    ],
    abilities: [
      {
        name: "Defensive Stance",
        description: "Each time you target this unit with the Fire Overwatch Stratagem, while resolving that Stratagem, hits are scored on unmodified Hit rolls of 5+, or unmodified Hit rolls of 4+ instead if this unit is within range of an objective marker that you control.",
      },
    ],
    ledBy: [],
  },

  {
    id: "lictor",
    name: "Lictor",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [1],
    points: 60,
    stats: { movement: '8"', toughness: "6", save: "4+", wounds: "6", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ["FIGHTS FIRST", "INFILTRATORS", "LONE OPERATIVE", "STEALTH"],
    defaultWargear: [
      { id: "lictor-claws-and-talons", name: "Lictor claws and talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "7", ap: "-2", damage: "2", keywords: ["PRECISION"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Feeder Tendrils",
        description: "Each time this model destroys an enemy CHARACTER model, you gain 1CP.",
      },
      {
        name: "Pheromone Trail",
        description: "Once per battle round, you can target one model with this ability with the Rapid Ingress Stratagem for 0CP.",
      },
    ],
    ledBy: [],
  },

  {
    id: "mucolid-spores",
    name: "Mucolid Spores",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [1, 2],
    pointsByModelCount: { 1: 30, 2: 60 },
    defaultWargear: [],
    wargear: [],
    abilities: [
      {
        name: "Bio-minefield",
        description: "Enemy units cannot start or end an Advance move within 6\" of this unit.",
      },
      {
        name: "Floating Death",
        description: "Each time this unit or an enemy unit ends a move, for each model in this unit that is within 3\" of one or more enemy units, select one of those enemy units. That model in this unit is destroyed, then roll one D6: on a 2-5, that enemy unit suffers D3 mortal wounds; on a 6, that enemy unit suffers D6 mortal wounds.",
      },
    ],
    ledBy: [],
  },

  {
    id: "neurogaunts",
    name: "Neurogaunts",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [11, 21, 22],
    pointsByModelCount: { 11: 45, 21: 90, 22: 90 },
    stats: { movement: '6"', toughness: "3", save: "6+", wounds: "1", leadership: "8+", objectiveControl: "1" },
    defaultWargear: [
      { id: "neurogaunts-chitinous-claws-and-teeth", name: "Chitinous claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Neurocytes",
        description: "While this unit is within Synapse Range of a friendly TYRANIDS unit (excluding NEUROGAUNT units), it has the SYNAPSE keyword.",
      },
    ],
    ledBy: ["neurotyrant"],
  },

  {
    id: "neurolictor",
    name: "Neurolictor",
    faction: "tyranids",
    category: "infantry",
    image: "/Warhammerimages/Tyranids/Neurolictor.png",
    imageCredit: "Alana K.A",
    modelCountOptions: [1],
    points: 80,
    pointsByModelCount: { 1: 80 },
    laterUnitsPoints: { fromUnit: 3, points: 90, pointsByModelCount: { 1: 90 } },
    stats: { movement: '8"', toughness: "5", save: "4+", wounds: "7", leadership: "7+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["INFILTRATORS", "LONE OPERATIVE", "STEALTH"],
    defaultWargear: [
      { id: "neurolictor-piercing-claws-and-talons", name: "Piercing claws and talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "1", keywords: ["PRECISION"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Feeder Tendrils",
        description: "Each time this model destroys an enemy CHARACTER model, you gain 1CP.",
      },
      {
        name: "Neural Disruption",
        description: "In your Command phase, select one enemy unit within 12\" of this model. That unit must take a Battle-shock test.",
      },
      {
        name: "Psychological Saboteur (Aura)",
        description: "While an enemy unit is within 12\" of this model, if that unit is Battle-shocked:\n\n• Each time a model in that unit makes an attack, subtract 1 from the Hit roll.\n• Each time a friendly TYRANIDS model makes an attack that targets that unit, add 1 to the Wound roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "pyrovores",
    name: "Pyrovores",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [1, 2, 3],
    points: 40,
    pointsByModelCount: { 1: 40, 2: 70, 3: 100 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 1: 50, 2: 80, 3: 110 } },
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "5", leadership: "8+", objectiveControl: "1" },
    coreAbilities: ["DEADLY DEMISE 1"],
    abilities: [
      {
        name: "Burning Spray",
        description: "In your Shooting phase, after this unit has shot, select one enemy unit hit by one or more of those attacks. Until the end of the phase, that enemy unit cannot have the Benefit of Cover.",
      },
    ],
    defaultWargear: [
      { id: "flamespurt", name: "Flamespurt", image: "", profiles: [{ range: '12"', attacks: "D6+1", skill: "N/A", strength: "6", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "chitin-barbed-limbs", name: "Chitin-barbed limbs", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "raveners",
    name: "Raveners",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [5],
    pointsByModelCount: { 5: 125 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 135 } },
    stats: { movement: '10"', toughness: "5", save: "4+", wounds: "3", leadership: "8+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE"],
    defaultWargear: [
      { id: "ravener-claws-and-talons", name: "Ravener claws and talons", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["TWIN-LINKED"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Death From Below",
        description: "At the end of your opponent's turn, if this unit is not within Engagement Range of one or more enemy units, you can remove it from the battlefield and place it into Strategic Reserves.",
      },
    ],
    ledBy: ["hyperadapted-raveners"],
  },

  {
    id: "ripper-swarms",
    name: "Ripper Swarms",
    faction: "tyranids",
    category: "infantry",
    image1: "/Warhammerimages/Tyranids/Ripper1.png",
    image2: "/Warhammerimages/Tyranids/Ripper2.png",
    image3: "/Warhammerimages/Tyranids/Ripper3.png",
    modelCountOptions: [1, 2, 3],
    imageCredit: "Painted by Alana K.A",
    pointsByModelCount: { 1: 30, 2: 40, 3: 50 },
    stats: { movement: '6"', toughness: "2", save: "6+", wounds: "4", leadership: "8+", objectiveControl: "0" },
    coreAbilities: ["DEEP STRIKE"],
    defaultWargear: [
      { id: "ripper-chitinous-claws-and-teeth", name: "Chitinous claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "5+", strength: "2", ap: "0", damage: "1", keywords: ["SUSTAINED HITS 1"] }] },
    ],
    wargear: [
      { id: "ripper-spinemaws", name: "Spinemaws", image: "", profiles: [{ range: '6"', attacks: "4", skill: "5+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
    ],
    abilities: [
      {
        name: "Chitinous Horrors (Aura)",
        description: "While an enemy unit is within Engagement Range of this unit, halve the Objective Control characteristic of models in that enemy unit.",
      },
    ],
    ledBy: [],
  },

  {
    id: "sky-slasher-swarms",
    name: "Sky Slasher Swarms",
    faction: "tyranids",
    category: "infantry",
    points: 60,
    defaultWargear: [
      { id: "claws-and-teeth", name: "Claws and teeth", image: "" },
    ],
    wargear: [
      { id: "spinemaws", name: "Spinemaws", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "spore-mines",
    name: "Spore Mines",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [3, 6],
    pointsByModelCount: { 3: 55, 6: 110 },
    stats: { movement: '4"', toughness: "1", save: "7+", wounds: "1", leadership: "8+", objectiveControl: "0" },
    coreAbilities: ["DEEP STRIKE"],
    defaultWargear: [],
    wargear: [],
    abilities: [
      {
        name: "Bio-minefield",
        description: "Enemy units cannot start or end an Advance move within 6\" of this unit.",
      },
      {
        name: "Floating Death",
        description: "Each time this unit or an enemy unit ends a move, for each model in this unit that is within 3\" of one or more enemy units, select one of those enemy units. That model in this unit is destroyed, then roll one D6: on a 2-5, that enemy unit suffers 1 mortal wound; on a 6, that enemy unit suffers D3 mortal wounds.",
      },
    ],
    ledBy: [],
  },

  {
    id: "tyranid-warriors-with-melee-bio-weapons",
    name: "Tyranid Warriors With Melee Bio Weapons",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [3, 6],
    pointsByModelCount: { 3: 75, 6: 150 },
    stats: { movement: '6"', toughness: "5", save: "4+", wounds: "3", leadership: "7+", objectiveControl: "2" },
    defaultWargear: [
      { id: "tyranid-warrior-claws-and-talons", name: "Tyranid Warrior claws and talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "5", ap: "-2", damage: "1", keywords: ["TWIN-LINKED"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Adaptive Instincts (Once per turn, per unit)",
        description: "In the Fight phase, when this unit is selected to fight or when an enemy unit targets this unit, you can select one of the following:\n\n• This unit's melee attacks have +1 S.\n• Or: This unit has +1 T.",
      },
    ],
    ledBy: ["tyranid-prime", "winged-tyranid-prime"],
  },

  {
    id: "tyranid-warriors-with-ranged-bio-weapons",
    name: "Tyranid Warriors With Ranged Bio Weapons",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [3, 6],
    pointsByModelCount: { 3: 60, 6: 120 },
    stats: { movement: '6"', toughness: "5", save: "4+", wounds: "3", leadership: "7+", objectiveControl: "2" },
    defaultWargear: [
      { id: "tw-ranged-devourer", name: "Devourer", image: "", profiles: [{ range: '18"', attacks: "5", skill: "4+", strength: "4", ap: "0", damage: "1" }] },
      { id: "tw-ranged-warrior-claws-and-talons", name: "Tyranid Warrior claws and talons", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "tw-ranged-deathspitter", name: "Deathspitter", image: "", countable: true, maxCountByModelCount: { 3: 3, 6: 6 }, profiles: [{ range: '24"', attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "1" }] },
      { id: "tw-ranged-spinefists", name: "Spinefists", image: "", countable: true, maxCountByModelCount: { 3: 3, 6: 6 }, profiles: [{ range: '12"', attacks: "2", skill: "4+", strength: "4", ap: "0", damage: "1", keywords: ["ASSAULT", "PISTOL", "TWIN-LINKED"] }] },
      { id: "tw-ranged-barbed-strangler", name: "Barbed strangler", image: "", countable: true, maxCountByModelCount: { 3: 1, 6: 2 }, profiles: [{ range: '36"', attacks: "D6+1", skill: "4+", strength: "6", ap: "-1", damage: "1", keywords: ["BLAST"] }] },
      { id: "tw-ranged-venom-cannon", name: "Venom cannon", image: "", countable: true, maxCountByModelCount: { 3: 1, 6: 2 }, profiles: [{ range: '36"', attacks: "D3", skill: "4+", strength: "9", ap: "-2", damage: "2", keywords: ["BLAST"] }] },
    ],
    abilities: [
      {
        name: "Adaptable Predators",
        description: "This unit is eligible to shoot and declare a charge in a turn in which it Fell Back.",
      },
    ],
    ledBy: ["tyranid-prime", "winged-tyranid-prime"],
  },

  {
    id: "tyrant-guard",
    name: "Tyrant Guard",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [3, 6],
    points: 80,
    pointsByModelCount: { 3: 80, 6: 170 },
    stats: { movement: '6"', toughness: "8", save: "3+", wounds: "4", leadership: "8+", objectiveControl: "1" },
    abilities: [
      {
        name: "Guardian Organism",
        description: "While a CHARACTER model is leading this unit, that CHARACTER has the Feel No Pain 5+ ability.",
      },
    ],
    defaultWargear: [
      { id: "scything-talons-and-rending-claws", name: "Scything talons and rending claws", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-1", damage: "1" }] },
    ],
    // Any number of models can swap their scything talons for one of these.
    wargear: [
      { id: "bone-cleaver-lash-whip-and-rending-claws", name: "Bone cleaver, lash whip and rending claws", image: "", countable: true, maxCountByModelCount: { 3: 3, 6: 6 }, maxCountReducedByWargear: ["crushing-claws-and-rending-claws"], profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "2" }] },
      { id: "crushing-claws-and-rending-claws", name: "Crushing claws and rending claws", image: "", countable: true, maxCountByModelCount: { 3: 3, 6: 6 }, maxCountReducedByWargear: ["bone-cleaver-lash-whip-and-rending-claws"], profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "8", ap: "-2", damage: "2", keywords: ["TWIN-LINKED"] }] },
    ],
    ledBy: ["hive-tyrant","neurotyrant","the-swarmlord"],
  },

  {
    id: "venomthropes",
    name: "Venomthropes",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [3, 6],
    points: 55,
    pointsByModelCount: { 3: 55, 6: 110 },
    stats: { movement: '6"', toughness: "5", save: "4+", wounds: "3", leadership: "8+", objectiveControl: "1" },
    coreAbilities: ["STEALTH"],
    defaultWargear: [
      { id: "toxic-lashes", name: "Toxic lashes", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "3", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 2+"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Foul Spores (Aura)",
        description: "Friendly TYRANIDS units within 6\" of this unit have Stealth.",
      },
    ],
    ledBy: [],
  },

  {
    id: "von-ryan-s-leapers",
    name: "Von Ryan's Leapers",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [3, 6],
    points: 55,
    pointsByModelCount: { 3: 55, 6: 105 },
    stats: { movement: '10"', toughness: "5", save: "4+", wounds: "3", leadership: "8+", objectiveControl: "1", invulnerableSave: "6+" },
    coreAbilities: ["FIGHTS FIRST", "INFILTRATORS", "STEALTH"],
    abilities: [
      {
        name: "Pouncing Leap",
        description: "You can target this unit with the Heroic Intervention stratagem, regardless of any other uses of that stratagem this phase. If you do:\n\n• That use is -1 CP.\n• That use does not prevent any uses of that stratagem on other units this phase.",
      },
    ],
    defaultWargear: [
      { id: "leaper-s-talons", name: "Leaper's talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "5", ap: "-1", damage: "1" }] },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "zoanthropes",
    name: "Zoanthropes",
    faction: "tyranids",
    category: "infantry",
    modelCountOptions: [3, 6],
    pointsByModelCount: { 3: 100, 6: 200 },
    defaultWargear: [
      { id: "zoanthrope-warp-blast", name: "Warp Blast", image: "", profiles: [
        { profileName: "► Warp Blast – witchfire blast psychic", range: '24"', attacks: "D3", skill: "3+", strength: "7", ap: "-2", damage: "D3", keywords: ["BLAST", "PSYCHIC"] },
        { profileName: "► Warp Blast – focused witchfire lethal hits psychic", range: '24"', attacks: "1", skill: "3+", strength: "12", ap: "-3", damage: "D6+1", keywords: ["LETHAL HITS", "PSYCHIC"] },
      ]},
      { id: "zoanthrope-chitinous-claws-and-teeth", name: "Chitinous claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Spirit Leech (Aura, Psychic)",
        description: "While an enemy unit is within 6\" of this unit, if this unit contains a Neurothrope, each time that enemy unit fails a Battle-shock test, it suffers D3 mortal wounds and one model in this unit regains up to D3 lost wounds.",
      },
      {
        name: "Warp Field (Aura, Psychic)",
        description: "While a friendly TYRANIDS unit is within 6\" of this unit, models in that unit have a 6+ invulnerable save.",
      },
    ],
    ledBy: ["neurotyrant"],
  },

  {
    id: "barbed-hierodule",
    name: "Barbed Hierodule",
    faction: "tyranids",
    category: "monster",
    points: 340,
    defaultWargear: [
      { id: "bio-cannon", name: "Bio-cannon", image: "" },
      { id: "hierodule-scything-talons", name: "Hierodule scything talons", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "carnifexes",
    name: "Carnifexes",
    faction: "tyranids",
    category: "monster",
    image: "/Warhammerimages/Tyranids/carnifex.png",
    modelCountOptions: [1, 2],
    pointsByModelCount: { 1: 90, 2: 180 },
    stats: { movement: '8"', toughness: "9", save: "2+", wounds: "8", leadership: "8+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE 1"],
    defaultWargear: [
      { id: "carnifex-extra-scything-talons", name: "Carnifex extra scything talons", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "9", ap: "-2", damage: "3", keywords: ["EXTRA ATTACKS"] }] },
      { id: "carnifex-scything-talons", name: "Carnifex scything talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "9", ap: "-2", damage: "3" }] },
      { id: "carnifex-chitinous-claws-and-teeth", name: "Chitinous claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "carnifex-deathspitters", name: "Deathspitters with slimer maggots", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["carnifex-devourers", "carnifex-heavy-venom-cannon", "carnifex-stranglethorn-cannon", "carnifex-crushing-claws"], profiles: [{ range: '24"', attacks: "6", skill: "4+", strength: "7", ap: "-2", damage: "1" }] },
      { id: "carnifex-devourers", name: "Devourers with brainleech worms", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["carnifex-deathspitters", "carnifex-heavy-venom-cannon", "carnifex-stranglethorn-cannon", "carnifex-crushing-claws"], profiles: [{ range: '18"', attacks: "12", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
      { id: "carnifex-heavy-venom-cannon", name: "Heavy venom cannon", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["carnifex-deathspitters", "carnifex-devourers", "carnifex-stranglethorn-cannon", "carnifex-crushing-claws"], profiles: [{ range: '36"', attacks: "D3", skill: "4+", strength: "9", ap: "-2", damage: "3", keywords: ["BLAST"] }] },
      { id: "carnifex-stranglethorn-cannon", name: "Stranglethorn cannon", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["carnifex-deathspitters", "carnifex-devourers", "carnifex-heavy-venom-cannon", "carnifex-crushing-claws"], profiles: [{ range: '36"', attacks: "D6+1", skill: "4+", strength: "7", ap: "-1", damage: "2", keywords: ["BLAST"] }] },
      { id: "carnifex-crushing-claws", name: "Carnifex crushing claws", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["carnifex-deathspitters", "carnifex-devourers", "carnifex-heavy-venom-cannon", "carnifex-stranglethorn-cannon"], profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
      { id: "carnifex-deathspitters-scything", name: "Deathspitters with slimer maggots", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["carnifex-devourers-scything", "carnifex-crushing-claws-scything"], profiles: [{ range: '24"', attacks: "6", skill: "4+", strength: "7", ap: "-2", damage: "1" }] },
      { id: "carnifex-devourers-scything", name: "Devourers with brainleech worms", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["carnifex-deathspitters-scything", "carnifex-crushing-claws-scything"], profiles: [{ range: '18"', attacks: "12", skill: "4+", strength: "6", ap: "0", damage: "1" }] },
      { id: "carnifex-crushing-claws-scything", name: "Carnifex crushing claws", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["carnifex-deathspitters-scything", "carnifex-devourers-scything"], profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
      { id: "carnifex-bio-plasma", name: "Bio-plasma", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, profiles: [{ range: '12"', attacks: "D3", skill: "4+", strength: "7", ap: "-2", damage: "1", keywords: ["ASSAULT", "BLAST"] }] },
      { id: "carnifex-spine-banks", name: "Spine banks", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, profiles: [{ range: '6"', attacks: "5", skill: "4+", strength: "5", ap: "0", damage: "1", keywords: ["ASSAULT"] }] },
    ],
    abilities: [
      {
        name: "Blistering Assault",
        description: "In your opponent’s Shooting phase, when an enemy unit has shot, if a model in this unit lost a wound as a result of those attacks, this unit can make a surge move of up to D6+2\".",
      },
    ],
    ledBy: ["old-one-eye"],
  },

  {
    id: "dimachaeron",
    name: "Dimachaeron",
    faction: "tyranids",
    category: "monster",
    points: 200,
    defaultWargear: [
      { id: "massive-scything-sickle-talons", name: "Massive scything sickle-talons", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "exocrine",
    name: "Exocrine",
    faction: "tyranids",
    category: "monster",
    points: 135,
    laterUnitsPoints: { fromUnit: 3, points: 145 },
    stats: { movement: '8"', toughness: "10", save: "3+", wounds: "14", leadership: "8+", objectiveControl: "4" },
    coreAbilities: ["DEADLY DEMISE D3"],
    defaultWargear: [
      { id: "bio-plasmic-cannon", name: "Bio-plasmic cannon", image: "", profiles: [{ range: '36"', attacks: "D6+3", skill: "3+", strength: "9", ap: "-3", damage: "3", keywords: ["BLAST", "HEAVY"] }] },
      { id: "powerful-limbs", name: "Powerful limbs", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "7", ap: "0", damage: "2" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Symbiotic Targeting",
        description: "In your Shooting phase, after this model has shot, select one enemy unit hit by one or more of those attacks. Until the end of the phase, each time a friendly TYRANIDS model makes an attack that targets that unit, re-roll a Hit roll of 1.",
      },
      {
        name: "DAMAGED: 1-5 WOUNDS REMAINING",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "harpy",
    name: "Harpy",
    faction: "tyranids",
    category: "monster",
    points: 185,
    stats: { movement: "-", toughness: "9", save: "3+", wounds: "12", leadership: "8+", objectiveControl: "-" },
    coreAbilities: ["DEADLY DEMISE D3"],
    defaultWargear: [
      { id: "harpy-stinger-salvoes", name: "Stinger salvoes", image: "", profiles: [{ range: '24"', attacks: "8", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
      { id: "harpy-scything-wings", name: "Scything wings", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "7", ap: "-1", damage: "2" }] },
    ],
    wargear: [
      { id: "harpy-twin-heavy-venom-cannon", name: "Twin heavy venom cannon", image: "", profiles: [{ range: '36"', attacks: "D3", skill: "3+", strength: "9", ap: "-2", damage: "3", keywords: ["BLAST", "TWIN-LINKED"] }] },
      { id: "harpy-twin-stranglethorn-cannon", name: "Twin stranglethorn cannon", image: "", profiles: [{ range: '36"', attacks: "D6+1", skill: "2+", strength: "7", ap: "-1", damage: "2", keywords: ["BLAST", "TWIN-LINKED"] }] },
    ],
    wargearGroups: [
      ["harpy-twin-heavy-venom-cannon", "harpy-twin-stranglethorn-cannon"],
    ],
    defaultSelectedWargear: ["harpy-twin-stranglethorn-cannon"],
    abilities: [
      {
        name: "Spore Mine Cysts",
        description: "At the end of your opponent’s Fight phase, you can do one of the following:\n• Select one visible enemy unit (excluding Lone Operative units) within 24\" of this unit and roll six D6 for that unit: for each 3+, that unit suffers 1 mortal wound.\n• Add a new SPORE MINES unit containing D3 models to your army and set it up anywhere on the battlefield that is within 6\" of this model and more than 8\" horizontally away from all enemy units. You cannot select this option for more than one model per turn.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "haruspex",
    name: "Haruspex",
    faction: "tyranids",
    category: "monster",
    points: 125,
    laterUnitsPoints: { fromUnit: 3, points: 135 },
    stats: { movement: '8"', toughness: "11", save: "3+", wounds: "14", leadership: "8+", objectiveControl: "4" },
    coreAbilities: ["DEADLY DEMISE D3"],
    defaultWargear: [
      { id: "haruspex-grasping-tongue", name: "Grasping tongue", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "6", ap: "-2", damage: "D6+1", keywords: ["PRECISION"] }] },
      { id: "haruspex-ravenous-maw", name: "Ravenous maw", image: "", profiles: [{ range: "Melee", attacks: "14", skill: "3+", strength: "7", ap: "-1", damage: "2" }] },
      { id: "haruspex-shovelling-claws", name: "Shovelling claws", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "14", ap: "-2", damage: "D6+1", keywords: ["EXTRA ATTACKS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Grisly Spectacle",
        description: "Each time this model is selected to fight, after resolving its attacks, if one or more enemy units were destroyed by those attacks, each enemy unit within 6\" of this model must take a Battle-shock test.",
      },
      {
        name: "Damaged: 1-5 Wounds Remaining",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "hive-crone",
    name: "Hive Crone",
    faction: "tyranids",
    category: "monster",
    points: 200,
    defaultWargear: [
      { id: "hive-crone-drool-cannon", name: "Drool cannon", image: "", profiles: [{ range: '12"', attacks: "2D6", skill: "N/A", strength: "6", ap: "-1", damage: "1", keywords: ["TORRENT"] }] },
      { id: "hive-crone-stinger-salvoes", name: "Stinger salvoes", image: "", profiles: [{ range: '24"', attacks: "8", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
      { id: "hive-crone-tentaclids", name: "Tentaclids", image: "", profiles: [{ range: '36"', attacks: "4", skill: "3+", strength: "7", ap: "0", damage: "2", keywords: ["ANTI-VEHICLE 4+", "DEVASTATING WOUNDS"] }] },
      { id: "hive-crone-scything-wings", name: "Scything wings", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "7", ap: "-1", damage: "2" }] },
      { id: "hive-crone-thorax-spur", name: "Thorax spur", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "3+", strength: "10", ap: "-3", damage: "D6", keywords: ["ANTI-FLY 2+", "EXTRA ATTACKS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Airborne Predator",
        description: "Each time this model makes a ranged attack that targets a unit that can FLY, add 1 to the Hit roll.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "maleceptor",
    name: "Maleceptor",
    faction: "tyranids",
    category: "monster",
    points: 180,
    laterUnitsPoints: { fromUnit: 3, points: 190 },
    stats: { movement: '8"', toughness: "11", save: "3+", wounds: "14", leadership: "7+", objectiveControl: "4", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D3"],
    abilities: [
      {
        name: "Encephalic Diffusion (Aura, Psychic)",
        description: "While an enemy unit is within 6\" of this model, each time a model in that unit makes an attack, subtract 1 from the Hit roll, and, if that enemy unit is Below Half-strength, subtract 1 from the Wound roll as well.",
      },
      {
        name: "Damaged: 1-5 Wounds Remaining",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      {
        id: "psychic-overload",
        name: "Psychic overload",
        image: "",
        profiles: [{ range: '18"', attacks: "D6+3", skill: "3+", strength: "10", ap: "-2", damage: "3", keywords: ["BLAST", "PSYCHIC"] }],
      },
      {
        id: "massive-scything-talons-strike",
        name: "Massive scything talons – strike",
        image: "",
        profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "9", ap: "-2", damage: "D6+1" }],
      },
      {
        id: "massive-scything-talons-sweep",
        name: "Massive scything talons – sweep",
        image: "",
        profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "7", ap: "-1", damage: "2" }],
      },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "mawloc",
    name: "Mawloc",
    faction: "tyranids",
    category: "monster",
    points: 130,
    stats: { movement: '10"', toughness: "10", save: "3+", wounds: "14", leadership: "8+", objectiveControl: "4" },
    coreAbilities: ["DEEP STRIKE"],
    defaultWargear: [
      { id: "distensible-jaw", name: "Distensible jaw", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "3+", strength: "5", ap: "0", damage: "3", keywords: ["ANTI-INFANTRY 4+", "DEVASTATING WOUNDS", "EXTRA ATTACKS"] }] },
      { id: "mawloc-scything-talons", name: "Mawloc scything talons", image: "", profiles: [{ range: "Melee", attacks: "16", skill: "3+", strength: "8", ap: "-2", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Terror From The Deep",
        description: "Each time this model is set up on the battlefield using the Deep Strike ability, roll one D6 for each enemy unit within 12\" of this model: on a 2-4, that unit suffers D3 mortal wounds; on a 5+, that unit suffers 3 mortal wounds and must take a Battle-shock test.",
      },
      {
        name: "Damaged: 1-5 Wounds Remaining",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "norn-assimilator",
    name: "Norn Assimilator",
    faction: "tyranids",
    category: "monster",
    points: 250,
    laterUnitsPoints: { fromUnit: 2, points: 270 },
    stats: { movement: '10"', toughness: "11", save: "2+", wounds: "16", leadership: "7+", objectiveControl: "5" },
    coreAbilities: ["DEADLY DEMISE D6"],
    defaultWargear: [
      { id: "norn-toxinjector-harpoon-ranged", name: "Toxinjector Harpoon", image: "", profiles: [{ range: '12"', attacks: "2", skill: "2+", strength: "12", ap: "-3", damage: "D6+1", keywords: ["HARPOONED"] }] },
      { id: "norn-monstrous-scything-talons", name: "Monstrous scything talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "9", ap: "-2", damage: "3" }] },
      { id: "norn-toxinjector-harpoon-melee", name: "Toxinjector harpoon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "12", ap: "-3", damage: "D6+1", keywords: ["EXTRA ATTACKS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Harpooned",
        description: "When this unit declares a charge, if an enemy MONSTER/VEHICLE unit is within 12\" of this unit and was hit by an attack made by this weapon this turn, you can use this ability. If you do:\n\n• This unit has +2 to charge rolls until the end of the phase.\n• This unit must end that charge move engaged with that MONSTER/VEHICLE unit.",
      },
      {
        name: "Singular Purpose",
        description: "At the start of the first battle round, select one of the following:\n• Select one enemy unit. Until the end of the battle, each time this model makes an attack that targets that unit, you can re-roll the Hit roll and you can re-roll the Wound roll.\n• Select one objective marker. Until the end of the battle, while this model is within range of that objective marker, it has the Feel No Pain 5+ ability and an Objective Control characteristic of 15.",
      },
      {
        name: "Harpoon Barbs",
        description: "Once per turn, when an enemy unit within Engagement Range of this model is selected to Fall Back, roll one D6: on a 2+, that unit suffers D6 mortal wounds.",
      },
      {
        name: "Damaged: 1-5 Wounds Remaining",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "norn-emissary",
    name: "Norn Emissary",
    faction: "tyranids",
    category: "monster",
    points: 250,
    laterUnitsPoints: { fromUnit: 2, points: 270 },
    stats: { movement: '10"', toughness: "11", save: "2+", wounds: "16", leadership: "7+", objectiveControl: "5", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D6"],
    defaultWargear: [
      { id: "psychic-tendril-neuroparasite", name: "► Psychic Tendril – neuroparasite", image: "", profiles: [{ range: '18"', attacks: "2", skill: "2+", strength: "8", ap: "-2", damage: "D3", keywords: ["PRECISION", "PSYCHIC"] }] },
      { id: "psychic-tendril-neuroblast", name: "► Psychic Tendril – neuroblast", image: "", profiles: [{ range: '18"', attacks: "2D6", skill: "2+", strength: "6", ap: "-2", damage: "1", keywords: ["BLAST", "PSYCHIC"] }] },
      { id: "psychic-tendril-neurolance", name: "► Psychic Tendril – neurolance", image: "", profiles: [{ range: '18"', attacks: "2", skill: "2+", strength: "12", ap: "-3", damage: "D6", keywords: ["MELTA 2", "PSYCHIC"] }] },
      { id: "emissary-monstrous-scything-talons", name: "Monstrous scything talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "9", ap: "-2", damage: "3" }] },
      { id: "emissary-monstrous-rending-claws", name: "Monstrous rending claws", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "7", ap: "-2", damage: "2", keywords: ["EXTRA ATTACKS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Singular Purpose",
        description: "At the start of the first battle round, select one of the following:\n• Select one enemy unit. Until the end of the battle, each time this model makes an attack that targets that unit, you can re-roll the Hit roll and you can re-roll the Wound roll.\n• Select one objective marker. Until the end of the battle, while this model is within range of that objective marker, it has the Feel No Pain 5+ ability and an Objective Control characteristic of 15.",
      },
      {
        name: "Unnatural Resilience",
        description: "This model has the Feel No Pain 4+ ability against mortal wounds.",
      },
      {
        name: "Damaged: 1-5 Wounds Remaining",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "psychophage",
    name: "Psychophage",
    faction: "tyranids",
    category: "monster",
    modelCountOptions: [1],
    pointsByModelCount: { 1: 110 },
    stats: { movement: '12"', toughness: "9", save: "3+", wounds: "10", leadership: "8+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE 1", "FEEL NO PAIN 5+"],
    defaultWargear: [
      { id: "psychoclastic-torrent", name: "Psychoclastic torrent", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "6", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "talons-and-betentacled-maw", name: "Talons and betentacled maw", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["ANTI-PSYKER 4+", "DEVASTATING WOUNDS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Bio-stimulus",
        description: "In your Shooting phase, after this model has shot, select one enemy unit hit by one or more of those attacks. Until the end of the turn, each time a friendly TYRANIDS unit makes a melee attack that targets that enemy unit, improve the Armour Penetration characteristic of that attack by 1. The same enemy unit can only be affected by this ability once per turn.",
      },
      {
        name: "Feeding Frenzy",
        description: "Each time this model makes a melee attack that targets a unit that is below its Starting Strength, add 1 to the Hit roll. If that target is also Below Half-strength, add 1 to the Wound roll as well.",
      },
    ],
    ledBy: [],
  },

  {
    id: "screamer-killer",
    name: "Screamer Killer",
    faction: "tyranids",
    category: "monster",
    image: "/Warhammerimages/Tyranids/Screamer killer.png",
    imageCredit: "Painted by Alana K.A",
    points: 125,
    laterUnitsPoints: { fromUnit: 3, points: 135 },
    stats: { movement: '8"', toughness: "9", save: "2+", wounds: "10", leadership: "8+", objectiveControl: "3" },
    coreAbilities: ["DEADLY DEMISE 1"],
    defaultWargear: [
      { id: "bio-plasmic-scream", name: "Bio-plasmic scream", image: "", profiles: [{ range: '18"', attacks: "D6+3", skill: "4+", strength: "8", ap: "-2", damage: "1", keywords: ["ASSAULT", "BLAST"] }] },
      { id: "screamer-killer-talons", name: "Screamer-killer talons", image: "", profiles: [{ range: "Melee", attacks: "10", skill: "3+", strength: "10", ap: "-2", damage: "3" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Death Scream",
        description: "In your Shooting phase, after this model has shot, select one unit hit by one or more of those attacks. That unit must take a Battle-shock test, subtracting 1 from that test.",
      },
    ],
    ledBy: [],
  },

  {
    id: "scythed-hierodule",
    name: "Scythed Hierodule",
    faction: "tyranids",
    category: "monster",
    points: 330,
    defaultWargear: [
      { id: "bio-acid-spray", name: "Bio-acid spray", image: "" },
      { id: "hierodule-scything-talons", name: "Hierodule scything talons", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "sporocyst",
    name: "Sporocyst",
    faction: "tyranids",
    category: "monster",
    points: 145,
    defaultWargear: [
      { id: "sporocyst-bio-weapons", name: "Sporocyst bio-weapons", image: "" },
      { id: "flensing-whips", name: "Flensing whips", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "toxicrene",
    name: "Toxicrene",
    faction: "tyranids",
    category: "monster",
    points: 120,
    stats: { movement: '8"', toughness: "11", save: "3+", wounds: "14", leadership: "8+", objectiveControl: "4" },
    coreAbilities: ["DEADLY DEMISE D3"],
    abilities: [
      {
        name: "Grasping Tendrils",
        description: "Each time an enemy unit (excluding TITANIC units) within Engagement Range of one or more units from your army with this ability is selected to Fall Back, you can roll one D6: on a 3+, that enemy unit must Remain Stationary instead.",
      },
      {
        name: "Hypertoxic Miasma (Aura)",
        description: "At the end of your Movement phase, roll one D6 for each enemy unit within 6\" of this model: on a 2-3, that unit suffers 1 mortal wound; on a 4-5, that unit suffers D3 mortal wounds; on a 6, that unit suffers D6 mortal wounds.",
      },
    ],
    defaultWargear: [
      {
        id: "massive-toxic-lashes",
        name: "Massive toxic lashes",
        image: "",
        profiles: [
          { profileName: "Ranged", range: '9"', attacks: "2D6", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 2+"] },
          { profileName: "Melee", range: "Melee", attacks: "12", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 2+"] },
        ],
      },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "trygon",
    name: "Trygon",
    faction: "tyranids",
    category: "monster",
    points: 135,
    stats: { movement: '10"', toughness: "10", save: "3+", wounds: "14", leadership: "8+", objectiveControl: "4" },
    coreAbilities: ["DEEP STRIKE"],
    defaultWargear: [
      { id: "bio-electric-pulse", name: "Bio-electric pulse", image: "", profiles: [{ range: '12"', attacks: "6", skill: "3+", strength: "5", ap: "0", damage: "1", keywords: ["SUSTAINED HITS 2"] }] },
      { id: "trygon-scything-talons", name: "Trygon scything talons", image: "", profiles: [{ range: "Melee", attacks: "12", skill: "3+", strength: "9", ap: "-2", damage: "3" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Subterranean Tunnels",
        description: "In your Movement phase, when this model is set up on the battlefield using the Deep Strike ability, it can use a subterranean tunnel. If it does, this model can be set up anywhere on the battlefield that is more than 6\" horizontally away from all enemy units, but until the end of the turn, it is not eligible to declare a charge.",
      },
      {
        name: "Damaged: 1-5 Wounds Remaining",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "tyrannofex",
    name: "Tyrannofex",
    faction: "tyranids",
    category: "monster",
    points: 170,
    laterUnitsPoints: { fromUnit: 3, points: 180 },
    stats: { movement: '9"', toughness: "12", save: "2+", wounds: "16", leadership: "8+", objectiveControl: "5" },
    coreAbilities: ["DEADLY DEMISE D6"],
    abilities: [
      {
        name: "Resilient Organism",
        description: "Once per battle, when an attack is allocated to this model, you can change the Damage characteristic of that attack to 0.",
      },
      {
        name: "Damaged: 1-5 Wounds Remaining",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "stinger-salvoes", name: "Stinger salvoes", image: "", profiles: [{ range: '24"', attacks: "8", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
      { id: "powerful-limbs", name: "Powerful limbs", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "8", ap: "0", damage: "2" }] },
    ],
    wargearGroups: [["fleshborer-hive", "acid-spray", "rupture-cannon"]],
    defaultSelectedWargear: ["fleshborer-hive"],
    wargear: [
      { id: "fleshborer-hive", name: "Fleshborer hive", image: "", profiles: [{ range: '24"', attacks: "20", skill: "3+", strength: "5", ap: "0", damage: "1", keywords: ["HEAVY", "SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      { id: "acid-spray", name: "Acid spray", image: "", points: 10, profiles: [{ range: '18"', attacks: "D6+6", skill: "N/A", strength: "6", ap: "-2", damage: "2", keywords: ["TORRENT"] }] },
      { id: "rupture-cannon", name: "Rupture cannon", image: "", points: 20, profiles: [{ range: '48"', attacks: "2", skill: "3+", strength: "18", ap: "-4", damage: "D6+6", keywords: ["HEAVY"] }] },
    ],
    ledBy: [],
  },

  {
    id: "harridan",
    name: "Harridan",
    faction: "tyranids",
    category: "monster",
    points: 610,
    laterUnitsPoints: { fromUnit: 2, points: 660 },
    stats: { movement: '14"', toughness: "10", save: "3+", wounds: "30", leadership: "8+", objectiveControl: "0" },
    coreAbilities: ["DEADLY DEMISE 2D6", "HOVER"],
    transportCapacity: 20,
    monsterTransportCapacity: 1,
    defaultWargear: [
      { id: "harridan-dire-bio-cannon", name: "Dire bio-cannon", image: "", profiles: [{ range: '48"', attacks: "D6+6", skill: "3+", strength: "10", ap: "-3", damage: "3", keywords: ["BLAST"] }] },
      { id: "harridan-gargantuan-scything-talons", name: "Gargantuan scything talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "14", ap: "-2", damage: "D6" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Frenzied Metabolism",
        description: "Each time this model is selected to shoot, you can use this ability. If you do, until the end of the phase, each time this model makes an attack, add 1 to the Wound roll. After resolving those attacks, roll one D6: on a 2+, this model suffers D3 mortal wounds.",
      },
      {
        name: "Damaged: 1-10 Wounds Remaining",
        description: "While this model has 1-10 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "hierophant",
    name: "Hierophant",
    faction: "tyranids",
    category: "monster",
    points: 810,
    laterUnitsPoints: { fromUnit: 2, points: 910 },
    stats: { movement: '12"', toughness: "14", save: "2+", wounds: "30", leadership: "8+", objectiveControl: "12", invulnerableSave: "5+" },
    coreAbilities: ["DEADLY DEMISE 2D6"],
    transportCapacity: 20,
    defaultWargear: [
      { id: "hierophant-bio-plasma-torrent", name: "Bio-plasma torrent", image: "", profiles: [{ range: '12"', attacks: "3D6", skill: "N/A", strength: "7", ap: "-2", damage: "1", keywords: ["ASSAULT", "TORRENT"] }] },
      { id: "hierophant-dire-bio-cannon", name: "Dire bio-cannon", image: "", profiles: [{ range: '48"', attacks: "D6+6", skill: "3+", strength: "10", ap: "-3", damage: "3", keywords: ["BLAST"] }] },
      { id: "hierophant-lashwhip-pods", name: "Lashwhip pods", image: "", profiles: [{ range: "Melee", attacks: "10", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["EXTRA ATTACKS"] }] },
      { id: "hierophant-titanic-scything-talons", name: "Titanic scything talons", image: "", profiles: [{ range: "Melee", attacks: "8", skill: "3+", strength: "20", ap: "-2", damage: "D6+1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Apex-beast",
        description: "Each time this model makes an attack that targets a unit that is Battle-shocked, add 1 to the Hit roll.",
      },
      {
        name: "Stalking Forward",
        description: "Each time this model makes a Normal, Advance or Fall Back move, it can move over models (excluding TITANIC models) and terrain features that are 4\" or less in height as if they were not there.",
      },
      {
        name: "Damaged: 1-10 Wounds Remaining",
        description: "While this model has 1-10 wounds remaining, subtract 6 from this model's Objective Control characteristic and each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "tyrannocyte",
    name: "Tyrannocyte",
    faction: "tyranids",
    category: "transport",
    points: 105,
    abilities: [
      {
        name: "Aerial Seeding",
        description: "This model must start the battle in Reserves, but neither it nor any units embarked within it are counted towards any limits placed on the maximum number of Reserves units you can start the battle with. This model can be set up in the Reinforcements step of your first, second or third Movement phase, regardless of any mission rules. Any units embarked within this model must immediately disembark after it has been set up on the battlefield, and they must be set up more than 9\" away from all enemy models. After this model has been set up on the battlefield, no units can embark within it.",
      },
    ],
    defaultWargear: [
      { id: "tyrannocyte-bio-weapons", name: "Tyrannocyte bio-weapons", image: "", profiles: [{ range: '24"', attacks: "5", skill: "4+", strength: "5", ap: "-1", damage: "2" }] },
      { id: "flensing-whips", name: "Flensing whips", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "4+", strength: "7", ap: "-1", damage: "2" }] },
    ],
    wargear: [],
    ledBy: [],
    transportCapacity: 20,
    monsterTransportCapacity: 1,
  },

];
