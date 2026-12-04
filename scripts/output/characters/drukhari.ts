import type { Character } from "../../../src/types/warhammer";

export const drukhariCharacters: Character[] = [

  {
    id: "archon",
    name: "Archon",
    faction: "drukhari",
    stats: { movement: '7"', toughness: "3", save: "4+", wounds: "4", leadership: "6+", objectiveControl: "1", invulnerableSave: "2+", invulnerableNote: "See Shadowfield ability" },
    coreAbilities: ["LEADER"],
    image: "",
    points: 80,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 80 },
    canAttachTo: ["hand-of-the-archon", "incubi", "kabalite-warriors"],
    defaultWargear: [
      { id: "archon-splinter-pistol", name: "Splinter pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] }] },
      { id: "archon-huskblade", name: "Huskblade", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "3", ap: "-2", damage: "3", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    wargear: [
      { id: "archon-blast-pistol", name: "Blast pistol", image: "", wargearGroup: "archon-ranged", profiles: [{ range: '6"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "D3", keywords: ["PISTOL"] }] },
      { id: "archon-soul-trap", name: "Soul trap", image: "", wargearGroup: "archon-ranged", note: "Soul Trap: Add 1 to the Attacks and Strength characteristics of the bearer's melee weapons. The first time the bearer makes a melee attack that destroys an enemy model, after all the bearer's attacks have been resolved, until the end of the battle, add an additional 1 to the Attacks and Strength characteristics of the bearer's melee weapons." },
      { id: "archon-agoniser", name: "Agoniser", image: "", wargearGroup: "archon-melee", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+"] }] },
      { id: "archon-master-crafted-power-weapon", name: "Master-crafted power weapon", image: "", wargearGroup: "archon-melee", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "4", ap: "-2", damage: "2" }] },
    ],
    wargearGroups: [
      ["archon-splinter-pistol", "archon-blast-pistol", "archon-soul-trap"],
      ["archon-huskblade", "archon-agoniser", "archon-master-crafted-power-weapon"],
    ],
    abilities: [
      {
        name: "Hatred Eternal (Pain)",
        description: "In your Shooting phase or the Fight phase, when you select this model's unit to shoot or fight, you can spend 1 Pain token to Empower that unit. While that unit is Empowered, each time a model in that unit makes an attack, you can re-roll the Hit roll.",
      },
      {
        name: "Overlord",
        description: "Once per battle, at the start of any phase, you can select one friendly DRUKHARI unit that is Battle-shocked and within 12\" of this model. That unit is no longer Battle-shocked.",
      },
      {
        name: "Devious Mastermind",
        description: "Once per battle round, one model from your army with this ability can use it when its unit is targeted with a Stratagem. If it does, reduce the CP cost of that use of that Stratagem by 1CP.",
      },
      {
        name: "Shadowfield",
        description: "While this model has an invulnerable save, this unit cannot re-roll save rolls. When this model loses a wound (excluding from mortal wounds), this model has no invulnerable save until the end of the battle.",
      },
    ],
  },

  {
    id: "death-jester",
    name: "Death Jester",
    faction: "drukhari",
    stats: { movement: '8"', toughness: "3", save: "6+", wounds: "4", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LONE OPERATIVE"],
    image: "",
    points: 65,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 65 },
    canAttachTo: [],
    maxPerArmy: 1,
    defaultWargear: [
      { id: "shrieker-cannon", name: "Shrieker cannon", image: "", profiles: [{ range: '24"', attacks: "3", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
      { id: "jester-s-blade", name: "Jester's blade", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Travelling Players",
        description: "Unless otherwise stated, you cannot include more than one of this model in your army.",
      },
      {
        name: "Death is Not Enough",
        description: "In your Shooting phase, after this model has shot, select one enemy unit (excluding MONSTERS and VEHICLES) hit by one or more of those attacks. That enemy unit must take a Battle-shock test. If one or more of those attacks destroyed a model in that enemy unit, subtract 1 from that test.",
      },
      {
        name: "Cruel Amusement",
        description: "In your Shooting phase, each time this model is selected to shoot, select one of the abilities below. Until the end of the phase, this model's shrieker cannon has that ability: [IGNORES COVER]; [PRECISION]; [SUSTAINED HITS 3].",
      },
      {
        name: "Flip Belt",
        description: "Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore any vertical distance when determining the total distance the bearer can be moved during that move.",
      },
    ],
  },

  {
    id: "drazhar",
    name: "Drazhar",
    faction: "drukhari",
    stats: { movement: '7"', toughness: "3", save: "2+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    image: "",
    points: 85,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 85 },
    canAttachTo: ["incubi"],
    defaultWargear: [
      { id: "executioners-demiklaives-single-blade", name: "Executioner's demiklaives – single blade", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "3", keywords: ["DEVASTATING WOUNDS"] }] },
      { id: "executioners-demiklaives-dual-blades", name: "Executioner's demiklaives – dual blades", image: "", profiles: [{ range: "Melee", attacks: "8", skill: "2+", strength: "5", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Master of Blades (Pain)",
        description: "In the Fight phase, when you select this model's unit to fight, you can spend 1 Pain token to Empower that unit. While that unit is Empowered, each time a model in that unit makes a melee attack, add 1 to the Wound roll.",
      },
      {
        name: "Onslaught",
        description: "While this model is leading a unit, each time a model in that unit makes a Pile-in or Consolidation move, it can move up to 6\" instead of up to 3\".",
      },
      {
        name: "Silent Executioner",
        description: "Each time this model makes an attack that targets a unit that is below its Starting Strength, you can re-roll the Hit roll. If that target is Below Half-strength, you can re-roll the Wound roll as well.",
      },
    ],
  },

  {
    id: "khaarseth",
    name: "Khaarseth",
    faction: "drukhari",
    stats: { movement: '7"', toughness: "3", save: "6+", wounds: "4", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER", 'SCOUTS 7"'],
    image: "",
    points: 80,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 80 },
    canAttachTo: ["corsair-voidreavers", "corsair-voidscarred"],
    defaultWargear: [
      { id: "khaarseth-dread-of-the-deep-void", name: "Dread of the Deep Void", image: "", profiles: [{ range: '24"', attacks: "D6+2", skill: "3+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 2+", "BLAST", "HAZARDOUS", "IGNORES COVER", "PSYCHIC"] }] },
      { id: "khaarseth-waystave", name: "Waystave", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "2+", strength: "3", ap: "0", damage: "3", keywords: ["ANTI-INFANTRY 2+", "PSYCHIC"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Aethersense (Psychic)",
        description: "Enemy units that are set up on the battlefield from Reserves cannot be set up within 12\" of this model.",
      },
      {
        name: "Fury of the Void (Psychic)",
        description: "In your Shooting phase, after this model's unit has shot, select one enemy unit hit by one or more attacks made with this model's Dread of the Deep Void. Until the end of the turn, that unit is riven. Each time an AELDARI model from your army makes an attack that targets a riven unit, add 1 to the Strength characteristic of that attack.",
      },
    ],
  },

  {
    id: "prince-yriel",
    name: "Prince Yriel",
    faction: "drukhari",
    stats: { movement: '7"', toughness: "3", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER", 'SCOUTS 7"'],
    image: "",
    points: 95,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 95 },
    canAttachTo: ["corsair-voidreavers", "corsair-voidscarred"],
    defaultWargear: [
      { id: "yriel-eye-of-wrath", name: "Eye of Wrath", image: "", profiles: [{ range: '6"', attacks: "3", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "yriel-shuriken-pistol", name: "Shuriken pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "yriel-spear-of-twilight", name: "Spear of Twilight", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "7", ap: "-3", damage: "3", keywords: ["LANCE"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Piratical Hero",
        description: "While this model is leading a unit, each time a model in that unit makes an attack, that attack has the [SUSTAINED HITS 1] ability and add 1 to the Hit roll.",
      },
      {
        name: "Prince of Corsairs",
        description: "After both players have deployed their armies, if this unit is on the battlefield (or any TRANSPORT it is embarked within is on the battlefield), select up to three AELDARI units from your army and redeploy them. When doing so, you can set those units up in Strategic Reserves, regardless of how many units are already in Strategic Reserves.",
      },
    ],
  },

  {
    id: "haemonculus",
    name: "Haemonculus",
    faction: "drukhari",
    stats: { movement: '7"', toughness: "4", save: "5+", wounds: "5", leadership: "7+", objectiveControl: "1", invulnerableSave: "6+" },
    coreAbilities: ["FEEL NO PAIN 5+", "LEADER"],
    image: "",
    points: 50,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 50 },
    canAttachTo: ["wracks"],
    defaultWargear: [
      { id: "stinger-pistol", name: "Stinger pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "2", ap: "-1", damage: "D3", keywords: ["ANTI-INFANTRY 2+", "PISTOL", "PRECISION"] }] },
      { id: "haemonculus-tools-and-scissorhands", name: "Haemonculus tools and scissorhands", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "3", ap: "-1", damage: "D3", keywords: ["ANTI-INFANTRY 2+", "PRECISION"] }] },
    ],
    abilities: [
      {
        name: "Fleshcraft (Pain)",
        description: "In your Command phase, you can spend 1 Pain token to Empower this model's unit. Each time you do, you can return up to D3+1 destroyed Bodyguard models to that unit.",
      },
      {
        name: "Fear Incarnate (Aura)",
        description: "While an enemy unit is within 6\" of this model, worsen the Leadership characteristic of models in that unit by 1. In addition, in the Battle-shock step of your opponent's Command phase, if such an enemy unit is below its Starting Strength, it must take a Battle-shock test.",
      },
      {
        name: "Pain Adept",
        description: "In your Command phase, if one or more models from your army with this ability are on the battlefield, roll one D6: on a 4+, you gain 1 Pain token.",
      },
    ],
    wargear: [],
  },

  {
    id: "lelith-hesperax",
    name: "Lelith Hesperax",
    faction: "drukhari",
    stats: { movement: '8"', toughness: "3", save: "6+", wounds: "4", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["FIGHTS FIRST", "LEADER"],
    image: "",
    points: 80,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 80 },
    canAttachTo: ["wyches"],
    defaultWargear: [
      { id: "lelith-s-blades", name: "Lelith's blades", image: "", profiles: [{ range: "Melee", attacks: "8", skill: "2+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 2+", "PRECISION", "SUSTAINED HITS 2"] }] },
    ],
    abilities: [
      {
        name: "Brides of Death (Pain)",
        description: "In the Fight phase, when you select this model's unit to fight, you can spend 1 Pain token to Empower that unit. While that unit is Empowered, each time a model in that unit makes a melee attack, improve the Strength and Armour Penetration characteristics of that attack by 1.",
      },
      {
        name: "Blur of Blades",
        description: "While this model is leading a unit, models in that unit have the Fights First ability.",
      },
      {
        name: "Thrilling Spectacle",
        description: "Once per battle, at the start of the Fight phase, this model can use this ability. If it does, until the end of the phase, this model has a 3+ invulnerable save and change the Attacks characteristic of melee weapons equipped by this model to 12.",
      },
    ],
    wargear: [],
  },

  {
    id: "lady-malys",
    name: "Lady Malys",
    faction: "drukhari",
    stats: { movement: '7"', toughness: "3", save: "4+", wounds: "5", leadership: "6+", objectiveControl: "2", invulnerableSave: "4+" },
    coreAbilities: ["FEEL NO PAIN 5+", "LEADER"],
    image: "",
    points: 100,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 100 },
    canAttachTo: ["hand-of-the-archon", "incubi", "kabalite-warriors"],
    defaultWargear: [
      { id: "lady-s-blade", name: "Lady's Blade", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-3", damage: "3", keywords: ["DEVASTATING WOUNDS", "HAZARDOUS"] }] },
      { id: "razor-fan", name: "Razor fan", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "3", ap: "0", damage: "1", keywords: ["EXTRA ATTACKS"] }] },
    ],
    abilities: [
      {
        name: "Archon of the Poisoned Tongue (Pain)",
        description: "In your Shooting phase or the Fight phase, when you select this model's unit to shoot or fight, you can spend 1 Pain token to Empower that unit. If you do, select one of the following abilities: [SUSTAINED HITS 1]; [LETHAL HITS]. Until the end of the phase, while that unit is Empowered, weapons equipped by models in that unit have that selected ability.",
      },
      {
        name: "Precognisant",
        description: "If your army includes this model, after both players have deployed their armies, select up to three DRUKHARI units from your army and redeploy them. When doing so, you can set those units up in Strategic Reserves if you wish, regardless of how many units are already in Strategic Reserves.",
      },
      {
        name: "Mind Like a Steel Trap (Aura)",
        description: "Once per turn, when your opponent targets a unit from their army within 12\" of this model with a Stratagem, you can use this ability. If you do, increase the CP cost of that use of that Stratagem by 1CP.",
      },
    ],
    wargear: [],
  },

  {
    id: "shadowseer",
    name: "Shadowseer",
    faction: "drukhari",
    stats: { movement: '8"', toughness: "3", save: "6+", wounds: "4", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER", "STEALTH"],
    image: "",
    points: 50,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 50 },
    canAttachTo: ["troupe"],
    maxPerArmy: 1,
    defaultWargear: [
      { id: "shuriken-pistol", name: "Shuriken pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "miststave", name: "Miststave", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
    ],
    wargear: [
      { id: "neuro-disruptor", name: "Neuro disruptor", image: "", wargearGroup: "shadowseer-pistol", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "4", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 2+", "ASSAULT", "PISTOL"] }] },
    ],
    wargearGroups: [
      ["shuriken-pistol", "neuro-disruptor"],
    ],
    abilities: [
      {
        name: "Travelling Players",
        description: "Unless otherwise stated, you cannot include more than one of this model in your army.",
      },
      {
        name: "Fog of Dreams (Psychic)",
        description: "While this model is leading a unit, that unit can only be selected as the target of a ranged attack if the attacking model is within 18\".",
      },
      {
        name: "Treacherous Illusion (Psychic)",
        description: "Melee weapons equipped by enemy models have the [HAZARDOUS] ability while targeting this model's unit.",
      },
      {
        name: "Flip Belt",
        description: "Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore any vertical distance when determining the total distance the bearer can be moved during that move.",
      },
    ],
  },

  {
    id: "solitaire",
    name: "Solitaire",
    faction: "drukhari",
    stats: { movement: '12"', toughness: "3", save: "6+", wounds: "4", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["FIGHTS FIRST", "LONE OPERATIVE", "STEALTH"],
    image: "",
    points: 105,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 105 },
    canAttachTo: [],
    defaultWargear: [
      { id: "solitaire-weapons", name: "Solitaire weapons", image: "", profiles: [{ range: "Melee", attacks: "9", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["PRECISION"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Path of Damnation",
        description: "This model cannot be your WARLORD.",
      },
      {
        name: "Blitz",
        description: "Once per battle, in your Movement phase, before this model makes a Normal move, it can use this ability. If it does, until the end of the turn, add 2D6\" to this model's Move characteristic and add 3 to the Attacks characteristic of this model's Solitaire weapons.",
      },
      {
        name: "Blur of Movement",
        description: "This model is eligible to declare a charge in a turn in which it Advanced.",
      },
      {
        name: "Flip Belt",
        description: "Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore any vertical distance when determining the total distance the bearer can be moved during that move.",
      },
    ],
  },

  {
    id: "succubus",
    name: "Succubus",
    faction: "drukhari",
    stats: { movement: '8"', toughness: "3", save: "6+", wounds: "4", leadership: "7+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    image: "",
    points: 50,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 50 },
    canAttachTo: ["wyches"],
    defaultWargear: [
      { id: "succubus-archite-glaive-and-agoniser", name: "Archite glaive and agoniser", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "2+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+", "PRECISION"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Lithe Agility (Pain)",
        description: "In your Movement phase when you select this model's unit to Advance, or in your Charge phase before you make a Charge roll for this model's unit, you can spend 1 Pain token to Empower that unit. While that unit is Empowered, you can re-roll Advance and Charge rolls made for that unit.",
      },
      {
        name: "Storm of Blades",
        description: "While this model is leading a unit, melee weapons equipped by models in that unit have the [SUSTAINED HITS 1] ability.",
      },
      {
        name: "Bloody Spectacle",
        description: "Each time this model makes a melee attack that targets a CHARACTER unit, you can re-roll the Hit roll and you can re-roll the Wound roll. Each time this model's unit destroys a CHARACTER model, you gain 1CP.",
      },
    ],
  },

  {
    id: "troupe-master",
    name: "Troupe Master",
    faction: "drukhari",
    stats: { movement: '8"', toughness: "3", save: "6+", wounds: "4", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    image: "",
    points: 75,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 75 },
    canAttachTo: ["troupe"],
    maxPerArmy: 1,
    defaultWargear: [
      { id: "shuriken-pistol", name: "Shuriken pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL"] }] },
      { id: "troupe-master-s-blade", name: "Troupe Master's blade", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "5", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    wargear: [
      { id: "fusion-pistol", name: "Fusion pistol", image: "", wargearGroup: "troupe-master-pistol", profiles: [{ range: '6"', attacks: "1", skill: "2+", strength: "8", ap: "-4", damage: "D6", keywords: ["ASSAULT", "MELTA 2", "PISTOL"] }] },
      { id: "neuro-disruptor", name: "Neuro disruptor", image: "", wargearGroup: "troupe-master-pistol", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "4", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 2+", "ASSAULT", "PISTOL"] }] },
      { id: "harlequin-s-special-weapon", name: "Harlequin's special weapon", image: "", wargearGroup: "troupe-master-melee", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "4", ap: "-1", damage: "2", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    wargearGroups: [
      ["shuriken-pistol", "fusion-pistol", "neuro-disruptor"],
      ["troupe-master-s-blade", "harlequin-s-special-weapon"],
    ],
    abilities: [
      {
        name: "Travelling Players",
        description: "Unless otherwise stated, you cannot include more than one of this model in your army.",
      },
      {
        name: "Choreographer of War",
        description: "While this model is leading a unit, each time a model in that unit makes a Pile-in or Consolidation move, it can move up to 6\" instead of up to 3\". In addition, it does not need to end that move closer to the closest enemy model, provided it ends it as close as possible to the closest enemy unit.",
      },
      {
        name: "Cegorach's Favour",
        description: "Each time this model makes a melee attack, you can re-roll a Hit roll of 1 and add 1 to the Wound roll.",
      },
      {
        name: "Flip Belt",
        description: "Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore any vertical distance when determining the total distance the bearer can be moved during that move.",
      },
    ],
  },

  {
    id: "urien-rakarth",
    name: "Urien Rakarth",
    faction: "drukhari",
    image: "",
    points: 80,
    canAttachTo: [],
    defaultWargear: [
      { id: "casket-of-flensing", name: "Casket of Flensing", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "3", ap: "0", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "haemonculus-tools-and-scissorhands", name: "Haemonculus tools and scissorhands", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["SUSTAINED HITS 1"] }] },
    ],
    wargear: [],
  },

];
