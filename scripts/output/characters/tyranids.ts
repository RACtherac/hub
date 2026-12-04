import type { Character } from "../../../src/types/warhammer";

export const tyranidsCharacters: Character[] = [

  {
    id: "broodlord",
    name: "Broodlord",
    faction: "tyranids",
    image: "",
    points: 80,
    stats: { movement: '8"', toughness: "5", save: "4+", wounds: "6", leadership: "7+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER", 'SCOUTS 8"'],
    canAttachTo: ["genestealers"],
    abilities: [
      {
        name: "Vicious Insight",
        description: "While this model is leading a unit, weapons equipped by models in that unit have the [DEVASTATING WOUNDS] ability.",
      },
      {
        name: "Hypnotic Gaze (Psychic)",
        description: "At the start of the Fight phase, select one enemy unit within Engagement Range of this model. Until the end of the phase, each time a model in that unit makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    defaultWargear: [
      { id: "broodlord-claws-and-talons", name: "Broodlord claws and talons", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS", "TWIN-LINKED"] }] },
    ],
    wargear: [],
  },

  {
    id: "deathleaper",
    name: "Deathleaper",
    faction: "tyranids",
    image: "/Warhammerimages/Tyranids/Death leaper.png",
    imageCredit: "Painted by Alana K.A",
    points: 80,
    stats: { movement: '8"', toughness: "6", save: "3+", wounds: "7", leadership: "7+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["FIGHTS FIRST", "INFILTRATORS", "LONE OPERATIVE", "STEALTH"],
    canAttachTo: [],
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
        name: "Fear of the Unseen (Aura)",
        description: "While an enemy unit is within 6\" of this model, worsen the Leadership characteristic of models in that unit by 1. In addition, in the Battle-shock step of your opponent's Command phase, if such an enemy unit is below its Starting Strength, it must take a Battle-shock test.",
      },
      {
        name: "Hunter Organism",
        description: "This model cannot be your WARLORD.",
      },
    ],
  },

  {
    id: "hive-tyrant",
    name: "Hive Tyrant",
    faction: "tyranids",
    image: "",
    points: 195,
    stats: { movement: '8"', toughness: "10", save: "2+", wounds: "10", leadership: "7+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D3", "LEADER"],
    canAttachTo: ["tyrant-guard"],
    abilities: [
      {
        name: "Will of the Hive Mind",
        description: "Once per battle round, one model from your army with this ability can use it when a friendly TYRANIDS unit within 12\" of that model is targeted with a Stratagem. If it does, reduce the CP cost of that usage of that Stratagem by 1CP.",
      },
      {
        name: "Onslaught (Aura, Psychic)",
        description: "While a friendly TYRANIDS unit is within 6\" of this model, ranged weapons equipped by models in that unit have the [ASSAULT] and [LETHAL HITS] abilities.",
      },
    ],
    wargearGroups: [
      ["tyrant-bonesword-lashwhip", "tyrant-hvc-1", "tyrant-stranglethorn-1", "tyrant-mst-1"],
      ["tyrant-mst-2", "tyrant-hvc-2", "tyrant-stranglethorn-2"],
      // At most one cannon in total: never two of the same, never one of each.
      ["tyrant-hvc-1", "tyrant-stranglethorn-1", "tyrant-hvc-2", "tyrant-stranglethorn-2"],
    ],
    wargearSections: [
      { label: "Primary weapon (choose one)", ids: ["tyrant-bonesword-lashwhip", "tyrant-hvc-1", "tyrant-stranglethorn-1", "tyrant-mst-1"] },
      { label: "Secondary weapon (choose one)", ids: ["tyrant-mst-2", "tyrant-hvc-2", "tyrant-stranglethorn-2"] },
    ],
    wargear: [
      { id: "tyrant-bonesword-lashwhip", name: "Monstrous bonesword & lash whip", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "9", ap: "-2", damage: "3", keywords: ["TWIN-LINKED"] }] },
      { id: "tyrant-hvc-1", name: "Heavy venom cannon", image: "", profiles: [{ range: '36"', attacks: "D3", skill: "2+", strength: "9", ap: "-2", damage: "3", keywords: ["BLAST"] }] },
      { id: "tyrant-stranglethorn-1", name: "Stranglethorn cannon", image: "", profiles: [{ range: '36"', attacks: "D6+1", skill: "2+", strength: "7", ap: "-1", damage: "2", keywords: ["BLAST"] }] },
      { id: "tyrant-mst-1", name: "Monstrous scything talons", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "7", ap: "-2", damage: "2", keywords: ["EXTRA ATTACKS"] }] },
      { id: "tyrant-mst-2", name: "Monstrous scything talons", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "7", ap: "-2", damage: "2", keywords: ["EXTRA ATTACKS"] }] },
      { id: "tyrant-hvc-2", name: "Heavy venom cannon", image: "", profiles: [{ range: '36"', attacks: "D3", skill: "2+", strength: "9", ap: "-2", damage: "3", keywords: ["BLAST"] }] },
      { id: "tyrant-stranglethorn-2", name: "Stranglethorn cannon", image: "", profiles: [{ range: '36"', attacks: "D6+1", skill: "2+", strength: "7", ap: "-1", damage: "2", keywords: ["BLAST"] }] },
    ],
  },

  {
    id: "malanthrope",
    name: "Malanthrope",
    faction: "tyranids",
    image: "",
    points: 75,
    canAttachTo: [],
    defaultWargear: [
      { id: "grasping-tail", name: "Grasping tail", image: "", profiles: [{ range: "Melee", attacks: "D3", skill: "4+", strength: "5", ap: "-1", damage: "1" }] },
    ],
    wargear: [],
  },

  {
    id: "neurotyrant",
    name: "Neurotyrant",
    faction: "tyranids",
    image: "",
    points: 120,
    stats: { movement: '6"', toughness: "8", save: "4+", wounds: "9", leadership: "7+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["neurogaunts", "tyrant-guard", "zoanthropes"],
    abilities: [
      {
        name: "Node Lash (Psychic)",
        description: "While this model is leading a unit, each time a model in that unit makes an attack, add 1 to the Hit roll. If the target is Battle-shocked, add 1 to the Wound roll as well.",
      },
      {
        name: "Psychic Terror (Psychic)",
        description: "If one or more models from your army with this ability are on the battlefield when you unleash the Shadow in the Warp, subtract 1 from the Battle-shock test each enemy unit on the battlefield must take as a result.",
      },
      {
        name: "Neuroloids",
        description: "In your Command phase, you can select up to two friendly TYRANIDS units within 18\" of this model's unit. Until the start of your next Command phase, the selected units are always considered to be within Synapse Range of your army.\n\nDesigner's Note: Place a Neuroloid token next to each selected unit to remind you.",
      },
    ],
    defaultWargear: [
      { id: "psychic-scream", name: "Psychic scream", image: "", profiles: [{ range: '18"', attacks: "2D6", skill: "N/A", strength: "5", ap: "-1", damage: "2", keywords: ["IGNORES COVER", "PSYCHIC", "TORRENT"] }] },
      { id: "neurotyrant-claws-and-lashes", name: "Neurotyrant claws and lashes", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [],
  },

  {
    id: "old-one-eye",
    name: "Old One Eye",
    faction: "tyranids",
    image: "/Warhammerimages/Tyranids/Old one eye.png",
    imageCredit: "Alana K.A",
    points: 130,
    stats: { movement: '8"', toughness: "9", save: "2+", wounds: "9", leadership: "8+", objectiveControl: "3" },
    coreAbilities: ["FEEL NO PAIN 5+", "LEADER"],
    canAttachTo: ["carnifexes"],
    defaultWargear: [
      { id: "old-one-eye-s-claws-and-talons-strike", name: "Old One Eye's claws and talons – strike", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "14", ap: "-3", damage: "D6+1" }] },
      { id: "old-one-eye-s-claws-and-talons-sweep", name: "Old One Eye's claws and talons – sweep", image: "", profiles: [{ range: "Melee", attacks: "12", skill: "3+", strength: "6", ap: "-1", damage: "1" }] },
    ],
    abilities: [
      {
        name: "Alpha Leader",
        description: "While this model is leading a unit, each time a model in that unit makes an attack, you can re-roll the Hit roll.",
      },
      {
        name: "Unstoppable Monster",
        description: "At the start of each player’s Command phase, this model regains up to D3 lost wounds.",
      },
    ],
    wargear: [],
  },

  {
    id: "parasite-of-mortrex",
    name: "Parasite Of Mortrex",
    faction: "tyranids",
    image: "",
    points: 65,
    stats: { movement: '12"', toughness: "5", save: "4+", wounds: "5", leadership: "8+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE", "LONE OPERATIVE", "STEALTH"],
    canAttachTo: [],
    abilities: [
      {
        name: "Parasitic Infection",
        description: "Each time an INFANTRY model is destroyed by an attack made with this model's barbed ovipositor, after this model has finished making its attacks, you can add one new Ripper Swarms unit to your army consisting of D3 models and set it up within 3\" of this model. If you do, that RIPPER SWARMS unit can be set up within Engagement Range of the destroyed model's unit (but not within Engagement Range of any other enemy units).",
      },
      {
        name: "It Itches!",
        description: "At the start of the Fight phase, select one enemy unit within Engagement Range of this model. That enemy unit must take a Battle-shock test.",
      },
    ],
    defaultWargear: [
      { id: "barbed-ovipositor", name: "Barbed ovipositor", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "2+", strength: "3", ap: "-2", damage: "3", keywords: ["ANTI-INFANTRY 3+", "EXTRA ATTACKS"] }] },
      { id: "clawed-limbs", name: "Clawed limbs", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "5", ap: "-1", damage: "1" }] },
    ],
    wargear: [],
  },

  {
    id: "tervigon",
    name: "Tervigon",
    faction: "tyranids",
    image: "",
    points: 150,
    stats: { movement: '8"', toughness: "11", save: "2+", wounds: "16", leadership: "7+", objectiveControl: "5" },
    coreAbilities: ["DEADLY DEMISE D6"],
    canAttachTo: [],
    defaultWargear: [
      { id: "tervigon-stinger-salvoes", name: "Stinger salvoes", image: "", profiles: [{ range: '24"', attacks: "8", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "tervigon-mst", name: "Massive scything talons", image: "", profiles: [
        { profileName: "strike", range: "Melee", attacks: "4", skill: "3+", strength: "9", ap: "-2", damage: "D6" },
        { profileName: "sweep", range: "Melee", attacks: "8", skill: "3+", strength: "7", ap: "-1", damage: "2" },
      ] },
      { id: "tervigon-mcc", name: "Massive crushing claws", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "4+", strength: "12", ap: "-3", damage: "D6+1" }] },
    ],
    wargearGroups: [
      ["tervigon-mst", "tervigon-mcc"],
    ],
    abilities: [
      {
        name: "Spawn Termagants",
        description: "In your Command phase, you can select one friendly TERMAGANTS unit within 6\" of this model and return up to D3+3 destroyed models to that unit. A TERMAGANTS unit cannot be selected for this ability more than once per phase.",
      },
      {
        name: "Brood Progenitor (Aura, Psychic)",
        description: "While a friendly TERMAGANTS unit is within 6\" of this model, ranged weapons equipped by models in that unit have the [LETHAL HITS] ability.",
      },
      {
        name: "DAMAGED: 1-5 WOUNDS REMAINING",
        description: "While this model has 1-5 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
  },

  {
    id: "the-swarmlord",
    name: "The Swarmlord",
    faction: "tyranids",
    image: "",
    points: 210,
    stats: { movement: '8"', toughness: "10", save: "2+", wounds: "10", leadership: "7+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D3", "LEADER"],
    canAttachTo: ["tyrant-guard"],
    defaultWargear: [
      { id: "synaptic-pulse", name: "Synaptic pulse", image: "", profiles: [{ range: '18"', attacks: "D6+3", skill: "N/A", strength: "5", ap: "-1", damage: "2", keywords: ["PSYCHIC", "TORRENT"] }] },
      { id: "bone-sabres", name: "Bone sabres", image: "", profiles: [{ range: "Melee", attacks: "8", skill: "2+", strength: "9", ap: "-2", damage: "3", keywords: ["TWIN-LINKED"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Hive Commander",
        description: "At the start of your Command phase, if this model is on the battlefield, you gain 1CP.",
      },
      {
        name: "Malign Presence (Aura)",
        description: "If this model is your WARLORD, each time your opponent targets a unit from their army with a Stratagem, if that unit is within 12\" of this model, increase the cost of that use of that Stratagem by 1CP.\n\nDesigner's Note: This ability takes precedence over the Lord of Deceit ability presented in the Balance Dataslate June 2024.",
      },
      {
        name: "Domination of the Hive Mind (Aura)",
        description: "While a friendly TYRANIDS unit is within 9\" of this model, that unit is within your army's Synapse Range.",
      },
    ],
  },

  {
    id: "winged-hive-tyrant",
    name: "Winged Hive Tyrant",
    faction: "tyranids",
    image: "",
    points: 185,
    stats: { movement: '12"', toughness: "9", save: "2+", wounds: "10", leadership: "7+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D3", "DEEP STRIKE"],
    canAttachTo: [],
    defaultWargear: [
      { id: "wht-tyrant-talons", name: "Tyrant talons", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "7", ap: "-2", damage: "2" }] },
    ],
    wargear: [
      { id: "wht-bonesword-lashwhip", name: "Monstrous bonesword & lash whip", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "9", ap: "-2", damage: "3", keywords: ["TWIN-LINKED"] }] },
      { id: "wht-hvc", name: "Heavy venom cannon", image: "", profiles: [{ range: '36"', attacks: "D3", skill: "2+", strength: "9", ap: "-2", damage: "3", keywords: ["BLAST"] }] },
      { id: "wht-stranglethorn", name: "Stranglethorn cannon", image: "", profiles: [{ range: '36"', attacks: "D6+1", skill: "2+", strength: "7", ap: "-1", damage: "2", keywords: ["BLAST"] }] },
      { id: "wht-mst", name: "Monstrous scything talons", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "7", ap: "-2", damage: "2", keywords: ["EXTRA ATTACKS"] }] },
    ],
    wargearGroups: [
      ["wht-bonesword-lashwhip", "wht-hvc", "wht-stranglethorn", "wht-mst"],
    ],
    abilities: [
      {
        name: "Will of the Hive Mind",
        description: "Once per battle round, one model from your army with this ability can use it when a friendly TYRANIDS unit within 12\" of that model is targeted with a Stratagem. If it does, reduce the CP cost of that usage of that Stratagem by 1CP.",
      },
      {
        name: "Paroxysm (Psychic)",
        description: "At the start of the Fight phase, you can select one enemy unit within 12\" of and visible to this model and roll one D6: on a 1, this PSYKER suffers D3 mortal wounds; on a 2+, until the end of the phase, subtract 1 from the Attacks characteristic of weapons equipped by models in that unit.",
      },
    ],
  },

  {
    id: "tyranid-prime",
    name: "Tyranid Prime with Lash Whip",
    faction: "tyranids",
    image: "",
    points: 75,
    stats: { movement: '10"', toughness: "5", save: "3+", wounds: "6", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["hormagaunts", "termagants", "tyranid-warriors-with-melee-bio-weapons", "tyranid-warriors-with-ranged-bio-weapons"],
    defaultWargear: [
      { id: "rending-claws", name: "Rending claw", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "2+", strength: "8", ap: "-2", damage: "3" }] },
      { id: "lash-whip", name: "Lash whip", image: "", profiles: [{ range: "Melee", attacks: "8", skill: "2+", strength: "4", ap: "-2", damage: "1", keywords: ["EXTRA ATTACKS"] }] },
      { id: "scything-talons", name: "Scything talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-2", damage: "2" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Alpha Warrior",
        description: "Weapons equipped by models in this model's unit have the [SUSTAINED HITS 1] ability.",
      },
      {
        name: "Aggressive Leader-beast",
        description: "In your opponent's Shooting phase, when an enemy unit has shot, if a model in this unit was destroyed by those attacks, this unit can make a surge move of up to D6\".",
      },
    ],
  },

  {
    id: "the-red-terror",
    name: "The Red Terror",
    faction: "tyranids",
    image: "",
    points: 120,
    stats: { movement: '10"', toughness: "8", save: "3+", wounds: "9", leadership: "8+", objectiveControl: "3" },
    coreAbilities: ["DEEP STRIKE"],
    canAttachTo: [],
    abilities: [
      {
        name: "Swallow Whole",
        description: "Each time an attack with this model's gaping maw targets an INFANTRY, MOUNTED or BEASTS unit, each successful unmodified Wound roll is a Critical Wound. Each time an INFANTRY, MOUNTED or BEASTS model is destroyed as a result of an attack made by this model's gaping maw, this model regains up to D3+2 lost wounds.",
      },
      {
        name: "Subterranean Hunter",
        description: "At the end of the Fight phase, if this unit is not within Engagement Range of one or more enemy units, you can remove it from the battlefield and place it into Strategic Reserves.",
      },
    ],
    defaultWargear: [
      { id: "red-terror-gaping-maw", name: "Gaping maw", image: "", profiles: [{ range: "Melee", attacks: "1", skill: "2+", strength: "5", ap: "0", damage: "D3+2", keywords: ["EXTRA ATTACKS", "DEVASTATING WOUNDS", "PRECISION"] }] },
      { id: "red-terror-scything-talons", name: "Scything talons", image: "", profiles: [{ range: "Melee", attacks: "12", skill: "2+", strength: "7", ap: "-2", damage: "2" }] },
    ],
    wargear: [],
  },

  {
    id: "winged-tyranid-prime",
    name: "Winged Tyranid Prime",
    faction: "tyranids",
    image: "/Warhammerimages/Tyranids/Winged Prime.png",
    points: 65,
    imageCredit: "Painted by Alana K.A",
    stats: { movement: '12"', toughness: "5", save: "4+", wounds: "6", leadership: "7+", objectiveControl: "1" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["gargoyles", "tyranid-warriors-with-melee-bio-weapons", "tyranid-warriors-with-ranged-bio-weapons"],
    abilities: [
      {
        name: "Alpha Warrior",
        description: "While this model is leading a unit, weapons equipped by models in that unit have the [SUSTAINED HITS 1] ability.",
      },
      {
        name: "Death Blow",
        description: "If this model is destroyed by a melee attack, if it has not fought this phase, roll one D6: on a 4+, do not remove it from play. The destroyed model can fight after the attacking model's unit has finished making its attacks, and is then removed from play.",
      },
    ],
    defaultWargear: [
      { id: "prime-talons", name: "Prime talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "6", ap: "-1", damage: "2" }] },
    ],
    wargear: [],
  },


  {
    id: "hyperadapted-raveners",
    name: "Hyperadapted Raveners",
    faction: "tyranids",
    image: "",
    points: 165,
    laterUnitsPoints: { fromUnit: 3, points: 175 },
    modelStats: [
      { name: "Ravener Prime", stats: { movement: '10"', toughness: "5", save: "4+", wounds: "6", leadership: "7+", objectiveControl: "1" } },
      { name: "Raveners", stats: { movement: '10"', toughness: "5", save: "4+", wounds: "3", leadership: "8+", objectiveControl: "1" } },
    ],
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["raveners"],
    abilities: [
      {
        name: "Alpha Invader",
        description: "Weapons equipped by models in this unit have the [SUSTAINED HITS 1] ability.",
      },
      {
        name: "Hypersensory Array",
        description: "Once per battle round, you can target this unit with the Rapid Ingress/Heroic Intervention stratagem, regardless of any other uses of that stratagem this phase. If you do:\n\n• That use is -1 CP.\n• That use does not prevent any uses of that stratagem on other units this phase.",
      },
    ],
    defaultWargear: [
      { id: "venom-bolt", name: "Venom bolt", image: "", profiles: [{ range: '12"', attacks: "D6+3", skill: "N/A", strength: "6", ap: "-1", damage: "1", keywords: ["ASSAULT", "IGNORES COVER", "TORRENT"] }] },
      { id: "prime-claws-and-talons", name: "Prime claws and talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["ANTI-MONSTER 5+", "ANTI-VEHICLE 5+", "TWIN-LINKED"] }] },
      { id: "ravener-heavy-claws-and-talons", name: "Ravener heavy claws and talons", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["ANTI-MONSTER 5+", "ANTI-VEHICLE 5+", "TWIN-LINKED"] }] },
    ],
    wargear: [],
  },

];
