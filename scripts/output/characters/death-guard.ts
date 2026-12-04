import type { Character } from "../../../src/types/warhammer";

export const deathGuardCharacters: Character[] = [

  {
    id: "biologus-putrifier",
    name: "Biologus Putrifier",
    faction: "death-guard",
    image: "",
    points: 60,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["DEADLY DEMISE 1", "LEADER"],
    canAttachTo: ["plague-marines"],
    // Can join a Plague Marines unit that already has another leader.
    allowsSecondCharacter: true,
    secondCharacterOptions: ["foul-blightspawn", "death-guard-icon-bearer", "lord-of-poxes", "malignant-plaguecaster", "noxious-blightbringer", "plague-surgeon", "tallyman"],
    defaultWargear: [
      { id: "hyper-blight-grenades", name: "Hyper blight grenades", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "3+", strength: "7", ap: "-1", damage: "2", keywords: ["ASSAULT", "BLAST", "LETHAL HITS"] }] },
      { id: "injector-pistol", name: "Injector pistol", image: "", profiles: [{ range: '3"', attacks: "1", skill: "3+", strength: "4", ap: "-1", damage: "3", keywords: ["ANTI-INFANTRY 2+", "PISTOL", "PRECISION"] }] },
      { id: "plague-knives", name: "Plague knives", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["LETHAL HITS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Foul Infusion",
        description: "While this model is leading a unit, weapons equipped by models in that unit have the [LETHAL HITS] ability. In addition, each time a model in that unit makes an attack, a Critical Hit is scored on an unmodified Hit roll of 5+, instead of only a 6.",
      },
      {
        name: "Extraction of Fresh Disease",
        description: "The first time this model's unit destroys an enemy unit as the result of a melee attack, until the end of the battle, add 6 to the Objective Control characteristic of this model.",
      },
    ],
  },

  {
    id: "chaos-lord-on-palanquin-of-nurgle",
    name: "Chaos Lord On Palanquin Of Nurgle",
    faction: "death-guard",
    image: "",
    points: 90,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1" }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "0", damage: "1" }] },
      { id: "nurgling-s-claws-and-teeth", name: "Nurgling's claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "5+", strength: "2", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-2", damage: "1" }] },
      { id: "paired-accursed-weapons", name: "Paired accursed weapons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "5", ap: "-2", damage: "1", keywords: ["TWIN-LINKED"] }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "death-guard-chaos-lord",
    name: "Death Guard Chaos Lord",
    faction: "death-guard",
    image: "",
    points: 65,
    canAttachTo: [],
    defaultWargear: [
      { id: "plague-bolt-pistol", name: "Plague bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL", "LETHAL HITS"] }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plague-combi-bolter", name: "Plague combi-bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["LETHAL HITS", "RAPID FIRE 2"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "plague-fist", name: "Plague fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2", keywords: ["LETHAL HITS"] }] },
      { id: "plague-encrusted-exalted-weapon", name: "Plague-encrusted exalted weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "6", ap: "-2", damage: "1", keywords: ["LETHAL HITS"] }] },
    ],
  },

  {
    id: "death-guard-chaos-lord-in-terminator-armour",
    name: "Death Guard Chaos Lord In Terminator Armour",
    faction: "death-guard",
    image: "",
    points: 85,
    canAttachTo: [],
    defaultWargear: [
      { id: "plague-combi-bolter", name: "Plague combi-bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["LETHAL HITS", "RAPID FIRE 2"] }] },
      { id: "plague-encrusted-exalted-weapon", name: "Plague-encrusted exalted weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "6", ap: "-2", damage: "1", keywords: ["LETHAL HITS"] }] },
    ],
    wargear: [
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "chainfist", name: "Chainfist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-4", damage: "2" }] },
      { id: "plague-fist", name: "Plague fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2", keywords: ["LETHAL HITS"] }] },
    ],
  },

  {
    id: "death-guard-daemon-prince",
    name: "Death Guard Daemon Prince",
    faction: "death-guard",
    image: "",
    points: 185,
    stats: { movement: '8"', toughness: "12", save: "2+", wounds: "10", leadership: "6+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D3"],
    canAttachTo: [],
    defaultWargear: [
      { id: "dpn-infernal-cannon", name: "Infernal cannon", image: "", profiles: [{ range: '24"', attacks: "3", skill: "2+", strength: "5", ap: "-1", damage: "2", keywords: ["LETHAL HITS"] }] },
      { id: "dpn-hellforged-strike", name: "Hellforged weapons – strike", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "2+", strength: "8", ap: "-2", damage: "3", keywords: ["LETHAL HITS"] }] },
      { id: "dpn-hellforged-sweep", name: "Hellforged weapons – sweep", image: "", profiles: [{ range: "Melee", attacks: "14", skill: "2+", strength: "6", ap: "-1", damage: "1", keywords: ["LETHAL HITS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Death Guard Defenders",
        description: "While this model is within 3\" of one or more friendly DEATH GUARD INFANTRY units, this model has the Lone Operative ability.",
      },
      {
        name: "Fevered Strategist",
        description: "Once per battle round, one model from your army with this ability can use it when a friendly DEATH GUARD unit within 12\" of that model is targeted with a Stratagem. If it does, reduce the CP cost of that usage of that Stratagem by 1CP.",
      },
      {
        name: "Miasma of Pestilence (Aura)",
        description: "While a friendly DEATH GUARD unit is within 6\" of this model, each time a ranged attack targets that unit, models in that unit have the Benefit of Cover against that attack.",
      },
    ],
  },

  {
    id: "death-guard-daemon-prince-with-wings",
    name: "Death Guard Daemon Prince With Wings",
    faction: "death-guard",
    image: "",
    points: 160,
    stats: { movement: '12"', toughness: "11", save: "2+", wounds: "10", leadership: "6+", objectiveControl: "3", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D3", "DEEP STRIKE"],
    canAttachTo: [],
    defaultWargear: [
      { id: "dpnw-infernal-cannon", name: "Infernal cannon", image: "", profiles: [{ range: '24"', attacks: "3", skill: "2+", strength: "7", ap: "-1", damage: "2", keywords: ["LETHAL HITS"] }] },
      { id: "dpnw-hellforged-strike", name: "Hellforged weapons – strike", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "2+", strength: "8", ap: "-2", damage: "3", keywords: ["LETHAL HITS"] }] },
      { id: "dpnw-hellforged-sweep", name: "Hellforged weapons – sweep", image: "", profiles: [{ range: "Melee", attacks: "14", skill: "2+", strength: "6", ap: "-1", damage: "1", keywords: ["LETHAL HITS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Horrifying Visage",
        description: "Each time this model ends a Charge move, select one enemy unit within Engagement Range of it. That unit must take a Battle-shock test, subtracting 1 from that test.",
      },
      {
        name: "Enfeebling Miasma (Aura)",
        description: "While an enemy unit (excluding MONSTERS and VEHICLES) is within 6\" of this model, each time that unit is selected to Fall Back, models in that enemy unit must take Desperate Escape tests. When doing so, if that enemy unit is Battle-shocked, subtract 1 from each of those Desperate Escape tests.",
      },
    ],
  },

  {
    id: "death-guard-icon-bearer",
    name: "Death Guard Icon Bearer",
    faction: "death-guard",
    image: "",
    points: 45,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "4", leadership: "5+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["plague-marines"],
    // Can join a Plague Marines unit that already has another leader.
    allowsSecondCharacter: true,
    secondCharacterOptions: ["biologus-putrifier", "foul-blightspawn", "lord-of-poxes", "malignant-plaguecaster", "noxious-blightbringer", "plague-surgeon", "tallyman"],
    defaultWargear: [
      { id: "icon-bearer-boltgun", name: "Boltgun", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["LETHAL HITS"] }] },
      { id: "icon-bearer-plague-knife", name: "Plague knife", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["LETHAL HITS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Unclean Icon",
        description: "While this model is leading a unit, add 1 to the Objective Control characteristic of models in that unit.",
      },
      {
        name: "Blessed Icon of Disease",
        description: "Once per battle, at the start of any phase, you can select one friendly DEATH GUARD unit that is Battle-shocked and within 12\" of this model. That unit is no longer Battle-shocked.",
      },
    ],
  },

  {
    id: "death-guard-sorcerer-in-terminator-armour",
    name: "Death Guard Sorcerer In Terminator Armour",
    faction: "death-guard",
    image: "",
    points: 70,
    canAttachTo: [],
    defaultWargear: [
      { id: "curse-of-the-leper-witchfire", name: "Curse of the Leper – witchfire", image: "", profiles: [{ range: '18"', attacks: "D6", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["PSYCHIC"] }] },
      { id: "curse-of-the-leper-focused-witchfire", name: "Curse of the Leper – focused witchfire", image: "", profiles: [{ range: '18"', attacks: "D6", skill: "3+", strength: "4", ap: "-2", damage: "2", keywords: ["PSYCHIC"] }] },
      { id: "plague-combi-bolter", name: "Plague combi-bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["LETHAL HITS", "RAPID FIRE 2"] }] },
      { id: "force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
    ],
    wargear: [
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "chainfist", name: "Chainfist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-4", damage: "2" }] },
      { id: "plague-fist", name: "Plague fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2", keywords: ["LETHAL HITS"] }] },
      { id: "plague-encrusted-exalted-weapon", name: "Plague-encrusted exalted weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "6", ap: "-2", damage: "1", keywords: ["LETHAL HITS"] }] },
    ],
  },

  {
    id: "foul-blightspawn",
    name: "Foul Blightspawn",
    faction: "death-guard",
    image: "/Warhammerimages/Death guard/FoulBlightspawn.png",
    imageCredit: "Alana K.A",
    points: 60,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["plague-marines"],
    // Can join a Plague Marines unit that already has another leader.
    allowsSecondCharacter: true,
    secondCharacterOptions: ["biologus-putrifier", "death-guard-icon-bearer", "lord-of-poxes", "malignant-plaguecaster", "noxious-blightbringer", "plague-surgeon", "tallyman"],
    defaultWargear: [
      { id: "plague-sprayer", name: "Plague sprayer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "7", ap: "-2", damage: "2", keywords: ["ANTI-INFANTRY 2+", "IGNORES COVER", "TORRENT"] }] },
      { id: "close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Blinding Spray",
        description: "In the Fight phase, you can select one model from your army with this ability to use this ability. If you do, until the end of the phase, that model's unit has the Fights First ability. Each model can only be selected for this ability once per battle.",
      },
      {
        name: "Putrefying Stink",
        description: "Enemy models cannot start or end an Advance move within 9\" of this model.",
      },
    ],
  },

  {
    id: "lord-of-contagion",
    name: "Lord Of Contagion",
    faction: "death-guard",
    image: "",
    points: 110,
    stats: { movement: '5"', toughness: "7", save: "2+", wounds: "6", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["blightlord-terminators", "deathshroud-terminators"],
    defaultWargear: [
      { id: "manreaper-strike", name: "Manreaper – strike", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "9", ap: "-2", damage: "3", keywords: ["LETHAL HITS"] }] },
      { id: "manreaper-sweep", name: "Manreaper – sweep", image: "", profiles: [{ range: "Melee", attacks: "10", skill: "2+", strength: "6", ap: "-1", damage: "1", keywords: ["LETHAL HITS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Vector of Disease",
        description: "While this model is leading a unit, melee weapons equipped by models in that unit have the [SUSTAINED HITS 1] and [LANCE] abilities.",
      },
      {
        name: "Unholy Resilience",
        description: "The first time a model with this ability is destroyed in a battle round, roll one D6 at the end of the phase. On a 2+, set that model back up on the battlefield, as close as possible to where it was destroyed and not within Engagement Range of any enemy units, with 3 wounds remaining. Each model can only be set up in this way once per battle.",
      },
    ],
  },

  {
    id: "lord-of-virulence",
    name: "Lord Of Virulence",
    faction: "death-guard",
    image: "",
    points: 100,
    stats: { movement: '5"', toughness: "7", save: "2+", wounds: "6", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["blightlord-terminators", "deathshroud-terminators"],
    defaultWargear: [
      { id: "twin-plague-spewer", name: "Twin plague spewer", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 2+", "IGNORES COVER", "TORRENT", "TWIN-LINKED"] }] },
      { id: "lord-virulence-power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "2+", strength: "8", ap: "-2", damage: "2", keywords: ["LETHAL HITS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Virulent Aura",
        description: "While this model is leading a unit, each time a model in that unit makes a ranged attack, you can re-roll the Wound roll.",
      },
      {
        name: "Blight Bombardment",
        description: "At the start of your Shooting phase, select one enemy unit within 30\" of and visible to this model. Until the end of the phase, each time a friendly DEATH GUARD model makes a ranged attack that targets that unit, re-roll a Hit roll of 1 (if that attack is made with a Blast weapon, you can re-roll the Hit roll instead).",
      },
    ],
  },

  {
    id: "malignant-plaguecaster",
    name: "Malignant Plaguecaster",
    faction: "death-guard",
    image: "",
    points: 60,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["plague-marines", "poxwalkers"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["biologus-putrifier", "foul-blightspawn", "death-guard-icon-bearer", "noxious-blightbringer", "plague-surgeon", "tallyman"],
    defaultWargear: [
      { id: "plaguecaster-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["LETHAL HITS", "PISTOL"] }] },
      { id: "plague-wind-witchfire", name: "Plague Wind – witchfire", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "-1", damage: "D3", keywords: ["PSYCHIC", "TORRENT"] }] },
      { id: "plague-wind-focused-witchfire", name: "Plague Wind – focused witchfire", image: "", profiles: [{ range: '12"', attacks: "D6+3", skill: "N/A", strength: "6", ap: "-2", damage: "D3", keywords: ["HAZARDOUS", "PSYCHIC", "TORRENT"] }] },
      { id: "corrupted-staff", name: "Corrupted staff", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["LETHAL HITS", "PSYCHIC"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Gift of Contagion (Psychic)",
        description: "While this model is leading a unit, each time a model in that unit makes an attack that targets a unit that is Afflicted, that attack has the [SUSTAINED HITS 1] ability.",
      },
      {
        name: "Pestilent Fallout (Psychic)",
        description: "In your Shooting phase, after this model has shot, select one enemy INFANTRY unit hit by one or more of those attacks made with its Plague Wind. Until the end of your opponent's next turn, that unit is enfeebled. While a unit is enfeebled, subtract 2\" from the Move characteristic of models in that unit.",
      },
    ],
  },

  {
    id: "mortarion",
    name: "Mortarion",
    faction: "death-guard",
    image: "",
    points: 375,
    stats: { movement: '10"', toughness: "12", save: "2+", wounds: "16", leadership: "5+", objectiveControl: "6", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D6", "DEEP STRIKE", "FEEL NO PAIN 5+"],
    canAttachTo: [],
    defaultWargear: [
      { id: "lantern", name: "Lantern pistol", image: "", profiles: [{ range: '24"', attacks: "1", skill: "2+", strength: "10", ap: "-3", damage: "3", keywords: ["PISTOL", "SUSTAINED HITS D3"] }] },
      { id: "rotwind", name: "Rotwind", image: "", profiles: [{ range: '24"', attacks: "D6+3", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST", "DEVASTATING WOUNDS", "LETHAL HITS", "PSYCHIC"] }] },
      { id: "silence", name: "Silence", image: "", profiles: [
        { profileName: "strike", range: "Melee", attacks: "5", skill: "2+", strength: "14", ap: "-3", damage: "D6+1", keywords: ["DEVASTATING WOUNDS", "LETHAL HITS"] },
        { profileName: "sweep", range: "Melee", attacks: "15", skill: "2+", strength: "8", ap: "-2", damage: "2", keywords: ["LETHAL HITS", "SUSTAINED HITS 1"] },
      ]},
    ],
    wargear: [],
    abilities: [
      {
        name: "Host of Plagues",
        description: "At the end of your Movement phase, roll one D6 for each enemy unit within 6\" of this model, adding 1 to the result if that enemy unit is Afflicted: on a 3+, that enemy unit suffers D3 mortal wounds.",
      },
      {
        name: "Lord of the Death Guard",
        description:
          "Once per turn, this model can use one of the following abilities.\n\n" +
          "• Diseased Influence: Just after an enemy unit ends a Normal, Advance or Fall Back move within 8\" of a friendly DEATH GUARD unit that is within 6\" of this model, if that DEATH GUARD unit is not within Engagement Range of one or more enemy units, it can make a Normal move of up to 5\".\n\n" +
          "• Boon of Death: In the Fight phase, when a friendly DEATH GUARD unit within 6\" of this model is selected as the target of an attack, this model can use this ability. If it does, until the end of the phase, each time a model in that DEATH GUARD unit is destroyed by a melee attack, if that model has not fought this phase, roll one D6. On a 2+, do not remove it from play; that destroyed model can fight after the attacking unit has finished making its attacks, and it is then removed from play.\n\n" +
          "• Inflamed Reprisal: In your opponent’s Shooting phase, when a friendly DEATH GUARD unit within 6\" of this model is selected as the target of an attack, this model can use this ability. If it does, after the attacking unit has finished making its attacks, that DEATH GUARD unit can shoot as if it were your Shooting phase, but when resolving those attacks, worsen the BS characteristic of that attack by 1 and it can only target that enemy unit (and only if it is an eligible target).",
      },
      {
        name: "Supreme Commander",
        description: "If this model is in your army, it must be your WARLORD.",
      },
      {
        name: "Damaged: 1-6 Wounds Remaining",
        description: "While this model has 1-6 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
  },

  {
    id: "noxious-blightbringer",
    name: "Noxious Blightbringer",
    faction: "death-guard",
    image: "",
    imageCredit: "Oscar",
    points: 50,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["plague-marines", "poxwalkers"],
    // Can join a Plague Marines or Poxwalkers unit that already has another leader.
    allowsSecondCharacter: true,
    secondCharacterOptions: ["biologus-putrifier", "foul-blightspawn", "death-guard-icon-bearer", "lord-of-poxes", "malignant-plaguecaster", "plague-surgeon", "tallyman", "typhus"],
    defaultWargear: [
      { id: "blightbringer-plasma-pistol", name: "Plasma pistol", image: "", profiles: [
        { profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
        { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
      ]},
      { id: "cursed-plague-bell", name: "Cursed plague bell", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "0", damage: "2", keywords: ["ANTI-PSYKER 2+", "LETHAL HITS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Sickening Vitality",
        description: "While this model is leading a unit, add 1\" to the Move characteristic of models in that unit and you can re-roll Advance and Charge rolls made for that unit.",
      },
      {
        name: "Tocsin of Misery (Aura)",
        description: "In the Battle-shock step of your opponent's Command phase, if an enemy unit that is below its Starting Strength is within 9\" of this model, that enemy unit must take a Battle-shock test, subtracting 1 from that test if it is a PSYKER unit.",
      },
    ],
  },

  {
    id: "plague-surgeon",
    name: "Plague Surgeon",
    faction: "death-guard",
    image: "",
    points: 50,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["plague-marines"],
    // Can join a Plague Marines unit that already has another leader.
    allowsSecondCharacter: true,
    secondCharacterOptions: ["biologus-putrifier", "foul-blightspawn", "death-guard-icon-bearer", "lord-of-poxes", "malignant-plaguecaster", "noxious-blightbringer", "tallyman"],
    defaultWargear: [
      { id: "plague-surgeon-bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["LETHAL HITS", "PISTOL"] }] },
      { id: "plague-surgeon-balesword", name: "Balesword", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-2", damage: "2", keywords: ["LETHAL HITS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Tainted Narthecium",
        description: "While this model is leading a unit, in your Command phase, you can return 1 destroyed Bodyguard model to that unit.",
      },
      {
        name: "Inflamed Infections",
        description: "At the start of the Fight phase, select one enemy unit within Engagement Range of this model. Until the end of the phase, each time this model makes an attack that targets that unit, an unmodified Hit roll of 5+ scores a Critical Hit. If that unit is Below Half-strength, an unmodified Hit roll of 4+ scores a Critical Hit instead.",
      },
    ],
  },

  {
    id: "sorcerer-on-palanquin-of-nurgle",
    name: "Sorcerer On Palanquin Of Nurgle",
    faction: "death-guard",
    image: "",
    points: 80,
    canAttachTo: [],
    defaultWargear: [
      { id: "bolt-pistol", name: "Bolt pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["PISTOL"] }] },
      { id: "infernal-gaze-focused-witchfire", name: "Infernal Gaze – focused witchfire", image: "", profiles: [{ range: '18"', attacks: "D3", skill: "3+", strength: "5", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "infernal-gaze-witchfire", name: "Infernal Gaze – witchfire", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["PSYCHIC"] }] },
      { id: "force-weapon", name: "Force weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "6", ap: "-1", damage: "D3", keywords: ["PSYCHIC"] }] },
      { id: "nurgling-s-claws-and-teeth", name: "Nurgling's claws and teeth", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "5+", strength: "2", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "combi-bolter", name: "Combi-bolter", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 2"] }] },
      { id: "combi-weapon", name: "Combi-weapon", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["RAPID FIRE 1"] }] },
      { id: "plasma-pistol", name: "Plasma pistol", image: "", profiles: [{ profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] }, { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["PISTOL", "HAZARDOUS"] }] },
      { id: "accursed-weapon", name: "Accursed weapon", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "5", ap: "-2", damage: "1" }] },
      { id: "astartes-chainsword", name: "Astartes chainsword", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1" }] },
      { id: "power-fist", name: "Power fist", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "8", ap: "-2", damage: "2" }] },
    ],
  },

  {
    id: "tallyman",
    name: "Tallyman",
    faction: "death-guard",
    image: "",
    imageCredit: "Alana K.A",
    points: 60,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "4", leadership: "6+", objectiveControl: "1" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["plague-marines"],
    // Can join a Plague Marines unit that already has another leader.
    allowsSecondCharacter: true,
    secondCharacterOptions: ["biologus-putrifier", "foul-blightspawn", "death-guard-icon-bearer", "lord-of-poxes", "malignant-plaguecaster", "noxious-blightbringer", "plague-surgeon"],
    defaultWargear: [
      { id: "tallyman-plasma-pistol", name: "Plasma pistol", image: "", profiles: [
        { profileName: "standard", range: '12"', attacks: "1", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
        { profileName: "supercharge", range: '12"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
      ]},
      { id: "tallyman-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Malicious Calculations",
        description: "While this model is leading a unit, each time a model in that unit makes an attack, you can ignore any or all modifiers to that attack's Ballistic Skill or Weapon Skill characteristics and/or any or all modifiers to the Hit roll.",
      },
      {
        name: "Sevenfold Chant",
        description: "In your Command phase, if this model is on the battlefield, roll 2D6: on a 7+, you gain 1CP.",
      },
    ],
  },

  {
    id: "typhus",
    name: "Typhus",
    faction: "death-guard",
    image: "",
    points: 90,
    stats: { movement: '5"', toughness: "7", save: "2+", wounds: "6", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["DEEP STRIKE", "LEADER"],
    canAttachTo: ["blightlord-terminators", "deathshroud-terminators", "poxwalkers"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["noxious-blightbringer"],
    abilities: [
      {
        name: "The Destroyer Hive",
        description: "While this model is leading a unit, each time a melee attack targets that unit, subtract 1 from the Hit roll.",
      },
      {
        name: "Eater Plague (Psychic)",
        description: "In your Shooting phase, you can select one enemy unit within 18\" of and visible to this PSYKER (excluding units with the Lone Operative ability that are not part of an Attached unit and are not within 12\" of this PSYKER) and roll one D6: on a 1, this PSYKER's unit suffers D3 mortal wounds; on a 2-5, that enemy unit suffers D6 mortal wounds; on a 6, that enemy unit suffers D3+3 mortal wounds.",
      },
    ],
    defaultWargear: [
      { id: "lakrimae-strike", name: "Lakrimae – strike", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "9", ap: "-2", damage: "3", keywords: ["LETHAL HITS"] }] },
      { id: "lakrimae-sweep", name: "Lakrimae – sweep", image: "", profiles: [{ range: "Melee", attacks: "12", skill: "2+", strength: "6", ap: "-1", damage: "1", keywords: ["LETHAL HITS"] }] },
    ],
    wargear: [],
  },

  {
    id: "lord-of-poxes",
    name: "Lord of Poxes",
    faction: "death-guard",
    image: "",
    points: 65,
    stats: { movement: '5"', toughness: "6", save: "3+", wounds: "5", leadership: "6+", objectiveControl: "1", invulnerableSave: "4+" },
    coreAbilities: ["LEADER"],
    canAttachTo: ["plague-marines"],
    allowsSecondCharacter: true,
    secondCharacterOptions: ["biologus-putrifier", "foul-blightspawn", "death-guard-icon-bearer", "noxious-blightbringer", "plague-surgeon", "tallyman"],
    defaultWargear: [
      { id: "plasma-pistol-lord-of-poxes", name: "Plasma pistol", image: "", profiles: [
        { profileName: "standard", range: '12"', attacks: "1", skill: "2+", strength: "7", ap: "-2", damage: "1", keywords: ["PISTOL"] },
        { profileName: "supercharge", range: '12"', attacks: "1", skill: "2+", strength: "8", ap: "-3", damage: "2", keywords: ["HAZARDOUS", "PISTOL"] },
      ] },
      { id: "great-plague-blade", name: "Great plague blade", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "8", ap: "-2", damage: "2", keywords: ["DEVASTATING WOUNDS", "LETHAL HITS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Gift of Poxes",
        description: "Add 3\" to the range of this model's Contagion Range.",
      },
      {
        name: "Shroud of Disease",
        description: "While this model is leading a unit, that unit cannot be targeted by ranged attacks unless the attacking model is within 18\".",
      },
    ],
  },

  {
    id: "rotigus",
    summoned: true,
    name: "Rotigus",
    faction: "death-guard",
    image: "",
    points: 280,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 280 },
    stats: { movement: '7"', toughness: "12", save: "5+", wounds: "22", leadership: "6+", objectiveControl: "5", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D6", "DEEP STRIKE", "FEEL NO PAIN 6+"],
    canAttachTo: [],
    defaultWargear: [
      { id: "streams-of-brackish-filth", name: "Streams of brackish filth", image: "", profiles: [{ range: '12"', attacks: "2D6", skill: "N/A", strength: "8", ap: "-2", damage: "1", keywords: ["DEVASTATING WOUNDS", "IGNORES COVER", "TORRENT"] }] },
      { id: "gnarlrod-strike", name: "Gnarlrod – strike", image: "", profiles: [{ range: "Melee", attacks: "7", skill: "2+", strength: "10", ap: "-3", damage: "3", keywords: ["LETHAL HITS", "PSYCHIC"] }] },
      { id: "gnarlrod-sweep", name: "Gnarlrod – sweep", image: "", profiles: [{ range: "Melee", attacks: "14", skill: "2+", strength: "8", ap: "-1", damage: "1", keywords: ["LETHAL HITS", "PSYCHIC"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Virulent Blessing (Psychic)",
        description: "At the start of the Fight phase, you can select one enemy unit within 24\" and visible to this model. Until the end of the phase, each time an attack made by a PLAGUE LEGIONS model is allocated to a model in that unit, add 1 to the Damage characteristic of that attack.",
      },
      {
        name: "Deluge of Nurgle (Aura)",
        description: "While an enemy unit is within 6\" of this model, subtract 2 from the Move characteristic and subtract 1 from the Objective Control characteristic of models in that unit.",
      },
      {
        name: "Damaged: 1-7 Wounds Remaining",
        description: "While this model has 1-7 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
  },

  {
    id: "great-unclean-one",
    summoned: true,
    name: "Great Unclean One",
    faction: "death-guard",
    image: "",
    points: 265,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 265 },
    laterUnitsPoints: { fromUnit: 3, points: 280 },
    stats: { movement: '7"', toughness: "12", save: "5+", wounds: "20", leadership: "6+", objectiveControl: "5", invulnerableSave: "4+" },
    coreAbilities: ["DEADLY DEMISE D6", "DEEP STRIKE", "FEEL NO PAIN 6+"],
    canAttachTo: [],
    defaultSelectedWargear: ["guo-plague-flail", "guo-bilesword"],
    defaultWargear: [
      { id: "guo-putrid-vomit", name: "Putrid vomit", image: "", profiles: [{ range: '12"', attacks: "D6+3", skill: "N/A", strength: "5", ap: "-2", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
    ],
    wargear: [
      { id: "guo-plague-flail", name: "Plague flail", image: "", wargearGroup: "guo-ranged-slot", profiles: [{ range: '6"', attacks: "D6+1", skill: "3+", strength: "7", ap: "-2", damage: "2" }] },
      { id: "guo-bileblade", name: "Bileblade", image: "", wargearGroup: "guo-ranged-slot", profiles: [{ range: "Melee", attacks: "3", skill: "2+", strength: "6", ap: "-2", damage: "2", keywords: ["EXTRA ATTACKS", "LETHAL HITS"] }] },
      { id: "guo-bilesword", name: "Bilesword", image: "", wargearGroup: "guo-melee-slot", profiles: [
        { profileName: "strike", range: "Melee", attacks: "6", skill: "2+", strength: "10", ap: "-2", damage: "D6+1", keywords: ["LETHAL HITS"] },
        { profileName: "sweep", range: "Melee", attacks: "12", skill: "2+", strength: "7", ap: "-1", damage: "1", keywords: ["LETHAL HITS"] },
      ]},
      { id: "guo-doomsday-bell", name: "Doomsday bell", image: "", wargearGroup: "guo-melee-slot", note: "Reverberating Summons: Each time a model is destroyed by this weapon, you can select one friendly PLAGUEBEARERS unit within 12\" of the bearer and return 1 destroyed Plaguebearer model to that unit.", profiles: [{ range: "Melee", attacks: "6", skill: "2+", strength: "7", ap: "-1", damage: "2", keywords: ["LETHAL HITS"] }] },
    ],
    abilities: [
      {
        name: "Daemon Lord of Nurgle (Aura)",
        description: "While a friendly PLAGUE LEGIONS unit is within 6\" of this model, add 1 to the Toughness characteristic of models in that unit.",
      },
      {
        name: "Nurgle's Rot (Psychic)",
        description: "At the end of your Movement phase, you can select one enemy unit within 12\" of this model. Until the start of your next Movement phase, that unit is rotted. While a unit is rotted, subtract 1 from the Toughness characteristic of models in that unit.",
      },
      {
        name: "Damaged: 1-7 Wounds Remaining",
        description: "While this model has 1-7 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
  },
];
