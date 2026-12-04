import type { Character } from "../../../src/types/warhammer";

export const chaosSpaceMarinesCharacters: Character[] = [

  {
    id: "abaddon-the-despoiler",
    name: "Abaddon The Despoiler",
    faction: "chaos-space-marine",
    image: "",
    points: 300,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "9", leadership: "5+", objectiveControl: "4", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: [ "chaos-terminator-squad", "chosen" ],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    defaultWargear: [
      { id: "talon-of-horus", name: "Talon of Horus", image: "", profiles: [
        { profileName: "Ranged", range: '24"', attacks: "4", skill: "2+", strength: "5", ap: "-1", damage: "2", keywords: ["SUSTAINED HITS 1"] },
        { profileName: "Melee", range: "Melee", attacks: "14", skill: "2+", strength: "7", ap: "-3", damage: "1", keywords: ["DEVASTATING WOUNDS"] },
      ] },
      { id: "drach-nyen", name: "Drach'nyen", image: "", profiles: [{ range: "Melee", attacks: "8", skill: "2+", strength: "14", ap: "-4", damage: "3", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    abilities: [
      {
        name: "The Warmaster",
        description: "In your Command phase, select one Warmaster ability. Until the start of your next Command phase, this model has that ability.\n• Paragon of Hatred (Aura): While a friendly HERETIC ASTARTES unit (excluding DAMNED units) is within 6\" of this model, each time a model in that unit makes an attack, you can re-roll the Hit roll.\n• Mark of Chaos Ascendant (Aura): While a friendly HERETIC ASTARTES INFANTRY or HERETIC ASTARTES MOUNTED unit (excluding DAMNED units) is within 6\" of this model, models in that unit have a 4+ invulnerable save.\n• Lord of the Traitor Legions (Aura): While a friendly HERETIC ASTARTES unit (excluding DAMNED units) is within 6\" of this model, you can re-roll Leadership and Battle-shock tests taken for that unit.",
      },
      {
        name: "Dark Destiny",
        description: "Each time this model's unit makes a Dark Pact and does not fail the resulting Leadership roll, if the result of that roll was 7+, you gain 1CP.",
      },
      {
        name: "Supreme Commander",
        description: "If this model is in your army, it must be your Warlord.",
      },
    ],

    wargear: [],
  },

  {
    id: "chaos-lord",
    name: "Chaos Lord",
    faction: "chaos-space-marine",
    image: "",
    points: 95,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    defaultSelectedWargear: ["chaos-lord-daemon-hammer", "chaos-lord-plasma-pistol"],
    canAttachTo: ["chosen", "legionaries", "nemesis-claw", "red-corsairs-raiders"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    abilities: [
      {
        name: "Lord of Chaos",
        description: "Once per battle round, one unit from your army with this ability can use it when its unit is targeted with a Stratagem. If it does, reduce the CP cost of that use of that Stratagem by 1CP.",
      },
      {
        name: "Chance for Glory",
        description: "Once per battle, at the start of the Fight phase, this model can use this ability. If it does, until the end of the phase, improve the Strength, Attacks, Armour Penetration and Damage characteristics of melee weapons equipped by this model by 1.",
      },
    ],
    wargear: [
      { id: "chaos-lord-plasma-pistol", name: "Plasma pistol", image: "", profiles: [
        { profileName: "standard", range: '12"', attacks: "1", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
        { profileName: "supercharge", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
      ]},
      { id: "chaos-lord-accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-2", damage: "1" }] },
      { id: "chaos-lord-astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "2+", strength: "5", ap: "-1", damage: "1" }] },
      { id: "chaos-lord-daemon-hammer", name: "Daemon hammer", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "8", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS"] }] },
      { id: "chaos-lord-power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-2", damage: "2" }] },
    ],
    wargearGroups: [
      ["chaos-lord-daemon-hammer", "chaos-lord-accursed-weapon", "chaos-lord-astartes-chainsword"],
      ["chaos-lord-plasma-pistol", "chaos-lord-power-fist"],
    ],
  },

  {
    id: "chaos-lord-in-terminator-armour",
    name: "Chaos Lord In Terminator Armour",
    faction: "chaos-space-marine",
    image: "",
    points: 90,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "6", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["chaos-terminator-squad"],
    abilities: [
      {
        name: "Lord of Chaos",
        description: "Once per battle round, one unit from your army with this ability can use it when its unit is targeted with a Stratagem. If it does, reduce the CP cost of that use of that Stratagem by 1CP.",
      },
      {
        name: "Formidably Resilient",
        description: "Each time an attack is allocated to this model, halve the Damage characteristic of that attack.",
      },
    ],
    defaultWargear: [
      { id: "clta-combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "clta-exalted-weapon", name: "Exalted weapon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-2", damage: "2" }] },
    ],
    wargear: [
      { id: "clta-combi-weapon", name: "Combi-weapon", image: "", replacesDefaultWargear: ["clta-combi-bolter"], profiles: [{ range: '24"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 4+", "DEVASTATING WOUNDS", "RAPID FIRE 1"] }] },
      { id: "clta-chainfist", name: "Chainfist", image: "", replacesDefaultWargear: ["clta-exalted-weapon"], profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "8", ap: "-2", damage: "2", keywords: ["ANTI-VEHICLE 3+"] }] },
      { id: "clta-power-fist", name: "Power fist", image: "", replacesDefaultWargear: ["clta-exalted-weapon"], profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-2", damage: "2" }] },
      { id: "clta-paired-accursed-weapons", name: "Paired accursed weapons", image: "", replacesDefaultWargear: ["clta-combi-bolter", "clta-exalted-weapon"], profiles: [{ range: "Melee", attacks: "7", skill: "2+", strength: "5", ap: "-2", damage: "1", keywords: ["TWIN-LINKED"] }] },
    ],
    // Paired accursed weapons replace both the combi-bolter and the exalted weapon.
    wargearGroups: [
      ["clta-combi-weapon", "clta-paired-accursed-weapons"],
      ["clta-chainfist", "clta-power-fist", "clta-paired-accursed-weapons"],
    ],
    wargearSections: [
      { label: "Replace combi-bolter", ids: ["clta-combi-weapon"] },
      { label: "Replace exalted weapon", ids: ["clta-chainfist", "clta-power-fist"] },
      { label: "Replace combi-bolter and exalted weapon", ids: ["clta-paired-accursed-weapons"] },
    ],
  },

  {
    id: "chaos-lord-on-bike",
    name: "Chaos Lord On Bike",
    faction: "chaos-space-marine",
    image: "",
    points: 95,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "paired-accursed-weapons", name: "Paired accursed weapons", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "chaos-lord-on-disc-of-tzeentch",
    name: "Chaos Lord On Disc Of Tzeentch",
    faction: "chaos-space-marine",
    image: "",
    points: 100,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "paired-accursed-weapons", name: "Paired accursed weapons", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "chaos-lord-on-juggernaut",
    name: "Chaos Lord On Juggernaut",
    faction: "chaos-space-marine",
    image: "",
    points: 115,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "bladed-horn", name: "Bladed horn", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "7", ap: "-1", damage: "2" }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "paired-accursed-weapons", name: "Paired accursed weapons", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "chaos-lord-on-palanquin-of-nurgle",
    name: "Chaos Lord On Palanquin Of Nurgle",
    faction: "chaos-space-marine",
    image: "",
    points: 90,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "nurgling-s-claws-and-teeth", name: "Nurgling's claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "5+", strength: "2", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "paired-accursed-weapons", name: "Paired accursed weapons", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "chaos-lord-on-steed-of-slaanesh",
    name: "Chaos Lord On Steed Of Slaanesh",
    faction: "chaos-space-marine",
    image: "",
    points: 100,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "lashing-tongue", name: "Lashing tongue", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "paired-accursed-weapons", name: "Paired accursed weapons", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "chaos-lord-with-jump-pack",
    name: "Chaos Lord With Jump Pack",
    faction: "chaos-space-marine",
    image: "",
    points: 85,
    stats: { movement: '12"', toughness: "5", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["raptors"],
    abilities: [
      {
        name: "Lord of Chaos",
        description: "Once per battle round, one unit from your army with this ability can use it when its unit is targeted with a Stratagem. If it does, reduce the CP cost of that use of that Stratagem by 1CP.",
      },
      {
        name: "Cruel Hunter",
        description: "While this model is leading a unit, each time that unit Piles In or Consolidates, each model in that unit can move up to 6\" instead of up to 3\".",
      },
    ],
    defaultWargear: [
      { id: "cljp-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "cljp-accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-2", damage: "1" }] },
    ],
    wargear: [
      { id: "cljp-plasma-pistol", name: "Plasma pistol", image: "", replacesDefaultWargear: ["cljp-bolt-pistol"], profiles: [
        { profileName: "standard", range: '12"', attacks: "1", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
        { profileName: "supercharge", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
      ] },
      { id: "cljp-power-fist", name: "Power fist", image: "", replacesDefaultWargear: ["cljp-accursed-weapon"], profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-2", damage: "2" }] },
      { id: "cljp-twin-lightning-claws", name: "Twin lightning claws", image: "", replacesDefaultWargear: ["cljp-bolt-pistol", "cljp-accursed-weapon"], profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-2", damage: "1", keywords: ["TWIN-LINKED"] }] },
    ],
    // Twin lightning claws replace both the bolt pistol and the accursed weapon.
    wargearGroups: [
      ["cljp-plasma-pistol", "cljp-twin-lightning-claws"],
      ["cljp-power-fist", "cljp-twin-lightning-claws"],
    ],
    wargearSections: [
      { label: "Replace bolt pistol", ids: ["cljp-plasma-pistol"] },
      { label: "Replace accursed weapon", ids: ["cljp-power-fist"] },
      { label: "Replace bolt pistol and accursed weapon", ids: ["cljp-twin-lightning-claws"] },
    ],
  },

  {
    id: "cultist-firebrand",
    name: "Cultist Firebrand",
    faction: "chaos-space-marine",
    image: "",
    points: 45,
    laterUnitsPoints: { fromUnit: 3, points: 50 },
    stats: { movement: '6"', toughness: "4", save: "4+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["accursed-cultists", "cultist-mob"],
    abilities: [
      {
        name: "Fiery Faith",
        description: "While this model is leading a unit, you can re-roll Leadership tests taken for that unit.",
      },
      {
        name: "Cursed Flames",
        description: "In your Shooting phase, after this model has shot, select one enemy INFANTRY unit hit by one or more of those attacks. That unit must take a Battle-shock test.",
      },
    ],
    defaultWargear: [
      { id: "firebrand-balefire-pike", name: "Balefire pike", image: "", profiles: [{ range: '12"', attacks: "D6+3", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "firebrand-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [],
  },

  {
    id: "cypher",
    name: "Cypher",
    faction: "chaos-space-marine",
    image: "",
    points: 95,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LONE OPERATIVE"],
    canAttachTo: [],
    defaultWargear: [
      { id: "cypher-s-bolt-pistol", name: "Cypher's bolt pistol", image: "", profiles: [
        { profileName: "Ranged", range: '12"', attacks: "6", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["ASSAULT", "PISTOL", "SUSTAINED HITS 1"] },
        { profileName: "Melee", range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["SUSTAINED HITS 1"] },
      ] },
      { id: "cypher-s-plasma-pistol", name: "Cypher's plasma pistol", image: "", profiles: [
        { profileName: "Ranged", range: '12"', attacks: "3", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["ASSAULT", "PISTOL", "SUSTAINED HITS 1"] },
        { profileName: "Melee", range: "Melee", attacks: "3", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["EXTRA ATTACKS"] },
      ] },
    ],
    abilities: [
      {
        name: "Agent of Discord",
        description: "Once per turn, when your opponent targets a unit from their army within 12\" of this model with a Stratagem, you can use this ability. If you do, increase the CP cost of that use of that Stratagem by 1CP.",
      },
      {
        name: "Guns Blazing",
        description: "Once per turn, in your opponent's Shooting phase, when an enemy unit makes a ranged attack that targets a friendly HERETIC ASTARTES unit within 3\" of this model, after that enemy unit has shot, this model can shoot as if it were your Shooting phase, but it must target only that enemy unit when doing so, and can only do so if that enemy unit is an eligible target.",
      },
    ],
    wargear: [],
  },

  {
    id: "exalted-champion",
    name: "Exalted Champion",
    faction: "chaos-space-marine",
    image: "",
    points: 70,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "exalted-weapon", name: "Exalted weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
    ],
    wargear: [],
  },

  {
    id: "haarken-worldclaimer",
    name: "Haarken Worldclaimer",
    faction: "chaos-space-marine",
    image: "",
    points: 95,
    stats: { movement: '12"', toughness: "5", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["raptors"],
    defaultWargear: [
      { id: "helspear", name: "Helspear", image: "", profiles: [{ profileName: "shooting", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "3",keywords: ["ASSAULT", "SUSTAINED HITS D3"] }, { profileName: "melee", range: "Melee", attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "3",keywords: ["EXTRA ATTACKS","LANCE","SUSTAINED HITS D3"] }] },
      { id: "herald-s-talon", name: "Herald's Talon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-2", damage: "2", keywords: ["PRECISION"] }] },
    ],
    abilities: [
      {
        name: "Head Taker",
        description: "While this model is leading a unit, each time this model's unit ends a Charge move, select one enemy unit within Engagement Range of this model's unit and roll one D6 for each model in this models unit that is within Engagement Range of that enemy unit: for each 4+, that enemy unit suffers 1 mortal wound."
      },
      {
        name: "Herald of the Apocalypse (Aura)",
        description: "While an enemy unit is within 6\" of this model, in the Battle-shock step of your opponent's Command phase, if that enemy unit is below its Starting Strength, it must take a Battle-shock test. This ability cannot cause a unit to take two Battle-shock tests in the same phase."
      }
    ],
    wargear: [],
  },

  {
    id: "heretic-astartes-daemon-prince",
    name: "Heretic Astartes Daemon Prince",
    faction: "chaos-space-marine",
    image: "",
    points: 155,
    stats: { movement: '8"', toughness: "10", save: "2+", wounds: "10", leadership: "6+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D3"],
    canAttachTo: [],
    abilities: [
      {
        name: "Dark Blessing (Aura)",
        description: "While a friendly HERETIC ASTARTES INFANTRY unit is within 6\" of this model, each time a ranged attack is allocated to a model in that unit, that model has the Benefit of Cover against that attack.",
      },
      {
        name: "Ascended Daemon",
        description: "Each time this model shoots or fights, while resolving those attacks, you can re-roll one Hit roll and you can re-roll one Wound roll.",
      },
      {
        name: "Lord of Chaos",
        description: "While this model is within 3\" of one or more friendly HERETIC ASTARTES INFANTRY units, this model has the Lone Operative ability.",
      },
      {
        name: "Daemonic Allegiance",
        description: "When you select this model to include in your army, you must select one of the keywords below. Until the end of the battle, this model has that keyword and the characteristic modifier stated for that keyword below.\n\nKhorne: Add 2 to the Strength characteristic of this model's hellforged weapons.\nTzeentch: Add 3 to the Attacks characteristic of its infernal cannon.\nNurgle: Add 1 to its Toughness characteristic.\nSlaanesh: Add 2\" to its Move characteristic.",
      },
    ],
    defaultWargear: [
      { id: "dp-infernal-cannon", name: "Infernal cannon", image: "", profiles: [{ range: '24"', attacks: "3", skill: "2+", strength: "5", ap: "-1", damage: "2" }] },
      { id: "dp-hellforged-weapons", name: "► Hellforged weapons", image: "", profiles: [{ profileName: "strike", range: "Melee", attacks: "6", skill: "2+", strength: "8", ap: "-2", damage: "3" }, { profileName: "sweep", range: "Melee", attacks: "14", skill: "2+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [],
  },

  {
    id: "heretic-astartes-daemon-prince-with-wings",
    name: "Heretic Astartes Daemon Prince With Wings",
    faction: "chaos-space-marine",
    image: "",
    points: 170,
    stats: { movement: '12"', toughness: "9", save: "2+", wounds: "10", leadership: "6+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D3", "DEEP STRIKE"],
    canAttachTo: [],
    abilities: [
      {
        name: "Daemonic Destruction",
        description: "Each time this model ends a Charge move, select one enemy unit within Engagement Range of it and roll one D6 for each of this model's remaining wounds: for each 4+, that enemy unit suffers 1 mortal wound (to a maximum of 6 mortal wounds).",
      },
      {
        name: "Flying Horror",
        description: "Each time this model ends a Normal or Advance move, select one enemy unit it moved over during that move. That unit must take a Battle-shock test.",
      },
      {
        name: "Daemonic Allegiance",
        description: "When you select this model to include in your army, you must select one of the keywords below. Until the end of the battle, this model has that keyword and the characteristic modifier stated for that keyword below.\n\nKhorne: Add 2 to the Strength characteristic of this model's hellforged weapons.\nTzeentch: Add 3 to the Attacks characteristic of its infernal cannon.\nNurgle: Add 1 to its Toughness characteristic.\nSlaanesh: Add 2\" to its Move characteristic.",
      },
    ],
    defaultWargear: [
      { id: "dpw-infernal-cannon", name: "Infernal cannon", image: "", profiles: [{ range: '24"', attacks: "3", skill: "2+", strength: "5", ap: "-1", damage: "2" }] },
      { id: "dpw-hellforged-weapons", name: "► Hellforged weapons", image: "", profiles: [{ profileName: "strike", range: "Melee", attacks: "6", skill: "2+", strength: "8", ap: "-2", damage: "3" }, { profileName: "sweep", range: "Melee", attacks: "14", skill: "2+", strength: "6", ap: "0", damage: "1" }] },
    ],
    wargear: [],
  },

  {
    id: "kravek-morne",
    name: "Kravek Morne",
    faction: "chaos-space-marine",
    image: "",
    points: 130,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "6", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["chaos-terminator-squad", "mutilators", "obliterators"],
    defaultWargear: [
      { id: "kravek-baleflamer", name: "Baleflamer", image: "", profiles: [{ range: '12"', attacks: "D6+3", skill: "N/A", strength: "6", ap: "-1", damage: "2", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "kravek-combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "kravek-last-argument", name: "Last Argument and power fist", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "2+", strength: "10", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS"] }] },
      { id: "kravek-servo-harness", name: "Servo-harness", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["EXTRA ATTACKS", "ANTI-VEHICLE 2+"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Headlong Destruction",
        description: "Each time a model in this unit makes an attack that targets the closest eligible enemy unit, improve the Armour Penetration characteristic of that attack by 1.",
      },
      {
        name: "Architect of Ruin",
        description: "At the start of the battle, select one unit in your opponent's army to be this model's hated foe. Each time this model makes an attack that targets its hated foe, you can re-roll the Wound roll. Each time this model's hated foe is destroyed, you can select a new unit from your opponent's army to be its hated foe.",
      },
    ],
  },

  {
    id: "lord-discordant-on-helstalker",
    name: "Lord Discordant On Helstalker",
    faction: "chaos-space-marine",
    image: "/Warhammerimages/ChaosSpaceMarine/Lord Discordant on Helstalker.png",
    points: 155,
    stats: { movement: '14"', toughness: "9", save: "2+", wounds: "10", leadership: "6+", objectiveControl: "4", invulnerableSave: "4+" },
    canAttachTo: [],
    abilities: [
      {
        name: "Corrupt Machine Spirits",
        description: "At the start of your Shooting phase, select one visible enemy VEHICLE unit within 12\" of this model and roll one D6: on a 2-3, that enemy unit suffers D3 mortal wounds; on a 4-5, that enemy unit suffers 3 mortal wounds; on a 6, that enemy unit suffers D3+3 mortal wounds.",
      },
      {
        name: "Spirit Thief",
        description: "At the start of your Shooting phase, select one visible enemy VEHICLE unit. Until the end of the phase, each time a friendly HERETIC ASTARTES model makes an attack that targets that unit, re-roll a Wound roll of 1.",
      },
    ],
    defaultWargear: [
      { id: "ld-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "ld-helstalker-autocannon", name: "Helstalker autocannon", image: "", profiles: [{ range: '48"', attacks: "3", skill: "2+", strength: "9", ap: "-1", damage: "3" }] },
      { id: "ld-bladed-limbs", name: "Bladed limbs", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["EXTRA ATTACKS"] }] },
      { id: "ld-impaler-chainglaive", name: "Impaler chainglaive", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-3", damage: "3", keywords: ["LANCE"] }] },
      { id: "ld-techno-virus-injector", name: "Techno-virus injector", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "3+", strength: "3", ap: "-3", damage: "2", keywords: ["ANTI-VEHICLE 2+", "EXTRA ATTACKS"] }] },
    ],
    wargear: [
      { id: "ld-baleflamer", name: "Baleflamer", image: "", replacesDefaultWargear: ["ld-helstalker-autocannon"], profiles: [{ range: '12"', attacks: "D6+3", skill: "N/A", strength: "6", ap: "-1", damage: "2", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "ld-magma-cutter", name: "Magma cutter", image: "", replacesDefaultWargear: ["ld-techno-virus-injector"], profiles: [{ range: '6"', attacks: "2", skill: "3+", strength: "9", ap: "-4", damage: "D6", keywords: ["MELTA 2"] }] },
    ],
    wargearSections: [
      { label: "Replace Helstalker autocannon", ids: ["ld-baleflamer"] },
      { label: "Replace techno-virus injector", ids: ["ld-magma-cutter"] },
    ],
  },

  {
    id: "lucius-the-eternal",
    name: "Lucius The Eternal",
    faction: "chaos-space-marine",
    image: "",
    points: 95,
    canAttachTo: [],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    defaultWargear: [
      { id: "doom-siren", name: "Doom siren", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "6", ap: "-2", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "duellist-s-sword-and-lash-of-torment", name: "Duellist's sword and Lash of Torment", image: "", profiles: [{ profileName: "sword", range: "Melee", attacks: "5", skill: "2+", strength: "5", ap: "-3", damage: "2" }, { profileName: "lash", range: "Melee", attacks: "5", skill: "2+", strength: "4", ap: "-1", damage: "1", keywords: ["SUSTAINED HITS 1"] }] },
    ],
    wargear: [],
  },

  {
    id: "master-of-executions",
    name: "Master Of Executions",
    faction: "chaos-space-marine",
    image: "",
    points: 75,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    // SUPPORT: joins a unit alongside a Leader, so it's offered as a second character instead.
    coreAbilities: ["SUPPORT"],
    canAttachTo: ["chosen", "legionaries", "nemesis-claw", "red-corsairs-raiders"],
    defaultWargear: [
      { id: "moe-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "axe-of-dismemberment", name: "Axe of dismemberment", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "7", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS", "PRECISION"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Warp-sighted Butcher",
        description: "While this model is leading a unit, each time a model in that unit makes a melee attack that targets a unit that is below its Starting Strength, you can re-roll the Hit roll. If that unit is Below Half-strength, you can re-roll the Wound roll as well.",
      },
      {
        name: "Trophy Taker",
        description: "Each time this model destroys an enemy CHARACTER model, you gain 1CP.",
      },
    ],
  },

  {
    id: "master-of-possession",
    name: "Master Of Possession",
    faction: "chaos-space-marine",
    image: "/Warhammerimages/ChaosSpaceMarine/Master of Possession.png",
    points: 65,
    stats: { movement: '8"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1", invulnerableSave: "5+" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["chosen", "legionaries", "nemesis-claw", "possessed", "red-corsairs-raiders"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    abilities: [
      {
        name: "Daemonkin (Psychic)",
        description: "While this model is leading a unit, add 1 to Advance and Charge rolls made for that unit.",
      },
      {
        name: "Sacrificial Dagger",
        description: "Once per phase, when this model is selected to shoot or fight, it can use this ability. If it does, this model's unit suffers 1 mortal wound and, until the end of the phase, each time this model makes a Psychic Attack, add 1 to the Hit roll and add 1 to the Wound roll.",
      },
    ],
    defaultWargear: [
      { id: "mop-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "mop-rite-of-possession", name: "► Rite of Possession", image: "", profiles: [{ profileName: "witchfire", range: '18"', attacks: "2", skill: "3+", strength: "4", ap: "-3", damage: "2", keywords: ["ANTI-PSYKER 2+", "PISTOL", "PRECISION", "PSYCHIC"] }, { profileName: "focused witchfire", range: '18"', attacks: "2", skill: "3+", strength: "6", ap: "-3", damage: "3", keywords: ["ANTI-PSYKER 2+", "HAZARDOUS", "PISTOL", "PRECISION", "PSYCHIC"] }] },
      { id: "mop-staff-of-possession", name: "Staff of possession", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["ANTI-PSYKER 2+", "PSYCHIC"] }] },
    ],
    wargear: [],
  },

  {
    id: "red-corsairs-reave-captain",
    name: "Red Corsairs Reave-Captain",
    faction: "chaos-space-marine",
    image: "",
    points: 65,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["INFILTRATORS", "LEADER"],
    canAttachTo: ["chosen", "legionaries", "nemesis-claw", "red-corsairs-raiders"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    abilities: [
      {
        name: "Brutal Raider",
        description: "Each time this model's unit ends a Charge move, until the end of the turn, add 1 to the Strength characteristic of melee weapons equipped by this model and improve the Armour Penetration characteristics of those weapons by 1.",
      },
      {
        name: "Raider's Due",
        description: "When this unit declares a charge, if an enemy unit within range of an objective is within 12\" of this unit, you can use this ability. If you do:\n• This unit can re-roll that charge roll.\n• This unit must end that charge move engaged with one or more of those enemy units.",
      },
    ],
    defaultWargear: [
      { id: "rcrc-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "rcrc-power-sword", name: "Power sword", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "2+", strength: "5", ap: "-2", damage: "1", keywords: ["SUSTAINED HITS 1"] }] },
    ],
    wargear: [
      { id: "rcrc-power-maul", name: "Power maul", image: "", replacesDefaultWargear: ["rcrc-power-sword"], profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "5", ap: "-2", damage: "2" }] },
      // Added on top of the bolt pistol, not instead of it.
      { id: "rcrc-plasma-pistol", name: "Plasma pistol", image: "", profiles: [
        { profileName: "standard", range: '12"', attacks: "1", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
        { profileName: "supercharge", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
      ] },
    ],
    wargearSections: [
      { label: "Replace power sword", ids: ["rcrc-power-maul"] },
      { label: "Add", ids: ["rcrc-plasma-pistol"] },
    ],
  },

  {
    id: "traitor-enforcer",
    name: "Traitor Enforcer",
    faction: "chaos-space-marine",
    image: "",
    points: 70,
    modelStats: [
      { name: "Traitor Enforcer", stats: { movement: '6"', toughness: "3", save: "5+", wounds: "3", leadership: "6+", objectiveControl: "1", invulnerableSave: "5+" } },
      { name: "Traitor Ogryn", stats: { movement: '6"', toughness: "6", save: "5+", wounds: "4", leadership: "7+", objectiveControl: "1" } },
    ],
    coreAbilities: ["LEADER"],
    canAttachTo: ["traitor-guardsmen-squad"],
    abilities: [
      {
        name: "Brutal Example",
        description: "Once per turn, while this unit is leading a unit and contains a TRAITOR ENFORCER model, you can target that unit with the Fire Overwatch Stratagem for 0CP, and can do so even if you have already targeted a different unit from your army with that Stratagem this turn. Each time you use this ability, one Bodyguard model in that unit is destroyed.",
      },
      {
        name: "Mutated Bodyguard",
        description: "While this unit contains a Traitor Ogryn model, CHARACTER models in this unit have the Feel No Pain 4+ ability.",
      },
    ],
    // Enforcer carries the bolt pistol and power fist; the Ogryn carries the Ogryn weapons.
    defaultWargear: [
      { id: "traitor-enforcer-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "traitor-enforcer-power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "6", ap: "-2", damage: "2" }] },
      { id: "traitor-enforcer-ogryn-weapons", name: "Ogryn weapons", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "7", ap: "-1", damage: "2" }] },
    ],
    wargear: [],
  },

  {
    id: "rogue-psyker",
    name: "Rogue Psyker",
    faction: "chaos-space-marine",
    image: "",
    points: 60,
    canAttachTo: [],
    defaultWargear: [
      { id: "laspistol", name: "Laspistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "psychic-strike-focused-witchfire", name: "Psychic Strike – focused witchfire", image: "", profiles: [{ range: '18"', attacks: "D6", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "psychic-strike-witchfire", name: "Psychic Strike – witchfire", image: "", profiles: [{ range: '18"', attacks: "D3", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "chaos-stave", name: "Chaos stave", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "2" }] },
    ],
    wargear: [],
  },

  {
    id: "sorcerer",
    name: "Sorcerer",
    faction: "chaos-space-marine",
    image: "",
    points: 65,
    stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["chosen", "legionaries", "nemesis-claw", "red-corsairs-raiders"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    abilities: [
      {
        name: "Prescience (Psychic)",
        description: "While this model is leading a unit, each time an attack targets that unit, subtract 1 from the Hit roll.",
      },
      {
        name: "Gift of Chaos (Psychic)",
        description: "Each time this model is selected to shoot or fight, after resolving its attacks, select one enemy unit hit by one or more of those attacks that had the [PSYCHIC] ability. That unit must take a Leadership test: if that test is failed, that unit suffers D3 mortal wounds.",
      },
    ],
    defaultWargear: [
      { id: "sorcerer-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "sorcerer-infernal-gaze", name: "► Infernal Gaze", image: "", profiles: [
        { profileName: "witchfire", range: '24"', attacks: "D6", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] },
        { profileName: "focused witchfire", range: '24"', attacks: "D6", skill: "3+", strength: "6", ap: "-2", damage: "D3", keywords: ["DEVASTATING WOUNDS", "HAZARDOUS", "PSYCHIC"] },
      ] },
      { id: "sorcerer-force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
    ],
    wargear: [],
  },

  {
    id: "sorcerer-in-terminator-armour",
    name: "Sorcerer In Terminator Armour",
    faction: "chaos-space-marine",
    image: "",
    points: 85,
    stats: { movement: '5"', toughness: "6", save: "2+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["chaos-terminator-squad"],
    abilities: [
      {
        name: "Warptime (Psychic)",
        description: "While this model is leading a unit, you can re-roll Advance and Charge rolls made for that unit.",
      },
      {
        name: "Death Hex (Psychic)",
        description: "At the start of your Shooting phase, one PSYKER with this ability can use it. If it does, select one enemy unit within 12\" of and visible to that PSYKER and roll one D6: on a 1, that PSYKER's unit suffers D3 mortal wounds; on a 2+, until the start of your next Movement phase, each time an attack targets that enemy unit, improve the Armour Penetration characteristic of that attack by 1.",
      },
    ],
    defaultWargear: [
      { id: "sta-combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "sta-infernal-gaze", name: "► Infernal Gaze", image: "", profiles: [
        { profileName: "witchfire", range: '24"', attacks: "D6", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] },
        { profileName: "focused witchfire", range: '24"', attacks: "D6", skill: "3+", strength: "6", ap: "-2", damage: "D3", keywords: ["DEVASTATING WOUNDS", "HAZARDOUS", "PSYCHIC"] },
      ] },
      { id: "sta-force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
    ],
    wargear: [
      { id: "sta-combi-weapon", name: "Combi-weapon", image: "", replacesDefaultWargear: ["sta-combi-bolter"], profiles: [{ range: '24"', attacks: "1", skill: "4+", strength: "5", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 4+", "DEVASTATING WOUNDS", "RAPID FIRE 1"] }] },
      { id: "sta-chaos-familiar", name: "Chaos familiar", image: "", note: "Once per battle, when an attack is allocated to the bearer, you can change the Damage characteristic to 0." },
    ],
    wargearSections: [
      { label: "Replace combi-bolter", ids: ["sta-combi-weapon"] },
      { label: "Add", ids: ["sta-chaos-familiar"] },
    ],
  },

  {
    id: "sorcerer-on-bike",
    name: "Sorcerer On Bike",
    faction: "chaos-space-marine",
    image: "",
    points: 75,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "infernal-gaze-focused-witchfire", name: "Infernal Gaze – focused witchfire", image: "", profiles: [{ range: '18"', attacks: "D6", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "infernal-gaze-witchfire", name: "Infernal Gaze – witchfire", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
    ],
    wargear: [
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "sorcerer-on-disc-of-tzeentch",
    name: "Sorcerer On Disc Of Tzeentch",
    faction: "chaos-space-marine",
    image: "",
    points: 80,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "infernal-gaze-focused-witchfire", name: "Infernal Gaze – focused witchfire", image: "", profiles: [{ range: '18"', attacks: "D6", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "infernal-gaze-witchfire", name: "Infernal Gaze – witchfire", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
    ],
    wargear: [
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "sorcerer-on-palanquin-of-nurgle",
    name: "Sorcerer On Palanquin Of Nurgle",
    faction: "chaos-space-marine",
    image: "",
    points: 80,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "infernal-gaze-focused-witchfire", name: "Infernal Gaze – focused witchfire", image: "", profiles: [{ range: '18"', attacks: "D6", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "infernal-gaze-witchfire", name: "Infernal Gaze – witchfire", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "nurgling-s-claws-and-teeth", name: "Nurgling's claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "5+", strength: "2", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "sorcerer-on-steed-of-slaanesh",
    name: "Sorcerer On Steed Of Slaanesh",
    faction: "chaos-space-marine",
    image: "",
    points: 85,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "infernal-gaze-focused-witchfire", name: "Infernal Gaze – focused witchfire", image: "", profiles: [{ range: '18"', attacks: "D6", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "infernal-gaze-witchfire", name: "Infernal Gaze – witchfire", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "lashing-tongue", name: "Lashing tongue", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "4", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "vashtorr-the-arkifane",
    name: "Vashtorr The Arkifane",
    faction: "chaos-space-marine",
    image: "",
    points: 220,
    stats: { movement: '12"', toughness: "10", save: "2+", wounds: "14", leadership: "6+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D3", "DEEP STRIKE"],
    canAttachTo: [],
    abilities: [
      {
        name: "Unholy Mechanisms (Aura)",
        description: "While a friendly DAEMON VEHICLE unit is within 6\" of this model, add 2 to the Strength characteristic of weapons equipped by models in that unit.",
      },
      {
        name: "Reorder Reality",
        description: "Each time an enemy unit within 18\" of this model targets this model, subtract 1 from the Hit roll and, until the end of the phase, that enemy unit's ranged weapons have the [HAZARDOUS] ability.",
      },
      {
        name: "Indentured Daemon Engines",
        description: "While this model is within 3\" of one or more friendly DAEMON VEHICLE units, this model has the Lone Operative ability.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "vashtorr-s-claw", name: "Vashtorr's claw", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-2", damage: "1", keywords: ["ANTI-VEHICLE 4+", "TORRENT"] }] },
      { id: "vashtorr-s-hammer", name: "► Vashtorr's hammer", image: "", profiles: [{ profileName: "strike", range: "Melee", attacks: "6", skill: "2+", strength: "14", ap: "-3", damage: "3", keywords: ["ANTI-VEHICLE 4+", "DEVASTATING WOUNDS"] }, { profileName: "sweep", range: "Melee", attacks: "12", skill: "2+", strength: "8", ap: "-1", damage: "2", keywords: ["ANTI-VEHICLE 4+", "DEVASTATING WOUNDS"] }] },
    ],
    wargear: [],
  },

  {
    id: "dark-apostle",
    name: "Dark Apostle",
    faction: "chaos-space-marine",
    image: "",
    points: 70,
    modelStats: [
      { name: "Dark Apostle", stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "5+", objectiveControl: "1", invulnerableSave: "4+" } },
      { name: "Dark Disciple", stats: { movement: '6"', toughness: "5", save: "6+", wounds: "1", leadership: "7+", objectiveControl: "1" } },
    ],
    coreAbilities: ["LEADER"],
    canAttachTo: ["accursed-cultists", "chosen", "cultist-mob", "legionaries", "nemesis-claw", "red-corsairs-raiders"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    abilities: [
      {
        name: "Dark Zealotry",
        description: "While this unit is leading a unit and contains a DARK APOSTLE model, each time a model in that unit makes a melee attack, add 1 to the Wound roll.",
      },
      {
        name: "Demagogue",
        description: "Once per battle, at the start of any phase, you can select one friendly HERETIC ASTARTES unit that is Battle-shocked and within 12\" of this unit's DARK APOSTLE model. That unit is no longer Battle-shocked.",
      },
      {
        name: "Malign Sacrifice",
        description: "At the start of the Fight phase, if this unit contains one or more Dark Disciple models, you can select one of those models and one enemy unit within Engagement Range of this unit, then roll one D6: on a 2-5, that enemy unit suffers 1 mortal wound; on a 6, that enemy unit suffers D3 mortal wounds. That Dark Disciple model is then destroyed.",
      },
    ],
    defaultWargear: [
      { id: "dark-apostle-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "accursed-crozius", name: "Accursed crozius", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-1", damage: "2" }] },
      { id: "dark-apostle-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [],
  },

  {
    id: "warpsmith",
    name: "Warpsmith",
    faction: "chaos-space-marine",
    image: "",
    points: 65,
    stats: { movement: '6"', toughness: "5", save: "2+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["chosen", "havocs", "legionaries", "nemesis-claw", "red-corsairs-raiders"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    abilities: [
      {
        name: "Warpsmith",
        description: "While this model is within 3\" of one or more friendly HERETIC ASTARTES VEHICLE units, this model has the Lone Operative ability.",
      },
      {
        name: "Master of Mechanisms",
        description: "In your Command phase, select one friendly HERETIC ASTARTES VEHICLE model within 3\" of this model. That VEHICLE model regains up to D3 lost wounds and, until the start of your next Command phase, each time that VEHICLE makes an attack, add 1 to the Hit roll. Each model can only be selected for this ability once per Command phase.",
      },
      {
        name: "Enrage Machine Spirits",
        description: "At the end of your Movement phase, select one enemy VEHICLE unit within 12\" of this model. That unit must take a Battle-shock test.",
      },
    ],
    defaultWargear: [
      { id: "ws-flamer-tendril", name: "Flamer tendril", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "3", ap: "0", damage: "1", keywords: ["IGNORES COVER", "PISTOL", "TORRENT"] }] },
      { id: "ws-melta-tendril", name: "Melta tendril", image: "", profiles: [{ range: '6"', attacks: "1", skill: "2+", strength: "8", ap: "-4", damage: "D3", keywords: ["MELTA 2", "PISTOL"] }] },
      { id: "ws-plasma-pistol", name: "► Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] }] },
      { id: "ws-forge-weapon", name: "Forge weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-2", damage: "2", keywords: ["ANTI-VEHICLE 4+"] }] },
    ],
    wargear: [],
  },

  {
    id: "fabius-bile",
    name: "Fabius Bile",
    faction: "chaos-space-marine",
    image: "",
    points: 100,
    modelStats: [
      { name: "Fabius Bile", stats: { movement: '6"', toughness: "5", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1" } },
      { name: "Surgeon Acolyte", stats: { movement: '6"', toughness: "5", save: "6+", wounds: "1", leadership: "7+", objectiveControl: "1" } },
    ],
    coreAbilities: ["FEEL NO PAIN 5+", "LEADER"],
    canAttachTo: ["accursed-cultists", "chosen", "legionaries", "red-corsairs-raiders"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    abilities: [
      {
        name: "Enhanced Warriors",
        description: "If this unit is attached to a unit at the start of the battle, until the end of the battle, add 1 to the Strength characteristic of melee weapons equipped by Bodyguard models in that unit and add 1 to the Toughness characteristic of Bodyguard models in that unit.",
      },
      {
        name: "Surgeon Acolyte",
        description: "Once per turn, when an attack is allocated to a model in this unit, if this unit contains FABIUS BILE, you can change the Damage characteristic of that attack to 0.",
      },
      {
        name: "Chirurgeon",
        description: "The first time this unit's FABIUS BILE model is destroyed, at the end of the phase, roll one D6: on a 2+, set it back up on the battlefield, as close as possible to where it was destroyed and not within Engagement Range of any enemy models, with its full wounds remaining.",
      },
    ],
    defaultWargear: [
      { id: "fb-xyclos-needler", name: "Xyclos Needler", image: "", profiles: [{ range: '18"', attacks: "3", skill: "2+", strength: "2", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 2+", "PISTOL"] }] },
      { id: "fb-chirurgeon", name: "Chirurgeon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "2+", strength: "4", ap: "0", damage: "1", keywords: ["EXTRA ATTACKS"] }] },
      { id: "fb-rod-of-torment", name: "Rod of Torment", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-1", damage: "3" }] },
      { id: "fb-surgeon-acolyte-tools", name: "Surgeon Acolyte's tools", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "5+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [],
  },

  {
    id: "dark-commune",
    name: "Dark Commune",
    faction: "chaos-space-marine",
    image: "",
    points: 90,
    laterUnitsPoints: { fromUnit: 3, points: 100 },
    modelStats: [
      { name: "Cult Demagogue", stats: { movement: '6"', toughness: "3", save: "6+", wounds: "4", leadership: "6+", objectiveControl: "1" } },
      { name: "Other models", stats: { movement: '6"', toughness: "3", save: "6+", wounds: "1", leadership: "7+", objectiveControl: "1" } },
    ],
    coreAbilities: ["LEADER"],
    canAttachTo: ["accursed-cultists", "cultist-mob"],
    abilities: [
      {
        name: "Faithful Flock",
        description: "While this unit is leading a unit and contains a CULT DEMAGOGUE model, models in that unit have a 5+ invulnerable save.",
      },
      {
        name: "Dark Ritual",
        description: "Once per battle, in your Command phase, if this unit contains a CULT DEMAGOGUE model, it can use this ability. If it does, until the end of the turn, this unit can declare a charge in a turn in which it Advanced and each time a model in this unit makes an attack, add 1 to the Hit roll and add 1 to the Wound roll.",
      },
      {
        name: "Chaos Icon",
        description: "Each time the bearer's unit takes a Leadership test for the Dark Pacts ability, you can re-roll that test.",
      },
    ],
    defaultWargear: [
      { id: "dc-autopistol", name: "Autopistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "dc-warp-curse-witchfire", name: "► Warp Curse – witchfire", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "2", keywords: ["PSYCHIC"] }] },
      { id: "dc-warp-curse-focused", name: "► Warp Curse – focused witchfire", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["HAZARDOUS", "PSYCHIC", "SUSTAINED HITS 2"] }] },
      { id: "dc-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "4+", strength: "3", ap: "0", damage: "1" }] },
      { id: "dc-commune-blade", name: "Commune blade", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "dc-commune-stave", name: "Commune stave", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "4+", strength: "3", ap: "0", damage: "D3", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    wargear: [],
  },

  {
    id: "huron-blackheart",
    name: "Huron Blackheart",
    faction: "chaos-space-marine",
    image: "",
    points: 135,
    stats: { movement: '6"', toughness: "6", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "FEEL NO PAIN 5+", "LEADER"],
    canAttachTo: ["chaos-terminator-squad", "chosen", "legionaries", "red-corsairs-raiders"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["masters-of-the-maelstrom", "master-of-executions"],
    defaultWargear: [
      { id: "tyrants-claw-flamer", name: "Tyrant's Claw – heavy flamer", image: "", profiles: [{ range: '12"', attacks: "D6+2", skill: "N/A", strength: "6", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "PISTOL", "TORRENT"] }] },
      { id: "tyrants-claw-melee", name: "Tyrant's Claw and exalted power weapon", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "8", ap: "-3", damage: "3" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Lord of Badab (Aura)",
        description: "While a friendly HERETIC ASTARTES INFANTRY unit (excluding Battle-shocked units and DAMNED units) is within 6\" of this model, add 1 to the Objective Control characteristic of models in that unit.",
      },
      {
        name: "Hamadrya's Knowledge (Psychic)",
        description: "Once per battle round, when an enemy unit ends a Normal, Advance or Fall Back move within 8\" of this model's unit, if this model's unit is not within Engagement Range of one or more enemy units, it can make a Normal move of up to D3+3\".",
      },
    ],
  },

  {
    id: "masters-of-the-maelstrom",
    name: "Masters of the Maelstrom",
    faction: "chaos-space-marine",
    image: "",
    points: 150,
    modelStats: [
      { name: "Garlon Souleater, Garreon the Corpsemaster, Katar Garrix", stats: { movement: '6"', toughness: "5", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" } },
      { name: "Captain Sargotta, The Enforcer", stats: { movement: '6"', toughness: "3", save: "4+", wounds: "3", leadership: "6+", objectiveControl: "1" } },
    ],
    coreAbilities: ["SUPPORT"],
    canAttachTo: ["chosen", "legionaries", "red-corsairs-raiders"],
    defaultWargear: [
      { id: "absolvor-bolt-pistol", name: "Absolvor bolt pistol", image: "", profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "2", keywords: ["PISTOL"] }] },
      { id: "motm-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "laspistol", name: "Laspistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["PISTOL"] }] },
      { id: "londaxi-maimer", name: "Londaxi maimer", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ASSAULT"] }] },
      { id: "mind-wrench", name: "Mind Wrench", image: "", profiles: [{ range: '12"', attacks: "1", skill: "2+", strength: "6", ap: "-2", damage: "D6+1", keywords: ["PRECISION", "PSYCHIC"] }] },
      { id: "axe-of-ending", name: "Axe of Ending", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["ANTI-CHARACTER 2+", "PRECISION"] }] },
      { id: "bionic-gauntlet", name: "Bionic gauntlet", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
      { id: "force-stave", name: "Force stave", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["PSYCHIC"] }] },
      { id: "power-sabre", name: "Power sabre", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
      { id: "reductor-array", name: "Reductor array", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Choice Samples",
        description: "While this unit's Garreon the Corpsemaster is on the battlefield, in your Command phase, select one of the following: you can return 1 destroyed model (excluding CHARACTER models) to this unit, or, if one or more HERETIC ASTARTES INFANTRY units from your army are below Starting Strength and within 3\" of this unit, you gain 1CP.",
      },
      {
        name: "Fleet Command",
        description: "After both players have deployed their armies, if this unit is on the battlefield (or any TRANSPORT it is embarked within is on the battlefield) select up to three HERETIC ASTARTES units from your army and redeploy them. When doing so, you can set those units up in Strategic Reserves, regardless of how many units are already in Strategic Reserves.",
      },
      {
        name: "Plunder",
        description: "Once per battle, after this unit ends a Normal move, you can select one visible enemy unit within 12\" of it and roll one D6: on a 2+, that enemy unit suffers D3+1 mortal wounds.",
      },
    ],
  },

];
