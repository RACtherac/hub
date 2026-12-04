import type { Unit } from "../../src/types/warhammer";

export const drukhariUnits: Unit[] = [

  {
    id: "corsair-cloud-dancer-band",
    name: "Corsair Cloud Dancer Band",
    faction: "drukhari",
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
    id: "hellions",
    name: "Hellions",
    faction: "drukhari",
    category: "mounted",
    stats: { movement: '14"', toughness: "4", save: "4+", wounds: "2", leadership: "7+", objectiveControl: "1", invulnerableSave: "6+" },
    coreAbilities: ["DEEP STRIKE"],
    points: 90,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 90, 10: 180 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 100, 10: 190 } },
    defaultWargear: [
      { id: "hellions-splinter-pods", name: "Splinter pods", image: "", profiles: [{ range: '18"', attacks: "2", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "TWIN-LINKED"] }] },
      { id: "hellions-hellglaive", name: "Hellglaive", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "2", keywords: ["LANCE", "SUSTAINED HITS 1"] }] },
    ],
    wargear: [
      { id: "hellions-phantasm-grenade-launcher", name: "Phantasm grenade launcher", image: "", sergeantOnly: true, note: "Phantasm Grenade Launcher: The bearer's unit has the SMOKE and GRENADES keywords." },
      { id: "hellions-splinter-pistol-and-power-weapon", name: "Splinter pistol & Power weapon", image: "", sergeantOnly: true, profiles: [
        { profileName: "Splinter pistol", range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] },
        { profileName: "Power weapon", range: "Melee", attacks: "4", skill: "3+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+", "LANCE", "SUSTAINED HITS 1"] },
      ]},
      { id: "hellions-splinter-pistol-and-stunclaw", name: "Splinter pistol & Stunclaw", image: "", sergeantOnly: true, profiles: [
        { profileName: "Splinter pistol", range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] },
        { profileName: "Stunclaw", range: "Melee", attacks: "4", skill: "3+", strength: "3", ap: "-1", damage: "1", keywords: ["DEVASTATING WOUNDS", "LANCE", "PRECISION"] },
      ]},
      { id: "hellions-helliarch-extra-hellglaive", name: "Hellglaive (Helliarch, extra)", image: "", sergeantOnly: true, note: "If the Helliarch is equipped with 1 splinter pistol, it can be equipped with 1 hellglaive (that model's hellglaive cannot be replaced).", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "2", keywords: ["LANCE", "SUSTAINED HITS 1"] }] },
    ],
    wargearGroups: [
      ["hellions-splinter-pistol-and-power-weapon", "hellions-splinter-pistol-and-stunclaw"],
    ],
    sergeantOptionGroups: [
      { label: "Helliarch: Grenade Launcher", ids: ["hellions-phantasm-grenade-launcher"] },
      { label: "Helliarch: Replace hellglaive", ids: ["hellions-splinter-pistol-and-power-weapon", "hellions-splinter-pistol-and-stunclaw"] },
      { label: "Helliarch: Keep a hellglaive (with splinter pistol)", ids: ["hellions-helliarch-extra-hellglaive"] },
    ],
    abilities: [
      {
        name: "Battlefield Butchery (Pain)",
        description: "In the Fight phase, when you select this unit to fight, you can spend 1 Pain token to Empower this unit. While Empowered, add 1 to the Attacks and Strength characteristics of this unit's melee weapons.",
      },
      {
        name: "Skyboard Evasion",
        description: "In your opponent's Movement phase, if an enemy unit ends a move within 8\" of this unit, if this unit is not within Engagement Range of one or more enemy units, this unit can make a Normal move of up to D6\".",
      },
    ],
    ledBy: [],
  },

  {
    id: "reavers",
    name: "Reavers",
    faction: "drukhari",
    category: "mounted",
    stats: { movement: '16"', toughness: "4", save: "4+", wounds: "2", leadership: "7+", objectiveControl: "2", invulnerableSave: "6+" },
    points: 75,
    modelCountOptions: [3, 6],
    pointsByModelCount: { 3: 75, 6: 150 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 3: 85, 6: 160 } },
    defaultWargear: [
      { id: "reavers-splinter-pistol", name: "Splinter pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] }] },
      { id: "reavers-splinter-rifle", name: "Splinter rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT"] }] },
      { id: "reavers-bladevanes", name: "Bladevanes", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["LANCE"] }] },
    ],
    wargear: [
      { id: "reavers-blaster", name: "Blaster", image: "", countable: true, maxCountByModelCount: { 3: 1, 6: 2 }, maxCountReducedByWargear: ["reavers-heat-lance"], profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6+1", keywords: ["ASSAULT"] }] },
      { id: "reavers-heat-lance", name: "Heat lance", image: "", countable: true, maxCountByModelCount: { 3: 1, 6: 2 }, maxCountReducedByWargear: ["reavers-blaster"], profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "14", ap: "-4", damage: "D6", keywords: ["ASSAULT", "MELTA 3"] }] },
      { id: "reavers-cluster-caltrops", name: "Cluster caltrops", image: "", countable: true, maxCountByModelCount: { 3: 1, 6: 2 }, maxCountReducedByWargear: ["reavers-grav-talon"], note: "Cluster Caltrops: Each time you roll to inflict wounds using this unit's Eviscerating Fly-by ability, you can re-roll one D6 for each model in this unit equipped with cluster caltrops." },
      { id: "reavers-grav-talon", name: "Grav-talon", image: "", countable: true, maxCountByModelCount: { 3: 1, 6: 2 }, maxCountReducedByWargear: ["reavers-cluster-caltrops"], note: "Grav-talon: The bearer's melee weapons have an Armour Penetration characteristic of -2 and the [LETHAL HITS] ability." },
    ],
    abilities: [
      {
        name: "Matchless Swiftness (Pain)",
        description: "In your Movement phase, when you select this unit to Advance, you can spend 1 Pain token to Empower this unit. While Empowered, each time this unit Advances, do not make an Advance roll. Instead, until the end of the phase, add 8\" to the Move characteristic of models in this unit.",
      },
      {
        name: "Eviscerating Fly-by",
        description: "Each time this unit ends a Normal or Advance move, you can select one enemy unit (excluding MONSTERS and VEHICLES) that it moved over during that move, then roll one D6 for each model in this unit: for each 4+, that enemy unit suffers 1 mortal wound.",
      },
    ],
    ledBy: [],
  },

  {
    id: "skyweavers",
    name: "Skyweavers",
    faction: "drukhari",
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
    id: "corsair-voidreavers",
    name: "Corsair Voidreavers",
    faction: "drukhari",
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
    ledBy: ["khaarseth", "prince-yriel"],
  },

  {
    id: "kabalite-warriors",
    name: "Kabalite Warriors",
    faction: "drukhari",
    category: "battleline",
    stats: { movement: '7"', toughness: "3", save: "4+", wounds: "1", leadership: "7+", objectiveControl: "2", invulnerableSave: "6+" },
    points: 110,
    modelCountOptions: [10],
    pointsByModelCount: { 10: 110 },
    defaultWargear: [
      { id: "kw-splinter-rifle", name: "Splinter rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT"] }] },
      { id: "kw-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "kw-blast-pistol", name: "Blast pistol", image: "", sergeantOnly: true, profiles: [{ range: '6"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "D3", keywords: ["PISTOL"] }] },
      { id: "kw-splinter-pistol", name: "Splinter pistol", image: "", sergeantOnly: true, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] }] },
      { id: "kw-power-weapon", name: "Power weapon", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+"] }] },
      { id: "kw-blaster", name: "Blaster", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6+1", keywords: ["ASSAULT"] }] },
      { id: "kw-dark-lance", name: "Dark lance", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '36"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+2", keywords: ["HEAVY"] }] },
      { id: "kw-shredder", name: "Shredder", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '18"', attacks: "D6", skill: "N/A", strength: "6", ap: "0", damage: "1", keywords: ["ASSAULT", "TORRENT"] }] },
      { id: "kw-splinter-cannon", name: "Splinter cannon", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "3", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 3+", "HEAVY", "SUSTAINED HITS 1"] }] },
      { id: "kw-kabalite-icon", name: "Kabalite Icon", image: "", sergeantOnly: true, note: "Kabalite Icon: While the bearer's unit is not Battle-shocked, add 1 to the bearer's Objective Control characteristic." },
      { id: "kw-phantasm-grenade-launcher", name: "Phantasm grenade launcher", image: "", sergeantOnly: true, note: "Phantasm Grenade Launcher: The bearer's unit has the SMOKE and GRENADES keywords." },
    ],
    wargearGroups: [
      ["kw-splinter-rifle", "kw-blast-pistol", "kw-splinter-pistol"],
      ["kw-close-combat-weapon", "kw-power-weapon"],
      ["kw-kabalite-icon", "kw-phantasm-grenade-launcher"],
    ],
    sergeantOptionGroups: [
      { label: "Sybarite: Ranged", ids: ["kw-blast-pistol", "kw-splinter-pistol"] },
      { label: "Sybarite: Melee", ids: ["kw-power-weapon"] },
      { label: "Sybarite: Icon or Grenade Launcher", ids: ["kw-kabalite-icon", "kw-phantasm-grenade-launcher"] },
    ],
    abilities: [
      {
        name: "Sadistic Raiders (Pain)",
        description: "In your Shooting phase or the Fight phase, when you select this unit to shoot or fight, you can spend 1 Pain token to Empower this unit. While Empowered, each time a model in this unit makes an attack, re-roll a Wound roll of 1. If the target is within range of an objective marker, you can re-roll the Wound roll instead.",
      },
      {
        name: "Cruel Enforcers",
        description: "At the end of your Command phase, if this unit is within range of an objective marker you control, that objective marker remains under your control until your opponent's Level of Control over that objective marker is greater than yours at the end of a phase.",
      },
    ],
    ledBy: ["archon", "lady-malys"],
  },

  {
    id: "wracks",
    name: "Wracks",
    faction: "drukhari",
    category: "battleline",
    stats: { movement: '7"', toughness: "4", save: "5+", wounds: "2", leadership: "7+", objectiveControl: "2", invulnerableSave: "6+" },
    points: 55,
    modelCountOptions: [5, 8, 10],
    pointsByModelCount: { 5: 55, 8: 90, 10: 110 },
    defaultWargear: [
      { id: "wrack-twin-torturer-s-tools", name: "Twin torturer's tools", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 4+", "TWIN-LINKED"] }] },
    ],
    wargear: [
      { id: "wrack-hexrifle", name: "Hexrifle", image: "", countable: true, maxCountByModelCount: { 5: 1, 8: 1, 10: 2 }, profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "8", ap: "-2", damage: "3", keywords: ["HEAVY", "PRECISION"] }] },
      { id: "wrack-liquifier-gun", name: "Liquifier gun", image: "", countable: true, maxCountByModelCount: { 5: 1, 8: 1, 10: 2 }, profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 3+", "TORRENT"] }] },
      { id: "wrack-ossefactor", name: "Ossefactor", image: "", countable: true, maxCountByModelCount: { 5: 1, 8: 1, 10: 2 }, profiles: [{ range: '24"', attacks: "1", skill: "3+", strength: "2", ap: "-2", damage: "2", keywords: ["ANTI-INFANTRY 4+", "DEVASTATING WOUNDS"] }] },
      { id: "wrack-stinger-pistol", name: "Stinger pistol", image: "", countable: true, maxCountByModelCount: { 5: 1, 8: 1, 10: 2 }, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 2+", "PISTOL"] }] },
      { id: "wrack-power-weapon", name: "Power weapon", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+"] }] },
      { id: "wrack-torturer-s-tools", name: "Torturer's tools", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 4+"] }] },
    ],
    sergeantOptionGroups: [
      { label: "Acothyst: Melee", ids: ["wrack-power-weapon"] },
    ],
    abilities: [
      {
        name: "Experimental Enhancements (Pain)",
        description: "In the Fight phase, when you select this unit to fight, you can spend 1 Pain token to Empower this unit. Each time you do, select one of the following to apply to this unit until the end of the phase: Melee weapons equipped by non-CHARACTER models in this unit have an Attacks characteristic of 3. Melee weapons equipped by non-CHARACTER models in this unit have an Attacks characteristic of 4 and the [HAZARDOUS] ability.",
      },
      {
        name: "Torturer's Craft",
        description: "In your Shooting phase and the Fight phase, after this unit has shot or fought, select one enemy unit (excluding VEHICLES) hit by one or more of those attacks. That unit must take a Battle-shock test.",
      },
    ],
    ledBy: ["haemonculus", "urien-rakarth"],
  },

  {
    id: "wyches",
    name: "Wyches",
    faction: "drukhari",
    category: "battleline",
    stats: { movement: '8"', toughness: "3", save: "6+", wounds: "1", leadership: "7+", objectiveControl: "2", invulnerableSave: "6+", invulnerableNote: "4+ against melee attacks" },
    points: 90,
    modelCountOptions: [10],
    pointsByModelCount: { 10: 90 },
    defaultWargear: [
      { id: "wyches-splinter-pistol", name: "Splinter pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] }] },
      { id: "wyches-hekatarii-blade", name: "Hekatarii blade", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "3", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "wyches-blast-pistol", name: "Blast pistol", image: "", sergeantOnly: true, profiles: [{ range: '6"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D3", keywords: ["PISTOL"] }] },
      { id: "wyches-power-weapon", name: "Power weapon", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+"] }] },
      { id: "wyches-gladiatorial-weapons", name: "Gladiatorial weapons", image: "", countable: true, maxCountByModelCount: { 10: 3 }, profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "4", ap: "-2", damage: "1" }] },
    ],
    wargearGroups: [
      ["wyches-splinter-pistol", "wyches-blast-pistol"],
      ["wyches-hekatarii-blade", "wyches-power-weapon"],
    ],
    sergeantOptionGroups: [
      { label: "Hekatrix: Ranged", ids: ["wyches-blast-pistol"] },
      { label: "Hekatrix: Melee", ids: ["wyches-power-weapon"] },
    ],
    abilities: [
      {
        name: "Acrobatic Gladiators (Pain)",
        description: "At the start of your Charge phase, you can spend 1 Pain token to Empower this unit. While Empowered, this unit is eligible to declare a charge in a turn in which it Advanced or Fell Back.",
      },
      {
        name: "No Escape",
        description: "Each time an enemy unit (excluding MONSTERS and VEHICLES) within Engagement Range of one or more units from your army with this ability Falls Back, all models in that enemy unit must take a Desperate Escape test. When doing so, if that enemy unit is Battle-shocked, subtract 1 from each of those tests.",
      },
    ],
    ledBy: ["lelith-hesperax", "succubus"],
  },

  {
    id: "beastmaster",
    name: "Beastmaster",
    faction: "drukhari",
    category: "infantry",
    points: 120,
    defaultWargear: [
      { id: "splinter-pods", name: "Splinter pods", image: "" },
      { id: "agoniser", name: "Agoniser", image: "" },
    ],
    wargear: [
      { id: "clawed-fiend-fists", name: "Clawed Fiend fists", image: "" },
      { id: "khymerae-talons", name: "Khymerae talons", image: "" },
      { id: "razorwing-feathers", name: "Razorwing feathers", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "corsair-reaver-band",
    name: "Corsair Reaver Band",
    faction: "drukhari",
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
    faction: "drukhari",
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
    faction: "drukhari",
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
    ledBy: ["khaarseth", "prince-yriel"],
  },

  {
    id: "court-of-the-archon",
    name: "Court Of The Archon",
    faction: "drukhari",
    category: "infantry",
    points: 95,
    defaultWargear: [
      { id: "cota-eyeburst", name: "Eyeburst pistol", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "6", ap: "-2", damage: "1", keywords: ["TORRENT"] }] },
      { id: "cota-shardcarbine", name: "Shardcarbine", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT"] }] },
      { id: "cota-splinter-pistol", name: "Splinter pistol", image: "", profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] }] },
      { id: "cota-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
      { id: "cota-shaimeshi-blade", name: "Shaimeshi blade", image: "", profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 2+"] }] },
      { id: "cota-sslyth-battle-blade", name: "Sslyth battle-blade", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-2", damage: "2" }] },
      { id: "cota-ur-ghul-talons", name: "Ur-ghul talons", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "4", ap: "0", damage: "1", keywords: ["SUSTAINED HITS 1"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Deadly Retinue (Pain)",
        description: "At the start of your Shooting phase or at the start of the Fight phase, you can spend 1 Pain token to Empower this unit. While this unit is Empowered: if it contains one or more Lhamaean models, melee weapons equipped by models in this unit have the [LETHAL HITS] ability. If it contains one or more Medusae models, ranged weapons equipped by models in this unit have the [IGNORES COVER] ability. If it contains one or more Sslyth models, each time a melee attack targets this unit, subtract 1 from the Wound roll. If this unit contains one or more Ur-ghul models, this unit has the Fights First ability.",
      },
      {
        name: "Court of the Archon",
        description: "While a CHARACTER model is leading a unit that contains one or more Lhamaean, Medusae, Sslyth and/or Ur-ghul models, that CHARACTER model has the Feel No Pain 4+ ability.",
      },
    ],
    ledBy: [],
  },

  {
    id: "hand-of-the-archon",
    name: "Hand of the Archon",
    faction: "drukhari",
    category: "infantry",
    stats: { movement: '7"', toughness: "3", save: "4+", wounds: "1", leadership: "7+", objectiveControl: "1", invulnerableSave: "6+" },
    coreAbilities: ['SCOUTS 7"'],
    points: 115,
    modelCountOptions: [10],
    pointsByModelCount: { 10: 115 },
    defaultWargear: [
      { id: "hota-splinter-rifle", name: "Splinter rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT"] }] },
      { id: "hota-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "hota-blast-pistol", name: "Blast pistol", image: "", sergeantOnly: true, profiles: [{ range: '6"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "D3", keywords: ["PISTOL"] }] },
      { id: "hota-splinter-pistol-sgt", name: "Splinter pistol", image: "", sergeantOnly: true, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] }] },
      { id: "hota-power-weapon", name: "Power weapon", image: "", sergeantOnly: true, profiles: [{ range: "Melee", attacks: "4", skill: "3+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+"] }] },
      { id: "hota-kabalite-icon", name: "Kabalite Icon", image: "", sergeantOnly: true, note: "Kabalite Icon: While the bearer's unit is not Battle-shocked, add 1 to the bearer's Objective Control characteristic." },
      { id: "hota-phantasm-grenade-launcher", name: "Phantasm grenade launcher", image: "", sergeantOnly: true, note: "Phantasm Grenade Launcher: The bearer's unit has the SMOKE keyword." },
      { id: "hota-blaster", name: "Blaster", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6+1", keywords: ["ASSAULT"] }] },
      { id: "hota-shredder", name: "Shredder", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '18"', attacks: "D6", skill: "N/A", strength: "6", ap: "0", damage: "1", keywords: ["ASSAULT", "TORRENT"] }] },
      { id: "hota-dark-lance", name: "Dark lance", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '36"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+2", keywords: ["HEAVY"] }] },
      { id: "hota-splinter-cannon", name: "Splinter cannon", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "3", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 3+", "HEAVY", "SUSTAINED HITS 1"] }] },
      { id: "hota-stinger-pistol", name: "Stinger pistol", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 2+", "PISTOL"] }] },
      { id: "hota-shardcarbine", name: "Shardcarbine", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT"] }] },
      { id: "hota-pain-sculptors", name: "Pain sculptors", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "4", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 4+", "TWIN-LINKED"] }] },
      { id: "hota-splinter-pistol-and-razorflail", name: "Splinter pistol & Razorflail", image: "", countable: true, maxCountByModelCount: { 10: 1 }, profiles: [
        { profileName: "Splinter pistol", range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] },
        { profileName: "Razorflail", range: "Melee", attacks: "4", skill: "3+", strength: "4", ap: "-2", damage: "1" },
      ]},
      { id: "hota-stimm-needler", name: "Stimm-needler", image: "", countable: true, maxCountByModelCount: { 10: 1 }, note: "Stimm-needler: Once per turn, the first time a saving throw is failed for a model in the bearer's unit, change the Damage characteristic of that attack to 0. This model's splinter rifle cannot be replaced." },
    ],
    wargearGroups: [
      ["hota-blast-pistol", "hota-splinter-pistol-sgt"],
      ["hota-kabalite-icon", "hota-phantasm-grenade-launcher"],
      ["hota-blaster", "hota-shredder"],
      ["hota-dark-lance", "hota-splinter-cannon"],
    ],
    sergeantOptionGroups: [
      { label: "Archsybarite: Ranged", ids: ["hota-blast-pistol", "hota-splinter-pistol-sgt"] },
      { label: "Archsybarite: Melee", ids: ["hota-power-weapon"] },
      { label: "Archsybarite: Icon or Grenade Launcher", ids: ["hota-kabalite-icon", "hota-phantasm-grenade-launcher"] },
    ],
    abilities: [
      {
        name: "Assassins' Poisons (Pain)",
        description: "In your Shooting phase or the Fight phase, when you select this unit to shoot or fight, you can spend 1 Pain token to Empower this unit. While Empowered, weapons equipped by models in this unit (excluding blast pistols, blasters and dark lances) have the [LETHAL HITS] and [PRECISION] abilities.",
      },
      {
        name: "Archon's Will",
        description: "At the start of the first battle round, select one objective marker on the battlefield. Until the end of the battle, while this unit is within range of that objective marker, unless this unit is Battle-shocked, models in this unit have a 5+ invulnerable save and an Objective Control characteristic of 3.",
      },
      {
        name: "Archon's Retinue",
        description: "If this unit has a Leader unit attached to it during the Declare Battle Formations step, that Leader unit gains the Scouts 7\" ability.",
      },
    ],
    ledBy: ["archon", "lady-malys"],
  },

  {
    id: "grotesques",
    name: "Grotesques",
    faction: "drukhari",
    category: "infantry",
    points: 80,
    defaultWargear: [
      { id: "monstrous-weapons", name: "Monstrous weapons", image: "" },
    ],
    wargear: [
      { id: "liquifier-gun", name: "Liquifier gun", image: "" },
    ],
    ledBy: [],
  },

  {
    id: "incubi",
    name: "Incubi",
    faction: "drukhari",
    category: "infantry",
    modelStats: [
      { name: "Klaivex", stats: { movement: '7"', toughness: "3", save: "3+", wounds: "2", leadership: "6+", objectiveControl: "1", invulnerableSave: "5+" } },
      { name: "Incubi", stats: { movement: '7"', toughness: "3", save: "3+", wounds: "1", leadership: "6+", objectiveControl: "1", invulnerableSave: "5+" } },
    ],
    points: 90,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 90, 10: 180 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 100, 10: 190 } },
    defaultWargear: [
      { id: "incubi-klaive", name: "Klaive", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-2", damage: "2" }] },
    ],
    wargear: [
      { id: "incubi-demiklaives", name: "Demiklaives", image: "", sergeantOnly: true, profiles: [
        { profileName: "single blade", range: "Melee", attacks: "4", skill: "3+", strength: "5", ap: "-2", damage: "2" },
        { profileName: "dual blades", range: "Melee", attacks: "6", skill: "3+", strength: "4", ap: "-2", damage: "1" },
      ]},
      { id: "incubi-shrine-token", name: "Incubi Shrine token", image: "", countable: true, maxCountByModelCount: { 5: 1, 10: 2 }, note: "Incubi Shrine Token: Once per battle for each Incubi Shrine token this unit has, you can change the result of one Hit roll or one Wound roll made for a Klaivex or Incubi model in this unit to an unmodified 6." },
    ],
    sergeantOptionGroups: [
      { label: "Klaivex: Melee", ids: ["incubi-demiklaives"] },
    ],
    abilities: [
      {
        name: "Incubi Shrine Token",
        description: "Once per battle for each Incubi Shrine token this unit has, you can change the result of one Hit roll or one Wound roll made for a Klaivex or Incubi model in this unit to an unmodified 6.\n\nDesigner's Note: Place an Incubi Shrine token next to the unit for each Incubi Shrine token it has, removing one each time this ability is used.",
      },
      {
        name: "Decapitating Strikes (Pain)",
        description: "In the Fight phase, when you select this unit to fight, you can spend 1 Pain token to Empower this unit. While Empowered, each time a model in this unit makes a melee attack that targets an INFANTRY unit, that attack has the [DEVASTATING WOUNDS] ability.",
      },
      {
        name: "Tormentors",
        description: "At the start of the Fight phase, each enemy unit within Engagement Range of one or more units with this ability must take a Battle-shock test. Each time a model in this unit makes a melee attack that targets a Battle-shocked unit, add 1 to the Hit roll.",
      },
    ],
    ledBy: ["archon", "drazhar", "lady-malys"],
  },

  {
    id: "mandrakes",
    name: "Mandrakes",
    faction: "drukhari",
    category: "infantry",
    stats: { movement: '8"', toughness: "3", save: "7+", wounds: "1", leadership: "7+", objectiveControl: "1", invulnerableSave: "5+" },
    coreAbilities: ["DEEP STRIKE", "INFILTRATORS", "STEALTH"],
    points: 80,
    modelCountOptions: [5, 10],
    pointsByModelCount: { 5: 80, 10: 160 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 5: 90, 10: 170 } },
    defaultWargear: [
      { id: "mandrakes-baleblast", name: "Baleblast", image: "", profiles: [{ range: '18"', attacks: "2", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["ASSAULT", "DEVASTATING WOUNDS", "IGNORES COVER"] }] },
      { id: "mandrakes-glimmersteel-blade", name: "Glimmersteel blade", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["DEVASTATING WOUNDS"] }] },
    ],
    wargear: [],
    abilities: [
      {
        name: "Fade Away (Pain)",
        description: "At the end of your opponent's Fight phase, if this unit is not within Engagement Range of one or more enemy units, you can spend 1 Pain token to Empower this unit. Each time you do, remove this unit from the battlefield and place it into Strategic Reserves.",
      },
      {
        name: "Shade Weavers",
        description: "This unit cannot be targeted by ranged attacks unless the attacking model is within 18\".",
      },
    ],
    ledBy: [],
  },

  {
    id: "scourges",
    name: "Scourges with Heavy Weapons",
    faction: "drukhari",
    category: "infantry",
    stats: { movement: '14"', toughness: "3", save: "4+", wounds: "1", leadership: "7+", objectiveControl: "1", invulnerableSave: "5+" },
    coreAbilities: ["DEEP STRIKE"],
    points: 110,
    modelCountOptions: [5],
    pointsByModelCount: { 5: 110 },
    laterUnitsPoints: { fromUnit: 3, points: 120 },
    defaultWargear: [
      { id: "scourge-splinter-cannon", name: "Splinter cannon", image: "", profiles: [{ range: '36"', attacks: "3", skill: "4+", strength: "3", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 3+", "HEAVY", "SUSTAINED HITS 1"] }] },
      { id: "scourge-shardcarbine", name: "Shardcarbine", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT"] }] },
      { id: "scourge-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "scourge-blast-pistol-and-power-weapon", name: "Blast pistol & Power weapon", image: "", sergeantOnly: true, profiles: [
        { profileName: "Blast pistol", range: '6"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "D3", keywords: ["PISTOL"] },
        { profileName: "Power weapon", range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+"] },
      ]},
      { id: "scourge-splinter-pistol-and-power-weapon", name: "Splinter pistol & Power weapon", image: "", sergeantOnly: true, profiles: [
        { profileName: "Splinter pistol", range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] },
        { profileName: "Power weapon", range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+"] },
      ]},
      { id: "scourge-blaster", name: "Blaster", image: "", countable: true, maxCountByModelCount: { 5: 4 }, maxCountReducedByWargear: ["scourge-dark-lance", "scourge-haywire-blaster", "scourge-heat-lance", "scourge-shredder"], profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6+1", keywords: ["ASSAULT"] }] },
      { id: "scourge-dark-lance", name: "Dark lance", image: "", points: 5, countable: true, maxCountByModelCount: { 5: 4 }, maxCountReducedByWargear: ["scourge-blaster", "scourge-haywire-blaster", "scourge-heat-lance", "scourge-shredder"], profiles: [{ range: '36"', attacks: "1", skill: "4+", strength: "12", ap: "-3", damage: "D6+2", keywords: ["HEAVY"] }] },
      { id: "scourge-haywire-blaster", name: "Haywire blaster", image: "", points: 5, countable: true, maxCountByModelCount: { 5: 4 }, maxCountReducedByWargear: ["scourge-blaster", "scourge-dark-lance", "scourge-heat-lance", "scourge-shredder"], profiles: [{ range: '24"', attacks: "2", skill: "4+", strength: "3", ap: "-1", damage: "3", keywords: ["ANTI-VEHICLE 4+", "DEVASTATING WOUNDS", "HEAVY"] }] },
      { id: "scourge-heat-lance", name: "Heat lance", image: "", countable: true, maxCountByModelCount: { 5: 4 }, maxCountReducedByWargear: ["scourge-blaster", "scourge-dark-lance", "scourge-haywire-blaster", "scourge-shredder"], profiles: [{ range: '18"', attacks: "1", skill: "4+", strength: "14", ap: "-4", damage: "D6", keywords: ["ASSAULT", "HEAVY", "MELTA 3"] }] },
      { id: "scourge-shredder", name: "Shredder", image: "", countable: true, maxCountByModelCount: { 5: 4 }, maxCountReducedByWargear: ["scourge-blaster", "scourge-dark-lance", "scourge-haywire-blaster", "scourge-heat-lance"], profiles: [{ range: '18"', attacks: "D6", skill: "N/A", strength: "6", ap: "0", damage: "1", keywords: ["ASSAULT", "TORRENT"] }] },
    ],
    wargearGroups: [
      ["scourge-blast-pistol-and-power-weapon", "scourge-splinter-pistol-and-power-weapon"],
    ],
    sergeantOptionGroups: [
      { label: "Solarite: Replace shardcarbine", ids: ["scourge-blast-pistol-and-power-weapon", "scourge-splinter-pistol-and-power-weapon"] },
    ],
    abilities: [
      {
        name: "Winged Strike (Pain)",
        description: "In your Shooting phase, when you select this unit to shoot, you can spend 1 Pain token to Empower this unit. While Empowered, each time a model in this unit makes a ranged attack, you can re-roll the Hit roll.",
      },
      {
        name: "Airborne Evasion",
        description: "In your Shooting phase, after this unit has shot, if it is not within Engagement Range of one or more enemy units, it can make a Normal move of up to 6\". If it does, until the end of the turn, this unit is not eligible to declare a charge.",
      },
    ],
    ledBy: [],
  },

  {
    id: "scourges-with-shardcarbines",
    name: "Scourges with Shardcarbines",
    faction: "drukhari",
    category: "infantry",
    stats: { movement: '14"', toughness: "3", save: "4+", wounds: "1", leadership: "7+", objectiveControl: "1", invulnerableSave: "5+" },
    coreAbilities: ["DEEP STRIKE"],
    points: 75,
    modelCountOptions: [5],
    pointsByModelCount: { 5: 75 },
    laterUnitsPoints: { fromUnit: 3, points: 85 },
    defaultWargear: [
      { id: "ssc-shardcarbine", name: "Shardcarbine", image: "", profiles: [{ range: '18"', attacks: "3", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT"] }] },
      { id: "ssc-close-combat-weapon", name: "Close combat weapon", image: "", profiles: [{ range: "Melee", attacks: "2", skill: "3+", strength: "3", ap: "0", damage: "1" }] },
    ],
    wargear: [
      { id: "ssc-blast-pistol-and-power-weapon", name: "Blast pistol & Power weapon", image: "", sergeantOnly: true, profiles: [
        { profileName: "Blast pistol", range: '6"', attacks: "1", skill: "3+", strength: "8", ap: "-3", damage: "D3", keywords: ["PISTOL"] },
        { profileName: "Power weapon", range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+"] },
      ]},
      { id: "ssc-splinter-pistol-and-power-weapon", name: "Splinter pistol & Power weapon", image: "", sergeantOnly: true, profiles: [
        { profileName: "Splinter pistol", range: '12"', attacks: "1", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "PISTOL"] },
        { profileName: "Power weapon", range: "Melee", attacks: "3", skill: "3+", strength: "3", ap: "-2", damage: "1", keywords: ["ANTI-INFANTRY 3+"] },
      ]},
      { id: "ssc-blaster", name: "Blaster", image: "", countable: true, maxCountByModelCount: { 5: 1 }, maxCountReducedByWargear: ["ssc-shredder"], profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "8", ap: "-4", damage: "D6+1", keywords: ["ASSAULT"] }] },
      { id: "ssc-shredder", name: "Shredder", image: "", countable: true, maxCountByModelCount: { 5: 1 }, maxCountReducedByWargear: ["ssc-blaster"], profiles: [{ range: '18"', attacks: "D6", skill: "N/A", strength: "6", ap: "0", damage: "1", keywords: ["ASSAULT", "TORRENT"] }] },
    ],
    wargearGroups: [
      ["ssc-blast-pistol-and-power-weapon", "ssc-splinter-pistol-and-power-weapon"],
    ],
    sergeantOptionGroups: [
      { label: "Solarite: Replace shardcarbine", ids: ["ssc-blast-pistol-and-power-weapon", "ssc-splinter-pistol-and-power-weapon"] },
    ],
    abilities: [
      {
        name: "Swooping Descent (Pain)",
        description: "In your Movement phase, you can spend 1 Pain token to Empower this unit. While Empowered, each time a model in this unit is set up on the battlefield using the Deep Strike ability, it can be set up anywhere on the battlefield that is more than 6\" horizontally away from all enemy units. When doing so, if this unit is set up within 8\" of one or more enemy units, until the end of the turn, it is not eligible to declare a charge.",
      },
      {
        name: "Murderous Crossfire",
        description: "After this unit has shot, select one enemy unit hit by one or more of those attacks. Until the end of the phase, each time a friendly DRUKHARI unit makes a ranged attack that targets that enemy unit, improve the Armour Penetration characteristic of that attack by 1. The same enemy unit can only be affected by this ability once per turn.",
      },
    ],
    ledBy: [],
  },

  {
    id: "troupe",
    name: "Troupe",
    faction: "drukhari",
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
    id: "ravager",
    name: "Ravager",
    faction: "drukhari",
    category: "vehicle",
    stats: { movement: '14"', toughness: "9", save: "4+", wounds: "11", leadership: "7+", objectiveControl: "3", invulnerableSave: "6+" },
    coreAbilities: ["DEADLY DEMISE D3", "DEEP STRIKE"],
    points: 110,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 110 },
    defaultWargear: [
      { id: "ravager-disintegrator-cannons", name: "3x Disintegrator cannon", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "6", ap: "-3", damage: "2" }] },
      { id: "ravager-bladevanes", name: "Bladevanes", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "ravager-dark-lance", name: "Dark lance (replaces a disintegrator cannon)", image: "", points: 5, countable: true, maxCountByModelCount: { 1: 3 }, profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "12", ap: "-3", damage: "D6+2" }] },
    ],
    abilities: [
      {
        name: "Agonising Suppression (Pain)",
        description: "In your Shooting phase, when you select this model to shoot, you can spend 1 Pain token to Empower this model. While Empowered, after this model has shot, select one enemy unit hit by one or more of those attacks. Until the start of your next turn, that enemy unit is suppressed. While a unit is suppressed, each time a model in that unit makes an attack, subtract 1 from the Hit roll.",
      },
      {
        name: "Eradicate the Foe",
        description: "Each time this model makes an attack that targets an enemy unit that is at its Starting Strength, you can re-roll the Hit roll.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time it makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "raven-strike-fighter",
    name: "Raven Strike Fighter",
    faction: "drukhari",
    category: "vehicle",
    points: 130,
    defaultWargear: [
      { id: "dark-lance", name: "Dark lance", image: "" },
      { id: "splinterstorm-cannon", name: "Splinterstorm cannon", image: "" },
      { id: "bladed-wings", name: "Bladed wings", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "razorwing-jetfighter",
    name: "Razorwing Jetfighter",
    faction: "drukhari",
    category: "vehicle",
    stats: { movement: "-", toughness: "8", save: "4+", wounds: "10", leadership: "7+", objectiveControl: "-", invulnerableSave: "6+" },
    coreAbilities: ["DEADLY DEMISE D3", "STEALTH"],
    points: 170,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 170 },
    defaultWargear: [
      { id: "razorwing-missiles", name: "Razorwing missiles", image: "", profiles: [
        { profileName: "► Razorwing missiles – monoscythe missiles", range: '48"', attacks: "D6", skill: "3+", strength: "6", ap: "-1", damage: "2", keywords: ["BLAST"] },
        { profileName: "► Razorwing missiles – neurotoxin missiles", range: '48"', attacks: "D6+3", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 2+", "BLAST"] },
        { profileName: "► Razorwing missiles – shatterfield missiles", range: '48"', attacks: "D6", skill: "3+", strength: "7", ap: "-2", damage: "1", keywords: ["BLAST"] },
      ]},
      { id: "razorwing-bladed-wings", name: "Bladed wings", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "razorwing-dark-lance", name: "2x Dark lance", image: "", profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "12", ap: "-3", damage: "D6+2" }] },
      { id: "razorwing-disintegrator-cannon", name: "2x Disintegrator cannon", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "6", ap: "-3", damage: "2" }] },
      { id: "razorwing-twin-splinter-rifle", name: "Twin splinter rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "RAPID FIRE 2", "TWIN-LINKED"] }] },
      { id: "razorwing-splinter-cannon", name: "Splinter cannon", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "3", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 3+", "SUSTAINED HITS 1"] }] },
    ],
    wargearGroups: [
      ["razorwing-dark-lance", "razorwing-disintegrator-cannon"],
      ["razorwing-twin-splinter-rifle", "razorwing-splinter-cannon"],
    ],
    defaultSelectedWargear: ["razorwing-dark-lance", "razorwing-twin-splinter-rifle"],
    abilities: [
      {
        name: "Nowhere to Run (Pain)",
        description: "In your Shooting phase, when you select this unit to shoot, you can spend 1 Pain token to Empower this unit. While Empowered, after this unit has shot, select one enemy unit (excluding MONSTERS and VEHICLES) hit by one or more of those attacks; until the start of your next turn, that enemy unit is pinned. While a unit is pinned, subtract 2 from that unit's Move characteristic and subtract 2 from Charge rolls made for that unit.",
      },
      {
        name: "Ground Attack Craft",
        description: "Each time a model in this unit makes a ranged attack that targets an enemy unit (excluding units that can FLY), add 1 to the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "reaper",
    name: "Reaper",
    faction: "drukhari",
    category: "vehicle",
    points: 95,
    defaultWargear: [
      { id: "storm-vortex-projector-beam", name: "Storm vortex projector – beam", image: "" },
      { id: "storm-vortex-projector-blast", name: "Storm vortex projector – blast", image: "" },
      { id: "bladevanes", name: "Bladevanes", image: "" },
      { id: "prow-blade", name: "Prow blade", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "voidraven-bomber",
    name: "Voidraven Bomber",
    faction: "drukhari",
    category: "vehicle",
    stats: { movement: "-", toughness: "9", save: "4+", wounds: "12", leadership: "7+", objectiveControl: "-", invulnerableSave: "6+" },
    coreAbilities: ["DEADLY DEMISE D3", "STEALTH"],
    points: 245,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 245 },
    defaultWargear: [
      { id: "vb-bladed-wings", name: "Bladed wings", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "6", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "vb-void-lance", name: "2x Void lance", image: "", profiles: [{ range: '36"', attacks: "2", skill: "3+", strength: "14", ap: "-4", damage: "D6+2" }] },
      { id: "vb-dark-scythe", name: "2x Dark scythe", image: "", profiles: [{ range: '24"', attacks: "6", skill: "3+", strength: "8", ap: "-4", damage: "2" }] },
      { id: "vb-voidraven-missiles", name: "Voidraven missiles", image: "", profiles: [
        { profileName: "► Voidraven missiles – implosion missiles", range: '48"', attacks: "D3", skill: "3+", strength: "9", ap: "-2", damage: "3", keywords: ["BLAST"] },
        { profileName: "► Voidraven missiles – shatterfield missiles", range: '48"', attacks: "D6", skill: "3+", strength: "7", ap: "-1", damage: "1", keywords: ["BLAST"] },
      ]},
    ],
    wargearGroups: [
      ["vb-void-lance", "vb-dark-scythe"],
    ],
    defaultSelectedWargear: ["vb-void-lance"],
    abilities: [
      {
        name: "Nowhere to Hide (Pain)",
        description: "In your Shooting phase, when you select this unit to shoot, you can spend 1 Pain token to Empower this unit. While Empowered, after this unit has shot, select one enemy unit hit by one or more of those attacks. Until the end of the phase, that enemy unit cannot have the Benefit of Cover.",
      },
      {
        name: "Void Mine",
        description: "At the end of your opponent's Fight phase, select one visible enemy model (excluding Lone Operative units) within 24\" of this unit, and roll one D6 for each enemy unit within D6\" of that model: for each 4+, that unit suffers D6 mortal wounds.",
      },
      {
        name: "Damaged: 1-4 Wounds Remaining",
        description: "While this model has 1-4 wounds remaining, each time this model makes an attack, subtract 1 from the Hit roll.",
      },
    ],
    ledBy: [],
  },

  {
    id: "voidweaver",
    name: "Voidweaver",
    faction: "drukhari",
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
    id: "cronos",
    name: "Cronos",
    faction: "drukhari",
    category: "monster",
    stats: { movement: '7"', toughness: "7", save: "3+", wounds: "7", leadership: "7+", objectiveControl: "2", invulnerableSave: "6+" },
    coreAbilities: ["DEADLY DEMISE 1", "FEEL NO PAIN 5+"],
    points: 55,
    modelCountOptions: [1, 2],
    pointsByModelCount: { 1: 55, 2: 100 },
    defaultWargear: [
      { id: "cronos-spirit-syphon", name: "Spirit syphon", image: "", profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "5", ap: "-1", damage: "1", keywords: ["IGNORES COVER", "TORRENT"] }] },
      { id: "cronos-spirit-leech-tentacles", name: "Spirit-leech tentacles", image: "", profiles: [{ range: "Melee", attacks: "6", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 2+"] }] },
    ],
    wargear: [
      { id: "cronos-spirit-vortex", name: "Spirit vortex", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, profiles: [{ range: '18"', attacks: "D6", skill: "3+", strength: "5", ap: "-1", damage: "1", keywords: ["BLAST", "IGNORES COVER"] }] },
    ],
    abilities: [
      {
        name: "Pain Parasite (Pain)",
        description: "In your Shooting phase or the Fight phase, when you select this unit to shoot or fight, you can spend 1 Pain token to Empower this unit. While Empowered, each time this unit shoots or fights, after it has resolved its attacks, if one or more enemy models were destroyed as a result of those attacks, one model in this unit regains up to 3 lost wounds (if all models in this unit have their starting number of wounds and this unit is below its Starting Strength, 1 model is returned to this unit with 3 wounds remaining).",
      },
      {
        name: "Pain Engine (Aura)",
        description: "Each time you spend 1 Pain token to Empower a friendly unit within 9\" of this unit, roll one D6, adding 1 to the result if one or more models in this unit are not equipped with a spirit vortex: on a 5+, you gain 1 Pain token.\n\nDesigner's Note: Pain tokens you spend for reasons other than Empowering a unit do not trigger this ability.",
      },
    ],
    ledBy: [],
  },

  {
    id: "talos",
    name: "Talos",
    faction: "drukhari",
    category: "monster",
    stats: { movement: '7"', toughness: "7", save: "3+", wounds: "7", leadership: "7+", objectiveControl: "2", invulnerableSave: "6+" },
    coreAbilities: ["DEADLY DEMISE 1", "FEEL NO PAIN 5+"],
    points: 70,
    modelCountOptions: [1, 2],
    pointsByModelCount: { 1: 70, 2: 140 },
    laterUnitsPoints: { fromUnit: 3, pointsByModelCount: { 1: 80, 2: 150 } },
    defaultWargear: [
      { id: "talos-twin-splinter-cannon", name: "Twin splinter cannon", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "3", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 3+", "SUSTAINED HITS 1", "TWIN-LINKED"] }] },
      { id: "talos-macro-scalpels", name: "2x Macro-scalpel", image: "", profiles: [{ range: "Melee", attacks: "5", skill: "3+", strength: "7", ap: "-2", damage: "2" }] },
    ],
    wargear: [
      // Replace twin splinter cannon (per model)
      { id: "talos-stinger-pod", name: "Stinger pod", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["talos-twin-haywire-blaster", "talos-twin-heat-lance"], profiles: [{ range: '24"', attacks: "2D6", skill: "3+", strength: "5", ap: "0", damage: "1" }] },
      { id: "talos-twin-haywire-blaster", name: "Twin haywire blaster", image: "", points: 5, countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["talos-stinger-pod", "talos-twin-heat-lance"], profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "3", ap: "-1", damage: "3", keywords: ["ANTI-VEHICLE 4+", "DEVASTATING WOUNDS", "TWIN-LINKED"] }] },
      { id: "talos-twin-heat-lance", name: "Twin heat lance", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["talos-stinger-pod", "talos-twin-haywire-blaster"], profiles: [{ range: '18"', attacks: "1", skill: "3+", strength: "14", ap: "-4", damage: "D6", keywords: ["ASSAULT", "MELTA 3", "TWIN-LINKED"] }] },
      // Replace one macro-scalpel (per model)
      { id: "talos-ichor-injector", name: "Talos ichor injector", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["talos-twin-liquifier-gun"], profiles: [{ range: "Melee", attacks: "1", skill: "2+", strength: "8", ap: "-2", damage: "D6", keywords: ["EXTRA ATTACKS"] }] },
      { id: "talos-twin-liquifier-gun", name: "Twin liquifier gun", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["talos-ichor-injector"], profiles: [{ range: '12"', attacks: "D6", skill: "N/A", strength: "4", ap: "-1", damage: "1", keywords: ["ANTI-INFANTRY 3+", "TORRENT", "TWIN-LINKED"] }] },
      // Replace the other macro-scalpel (per model)
      { id: "talos-chain-flails", name: "Chain-flails", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["talos-gauntlet"], profiles: [{ range: "Melee", attacks: "8", skill: "3+", strength: "6", ap: "-1", damage: "1" }] },
      { id: "talos-gauntlet", name: "Talos gauntlet", image: "", countable: true, maxCountByModelCount: { 1: 1, 2: 2 }, maxCountReducedByWargear: ["talos-chain-flails"], profiles: [{ range: "Melee", attacks: "5", skill: "4+", strength: "9", ap: "-2", damage: "3" }] },
    ],
    abilities: [
      {
        name: "Mindless Killing Machines (Pain)",
        description: "At the start of the Fight phase, you can spend 1 Pain token to Empower this unit. While Empowered, each time a model in this unit is destroyed by a melee attack, if that model has not fought this phase, roll one D6. On a 2+, do not remove it from play; that destroyed model can fight after the attacking unit has finished making its attacks, and it is then removed from play.",
      },
      {
        name: "Devoted to Pain",
        description: "If a model in this unit is equipped with 2 macro-scalpels, those weapons have the [TWIN-LINKED] ability.",
      },
      {
        name: "Torture Device",
        description: "Each time this unit destroys an enemy unit, you gain 1 additional Pain token.",
      },
    ],
    ledBy: [],
  },

  {
    id: "raider",
    name: "Raider",
    faction: "drukhari",
    category: "transport",
    stats: { movement: '14"', toughness: "8", save: "4+", wounds: "10", leadership: "7+", objectiveControl: "2", invulnerableSave: "6+" },
    coreAbilities: ["DEADLY DEMISE D3", "DEEP STRIKE", "FIRING DECK 11"],
    points: 75,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 75 },
    laterUnitsPoints: { fromUnit: 4, points: 85 },
    transportCapacity: 11,
    defaultWargear: [
      { id: "raider-bladevanes-and-chainsnares", name: "Bladevanes and chainsnares", image: "", profiles: [{ range: "Melee", attacks: "D3+3", skill: "4+", strength: "6", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "raider-dark-lance", name: "Dark lance", image: "", profiles: [{ range: '36"', attacks: "1", skill: "3+", strength: "12", ap: "-3", damage: "D6+2" }] },
      { id: "raider-disintegrator-cannon", name: "Disintegrator cannon", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "6", ap: "-3", damage: "2" }] },
    ],
    wargearGroups: [
      ["raider-dark-lance", "raider-disintegrator-cannon"],
    ],
    defaultSelectedWargear: ["raider-dark-lance"],
    abilities: [
      {
        name: "Splinter Racks (Pain)",
        description: "In your Shooting phase, when you select this model to shoot, you can spend 1 Pain token to Empower this model. While Empowered, if one or more units are embarked within this model, each time this model makes an attack with a ranged weapon that has the [ANTI] ability, you can re-roll the Hit roll.",
      },
      {
        name: "Vanguard of the Dark City",
        description: "At the start of your Command phase, select one of the abilities in the Vanguard of the Dark City section (Masters of the Shadowed Sky, Speed of the Kill, Visions of Butchery or Aethersails) for this model. Until the start of your next Command phase, this model has that ability.",
      },
      {
        name: "Masters of the Shadowed Sky",
        description: "At the end of your Command phase, if this model is within range of an objective marker you control, and if one or more KABALITE WARRIORS units are embarked within it, that objective marker remains under your control until your opponent's Level of Control over that objective marker is greater than yours at the end of a phase.",
      },
      {
        name: "Speed of the Kill",
        description: "Each time a WYCHES unit disembarks from this model (excluding Emergency Disembarkations), models in that WYCHES unit must be set up wholly within 6\" of this model.",
      },
      {
        name: "Visions of Butchery",
        description: "While one or more WRACKS units are embarked within this model, for each WRACKS model embarked within this model, add 1 to the Attacks characteristic of this model's bladevanes and chainsnares.",
      },
      {
        name: "Aethersails",
        description: "While one or more DRUKHARI units are embarked within this model, you can re-roll Advance and Charge rolls made for this model.",
      },
    ],
    ledBy: [],
  },

  {
    id: "starweaver",
    name: "Starweaver",
    faction: "drukhari",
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
    id: "tantalus",
    name: "Tantalus",
    faction: "drukhari",
    category: "transport",
    points: 230,
    defaultWargear: [
      { id: "pulse-disintegrators", name: "Pulse disintegrators", image: "" },
      { id: "dire-scythe-blades", name: "Dire scythe blades", image: "" },
    ],
    wargear: [],
    ledBy: [],
  },

  {
    id: "venom",
    name: "Venom",
    faction: "drukhari",
    category: "transport",
    stats: { movement: '14"', toughness: "6", save: "4+", wounds: "6", leadership: "7+", objectiveControl: "1", invulnerableSave: "6+" },
    coreAbilities: ["DEADLY DEMISE 1", "DEEP STRIKE", "FIRING DECK 6", "STEALTH"],
    points: 65,
    modelCountOptions: [1],
    pointsByModelCount: { 1: 65 },
    laterUnitsPoints: { fromUnit: 4, points: 75 },
    transportCapacity: 6,
    defaultWargear: [
      { id: "venom-bladevanes", name: "Bladevanes", image: "", profiles: [{ range: "Melee", attacks: "3", skill: "4+", strength: "5", ap: "-1", damage: "1" }] },
    ],
    wargear: [
      { id: "venom-twin-splinter-rifle", name: "Twin splinter rifle", image: "", profiles: [{ range: '24"', attacks: "2", skill: "3+", strength: "2", ap: "0", damage: "1", keywords: ["ANTI-INFANTRY 3+", "ASSAULT", "RAPID FIRE 2", "TWIN-LINKED"] }] },
      { id: "venom-splinter-cannon", name: "Splinter cannon", image: "", profiles: [{ range: '36"', attacks: "3", skill: "3+", strength: "3", ap: "-1", damage: "2", keywords: ["ANTI-INFANTRY 3+", "SUSTAINED HITS 1"] }] },
    ],
    wargearGroups: [
      ["venom-twin-splinter-rifle", "venom-splinter-cannon"],
    ],
    defaultSelectedWargear: ["venom-twin-splinter-rifle"],
    abilities: [
      {
        name: "Rapid Deployment (Pain)",
        description: "In your Movement phase, when you select this model to Advance, you can spend 1 Pain token to Empower this model. While Empowered, units can disembark from this model after it has Advanced. Units that do so make a shock disembark move (Core Rules, 18.07) for that disembarkation.",
      },
      {
        name: "Aerialists",
        description: "At the end of the Fight phase, if there are no models currently embarked within this TRANSPORT, you can select one friendly DRUKHARI INFANTRY unit that has 6 or fewer models that is wholly within 6\" of this TRANSPORT (you cannot select a unit that can FLY). Unless that unit is within Engagement Range of one or more enemy units, it can embark within this TRANSPORT. That unit can embark within this TRANSPORT in a turn it disembarked from a TRANSPORT.",
      },
      {
        name: "Transport",
        description: "This model has a transport capacity of 6 DRUKHARI INFANTRY models (excluding JUMP PACK models). Before the battle, at the start of the Declare Battle Formations step, you can select one KABALITE WARRIORS, HAND OF THE ARCHON or WYCHES unit from your army that has not already been split. If you do, that unit is split into two units, each containing as equal a number of models as possible (when splitting a unit in this way, make a note of which models form each of the two new units). One of these units must start the battle embarked within this model; the other can start the battle embarked within another TRANSPORT, or it can be deployed as a separate unit.",
      },
    ],
    ledBy: [],
  },

  {
    id: "starfangs",
    name: "Starfangs",
    faction: "drukhari",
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
