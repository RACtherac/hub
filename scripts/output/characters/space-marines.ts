import type { Character } from "../../../src/types/warhammer";

export const spaceMarinesCharacters: Character[] = [

  {
    id: "ancient",
    name: "Ancient",
    faction: "space-marines",
    stats: { movement: '6"', toughness: "4", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["SUPPORT"],
    image: "",
    points: 40,
    canAttachTo: [],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["ancient", "ancient-in-terminator-armour", "bladeguard-ancient", "apothecary", "apothecary-biologis", "lieutenant", "lieutenant-in-phobos-armour", "lieutenant-in-reiver-armour"],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt Pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "ceramite-fists", name: "Ceramite Fists", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "bolt-rifle", name: "► Bolt Rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT", "HEAVY"] }] },
      { id: "power-weapon", name: "Power Weapon", image: "/Warhammerimages/SpaceMarine/Power sword.png", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-2", damage: "1" }] },
    ],
    wargearGroups: [
      ["bolt-rifle", "power-weapon"],
    ],
    abilities: [
      {
        name: "Raise the Banner",
        description: "At the end of your Movement phase, if this unit is controlling an objective, that objective is secured.",
      },
      {
        name: "Honour of the Company",
        description: "This unit has +1 OC.",
      },
    ],
  },

  {
    id: "ancient-in-terminator-armour",
    name: "Ancient In Terminator Armour",
    faction: "space-marines",
    image: "",
    points: 75,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "5", leadership: "6+", objectiveControl: "2", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "SUPPORT"],
    canAttachTo: ["terminator-assault-squad", "terminator-squad"],
    abilities: [
      {
        name: "Raise the Banner",
        description: "At the end of your Movement phase, if this unit is controlling an objective, that objective is secured.",
      },
      {
        name: "Never Shall the Standard Fall",
        description: "While this unit is within range of an objective, attacks that target this unit with a S greater than this unit's T have -1 to wound rolls.",
      },
    ],
    defaultWargear: [
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "master-crafted-power-weapon", name: "Master-crafted power weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-2", damage: "2" }] },
    ],
    wargear: [],
  },

  {
    id: "apothecary",
    name: "Apothecary",
    faction: "space-marines",
    image: "/Warhammerimages/SpaceMarine/apothecary.png",
    points: 45,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    canAttachTo: ["assault-intercessor-squad", "bladeguard-veteran-squad", "company-heroes", "desolation-squad", "hellblaster-squad", "infernus-squad", "intercessor-squad", "sternguard-veteran-squad"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["ancient", "ancient-in-terminator-armour", "bladeguard-ancient", "apothecary", "apothecary-biologis", "lieutenant", "lieutenant-in-phobos-armour", "lieutenant-in-reiver-armour"],
    defaultWargear: [
      { id: "absolvor-bolt-pistol", name: "Absolvor bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["PISTOL"] }] },
      { id: "reductor-pistol", name: "Reductor pistol", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "3+", strength: "5", ap: "-4", damage: "2", keywords: ["EXTRA ATTACKS"] }] },
      { id: "servo-armature", name: "Servo-armature", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Narthecium",
        description: "In your Command phase, this unit heals D3+1 wounds.",
      },
    ],
  },

  {
    id: "apothecary-biologis",
    name: "Apothecary Biologis",
    faction: "space-marines",
    image: "",
    points: 60,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["SUPPORT"],
    canAttachTo: ["aggressor-squad", "eradicator-squad", "eradicator-squad-with-heavy-bolters", "heavy-intercessor-squad"],
    defaultWargear: [
      { id: "absolvor-bolt-pistol", name: "Absolvor bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["PISTOL"] }] },
      { id: "biologis-servo-armature", name: "Servo-armature", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Vivispectral Analysis Targeting",
        description: "This unit's attacks have [LETHAL HITS: non-VEHICLE].",
      },
    ],
  },

  {
    id: "bladeguard-ancient",
    name: "Bladeguard Ancient",
    faction: "space-marines",
    image: "/Warhammerimages/SpaceMarine/BladeGuard Ancient.png",
    imageCredit: "Oscar",
    points: 70,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["SUPPORT"],
    canAttachTo: ["bladeguard-veteran-squad"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["ancient", "ancient-in-terminator-armour", "bladeguard-ancient", "apothecary", "apothecary-biologis", "lieutenant", "lieutenant-in-phobos-armour", "lieutenant-in-reiver-armour"],
    defaultWargear: [
      { id: "heavy-bolt-pistol", name: "Heavy bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "relics-of-battle", name: "Relics of Battle", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-2", damage: "2" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Raise the Banner",
        description: "At the end of your Movement phase, if this unit is controlling an objective, that objective is secured.",
      },
      {
        name: "Deeds of Legend",
        description: "While this unit is within range of an objective, this unit's melee attacks have +1 A.",
      },
    ],
  },

  {
    id: "captain",
    name: "Captain",
    faction: "space-marines",
    image: "/Warhammerimages/SpaceMarine/captain.png",
    points: 90,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["assault-intercessor-squad", "bladeguard-veteran-squad", "company-heroes", "desolation-squad", "hellblaster-squad", "infernus-squad", "intercessor-squad", "sternguard-veteran-squad"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["ancient", "ancient-in-terminator-armour", "bladeguard-ancient", "apothecary", "apothecary-biologis", "lieutenant", "lieutenant-in-phobos-armour", "lieutenant-in-reiver-armour"],
    defaultWargear: [
      { id: "heavy-bolt-pistol", name: "Heavy bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "master-crafted-bolter", name: "Master-crafted bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "2", keywords: ["RAPID FIRE 1", "ASSAULT"] }] },
      { id: "master-crafted-power-weapon", name: "Master-crafted power weapon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
    ],
    abilities: [
      {
        name: "Strategic Acumen",
        description: "In your Command phase, you can use this ability. If you do, select one combat doctrine to be active for this unit until the start of your next Command phase.",
      },
      {
        name: "Finest Hour (Once per battle, per unit)",
        description: "In the Fight phase, when this unit is selected to fight, you can use this ability. If you do, this model's melee attacks have:\n• +3 A.\n• [DEVASTATING WOUNDS].",
      },
    ],
    wargear: [
      { id: "neo-volkite-pistol", name: "Neo-volkite pistol", image: "", replacesDefaultWargear: ["master-crafted-bolter", "heavy-bolt-pistol"], profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "0", damage: "2", keywords: ["PISTOL", "DEVASTATING WOUNDS"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "/Warhammerimages/SpaceMarine/Space marine plasma pistol.png", replacesDefaultWargear: ["master-crafted-bolter", "heavy-bolt-pistol"], profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "relic-shield", name: "Relic Shield", image: "", replacesDefaultWargear: ["master-crafted-bolter"], note: "This model has +1 W. Its master-crafted power weapon can't be replaced." },
      { id: "power-fist", name: "Power fist", image: "", replacesDefaultWargear: ["master-crafted-power-weapon"], profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-2", damage: "2" }] },
    ],
    // The pistols and the shield all replace the bolter; the shield also keeps the power weapon.
    wargearGroups: [
      ["neo-volkite-pistol", "plasma-pistol", "relic-shield"],
      ["relic-shield", "power-fist"],
    ],
    wargearSections: [
      { label: "Replace master-crafted bolter and heavy bolt pistol", ids: ["neo-volkite-pistol", "plasma-pistol"] },
      { label: "Replace master-crafted bolter", ids: ["relic-shield"] },
      { label: "Replace master-crafted power weapon", ids: ["power-fist"] },
    ],
  },

  {
    id: "captain-on-bike",
    name: "Captain On Bike",
    faction: "space-marines",
    image: "",
    points: 110,
    stats: { movement: '12"', toughness: "6", save: "3+", wounds: "6", leadership: "6+", objectiveControl: "2", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["outrider-squad"],
    defaultWargear: [
      { id: "twin-bolt-rifle", name: "Twin bolt rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["TWIN-LINKED", "ASSAULT", "RAPID FIRE 2"] }] },
      { id: "heavy-bolt-pistol", name: "Heavy bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "master-crafted-power-weapon", name: "Master-crafted power weapon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
    ],
    wargear: [
      { id: "plasma-pistol", name: "Plasma pistol", image: "", replacesDefaultWargear: ["heavy-bolt-pistol"], profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "thunder-hammer", name: "Thunder hammer", image: "", replacesDefaultWargear: ["master-crafted-power-weapon"], profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "8", ap: "-2", damage: "3", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    wargearSections: [
      { label: "Replace heavy bolt pistol", ids: ["plasma-pistol"] },
      { label: "Replace master-crafted power weapon", ids: ["thunder-hammer"] },
    ],
    abilities: [
      {
        name: "Strategic Acumen",
        description: "In your Command phase, you can use this ability. If you do, select one combat doctrine to be active for this unit until the start of your next Command phase.",
      },
      {
        name: "Into the Fray",
        description: "If this unit made a charge move this turn, this unit’s melee attacks have [CLEAVE 1].",
      },
    ],
  },

  {
    id: "captain-in-gravis-armour",
    name: "Captain In Gravis Armour",
    faction: "space-marines",
    image: "",
    points: 90,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "6", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["aggressor-squad", "eradicator-squad", "eradicator-squad-with-heavy-bolters", "heavy-intercessor-squad"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["apothecary-biologis"],
    defaultWargear: [
      { id: "master-crafted-heavy-bolt-rifle", name: "Master-crafted heavy bolt rifle", image: "", profiles: [{ range: '30"', attacks: "2", skill: "2+", strength: "6", ap: "-1", damage: "3", keywords: ["HEAVY", "ASSAULT", "RAPID FIRE 1"] }] },
      { id: "master-crafted-power-weapon", name: "Master-crafted power weapon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
    ],
    // Each relic weapon comes with the boltstorm gauntlet (both its profiles),
    // which is added automatically and isn't picked on its own.
    wargear: [
      { id: "relic-blade", name: "Boltstorm gauntlet and Relic blade", image: "", replacesDefaultWargear: ["master-crafted-heavy-bolt-rifle", "master-crafted-power-weapon"], linkedWargear: ["boltstorm-gauntlet", "boltstorm-gauntlet-melee"], profiles: [{ range: "Melee", attacks: "2", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["EXTRA ATTACKS"] }] },
      { id: "relic-chainsword", name: "Boltstorm gauntlet and Relic chainsword", image: "", replacesDefaultWargear: ["master-crafted-heavy-bolt-rifle", "master-crafted-power-weapon"], linkedWargear: ["boltstorm-gauntlet", "boltstorm-gauntlet-melee"], profiles: [{ range: "Melee", attacks: "3", skill: "2+", strength: "5", ap: "-1", damage: "2", keywords: ["EXTRA ATTACKS"] }] },
      { id: "relic-fist", name: "Boltstorm gauntlet and Relic power fist", image: "", replacesDefaultWargear: ["master-crafted-heavy-bolt-rifle", "master-crafted-power-weapon"], linkedWargear: ["boltstorm-gauntlet", "boltstorm-gauntlet-melee"], profiles: [{ range: "Melee", attacks: "1", skill: "2+", strength: "8", ap: "-2", damage: "2", keywords: ["EXTRA ATTACKS"] }] },
      { id: "boltstorm-gauntlet", name: "Boltstorm gauntlet", image: "", profiles: [{ range: '12"', attacks: "3", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "boltstorm-gauntlet-melee", name: "Boltstorm gauntlet", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-2", damage: "2" }] },
    ],
    wargearGroups: [
      ["relic-blade", "relic-chainsword", "relic-fist"],
    ],
    wargearSections: [
      { label: "Replace master-crafted heavy bolt rifle and power weapon", ids: ["relic-blade", "relic-chainsword", "relic-fist"] },
    ],
    abilities: [
      {
        name: "Strategic Acumen",
        description: "In your Command phase, you can use this ability. If you do, select one combat doctrine to be active for this unit until the start of your next Command phase.",
      },
      {
        name: "Refuse to Yield",
        description: "Attacks allocated to this model have -1 D.",
      },
    ],
  },

  {
    id: "captain-in-phobos-armour",
    name: "Captain In Phobos Armour",
    faction: "space-marines",
    image: "",
    points: 75,
    stats: { movement: '8"', toughness: "4", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "INFILTRATORS", "LEADER", "SCOUTS 6\"", "STEALTH"],
    canAttachTo: ["eliminator-squad", "incursor-squad", "infiltrator-squad", "reiver-squad", "scout-squad"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["lieutenant-in-phobos-armour", "lieutenant-in-reiver-armour"],
    defaultWargear: [
      { id: "instigator-bolt-carbine", name: "Instigator bolt carbine", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-2", damage: "2", keywords: ["ASSAULT", "PRECISION", "RAPID FIRE 1"] }] },
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "combat-knife", name: "Combat knife", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PRECISION", "SUSTAINED HITS 1"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Strategic Acumen",
        description: "In your Command phase, you can use this ability. If you do, select one combat doctrine to be active for this unit until the start of your next Command phase.",
      },
      {
        name: "Tactical Fluidity (Once per battle round, per unit)",
        description: "• In your Shooting phase, when this unit has shot, if this unit is unengaged, this unit can make a normal move of up to D6\".\n• Or: At the end of your opponent's Fight phase, if this unit is engaged, this unit can make a fall-back move of up to 6\".",
      },
    ],
  },

  {
    id: "captain-in-terminator-armour",
    name: "Captain In Terminator Armour",
    faction: "space-marines",
    image: "",
    points: 90,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "6", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["terminator-assault-squad", "terminator-squad"],
    defaultWargear: [
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "relic-weapon", name: "Relic weapon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
    ],
    wargear: [
      { id: "combi-weapon", name: "Combi-weapon", image: "", replacesDefaultWargear: ["storm-bolter"], profiles: [
        { profileName: "Infernus", range: '12"', attacks: "3", skill: "-", strength: "4", ap: "0", damage: "1", keywords: ["TORRENT", "BLAST 1"] },
        { profileName: "Purgatus", range: '24"', attacks: "2", skill: "2+", strength: "7", ap: "-2", damage: "2" },
        { profileName: "Damnatus", range: '12"', attacks: "1", skill: "2+", strength: "9", ap: "-3", damage: "D3+2", keywords: ["MELTA 2"] },
      ] },
      { id: "relic-fist", name: "Relic fist", image: "", replacesDefaultWargear: ["relic-weapon"], profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-2", damage: "2" }] },
    ],
    wargearSections: [
      { label: "Replace storm bolter", ids: ["combi-weapon"] },
      { label: "Replace relic weapon", ids: ["relic-fist"] },
    ],
    abilities: [
      {
        name: "Strategic Acumen",
        description: "In your Command phase, you can use this ability. If you do, select one combat doctrine to be active for this unit until the start of your next Command phase.",
      },
      {
        name: "Unstoppable Valour",
        description: "You can re-roll charge rolls for this unit.",
      },
    ],
  },

  {
    id: "captain-with-jump-pack",
    name: "Captain With Jump Pack",
    faction: "space-marines",
    image: "/Warhammerimages/SpaceMarine/Captain with jumppack.png",
    imageCredit: "Oscar",
    points: 90,
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["assault-intercessors-with-jump-packs", "vanguard-veteran-squad-with-jump-packs"],
    abilities: [
      {
        name: "Strategic Acumen",
        description: "In your Command phase, you can use this ability. If you do, select one combat doctrine to be active for this unit until the start of your next Command phase.",
      },
      {
        name: "Angel's Wrath",
        description: "This unit has +1 to Advance rolls and Charge rolls.",
      },
    ],
    defaultWargear: [
      { id: "heavy-bolt-pistol", name: "Heavy bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "chainsword", name: "Chainsword", image: "", profiles: [{ range: "Melee", attacks: "8", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["SUSTAINED HITS 1"] }] },
    ],
    wargear: [
      { id: "hand-flamer", name: "Hand flamer", image: "", replacesDefaultWargear: ["heavy-bolt-pistol"], profiles: [{ range: '9"', attacks: "3", skill: "-", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL", "TORRENT"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", replacesDefaultWargear: ["heavy-bolt-pistol"], profiles: [
        { profileName: "Standard", range: '12"', attacks: "1", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
        { profileName: "Supercharge", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
      ] },
      { id: "power-fist", name: "Power fist", image: "", replacesDefaultWargear: ["chainsword"], profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-2", damage: "2" }] },
      { id: "relic-weapon", name: "Relic weapon", image: "", replacesDefaultWargear: ["chainsword"], profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
      { id: "thunder-hammer-relic-shield", name: "Thunder hammer and Relic Shield", image: "", replacesDefaultWargear: ["heavy-bolt-pistol", "chainsword"], note: "Relic Shield: this model has +1 W.", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "8", ap: "-2", damage: "3", keywords: ["DEVASTATING WOUNDS"] }] },
      { id: "chainsword-relic-shield", name: "Chainsword and Relic Shield", image: "", replacesDefaultWargear: ["heavy-bolt-pistol", "chainsword"], note: "Relic Shield: this model has +1 W.", profiles: [{ range: "Melee", attacks: "8", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["SUSTAINED HITS 1"] }] },
    ],
    // The shield choices replace both the pistol and the chainsword, so they
    // can't be combined with the single swaps.
    wargearGroups: [
      ["hand-flamer", "plasma-pistol", "thunder-hammer-relic-shield", "chainsword-relic-shield"],
      ["power-fist", "relic-weapon", "thunder-hammer-relic-shield", "chainsword-relic-shield"],
    ],
    wargearSections: [
      { label: "Replace heavy bolt pistol", ids: ["hand-flamer", "plasma-pistol"] },
      { label: "Replace chainsword", ids: ["power-fist", "relic-weapon"] },
      { label: "Replace heavy bolt pistol and chainsword", ids: ["thunder-hammer-relic-shield", "chainsword-relic-shield"] },
    ],
  },

  {
    id: "chaplain",
    name: "Chaplain",
    faction: "space-marines",
    image: "",
    points: 60,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "5+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["assault-intercessor-squad", "bladeguard-veteran-squad", "hellblaster-squad", "infernus-squad", "intercessor-squad", "sternguard-veteran-squad"],
    abilities: [
      {
        name: "Litany of Hate",
        description: "This unit's melee attacks have [LANCE].",
      },
      {
        name: "Spiritual Leader (Once per battle round, per unit)",
        description: "At the start of any phase, you can select one friendly battle-shocked ADEPTUS ASTARTES unit within 6\" of this model. That unit is no longer battle-shocked.",
      },
    ],
    defaultWargear: [
      { id: "absolvor-bolt-pistol", name: "Absolvor bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["PISTOL"] }] },
      { id: "crozius-arcanum", name: "Crozius arcanum", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-1", damage: "2", keywords: ["CLEAVE 1"] }] },
    ],
    wargear: [],
  },

  {
    id: "chaplain-in-terminator-armour",
    name: "Chaplain In Terminator Armour",
    faction: "space-marines",
    image: "",
    points: 75,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "5", leadership: "5+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["terminator-assault-squad", "terminator-squad"],
    abilities: [
      {
        name: "Litany of Hate",
        description: "This unit's melee attacks have [LANCE].",
      },
      {
        name: "Zealous Fortitude",
        description: "This unit has Feel No Pain 4+ against mortal wounds.",
      },
    ],
    defaultWargear: [
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "crozius-arcanum", name: "Crozius arcanum", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-1", damage: "2", keywords: ["CLEAVE 1"] }] },
    ],
    wargear: [
      { id: "relic-shield", name: "Relic Shield", image: "", replacesDefaultWargear: ["storm-bolter"], note: "This model has +1 W." },
    ],
    wargearSections: [
      { label: "Replace storm bolter", ids: ["relic-shield"] },
    ],
  },

  {
    id: "chaplain-on-bike",
    name: "Chaplain On Bike",
    faction: "space-marines",
    image: "",
    points: 75,
    stats: { movement: '12"', toughness: "6", save: "3+", wounds: "5", leadership: "5+", objectiveControl: "2", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["outrider-squad"],
    abilities: [
      {
        name: "Litany of Hate",
        description: "This unit's melee attacks have [LANCE].",
      },
      {
        name: "Catechism of Fire",
        description: "In your Shooting phase, when this unit is selected to shoot, you can select one visible enemy unit. This unit's ranged attacks that target that unit have [DEVASTATING WOUNDS].",
      },
    ],
    defaultWargear: [
      { id: "absolvor-bolt-pistol", name: "Absolvor bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["PISTOL"] }] },
      { id: "twin-bolt-rifle", name: "Twin bolt rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["TWIN-LINKED", "RAPID FIRE 2"] }] },
      { id: "crozius-arcanum", name: "Crozius arcanum", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-1", damage: "2", keywords: ["CLEAVE 1"] }] },
    ],
    wargear: [],
  },

  {
    id: "chaplain-with-jump-pack",
    name: "Chaplain With Jump Pack",
    faction: "space-marines",
    image: "",
    points: 75,
    stats: { movement: '12"', toughness: "5", save: "3+", wounds: "4", leadership: "5+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["assault-intercessors-with-jump-packs", "vanguard-veteran-squad-with-jump-packs"],
    abilities: [
      {
        name: "Litany of Hate",
        description: "This unit’s melee attacks have [LANCE].",
      },
      {
        name: "Exhortation of Rage",
        description: "While this unit is at or below half-strength, this unit’s melee attacks can re-roll wound rolls.",
      },
    ],
    defaultWargear: [
      { id: "absolvor-bolt-pistol", name: "Absolvor Bolt Pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["PISTOL"] }] },
      { id: "crozius-arcanum", name: "Crozius Arcanum", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-1", damage: "2", keywords: ["CLEAVE 1"] }] },
    ],
    wargear: [],
  },

  {
    id: "judiciar",
    name: "Judiciar",
    faction: "space-marines",
    image: "",
    points: 50,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+", invulnerableNote: "Melee attacks only" },
    coreAbilities: ["FIGHTS FIRST", "SUPPORT"],
    canAttachTo: ["assault-intercessor-squad", "bladeguard-veteran-squad", "infernus-squad", "intercessor-squad", "sternguard-veteran-squad"],
    abilities: [
      {
        name: "Tempormortis",
        description: "This unit has Fights First.",
      },
    ],
    defaultWargear: [
      { id: "absolvor-bolt-pistol", name: "Absolvor bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["PISTOL"] }] },
      { id: "executioner-relic-blade", name: "Executioner relic blade", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "7", ap: "-2", damage: "2", keywords: ["PRECISION", "DEVASTATING WOUNDS"] }] },
    ],
    wargear: [],
  },

  {
    id: "librarian",
    name: "Librarian",
    faction: "space-marines",
    image: "",
    points: 75,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["assault-intercessor-squad", "desolation-squad", "hellblaster-squad", "infernus-squad", "intercessor-squad", "sternguard-veteran-squad"],
    abilities: [
      {
        name: "Librarian (psyker level 1)",
        description: "This model has the psychic abilities listed in the Psychic Abilities section.",
      },
      {
        name: "Psychic Hood (Psychic)",
        description: "This unit has Feel No Pain 4+ against psychic attacks.",
      },
      {
        name: "Veil of Time (psychic level 1)",
        description: "When this unit is selected to make an advance move, if this unit is not battle-shocked, you can make a psychic roll for this unit by rolling one D6. If you do:\n• On a 1, this unit is battle-shocked.\n• This unit can change that advance roll to a 6.",
      },
      {
        name: "Force Dome (psychic level 1)",
        description: "In your Movement phase, if this unit is not battle-shocked, you can make a psychic roll for this unit by rolling one D6. If you do:\n• On a 1, this unit is battle-shocked.\n• This unit has 4+ InSv until the start of your next turn.",
      },
    ],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      {
        id: "smite", name: "Smite", image: "", profiles: [
          { profileName: "Witchfire", range: '24"', attacks: "D6", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["PSYCHIC"] },
          { profileName: "Focused witchfire", range: '24"', attacks: "D3+3", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS", "PSYCHIC", "HAZARDOUS"] },
        ],
      },
      { id: "force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["PSYCHIC"] }] },
    ],
    wargear: [],
  },

  {
    id: "librarian-in-phobos-armour",
    name: "Librarian In Phobos Armour",
    faction: "space-marines",
    image: "",
    points: 75,
    coreAbilities: ["DEEP STRIKE", "INFILTRATORS", "LEADER", "SCOUTS 6\"", "STEALTH"],
    canAttachTo: ["eliminator-squad", "incursor-squad", "infiltrator-squad", "reiver-squad", "scout-squad"],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      {
        id: "smite", name: "Smite", image: "", profiles: [
          { profileName: "Witchfire", range: '24"', attacks: "D6", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["PSYCHIC"] },
          { profileName: "Focused witchfire", range: '24"', attacks: "D3+3", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS", "PSYCHIC", "HAZARDOUS"] },
        ],
      },
      { id: "force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["PSYCHIC"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Librarian (psyker level 1)",
        description: "This model has the psychic abilities listed in the Psychic Abilities section.",
      },
      {
        name: "Psychic Hood (Psychic)",
        description: "This unit has Feel No Pain 4+ against psychic attacks.",
      },
      {
        name: "Shrouding (psychic level 1)",
        description: "When an enemy unit targets this unit, if this unit is not battle-shocked, you can make a psychic roll for this unit by rolling one D6. If you do:\n• On a 1, this unit is battle-shocked.\n• Attacks that target this unit have -1 to hit rolls until the end of the phase.",
      },
      {
        name: "Soul Sight (psychic level 1)",
        description: "In your Shooting phase, if this unit is not battle-shocked, you can make a psychic roll for this unit by rolling one D6. If you do:\n• On a 1, this unit is battle-shocked.\n• Select one visible enemy unit. Ranged attacks that target that enemy unit have [IGNORES COVER].",
      },
    ],
  },

  {
    id: "librarian-in-terminator-armour",
    name: "Librarian In Terminator Armour",
    faction: "space-marines",
    image: "",
    points: 80,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["terminator-assault-squad", "terminator-squad"],
    defaultWargear: [
      {
        id: "smite", name: "Smite", image: "",
        profiles: [
          { profileName: "Witchfire", range: '24"', attacks: "D6", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["PSYCHIC"] },
          { profileName: "Focused witchfire", range: '24"', attacks: "D3+3", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS", "PSYCHIC", "HAZARDOUS"] },
        ],
      },
      { id: "storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["PSYCHIC"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Librarian (psyker level 1)",
        description: "This model has the psychic abilities listed in the Psychic Abilities section.",
      },
      {
        name: "Psychic Hood (Psychic)",
        description: "This unit has Feel No Pain 4+ against psychic attacks.",
      },
      {
        name: "Might of Heroes (psychic level 1)",
        description: "In the Fight phase, if this unit is not battle-shocked, you can make a psychic roll for this unit by rolling one D6. If you do:\n• On a 1, this unit is battle-shocked.\n• This unit's melee attacks have +2 S.",
      },
      {
        name: "Thunderous Force (psychic level 1)",
        description: "In your Shooting phase, if this unit is not battle-shocked, you can make a psychic roll for this unit by rolling one D6. If you do:\n• On a 1, this unit is battle-shocked.\n• This unit's ranged attacks have +6\" R.",
      },
    ],
  },

  {
    id: "lieutenant",
    name: "Lieutenant",
    faction: "space-marines",
    image: "/Warhammerimages/SpaceMarine/lieutenant.png",
    points: 50,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["SUPPORT"],
    canAttachTo: ["assault-intercessor-squad", "bladeguard-veteran-squad", "company-heroes", "desolation-squad", "hellblaster-squad", "infernus-squad", "intercessor-squad", "sternguard-veteran-squad"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["ancient", "ancient-in-terminator-armour", "bladeguard-ancient", "apothecary", "apothecary-biologis", "lieutenant", "lieutenant-in-phobos-armour", "lieutenant-in-reiver-armour"],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "master-crafted-bolter", name: "Master-crafted bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "2" }] },
      { id: "ceramite-fists", name: "Ceramite fists", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "5", ap: "0", damage: "1" }] },
    ],
    // The neo-volkite choices bring a master-crafted power weapon (added
    // automatically, not picked on its own). The storm shield needs the
    // neo-volkite pistol, so it's offered as its own neo-volkite choice.
    wargear: [
      { id: "neo-volkite-pistol", name: "Neo-volkite pistol and Master-crafted power weapon", image: "", replacesDefaultWargear: ["master-crafted-bolter", "bolt-pistol"], linkedWargear: ["neo-volkite-power-weapon"], profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "0", damage: "2", keywords: ["PISTOL", "DEVASTATING WOUNDS"] }] },
      { id: "neo-volkite-pistol-storm-shield", name: "Neo-volkite pistol, Master-crafted power weapon and Storm Shield", image: "", replacesDefaultWargear: ["master-crafted-bolter", "bolt-pistol"], linkedWargear: ["neo-volkite-power-weapon"], note: "Storm Shield: this model has a 4+ InSv.", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "0", damage: "2", keywords: ["PISTOL", "DEVASTATING WOUNDS"] }] },
      { id: "neo-volkite-power-weapon", name: "Master-crafted power weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
      { id: "heavy-bolt-pistol", name: "Heavy bolt pistol", image: "", replacesDefaultWargear: ["bolt-pistol"], profiles: [{ range: '18"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "bolter-power-weapon", name: "Master-crafted power weapon", image: "", replacesDefaultWargear: ["master-crafted-bolter"], profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", replacesDefaultWargear: ["master-crafted-bolter"], profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "bolter-power-fist", name: "Power fist", image: "", replacesDefaultWargear: ["master-crafted-bolter"], profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "8", ap: "-2", damage: "2" }] },
      { id: "master-crafted-power-weapon", name: "Master-crafted power weapon", image: "", replacesDefaultWargear: ["ceramite-fists"], profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
      { id: "power-fist", name: "Power fist", image: "", replacesDefaultWargear: ["ceramite-fists"], profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "8", ap: "-2", damage: "2" }] },
    ],
    wargearGroups: [
      // Everything that replaces the bolt pistol
      ["neo-volkite-pistol", "neo-volkite-pistol-storm-shield", "heavy-bolt-pistol"],
      // Everything that replaces the master-crafted bolter
      ["neo-volkite-pistol", "neo-volkite-pistol-storm-shield", "bolter-power-weapon", "plasma-pistol", "bolter-power-fist"],
      // Ceramite fists
      ["master-crafted-power-weapon", "power-fist"],
    ],
    wargearSections: [
      { label: "Replace master-crafted bolter and bolt pistol", ids: ["neo-volkite-pistol", "neo-volkite-pistol-storm-shield"] },
      { label: "Replace bolt pistol", ids: ["heavy-bolt-pistol"] },
      { label: "Replace master-crafted bolter", ids: ["bolter-power-weapon", "plasma-pistol", "bolter-power-fist"] },
      { label: "Replace ceramite fists", ids: ["master-crafted-power-weapon", "power-fist"] },
    ],
    abilities: [
      {
        name: "Demi-company Commander (Once per turn, per unit)",
        description: "When a friendly CAPTAIN unit uses its Strategic Acumen ability, you can use this ability. If you do, the selected combat doctrine is active for this unit until the start of your next Command phase.",
      },
      {
        name: "Tactical Precision",
        description: "This unit's attacks have [LETHAL HITS: non-MONSTER/VEHICLE].",
      },
    ],
  },

  {
    id: "lieutenant-in-phobos-armour",
    name: "Lieutenant In Phobos Armour",
    faction: "space-marines",
    image: "",
    points: 40,
    stats: { movement: '8"', toughness: "4", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE", "INFILTRATORS", "SCOUTS 6\"", "SUPPORT"],
    canAttachTo: ["eliminator-squad", "incursor-squad", "infiltrator-squad", "reiver-squad"],
    defaultWargear: [
      { id: "special-issue-bolt-pistol", name: "Special-issue bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "-2", damage: "2", keywords: ["PRECISION", "PISTOL"] }] },
      { id: "monomolecular-combat-blades", name: "Monomolecular combat blades", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["SUSTAINED HITS 1", "PRECISION"] }] },
    ],
    wargear: [
      { id: "master-crafted-bolt-carbine", name: "Master-crafted bolt carbine", image: "", replacesDefaultWargear: ["special-issue-bolt-pistol"], profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "4", ap: "0", damage: "2" }] },
    ],
    wargearSections: [
      { label: "Replace special-issue bolt pistol", ids: ["master-crafted-bolt-carbine"] },
    ],
    abilities: [
      {
        name: "Demi-company Commander (Once per turn, per unit)",
        description: "When a friendly CAPTAIN unit uses its Strategic Acumen ability, you can use this ability. If you do, the selected combat doctrine is active for this unit until the start of your next Command phase.",
      },
      {
        name: "Tactical Precision",
        description: "This unit's attacks have [LETHAL HITS: non-MONSTER/VEHICLE].",
      },
    ],
  },

  {
    id: "lieutenant-in-reiver-armour",
    name: "Lieutenant In Reiver Armour",
    faction: "space-marines",
    image: "",
    points: 55,
    canAttachTo: ["reiver-squad"],
    defaultWargear: [
      { id: "master-crafted-special-issue-bolt-pistol", name: "Master-crafted special issue bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "4", ap: "-1", damage: "2", keywords: ["PISTOL", "PRECISION"] }] },
      { id: "combat-knife", name: "Combat knife", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "4", ap: "-1", damage: "1", keywords: ["PRECISION"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Tactical Precision",
        description: "While this model is leading a unit, weapons equipped by models in that unit have the [LETHAL HITS] ability.",
      },
      {
        name: "Deadly Terror",
        description: "While this model is leading a unit, increase the range of that unit's Terror Troops ability by 3\".",
      },
    ],
  },

  {
    id: "lieutenant-with-combi-weapon",
    name: "Lieutenant With Combi-weapon",
    faction: "space-marines",
    image: "",
    points: 85,
    stats: { movement: '8"', toughness: "4", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["FEEL NO PAIN 5+", "INFILTRATORS", "LONE OPERATIVE", "STEALTH"],
    canAttachTo: [],
    defaultWargear: [
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [
        { profileName: "Bolter", range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "2", keywords: ["RAPID FIRE 1", "ASSAULT"] },
        { profileName: "Flamer", range: '12"', attacks: "3", skill: "-", strength: "5", ap: "-1", damage: "1", keywords: ["TORRENT", "ASSAULT", "BLAST 1"] },
      ] },
      { id: "paired-combat-blades", name: "Paired combat blades", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["SUSTAINED HITS 1"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Priority Target Identified (Once per battle, per unit)",
        description: "In your Command phase, you can use this ability. If you do, select one visible terrain feature. That terrain feature is identified until the end of the turn.\n\nWhile an enemy unit is within an identified terrain feature, that enemy unit has +3\" detection range.",
      },
      {
        name: "Evade and Survive (Once per phase, per unit)",
        description: "In your opponent's Movement phase, when an enemy unit ends a move within 8\" of this unit, if this unit is unengaged, this unit can make a normal move of up to D3+3\".",
      },
    ],
  },

  {
    id: "techmarine",
    name: "Techmarine",
    faction: "space-marines",
    image: "",
    points: 55,
    stats: { movement: '6"', toughness: "5", save: "2+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["assault-intercessor-squad", "desolation-squad", "intercessor-squad"],
    defaultWargear: [
      { id: "forge-bolter", name: "Forge bolter", image: "", profiles: [{ range: '24"', attacks: "3", skill: "2+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] }] },
      { id: "grav-pistol", name: "Grav-pistol", image: "", profiles: [{ range: '12"', attacks: "2", skill: "2+", strength: "2", ap: "-1", damage: "3", keywords: ["ANTI-VEHICLE 2+", "PISTOL"] }] },
      { id: "omnissian-power-axe", name: "Omnissian power axe and servo-arm", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "6", ap: "-2", damage: "2" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Techmarine",
        description: "While this model is within 3\" of a friendly ADEPTUS ASTARTES VEHICLE unit, this model has Lone Operative.",
      },
      {
        name: "Blessings of the Omnissiah",
        description: "In your Movement phase, at the start or end of this unit's move, you can select one friendly ADEPTUS ASTARTES VEHICLE model within 3\" of this model:\n• That VEHICLE model heals D3 wounds.\n• That VEHICLE model's attacks can ignore modifiers to hit rolls and wound rolls until the start of your next Movement phase.",
      },
    ],
  },

  {
    id: "suboden-khan",
    name: "Suboden Khan",
    faction: "space-marines",
    image: "",
    points: 115,
    stats: { movement: '12"', toughness: "6", save: "3+", wounds: "8", leadership: "6+", objectiveControl: "2", invulnerableSave: "4+" },
    canAttachTo: ["outrider-squad"],
    defaultWargear: [
      { id: "suboden-heavy-bolt-pistol", name: "Heavy bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "onslaught-gatling-cannon", name: "Onslaught gatling cannon", image: "", profiles: [{ range: '24"', attacks: "8", skill: "2+", strength: "5", ap: "0", damage: "1", keywords: ["DEVASTATING WOUNDS"] }] },
      { id: "stormtooth-lance", name: "Stormtooth", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "7", ap: "-3", damage: "2", keywords: ["ANTI-MONSTER 4+", "ANTI-VEHICLE 4+", "LANCE"] }] },
      { id: "suboden-power-sword", name: "Power sword", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "2+", strength: "5", ap: "-2", damage: "1", keywords: ["SUSTAINED HITS 1: non-MONSTER/VEHICLE", "EXTRA ATTACKS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Spear of Chogoris",
        description: "This model's unit is eligible to shoot and declare a charge in a turn in which it Advanced or Fell Back. If that unit is already eligible to shoot and declare a charge in a turn in which it Advanced, add 1 to Advance and Charge rolls made for that unit instead.",
      },
      {
        name: "Skilled Riders",
        description: "Each time a model in this model's unit makes a Normal, Advance, Fall Back or Charge move, it can move horizontally through terrain features.",
      },
    ],
  },

  {
    id: "roboute-guilliman",
    name: "Roboute Guilliman",
    faction: "space-marines",
    image: "",
    points: 415,
    stats: { movement: '8"', toughness: "10", save: "2+", wounds: "16", leadership: "5+", objectiveControl: "4", invulnerableSave: "4+" },
    coreAbilities: ["FEEL NO PAIN 5+"],
    canAttachTo: [],
    defaultWargear: [
      {
        id: "hand-of-dominion-ranged",
        name: "Hand of Dominion",
        image: "",
        profiles: [{ profileName: "Ranged", range: '36"', attacks: "4", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["RAPID FIRE 2", "SUSTAINED HITS 1"] }],
      },
      {
        id: "emperors-sword",
        name: "Emperor's Sword",
        image: "",
        profiles: [{ range: "Melee", attacks: "10", skill: "2+", strength: "10", ap: "-3", damage: "2", keywords: ["DEVASTATING WOUNDS", "CLEAVE 2"] }],
      },
      {
        id: "hand-of-dominion-melee",
        name: "Hand of Dominion",
        image: "",
        profiles: [{ profileName: "Melee", range: "Melee", attacks: "7", skill: "2+", strength: "14", ap: "-4", damage: "4", keywords: ["LETHAL HITS"] }],
      },
    ],
    wargear: [],
    abilities: [
      {
        name: "Supreme Commander",
        description: "If this model is in your army, it must be your WARLORD.",
      },
      {
        name: "Primarch of the XIII (Aura)",
        description: "While a friendly ADEPTUS ASTARTES unit is within 6\" of this unit, that unit's attacks can re-roll hit rolls of 1 and re-roll wound rolls of 1.",
      },
      {
        name: "Author of the Codex",
        description: "In your Movement phase, you can select one visible friendly ADEPTUS ASTARTES unit within 12\" of this model, and select one combat doctrine. That combat doctrine is active for that unit in addition to any other combat doctrines that are active for that unit until the start of your next Command phase.",
      },
      {
        name: "Leader of Astartes",
        description: "While this unit is within 3\" of a friendly ADEPTUS ASTARTES INFANTRY unit, this unit has Lone Operative.",
      },
    ],
  },

  {
    id: "lion-el-jonson",
    name: "Lion El'Jonson",
    faction: "space-marines",
    image: "",
    points: 315,
    stats: { movement: '8"', toughness: "10", save: "2+", wounds: "16", leadership: "5+", objectiveControl: "4", invulnerableSave: "3+" },
    coreAbilities: ["DEEP STRIKE", "FIGHTS FIRST"],
    canAttachTo: [],
    defaultWargear: [
      {
        id: "arma-luminis",
        name: "Arma Luminis",
        image: "",
        profiles: [
          { profileName: "Bolt", range: '18"', attacks: "4", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["PISTOL"] },
          { profileName: "Plasma", range: '18"', attacks: "2", skill: "2+", strength: "10", ap: "-3", damage: "3", keywords: ["PISTOL"] },
        ],
      },
      {
        id: "fealty",
        name: "Fealty",
        image: "",
        profiles: [
          { profileName: "Strike", range: "Melee", attacks: "8", skill: "2+", strength: "12", ap: "-4", damage: "4", keywords: ["LETHAL HITS"] },
          { profileName: "Sweep", range: "Melee", attacks: "12", skill: "2+", strength: "6", ap: "-3", damage: "2", keywords: ["SUSTAINED HITS 1", "CLEAVE 2"] },
        ],
      },
    ],
    wargear: [],
    abilities: [
      {
        name: "Supreme Commander",
        description: "If this model is in your army, it must be your WARLORD.",
      },
      {
        name: "Dark Angels Bodyguard",
        description: "While this unit is within 3\" of a friendly DARK ANGELS INFANTRY unit, this unit has Lone Operative.",
      },
      {
        name: "The Emperor's Shield",
        description: "Attacks that target this unit with a S greater than this unit's T have -1 to wound rolls.",
      },
      {
        name: "The Watchers",
        description: "This unit has Feel No Pain 4+ against psychic attacks and mortal wounds.",
      },
      {
        name: "Master Strategist",
        description: "In your Command phase, you can use this ability. If you do, select one combat doctrine to be active for this unit until the start of your next Command phase, in addition to any other combat doctrine.",
      },
      {
        name: "Primarch of the First Legion",
        description:
          "At the start of your Command phase, you can select up to two of these abilities. Until the start of your next Command phase, this model has those abilities.\n\n" +
          "• Mist-wreathed Shadow Realms: In your Command phase, if this unit is unengaged, you can use this ability. If you do, place this unit in Strategic Reserves. This unit can make an ingress move in your next Movement phase (including in your first turn).\n\n" +
          "• Martial Exemplar (Aura): While a friendly DARK ANGELS unit is within 6\" of this unit, that unit's melee attacks can re-roll hit rolls of 1 and re-roll wound rolls of 1.\n\n" +
          "• No Hiding from the Watchers (Aura): While a friendly DARK ANGELS unit is within 6\" of this unit, that unit has Feel No Pain 5+ against psychic attacks and mortal wounds.",
      },
    ],
  },

  {
    id: "caanok-var",
    name: "Caanok Var",
    faction: "space-marines",
    image: "",
    points: 100,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "6", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    canAttachTo: ["terminator-assault-squad", "terminator-squad"],
    defaultWargear: [
      { id: "caanok-storm-bolter", name: "Storm bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "axiom", name: "Axiom", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["CLEAVE 1"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Cold and Calculating",
        description:
          "In your Shooting phase or the Fight phase, when this unit is selected to attack, you can select one of the following for this unit's attacks to have:\n\n" +
          "• [LETHAL HITS: MONSTER/VEHICLE].\n" +
          "• Or: [SUSTAINED HITS 1: non-MONSTER/VEHICLE].\n" +
          "• Or: If the tactical doctrine is active for this unit, [LETHAL HITS: MONSTER/VEHICLE] and [SUSTAINED HITS 1: non-MONSTER/VEHICLE].",
      },
      {
        name: "Cerebrex Logic Engine",
        description: "In the Declare Battle Formations step, you can select one friendly ADEPTUS ASTARTES INFANTRY unit. That unit has Scouts 6\".",
      },
    ],
  },

  {
    id: "korsarro-khan",
    name: "Kor'sarro Khan",
    faction: "space-marines",
    image: "",
    imageCredit: "Oscar",
    points: 60,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    allowsSecondCharacter: true,
    secondCharacterOptions: ["bladeguard-ancient", "lieutenant"],
    canAttachTo: ["assault-intercessor-squad", "bladeguard-veteran-squad", "company-heroes", "intercessor-squad", "sternguard-veteran-squad", "tactical-squad"],
    defaultWargear: [
      { id: "korsarro-anzuq", name: "Anzuq", image: "", profiles: [{ range: '18"', attacks: "2", skill: "3+", strength: "4", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 4+", "DEVASTATING WOUNDS: INFANTRY", "PISTOL"] }] },
      { id: "korsarro-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "moonfang", name: "Moonfang", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-3", damage: "2", keywords: ["ANTI-CHARACTER 5+", "PRECISION", "DEVASTATING WOUNDS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Inspiring Commander",
        description: "If you include this model in your army, until the end of the battle, non-CHARACTER models in OUTRIDER SQUAD units from your army have an Objective Control characteristic of 3 while they are not Battle-shocked.",
      },
      {
        name: "For the Khan!",
        description: "While this model is leading a unit, ranged weapons equipped by models in that unit have the [ASSAULT] ability and melee weapons equipped by models in that unit have the [LANCE] ability.",
      },
      {
        name: "Trophy Taker",
        description: "Each time this model destroys an enemy CHARACTER model, you gain 1CP.",
      },
    ],
  },

];
