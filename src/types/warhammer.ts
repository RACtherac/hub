export type SuperFaction =
  | "imperium"
  | "chaos"
  | "xenos";

export type Faction =
  | "space-marines"
  | "astra-militarum"
  | "adeptus-mechanicus"
  | "adeptus-custodes"
  | "adepta-sororitas"
  | "grey-knights"
  | "imperial-agents"
  | "imperial-knights"
  | "chaos-space-marine"
  | "death-guard"
  | "thousand-sons"
  | "world-eaters"
  | "chaos-daemons"
  | "chaos-knights"
  | "emperors-children"
  | "tyranids"
  | "necrons"
  | "orks"
  | "tau-empire"
  | "aeldari"
  | "drukhari"
  | "genestealer-cults"
  | "leagues-of-votann";

export type UnitCategory =
  | "battleline"
  | "infantry"
  | "vehicle"
  | "transport"
  | "monster"
  | "mounted"
  | "summoned";

export interface UnitNote {
  id: string;
  text: string;
  textByModelCount?: Record<number, string>;
  checkbox?: boolean;
  image?: string;
  weaponId?: string;
  weaponIds?: string[];
  showForModelCounts?: number[];
  triggersWargear?: string[];
  maxCountByModelCount?: Record<number, number>;
  replacesDefaultWargear?: string;
  exclusiveWith?: string | string[];
  noteGroup?: string;
  requiredWargear?: string[];
}

export interface WeaponProfile {
  profileName?: string;
  range: string;
  attacks: string;
  skill: string;
  strength: string;
  ap: string;
  damage: string;
  keywords?: string[];
}

/** A datasheet's characteristics, as printed: M 6", T 4, Sv 3+, W 4, Ld 6+, OC 1. */
export interface UnitStats {
  movement: string;
  toughness: string;
  save: string;
  wounds: string;
  leadership: string;
  objectiveControl: string;
  invulnerableSave?: string;
  // When the invulnerable save only applies sometimes, e.g. "Melee attacks only". Shown with a *.
  invulnerableNote?: string;
}

/**
 * Datasheets that cost more the more copies you take, e.g. "your 1st to 2nd
 * units cost 165, your 3rd+ unit costs 175" → { fromUnit: 3, points: 175 }.
 * `pointsByModelCount` is for units whose price also depends on model count.
 */
export interface LaterUnitsPoints {
  fromUnit: number;
  points?: number;
  pointsByModelCount?: Record<number, number>;
  laterUnitsPoints?: LaterUnitsPoints;
}

/** One statline on a datasheet with several model types, e.g. "Ravener Prime" and "Raveners". */
export interface ModelStats {
  name: string;
  stats: UnitStats;
}

export interface UnitAbility {
  name: string;
  description: string;
  requiresNote?: string;
}

export interface WargearOption {
  id: string;
  name: string;
  image: string;
  points?: number;
  profiles?: WeaponProfile[];
  note?: string;
  linkedWargear?: string[];
  sergeantOnly?: boolean;
  consumesNoteWargear?: { noteId: string; wargearId: string };
  countable?: boolean;
  maxCountByModelCount?: Record<number, number>;
  maxCountReducedByNotes?: string[];
  maxCountReducedByWargear?: string[];
  // With maxCountReducedByWargear: this item and those items together can't exceed this,
  // while maxCountByModelCount still caps this item on its own.
  combinedMaxByModelCount?: Record<number, number>;
  linkedCounterId?: string;
  wargearGroup?: string;
  showForModelCounts?: number[];
  replacesDefaultWargear?: string[];
}

export interface Unit {
  id: string;
  name: string;

  faction: Faction;
  category: UnitCategory;

  stats?: UnitStats;
  // Use instead of `stats` when the datasheet has one statline per model type.
  modelStats?: ModelStats[];
  // Core abilities from the datasheet, e.g. "DEEP STRIKE", "FEEL NO PAIN 5+".
  coreAbilities?: string[];

  image1?: string;
  image2?: string;
  image3?: string;
  image5?: string;
  image6?: string;
  image10?: string;
  image20?: string;
  image?: string;
  imageCredit?: string;
  // Set when the image is the player's own (Settings → Your images), so it is fitted into the frame.
  customImage?: boolean;

  points?: number;
  pointsByModelCount?: Record<number, number>;
  laterUnitsPoints?: LaterUnitsPoints;

  modelCountOptions?: number[];
  attachableUnits?: string[];
  wargearLabel?: string;
  wargearGroups?: string[][];
  sergeantOptionGroups?: { label: string; ids: string[] }[];
  notes?: UnitNote[];
  noteGroupLimits?: Record<string, number>;
  noteGroupLimitsByModelCount?: Record<string, Record<number, number>>;
  abilities?: UnitAbility[];

  defaultWargear?: WargearOption[];
  wargear: WargearOption[];
  defaultSelectedWargear?: string[];
  ledBy?: string[];

  // Epic Hero units only: overrides what the datasheet text says about being the Warlord.
  warlord?: "never" | "must";

  transportCapacity?: number;
  transportSlots?: number;
  monsterTransportCapacity?: number;
  dreadnoughtTransportCapacity?: number;
}

export interface Character {
  id: string;
  name: string;

  faction: Faction;

  stats?: UnitStats;
  // Use instead of `stats` when the datasheet has one statline per model type.
  modelStats?: ModelStats[];
  // Core abilities from the datasheet, e.g. "DEEP STRIKE", "FEEL NO PAIN 5+".
  coreAbilities?: string[];

  image: string;
  imageCredit?: string;

  points: number;
  pointsByModelCount?: Record<number, number>;
  laterUnitsPoints?: LaterUnitsPoints;
  modelCountOptions?: number[];

  canAttachTo: string[];
  // Overrides the Rule of Three, e.g. 1 for Harlequin "Travelling Players".
  maxPerArmy?: number;
  // Listed in the Summoned tab instead of the Characters / Epic Heroes menus.
  summoned?: boolean;

  // Overrides what the datasheet text says about being the Warlord (see utils/warlord.ts).
  warlord?: "never" | "must";

  allowsSecondCharacter?: boolean;
  secondCharacterOptions?: string[];

  abilities?: UnitAbility[];

  wargearGroups?: string[][];
  wargearSections?: { label: string; ids: string[] }[];
  defaultWargear?: WargearOption[];
  wargear?: WargearOption[];
  defaultSelectedWargear?: string[];
  keywords?: string[];
}