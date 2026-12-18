// =====================================
// Mekfarmers: a homebrew D&D system
// =====================================
//
// Each pilot has a farm and a mek. The farm's buildings make resources every
// harvest; resources buy mek parts and farm upgrades. Parts change the mek's
// stats. Everything here is pure so it can be tested; the page saves the result.
//
// The numbers are a starting point to playtest: change the catalogues below to
// balance the system.

export const STORAGE_KEY = "mekfarmers-v1";

// ---- Resources

export type ResourceId = "grain" | "scrap" | "fuel" | "cores";
export type Resources = Record<ResourceId, number>;

export const RESOURCES: { id: ResourceId; label: string; color: string }[] = [
    { id: "grain", label: "Grain", color: "#e3b12b" },
    { id: "scrap", label: "Scrap", color: "#9aa3b5" },
    { id: "fuel", label: "Biofuel", color: "#5fd39a" },
    { id: "cores", label: "Power cores", color: "#6fb4ff" },
];

export const noResources = (): Resources => ({ grain: 0, scrap: 0, fuel: 0, cores: 0 });
export const resourceInfo = (id: ResourceId) => RESOURCES.find((r) => r.id === id)!;

export function addResources(a: Resources, b: Partial<Resources>, times = 1): Resources {
    const sum = { ...a };
    for (const r of RESOURCES) sum[r.id] = Math.max(0, sum[r.id] + (b[r.id] ?? 0) * times);
    return sum;
}

export function canAfford(stock: Resources, cost: Partial<Resources>): boolean {
    return RESOURCES.every((r) => stock[r.id] >= (cost[r.id] ?? 0));
}

export const isFree = (cost: Partial<Resources>) => RESOURCES.every((r) => !cost[r.id]);

// ---- The farm

export type BuildingId = "fields" | "scrapyard" | "still" | "forge" | "workshop";

export interface Building {
    id: BuildingId;
    label: string;
    description: string;
    // What one level makes each harvest.
    yields: Partial<Resources>;
    // What going up to level 1 costs; each level after costs that many times more.
    baseCost: Partial<Resources>;
}

export const MAX_LEVEL = 5;
// Each workshop level takes this much off mek part prices.
export const WORKSHOP_DISCOUNT = 0.1;

export const BUILDINGS: Building[] = [
    { id: "fields", label: "Wheat fields", description: "Rows of grain. Feeds the farm and the furnaces.", yields: { grain: 6 }, baseCost: { grain: 4, scrap: 2 } },
    { id: "scrapyard", label: "Scrap yard", description: "Dead machines, picked clean for metal.", yields: { scrap: 4 }, baseCost: { grain: 6, scrap: 2 } },
    { id: "still", label: "Biofuel still", description: "Turns spoiled crops into fuel.", yields: { fuel: 3 }, baseCost: { grain: 8, scrap: 6 } },
    { id: "forge", label: "Core forge", description: "Presses power cores. Slow, and worth it.", yields: { cores: 1 }, baseCost: { scrap: 12, fuel: 6 } },
    { id: "workshop", label: "Workshop", description: `Every level takes ${WORKSHOP_DISCOUNT * 100}% off mek parts.`, yields: {}, baseCost: { grain: 6, scrap: 10 } },
];

export type Levels = Record<BuildingId, number>;

export const startingLevels = (): Levels => ({ fields: 1, scrapyard: 1, still: 0, forge: 0, workshop: 0 });
export const buildingInfo = (id: BuildingId) => BUILDINGS.find((b) => b.id === id)!;

// What it costs to take a building from its level to the next, or null at the top.
export function upgradeCost(id: BuildingId, level: number): Resources | null {
    if (level >= MAX_LEVEL) return null;
    return addResources(noResources(), buildingInfo(id).baseCost, level + 1);
}

// Everything the farm makes in one harvest.
export function harvestYield(levels: Levels): Resources {
    return BUILDINGS.reduce((sum, b) => addResources(sum, b.yields, levels[b.id]), noResources());
}

export const discountOf = (levels: Levels) => Math.min(levels.workshop, MAX_LEVEL) * WORKSHOP_DISCOUNT;

// ---- Mek parts

export type SlotId = "legs" | "cockpit" | "core" | "leftArm" | "rightArm" | "specialty";
type PartKind = "legs" | "cockpit" | "core" | "weapon" | "specialty";

export const SLOTS: { id: SlotId; label: string; kind: PartKind }[] = [
    { id: "legs", label: "Legs", kind: "legs" },
    { id: "cockpit", label: "Cockpit", kind: "cockpit" },
    { id: "core", label: "Power core", kind: "core" },
    { id: "leftArm", label: "Left arm weapon", kind: "weapon" },
    { id: "rightArm", label: "Right arm weapon", kind: "weapon" },
    { id: "specialty", label: "Specialty", kind: "specialty" },
];

export interface PartStats {
    hp?: number;
    ac?: number;
    speed?: number;
    attack?: number;
    // Power the part gives (cores) or draws (everything else, as a negative number).
    energy?: number;
}

export interface Part {
    id: string;
    kind: PartKind;
    name: string;
    description: string;
    stats: PartStats;
    cost: Partial<Resources>;
    // Weapons only.
    damage?: string;
    range?: string;
    // A rule the table uses, if any.
    ability?: string;
    // Ranged weapons only: shots before it needs rearming at the farm, and what one shot costs to replace.
    ammo?: number;
    ammoCost?: Partial<Resources>;
    // Cores only: what one point of energy charge costs to refuel (totals are rounded up).
    chargeCost?: Partial<Resources>;
    // Specialties that carry spare energy and ammo into the field (the supply backpack).
    pack?: { energy: number; ammo: number };
}

export const PARTS: Part[] = [
    // Legs
    { id: "stompers", kind: "legs", name: "Rusty stompers", description: "Two old pistons and a prayer.", stats: { hp: 10, speed: 20, energy: -1 }, cost: {} },
    { id: "treads", kind: "legs", name: "Tractor treads", description: "Slow, steady, hard to topple.", stats: { hp: 20, ac: 1, speed: 20, energy: -2 }, cost: { scrap: 8, fuel: 2 }, ability: "Can't be knocked prone or pushed." },
    { id: "striders", kind: "legs", name: "Strider legs", description: "Long legs for open fields.", stats: { hp: 12, speed: 35, energy: -2 }, cost: { scrap: 10, fuel: 4 } },
    { id: "hoppers", kind: "legs", name: "Hopper legs", description: "Spring-loaded, like a grasshopper.", stats: { hp: 10, speed: 30, energy: -3 }, cost: { scrap: 12, fuel: 6, cores: 1 }, ability: "Jump 20 ft as part of a move." },
    { id: "spider", kind: "legs", name: "Spider legs", description: "Six legs that grip anything.", stats: { hp: 16, ac: 1, speed: 30, energy: -3 }, cost: { scrap: 16, fuel: 6, cores: 1 }, ability: "Climb walls and cliffs at full speed." },

    // Cockpits
    { id: "seat", kind: "cockpit", name: "Open seat", description: "A tractor seat bolted on top.", stats: {}, cost: {}, ability: "The pilot can be targeted separately." },
    { id: "cab", kind: "cockpit", name: "Tractor cab", description: "Glass, a roof and a radio.", stats: { hp: 5, ac: 1, energy: -1 }, cost: { grain: 4, scrap: 6 } },
    { id: "canopy", kind: "cockpit", name: "Armoured canopy", description: "Plate steel with a slit to see through.", stats: { hp: 10, ac: 2, energy: -1 }, cost: { scrap: 12, fuel: 2 } },
    { id: "targeting", kind: "cockpit", name: "Targeting cockpit", description: "Scopes, screens and a crosshair.", stats: { ac: 1, attack: 2, energy: -2 }, cost: { scrap: 10, cores: 1 } },
    { id: "dome", kind: "cockpit", name: "Command dome", description: "Sees the whole field.", stats: { ac: 1, attack: 1, energy: -2 }, cost: { scrap: 14, cores: 2 }, ability: "Allied meks within 30 ft get +1 to hit." },

    // Power cores
    { id: "boiler", kind: "core", name: "Steam boiler", description: "Wood in, steam out.", stats: { energy: 4 }, cost: {}, chargeCost: { grain: 1 } },
    { id: "engine", kind: "core", name: "Biofuel engine", description: "Loud and reliable.", stats: { hp: 5, energy: 6 }, cost: { scrap: 4, fuel: 6 }, chargeCost: { fuel: 0.5 } },
    { id: "furnace", kind: "core", name: "Grain furnace", description: "Burns the harvest for power.", stats: { energy: 7 }, cost: { grain: 12, scrap: 6 }, chargeCost: { grain: 0.5 }, ability: "Uses 1 grain per fight." },
    { id: "fusion", kind: "core", name: "Fusion core", description: "A small sun in a box.", stats: { energy: 10 }, cost: { scrap: 10, fuel: 6, cores: 3 }, chargeCost: { cores: 0.1 } },

    // Weapons
    { id: "pitchfork", kind: "weapon", name: "Pitchfork arm", description: "A farm tool, scaled up.", stats: {}, cost: {}, damage: "1d8 piercing", range: "Melee" },
    { id: "claw", kind: "weapon", name: "Wrecking claw", description: "Grabs and crushes.", stats: { energy: -1 }, cost: { scrap: 8 }, damage: "1d10 bludgeoning", range: "Melee", ability: "On a hit, grapple a creature up to Large." },
    { id: "cannon", kind: "weapon", name: "Scrap cannon", description: "Fires whatever's in the hopper.", stats: { energy: -1 }, cost: { scrap: 8, fuel: 2 }, damage: "2d6 bludgeoning", range: "60 ft", ammo: 6, ammoCost: { scrap: 1 } },
    { id: "seedgun", kind: "weapon", name: "Seed shotgun", description: "A spray of hard seed.", stats: { energy: -1 }, cost: { grain: 6, scrap: 6 }, damage: "3d4 piercing", range: "30 ft cone", ammo: 5, ammoCost: { grain: 1 } },
    { id: "saw", kind: "weapon", name: "Harvester saw", description: "A combine's blades on an arm.", stats: { energy: -2 }, cost: { scrap: 10, fuel: 3 }, damage: "2d8 slashing", range: "Melee" },
    { id: "flamer", kind: "weapon", name: "Flamethrower", description: "Clears fields, and enemies.", stats: { energy: -2 }, cost: { scrap: 6, fuel: 10 }, damage: "2d6 fire", range: "15 ft cone", ammo: 4, ammoCost: { fuel: 1 }, ability: "Sets flammable things alight." },
    { id: "railgun", kind: "weapon", name: "Rail rifle", description: "Magnets throw a bolt very fast.", stats: { attack: 1, energy: -3 }, cost: { scrap: 12, cores: 2 }, damage: "2d10 piercing", range: "120 ft", ammo: 3, ammoCost: { scrap: 2 } },

    // Specialties
    { id: "none", kind: "specialty", name: "Nothing yet", description: "An empty mount.", stats: {}, cost: {} },
    { id: "sprayer", kind: "specialty", name: "Irrigation sprayer", description: "Water for crops and fires.", stats: { energy: -1 }, cost: { grain: 6, fuel: 4 }, ability: "Put out fires in a 15 ft cone, or heal an ally mek 1d6." },
    { id: "siren", kind: "specialty", name: "Scarecrow siren", description: "A wail that empties fields.", stats: { energy: -1 }, cost: { grain: 4, scrap: 6 }, ability: "Once per fight: creatures within 30 ft make a DC 13 Wisdom save or are frightened." },
    { id: "smoke", kind: "specialty", name: "Smoke launchers", description: "Chaff and smoke.", stats: { ac: 1 }, cost: { scrap: 4, fuel: 6 }, ability: "Once per fight: a 20 ft sphere of smoke (heavily obscured)." },
    { id: "drones", kind: "specialty", name: "Repair drones", description: "Little welders that swarm the hull.", stats: { hp: 10, energy: -2 }, cost: { scrap: 10, cores: 1 }, ability: "Bonus action: heal 1d8 HP, 3 times a day." },
    { id: "jets", kind: "specialty", name: "Jump jets", description: "Rockets in the back.", stats: { speed: 10, energy: -2 }, cost: { fuel: 8, cores: 1 }, ability: "Fly 30 ft once per round." },
    { id: "shield", kind: "specialty", name: "Shield generator", description: "A shimmering bubble.", stats: { ac: 2, energy: -3 }, cost: { scrap: 8, cores: 2 } },
    { id: "backpack", kind: "specialty", name: "Supply backpack", description: "Spare fuel cells and ammo belts strapped to the mek's back.", stats: {}, cost: { scrap: 10, fuel: 4 }, pack: { energy: 4, ammo: 6 }, ability: "Action: refuel the mek's energy or rearm its guns from the pack, out in the field." },
];

export const partInfo = (id: string) => PARTS.find((p) => p.id === id);
export const partsFor = (slot: SlotId) => {
    const kind = SLOTS.find((s) => s.id === slot)!.kind;
    return PARTS.filter((p) => p.kind === kind);
};

export type Loadout = Record<SlotId, string>;

export const starterLoadout = (): Loadout => ({ legs: "stompers", cockpit: "seat", core: "boiler", leftArm: "pitchfork", rightArm: "pitchfork", specialty: "none" });
export const STARTER_PARTS = PARTS.filter((p) => isFree(p.cost)).map((p) => p.id);

// A part's price after the workshop's discount, rounded up.
export function partCost(part: Part, levels: Levels): Resources {
    const off = 1 - discountOf(levels);
    const cost = noResources();
    for (const r of RESOURCES) cost[r.id] = Math.ceil((part.cost[r.id] ?? 0) * off);
    return cost;
}

// ---- Part upgrades
//
// Every part you own (except an empty specialty mount) can be upgraded three
// times. What each level gives depends on the kind of part: guns hold more ammo,
// legs get faster, cores make more energy, and the top levels add abilities.
// Levels stay with the part when it's swapped out.

export const MAX_PART_LEVEL = 3;

export interface PartUpgradeTier {
    name: string;
    // Added to the mek. A weapon's attack only counts for that weapon.
    stats?: PartStats;
    // Ranged weapons: extra shots.
    ammo?: number;
    // Backpacks: extra spare energy and ammo.
    pack?: { energy: number; ammo: number };
    ability?: string;
}

type TierGroup = "ranged" | "melee" | "legs" | "cockpit" | "core" | "specialty";

export const PART_UPGRADE_TIERS: Record<TierGroup, PartUpgradeTier[]> = {
    ranged: [
        { name: "Bigger magazine", ammo: 2 },
        { name: "Rifled barrel", stats: { attack: 1 }, ammo: 1 },
        { name: "Masterwork", ammo: 3, ability: "Once a fight, reroll this weapon's damage dice and use either roll." },
    ],
    melee: [
        { name: "Sharpened", ability: "Deals 2 extra damage." },
        { name: "Balanced", stats: { attack: 1 } },
        { name: "Masterwork", ability: "On a critical hit, the target is also knocked prone." },
    ],
    legs: [
        { name: "Oiled joints", stats: { speed: 5 } },
        { name: "Braced frame", stats: { hp: 5 }, ability: "Advantage on saves against being knocked prone or pushed." },
        { name: "Overdrive", stats: { speed: 5 }, ability: "Once a fight, Dash as a bonus action." },
    ],
    cockpit: [
        { name: "Padded seat", stats: { hp: 3 } },
        { name: "Armour plates", stats: { ac: 1 } },
        { name: "Ejector seat", ability: "When the mek drops to 0 HP, the pilot is thrown 30 ft clear, unhurt." },
    ],
    core: [
        { name: "Cleaner burn", stats: { energy: 1 } },
        { name: "Bigger chamber", stats: { energy: 2 } },
        { name: "Overcharge", ability: "Once a fight, bonus action: regain 2 energy charge." },
    ],
    specialty: [
        { name: "Tuned", stats: { hp: 3 }, pack: { energy: 2, ammo: 2 } },
        { name: "Reinforced", stats: { ac: 1 }, pack: { energy: 2, ammo: 2 } },
        { name: "Masterwork", pack: { energy: 2, ammo: 4 }, ability: "Its once-a-fight and once-a-day uses can be used one extra time each day." },
    ],
};

export function partTiers(part: Part): PartUpgradeTier[] {
    if (part.id === "none") return [];
    if (part.kind === "weapon") return PART_UPGRADE_TIERS[part.ammo ? "ranged" : "melee"];
    return PART_UPGRADE_TIERS[part.kind];
}

// The tiers a part has reached, lowest first.
export const reachedTiers = (part: Part, level: number) => partTiers(part).slice(0, Math.max(0, Math.min(MAX_PART_LEVEL, level)));

// Shots a gun holds at a level.
export const weaponAmmo = (part: Part, level = 0) => (part.ammo ? part.ammo + reachedTiers(part, level).reduce((sum, t) => sum + (t.ammo ?? 0), 0) : 0);

// Spare energy and ammo a backpack holds at a level.
export function packCapacity(part: Part | undefined, level = 0): { energy: number; ammo: number } | null {
    if (!part?.pack) return null;
    return reachedTiers(part, level).reduce((sum, t) => ({ energy: sum.energy + (t.pack?.energy ?? 0), ammo: sum.ammo + (t.pack?.ammo ?? 0) }), { ...part.pack });
}

// What taking a part from its level to the next costs, after the workshop discount, or null at the top.
export function partUpgradeCost(part: Part, level: number, levels: Levels): Resources | null {
    if (level >= MAX_PART_LEVEL || !partTiers(part).length) return null;
    const next = level + 1;
    const off = 1 - discountOf(levels);
    const base: Partial<Resources> = { scrap: 4 * next, fuel: 2 * (next - 1), cores: next === MAX_PART_LEVEL ? 1 : 0 };
    const cost = noResources();
    for (const r of RESOURCES) cost[r.id] = Math.ceil((base[r.id] ?? 0) * off);
    return cost;
}

// ---- Pilot classes
//
// A class gives the mek a small stat bonus and an ability, and sets what a new
// pilot starts with (parts and resources). The new-pilot form fills the starting
// kit in from the class, and the table can change it before the pilot is made.
//
// Each class also has its own upgrade track: three upgrades bought in order with
// resources. An upgrade can add stats, an ability, and/or extra harvest.

export type PilotClassId = "medic" | "gunner" | "commander" | "scout" | "sniper" | "farmer";

type ClassStats = Omit<PartStats, "energy">;

export interface ClassUpgrade {
    id: string;
    name: string;
    cost: Partial<Resources>;
    bonus?: ClassStats;
    // A rule the table uses, shown with the mek's abilities once bought.
    ability?: string;
    // Added to every harvest.
    harvestBonus?: Partial<Resources>;
}

export interface PilotClass {
    id: PilotClassId;
    label: string;
    description: string;
    // Added to the mek's stats while this pilot flies it. No energy.
    bonus: ClassStats;
    ability: { name: string; text: string };
    // Added to every harvest, e.g. the Farmer's.
    harvestBonus?: Partial<Resources>;
    // Parts that replace the starter ones, given for free.
    startingParts: Partial<Loadout>;
    // Parts this class can't fit. Never a free starter part, so every slot always has an option.
    forbiddenParts: string[];
    startingStock: Resources;
    // Bought in this order.
    upgrades: ClassUpgrade[];
}

export const PILOT_CLASSES: PilotClass[] = [
    {
        id: "medic",
        label: "Medic",
        description: "Keeps the other meks walking. Patches hulls mid-fight.",
        bonus: { hp: 5 },
        ability: { name: "Field repair", text: "Action: an allied mek within 5 ft regains 2d6 HP. 3 times a day." },
        startingParts: { cockpit: "cab", specialty: "sprayer" },
        forbiddenParts: ["flamer", "saw", "railgun"],
        startingStock: { grain: 12, scrap: 8, fuel: 2, cores: 0 },
        upgrades: [
            { id: "medic-kit", name: "Trauma kit", cost: { grain: 6, scrap: 6 }, ability: "Field repair heals 3d6 instead of 2d6." },
            { id: "medic-plating", name: "Reinforced plating", cost: { scrap: 12, fuel: 4 }, bonus: { hp: 10 } },
            { id: "medic-beacon", name: "Revive beacon", cost: { scrap: 10, cores: 2 }, ability: "Once a day, reaction: an allied mek within 30 ft that drops to 0 HP drops to 1 HP instead and regains 2d10 HP." },
        ],
    },
    {
        id: "gunner",
        label: "Heavy gunner",
        description: "Plants the mek and lets the big guns talk.",
        bonus: { attack: 1, speed: -5 },
        ability: { name: "Brace", text: "If the mek hasn't moved this turn, its ranged weapons deal an extra 1d6 damage." },
        startingParts: { legs: "treads", rightArm: "cannon" },
        forbiddenParts: ["hoppers", "spider", "jets"],
        startingStock: { grain: 6, scrap: 12, fuel: 2, cores: 0 },
        upgrades: [
            { id: "gunner-hopper", name: "Extended hopper", cost: { scrap: 8, fuel: 2 }, ability: "Ranged weapons reach 30 ft further." },
            { id: "gunner-dampers", name: "Recoil dampers", cost: { scrap: 12, fuel: 4 }, bonus: { attack: 1 } },
            { id: "gunner-suppress", name: "Suppressing fire", cost: { scrap: 14, cores: 2 }, ability: "Action, once a fight: a 20 ft cube in range. Creatures in it make a DC 14 Dex save or take 2d8 damage and have their speed halved until your next turn." },
        ],
    },
    {
        id: "commander",
        label: "Commander",
        description: "Reads the field and tells everyone where to stand.",
        bonus: { ac: 1 },
        ability: { name: "Battle orders", text: "Bonus action, once a round: one allied mek within 30 ft can use its reaction to move half its speed or make one weapon attack." },
        startingParts: { cockpit: "targeting" },
        forbiddenParts: ["claw", "saw"],
        startingStock: { grain: 10, scrap: 10, fuel: 0, cores: 1 },
        upgrades: [
            { id: "commander-radio", name: "Field radio", cost: { grain: 4, scrap: 8 }, ability: "Battle orders reaches allies within 60 ft." },
            { id: "commander-plating", name: "Command plating", cost: { scrap: 12, fuel: 4 }, bonus: { ac: 1 } },
            { id: "commander-strike", name: "Coordinated strike", cost: { scrap: 12, cores: 3 }, ability: "Once a day, action: every allied mek within 60 ft can use its reaction to make one weapon attack." },
        ],
    },
    {
        id: "scout",
        label: "Scout",
        description: "Runs ahead, finds trouble, and gets out before it bites.",
        bonus: { speed: 10 },
        ability: { name: "Spotter", text: "Bonus action: mark a creature you can see within 120 ft. The next attack an ally makes against it before your next turn has advantage." },
        startingParts: { legs: "striders", specialty: "smoke" },
        forbiddenParts: ["treads", "shield", "cannon"],
        startingStock: { grain: 8, scrap: 8, fuel: 6, cores: 0 },
        upgrades: [
            { id: "scout-frame", name: "Lightweight frame", cost: { scrap: 6, fuel: 4 }, bonus: { speed: 10 } },
            { id: "scout-mast", name: "Sensor mast", cost: { scrap: 10, cores: 1 }, ability: "Can't be surprised. Sees hidden and invisible creatures within 30 ft." },
            { id: "scout-ghost", name: "Ghost run", cost: { fuel: 10, cores: 2 }, ability: "Once a day, bonus action: the mek turns invisible until it attacks or the end of your next turn." },
        ],
    },
    {
        id: "sniper",
        label: "Sniper",
        description: "Finds a high spot and picks targets off from very far away.",
        bonus: { attack: 2, hp: -5 },
        ability: { name: "Steady aim", text: "If the mek hasn't moved this turn, its ranged attacks score a critical hit on a 19 or 20." },
        startingParts: { rightArm: "railgun" },
        forbiddenParts: ["flamer", "seedgun", "saw"],
        startingStock: { grain: 6, scrap: 6, fuel: 0, cores: 0 },
        upgrades: [
            { id: "sniper-scope", name: "Long scope", cost: { scrap: 8, fuel: 2 }, ability: "Ranged weapons reach 60 ft further, and long range gives no disadvantage." },
            { id: "sniper-camo", name: "Ghillie netting", cost: { grain: 8, scrap: 6 }, bonus: { ac: 1 }, ability: "While the mek hasn't moved this turn, it's lightly obscured." },
            { id: "sniper-called", name: "Called shot", cost: { scrap: 12, cores: 2 }, ability: "Once a fight, on a hit: the target's speed becomes 0, or it drops what it's holding, or one of its weapons can't be used until the end of its next turn." },
        ],
    },
    {
        id: "farmer",
        label: "Farmer",
        description: "Still a farmer first. The mek is a tractor that learned to fight.",
        bonus: { hp: 10, attack: -1 },
        ability: { name: "Green thumb", text: "Every harvest makes 3 more grain." },
        harvestBonus: { grain: 3 },
        startingParts: { leftArm: "seedgun" },
        forbiddenParts: ["railgun", "fusion", "dome"],
        startingStock: { grain: 20, scrap: 10, fuel: 0, cores: 0 },
        upgrades: [
            { id: "farmer-rotation", name: "Crop rotation", cost: { grain: 8, scrap: 4 }, harvestBonus: { grain: 4 }, ability: "Every harvest makes 4 more grain." },
            { id: "farmer-heart", name: "Tractor heart", cost: { scrap: 12, fuel: 4 }, bonus: { hp: 10, ac: 1 } },
            { id: "farmer-bumper", name: "Bumper crop", cost: { grain: 16, scrap: 8, cores: 1 }, harvestBonus: { scrap: 2, fuel: 2 }, ability: "Every harvest makes 2 more scrap and 2 more biofuel. Once a day, hand out rations: each ally within 30 ft regains 1d8 HP." },
        ],
    },
];

export const classInfo = (id: string | undefined) => PILOT_CLASSES.find((c) => c.id === id);

// The upgrades of a pilot's current class that they've bought, in track order.
// Upgrades from another class stay saved, so switching back restores them.
export const activeClassUpgrades = (classId: PilotClassId | "" | undefined, bought: string[] = []) =>
    classInfo(classId)?.upgrades.filter((u) => bought.includes(u.id)) ?? [];

// Extra harvest from the class and its upgrades.
export function classHarvestBonus(classId: PilotClassId | "" | undefined, bought: string[] = []): Resources {
    const sources = [classInfo(classId)?.harvestBonus ?? {}, ...activeClassUpgrades(classId, bought).map((u) => u.harvestBonus ?? {})];
    return sources.reduce<Resources>((sum, b) => addResources(sum, b), noResources());
}

// Whether a pilot of this class may fit the part. No class can use anything.
export const classAllowsPart = (classId: PilotClassId | "" | undefined, partId: string) => !classInfo(classId)?.forbiddenParts.includes(partId);

// The parts for a slot that a class may fit.
export const partsForClass = (slot: SlotId, classId: PilotClassId | "" | undefined) => partsFor(slot).filter((p) => classAllowsPart(classId, p.id));

// A loadout with every part the class can't use swapped back to the free starter part.
export function allowedLoadout(loadout: Loadout, classId: PilotClassId | "" | undefined): Loadout {
    const starter = starterLoadout();
    const result = { ...loadout };
    for (const slot of SLOTS) if (!classAllowsPart(classId, result[slot.id])) result[slot.id] = starter[slot.id];
    return result;
}

// What a class starts with: the starter mek with the class's parts fitted, and its resources.
export function classKit(id: PilotClassId | ""): { loadout: Loadout; stock: Resources } {
    const cls = classInfo(id);
    return {
        loadout: { ...starterLoadout(), ...cls?.startingParts },
        stock: cls ? { ...cls.startingStock } : { grain: 10, scrap: 10, fuel: 0, cores: 0 },
    };
}

// ---- The mek's stats

// A bare mek frame, before parts.
export const BASE_STATS = { hp: 20, ac: 12, speed: 0, attack: 3 };

export interface MekStats {
    hp: number;
    ac: number;
    speed: number;
    attack: number;
    energySupply: number;
    energyDraw: number;
    // Ammo is the shots the gun holds at its upgrade level (0 for melee).
    weapons: { slot: SlotId; part: Part; attack: number; ammo: number }[];
    // From parts, and the pilot's class.
    abilities: { id: string; name: string; text: string }[];
    rating: number;
}

// The average of a dice expression like "2d6" or "3d4 + 2" (the first one found).
export function averageDamage(damage: string | undefined): number {
    const match = damage?.match(/(\d+)\s*d\s*(\d+)(?:\s*([+-])\s*(\d+))?/i);
    if (!match) return 0;
    const [, count, sides, sign, bonus] = match;
    const flat = bonus ? Number(bonus) * (sign === "-" ? -1 : 1) : 0;
    return (Number(count) * (Number(sides) + 1)) / 2 + flat;
}

export function mekStats(loadout: Loadout, classId?: PilotClassId | "", classUpgrades: string[] = [], partLevels: Record<string, number> = {}): MekStats {
    const stats = { ...BASE_STATS };
    let energySupply = 0;
    let energyDraw = 0;
    const abilities: MekStats["abilities"] = [];
    const addBonus = (bonus: ClassStats = {}) => {
        stats.hp += bonus.hp ?? 0;
        stats.ac += bonus.ac ?? 0;
        stats.speed += bonus.speed ?? 0;
        stats.attack += bonus.attack ?? 0;
    };
    const cls = classInfo(classId);
    if (cls) {
        addBonus(cls.bonus);
        abilities.push({ id: `class:${cls.id}`, name: cls.ability.name, text: cls.ability.text });
        for (const upgrade of activeClassUpgrades(cls.id, classUpgrades)) {
            addBonus(upgrade.bonus);
            if (upgrade.ability) abilities.push({ id: `upgrade:${upgrade.id}`, name: upgrade.name, text: upgrade.ability });
        }
    }
    for (const slot of SLOTS) {
        const part = partInfo(loadout[slot.id]);
        if (!part) continue;
        stats.hp += part.stats.hp ?? 0;
        stats.ac += part.stats.ac ?? 0;
        stats.speed += part.stats.speed ?? 0;
        stats.attack += part.stats.attack ?? 0;
        const energy = part.stats.energy ?? 0;
        if (energy > 0) energySupply += energy;
        else energyDraw -= energy;
        if (part.ability && !abilities.some((a) => a.id === part.id)) abilities.push({ id: part.id, name: part.name, text: part.ability });
        // Upgrade levels. A part fitted twice (two of the same gun) is upgraded once, and counts on both.
        reachedTiers(part, partLevels[part.id] ?? 0).forEach((tier, i) => {
            const t = tier.stats ?? {};
            stats.hp += t.hp ?? 0;
            stats.ac += t.ac ?? 0;
            stats.speed += t.speed ?? 0;
            if (part.kind !== "weapon") stats.attack += t.attack ?? 0;
            if ((t.energy ?? 0) > 0) energySupply += t.energy!;
            const id = `${part.id}-level-${i + 1}`;
            if (tier.ability && !abilities.some((a) => a.id === id)) abilities.push({ id, name: `${part.name}, ${tier.name}`, text: tier.ability });
        });
    }
    stats.speed = Math.max(0, stats.speed);
    const weapons = SLOTS.filter((s) => s.kind === "weapon")
        .map((s) => ({ slot: s.id, part: partInfo(loadout[s.id])! }))
        .filter((w) => w.part)
        .map((w) => ({
            ...w,
            attack: stats.attack + reachedTiers(w.part, partLevels[w.part.id] ?? 0).reduce((sum, t) => sum + (t.stats?.attack ?? 0), 0),
            ammo: weaponAmmo(w.part, partLevels[w.part.id] ?? 0),
        }));
    // A rough "how strong" number, to compare meks: toughness, defence, movement, accuracy and damage.
    const damage = weapons.reduce((sum, w) => sum + averageDamage(w.part.damage), 0);
    const rating = Math.round(stats.hp / 2 + (stats.ac - 10) * 3 + stats.speed / 5 + stats.attack * 3 + damage * 2 + abilities.length * 3);
    return { ...stats, energySupply, energyDraw, weapons, abilities, rating };
}

// ---- Secret codes
//
// Typed into the Stats board's "Secret code" box. A code turns a feature on
// at a level for everyone on this computer, and stays on until removed. A
// higher level's code replaces the lower one. Codes are listed in the README
// and in the Function Index (Mekfarmers, Improvements).

export type SecretFeature = "remote-backpack";

export const REMOTE_PACK_LEVELS = 4;

export interface SecretCode {
    code: string;
    feature: SecretFeature;
    level: number;
    label: string;
    description: string;
}

// PACKMULELV1 to PACKMULELV4: a backpack on another computer, as big as a supply backpack upgraded 0 to 3 times.
export const SECRET_CODES: SecretCode[] = Array.from({ length: REMOTE_PACK_LEVELS }, (_, i) => {
    const cap = packCapacity(partInfo("backpack"), i)!;
    return {
        code: `PACKMULELV${i + 1}`,
        feature: "remote-backpack" as const,
        level: i + 1,
        label: `Backpack on another computer, level ${i + 1}`,
        description: `A supply backpack carried by a player on another computer, holding ${cap.energy} energy and ${cap.ammo} ammo, to refuel and rearm from in the Farm tab. Also lets your own backpack give to a mek on another computer.`,
    };
});

export const featureLevel = (data: MekfarmersData, feature: SecretFeature) => data.unlocked[feature] ?? 0;

export const secretCodeFor = (feature: SecretFeature, level: number) => SECRET_CODES.find((c) => c.feature === feature && c.level === level);

// Turn on a feature at a code's level (any case, spaces ignored). A higher level replaces the one you have.
export function redeemCode(data: MekfarmersData, code: string): { data: MekfarmersData; label: string } | { error: string } {
    const typed = code.replace(/\s+/g, "").toUpperCase();
    const found = SECRET_CODES.find((c) => c.code === typed);
    if (!found) return { error: "That code does nothing." };
    const current = featureLevel(data, found.feature);
    if (current === found.level) return { error: `${found.label} is already unlocked.` };
    if (current > found.level) return { error: `You already have level ${current}, which is higher.` };
    // A new level starts with the backpack full.
    return { data: { ...data, unlocked: { ...data.unlocked, [found.feature]: found.level }, remotePack: { energyUsed: 0, ammoUsed: 0 } }, label: found.label };
}

// Turn a feature off again.
export function removeFeature(data: MekfarmersData, feature: SecretFeature): MekfarmersData {
    const unlocked = { ...data.unlocked };
    delete unlocked[feature];
    return { ...data, unlocked, remotePack: { energyUsed: 0, ammoUsed: 0 } };
}

// ---- Pilots and saving

export interface Harvest {
    id: string;
    at: string;
    gains: Resources;
}

export interface Pilot {
    id: string;
    name: string;
    mekName: string;
    color: string;
    // "" for pilots made before classes, or without one.
    classId: PilotClassId | "";
    // Class upgrades bought, by id (any class, so switching back keeps them).
    classUpgrades: string[];
    // Backstory or anything else the table wants to remember.
    notes: string;
    loadout: Loadout;
    // Parts bought (starter parts are always owned).
    owned: string[];
    levels: Levels;
    stock: Resources;
    harvests: Harvest[];
    // Spent in fights, refilled at the farm. Stored as used, so a bigger core or new gun just has more left.
    energyUsed: number;
    ammoUsed: Partial<Record<SlotId, number>>;
    // Upgrade level of each part, by part id (0 when missing).
    partLevels: Record<string, number>;
    // How much of the backpack's spare energy and ammo is gone.
    packEnergyUsed: number;
    packAmmoUsed: number;
}

export interface MekfarmersData {
    version: 1;
    pilots: Pilot[];
    activePilotId: string | null;
    // Features turned on with secret codes, and at what level (see SECRET_CODES).
    unlocked: Partial<Record<SecretFeature, number>>;
    // How much of the backpack on another computer is gone (one for this computer, shared by its pilots).
    remotePack: { energyUsed: number; ammoUsed: number };
}

export const PILOT_COLORS = ["#e8c547", "#ff7a5c", "#6fb4ff", "#5fd39a", "#c08bff", "#ff8fc8"];

const makeId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

// A new pilot. Without a loadout or stock, it gets its class's starting kit.
// Every part in the loadout is owned, so a starting kit is free.
export function createPilot(fields: Partial<Pilot> = {}): Pilot {
    const kit = classKit(fields.classId ?? "");
    const loadout = allowedLoadout(fields.loadout ?? kit.loadout, fields.classId);
    const owned = [...new Set([...(fields.owned ?? []), ...Object.values(loadout).filter((x) => !STARTER_PARTS.includes(x))])];
    return {
        id: makeId(),
        name: "New pilot",
        mekName: "",
        color: PILOT_COLORS[0],
        classId: "",
        classUpgrades: [],
        notes: "",
        levels: startingLevels(),
        stock: kit.stock,
        harvests: [],
        energyUsed: 0,
        ammoUsed: {},
        partLevels: {},
        packEnergyUsed: 0,
        packAmmoUsed: 0,
        ...fields,
        loadout,
        owned,
    };
}

export const emptyData = (): MekfarmersData => ({ version: 1, pilots: [], activePilotId: null, unlocked: {}, remotePack: { energyUsed: 0, ammoUsed: 0 } });

export const owns = (pilot: Pilot, partId: string) => STARTER_PARTS.includes(partId) || pilot.owned.includes(partId);

// ---- Changing a pilot

export type Result = { pilot: Pilot } | { error: string };

// Fit a part to a slot: free if owned, otherwise it's bought from the stockpile.
export function installPart(pilot: Pilot, slot: SlotId, partId: string): Result {
    const part = partInfo(partId);
    if (!part || !partsFor(slot).includes(part)) return { error: "That part doesn't fit there." };
    if (!classAllowsPart(pilot.classId, partId)) return { error: `A ${classInfo(pilot.classId)!.label.toLowerCase()} can't use the ${part.name}.` };
    const loadout = { ...pilot.loadout, [slot]: partId };
    // A weapon is fitted loaded.
    const ammoUsed = { ...pilot.ammoUsed, [slot]: 0 };
    if (owns(pilot, partId)) return { pilot: { ...pilot, loadout, ammoUsed } };
    const cost = partCost(part, pilot.levels);
    if (!canAfford(pilot.stock, cost)) return { error: `Not enough resources for the ${part.name}.` };
    return { pilot: { ...pilot, loadout, ammoUsed, owned: [...pilot.owned, partId], stock: addResources(pilot.stock, cost, -1) } };
}

// Switch class. Fitted parts the new class can't use go back to the barn, and the starter part takes the slot.
export function changeClass(pilot: Pilot, classId: PilotClassId | ""): Pilot {
    return { ...pilot, classId, loadout: allowedLoadout(pilot.loadout, classId) };
}

export function upgradeBuilding(pilot: Pilot, id: BuildingId): Result {
    const cost = upgradeCost(id, pilot.levels[id]);
    if (!cost) return { error: `${buildingInfo(id).label} is already at the top level.` };
    if (!canAfford(pilot.stock, cost)) return { error: `Not enough resources to upgrade the ${buildingInfo(id).label.toLowerCase()}.` };
    return { pilot: { ...pilot, levels: { ...pilot.levels, [id]: pilot.levels[id] + 1 }, stock: addResources(pilot.stock, cost, -1) } };
}

// The next upgrade on the pilot's class track, or null when it's done (or they have no class).
export function nextClassUpgrade(pilot: Pilot): ClassUpgrade | null {
    return classInfo(pilot.classId)?.upgrades.find((u) => !pilot.classUpgrades.includes(u.id)) ?? null;
}

// Buy a class upgrade. They're bought in order, from the pilot's own class.
export function buyClassUpgrade(pilot: Pilot, upgradeId: string): Result {
    const cls = classInfo(pilot.classId);
    const upgrade = cls?.upgrades.find((u) => u.id === upgradeId);
    if (!cls || !upgrade) return { error: "That upgrade isn't for this pilot's class." };
    if (pilot.classUpgrades.includes(upgradeId)) return { error: `${upgrade.name} is already bought.` };
    if (nextClassUpgrade(pilot)?.id !== upgradeId) return { error: `Buy the ${cls.label} upgrades in order.` };
    if (!canAfford(pilot.stock, upgrade.cost)) return { error: `Not enough resources for ${upgrade.name}.` };
    return { pilot: { ...pilot, classUpgrades: [...pilot.classUpgrades, upgradeId], stock: addResources(pilot.stock, upgrade.cost, -1) } };
}

// What one harvest makes for this pilot: the farm's buildings, plus their class's bonus.
export const pilotYield = (pilot: Pilot): Resources => addResources(harvestYield(pilot.levels), classHarvestBonus(pilot.classId, pilot.classUpgrades));

// The mek's stats with this pilot's class and upgrades.
export const pilotMekStats = (pilot: Pilot, loadout: Loadout = pilot.loadout) => mekStats(loadout, pilot.classId, pilot.classUpgrades, pilot.partLevels);

export const partLevel = (pilot: Pilot, partId: string) => pilot.partLevels[partId] ?? 0;

// Upgrade a part the pilot owns (fitted or in the barn) by one level.
export function upgradePart(pilot: Pilot, partId: string): Result {
    const part = partInfo(partId);
    if (!part || !owns(pilot, partId)) return { error: "Build the part before upgrading it." };
    const level = partLevel(pilot, partId);
    const cost = partUpgradeCost(part, level, pilot.levels);
    if (!cost) return { error: partTiers(part).length ? `The ${part.name} is fully upgraded.` : `The ${part.name} can't be upgraded.` };
    if (!canAfford(pilot.stock, cost)) return { error: `Not enough resources to upgrade the ${part.name}.` };
    return { pilot: { ...pilot, partLevels: { ...pilot.partLevels, [partId]: level + 1 }, stock: addResources(pilot.stock, cost, -1) } };
}

export const HARVEST_LOG_LIMIT = 50;

export function harvest(pilot: Pilot, at = new Date().toISOString()): Pilot {
    const gains = pilotYield(pilot);
    return { ...pilot, stock: addResources(pilot.stock, gains), harvests: [{ id: makeId(), at, gains }, ...pilot.harvests].slice(0, HARVEST_LOG_LIMIT) };
}

// Take back the latest harvest (the stockpile can't go below zero).
export function undoHarvest(pilot: Pilot): Pilot {
    const [last, ...rest] = pilot.harvests;
    return last ? { ...pilot, stock: addResources(pilot.stock, last.gains, -1), harvests: rest } : pilot;
}

// ---- Energy charge and ammo
//
// The mek's charge holds as much energy as its core supplies. Ranged weapons hold
// a few shots. Both run down in fights (the table ticks them off) and are
// refilled at the farm for resources: the core sets the fuel, the gun the ammo.

export interface Supplies {
    energy: { max: number; left: number; used: number };
    weapons: { slot: SlotId; part: Part; max: number; left: number; used: number }[];
    // Only with a supply backpack fitted.
    pack: { energy: { max: number; left: number; used: number }; ammo: { max: number; left: number; used: number } } | null;
}

// Each round of backpack ammo costs this to restock.
export const PACK_AMMO_COST: Partial<Resources> = { scrap: 1 };

export function supplies(pilot: Pilot): Supplies {
    const max = pilotMekStats(pilot).energySupply;
    const energyUsed = Math.min(pilot.energyUsed, max);
    const weapons = SLOTS.filter((s) => s.kind === "weapon").flatMap((s) => {
        const part = partInfo(pilot.loadout[s.id]);
        if (!part?.ammo) return [];
        const ammo = weaponAmmo(part, partLevel(pilot, part.id));
        const used = Math.min(pilot.ammoUsed[s.id] ?? 0, ammo);
        return [{ slot: s.id, part, max: ammo, left: ammo - used, used }];
    });
    const specialty = partInfo(pilot.loadout.specialty);
    const cap = packCapacity(specialty, specialty ? partLevel(pilot, specialty.id) : 0);
    const track = (capacity: number, spent: number) => {
        const used = Math.min(spent, capacity);
        return { max: capacity, left: capacity - used, used };
    };
    const pack = cap ? { energy: track(cap.energy, pilot.packEnergyUsed), ammo: track(cap.ammo, pilot.packAmmoUsed) } : null;
    return { energy: { max, left: max - energyUsed, used: energyUsed }, weapons, pack };
}

// ---- Drawing from a backpack
//
// Spare energy and ammo move from a backpack into a mek for free: the mek's own
// backpack, or another pilot's. Energy fills the charge; rounds reload the guns
// in slot order. Only what the pack has, and only what the mek is missing, moves.

export type PackDraw = "energy" | "ammo" | "all";

// Whether drawing would move anything at all.
export function packDrawNeeded(receiver: Pilot, donor: Pilot, kind: PackDraw): boolean {
    const s = supplies(receiver);
    const pack = supplies(donor.id === receiver.id ? receiver : donor).pack;
    if (!pack) return false;
    const energy = s.energy.used > 0 && pack.energy.left > 0;
    const ammo = s.weapons.some((w) => w.used > 0) && pack.ammo.left > 0;
    return kind === "energy" ? energy : kind === "ammo" ? ammo : energy || ammo;
}

export function drawFromPack(receiver: Pilot, donor: Pilot, kind: PackDraw): { receiver: Pilot; donor: Pilot } | { error: string } {
    const own = donor.id === receiver.id;
    const s = supplies(receiver);
    const pack = supplies(own ? receiver : donor).pack;
    const whose = own ? "The backpack" : `${donor.name || "That pilot"}'s backpack`;
    if (!pack) return { error: own ? "No supply backpack fitted." : `${donor.name || "That pilot"} has no supply backpack.` };
    if (kind === "energy" && !s.energy.used) return { error: "The charge is already full." };
    if (kind === "ammo" && !s.weapons.some((w) => w.used > 0)) return { error: "Every weapon is already loaded." };
    if (!packDrawNeeded(receiver, donor, kind)) {
        if (kind === "energy") return { error: `${whose} is out of energy.` };
        if (kind === "ammo") return { error: `${whose} is out of ammo.` };
        return { error: `Nothing to fill from ${whose.toLowerCase()}.` };
    }

    let energyMoved = 0;
    let next = receiver;
    if (kind !== "ammo") {
        energyMoved = Math.min(pack.energy.left, s.energy.used);
        next = { ...next, energyUsed: s.energy.used - energyMoved };
    }
    let roundsMoved = 0;
    if (kind !== "energy") {
        let left = pack.ammo.left;
        const ammoUsed = { ...next.ammoUsed };
        for (const w of s.weapons) {
            const take = Math.min(left, w.used);
            ammoUsed[w.slot] = w.used - take;
            left -= take;
        }
        roundsMoved = pack.ammo.left - left;
        next = { ...next, ammoUsed };
    }
    const drain = (p: Pilot): Pilot => ({ ...p, packEnergyUsed: pack.energy.used + energyMoved, packAmmoUsed: pack.ammo.used + roundsMoved });
    if (own) {
        const both = drain(next);
        return { receiver: both, donor: both };
    }
    return { receiver: next, donor: drain(donor) };
}

// ---- Backpacks on another computer
//
// Players on separate computers don't share saves, so a backpack on someone
// else's computer can't be read from here. A secret code (PACKMULELV1 to 4)
// gives this computer a stand-in for it: a supply backpack at that level, that
// the pilots here refuel and rearm from for free, like their own. The players
// keep the two in step by hand: the owner ticks off what was taken
// (giveFromPack), and this side removes what the owner used elsewhere
// (adjustRemotePack).

export const REMOTE_PACK_ID = "remote-backpack";

// The backpack on another computer, as a pilot carrying it, so it works like any other pilot's backpack. Null when locked.
export function remotePackDonor(data: MekfarmersData): Pilot | null {
    const level = featureLevel(data, "remote-backpack");
    if (!level) return null;
    return {
        ...createPilot({ name: "the other computer", loadout: { ...starterLoadout(), specialty: "backpack" } }),
        id: REMOTE_PACK_ID,
        partLevels: { backpack: level - 1 },
        packEnergyUsed: data.remotePack.energyUsed,
        packAmmoUsed: data.remotePack.ammoUsed,
    };
}

// Fill a pilot's mek from the backpack on another computer, for free.
export function drawFromRemotePack(data: MekfarmersData, pilot: Pilot, kind: PackDraw): { data: MekfarmersData; pilot: Pilot } | { error: string } {
    const donor = remotePackDonor(data);
    if (!donor) return { error: "Unlock a backpack on another computer with a secret code first." };
    const result = drawFromPack(pilot, donor, kind);
    if ("error" in result) return result;
    return {
        pilot: result.receiver,
        data: { ...data, remotePack: { energyUsed: result.donor.packEnergyUsed, ammoUsed: result.donor.packAmmoUsed } },
    };
}

// Remove (positive) or put back (negative) energy or ammo in the backpack on another computer,
// for what its owner used or restocked over there.
export function adjustRemotePack(data: MekfarmersData, kind: "energy" | "ammo", remove: number): MekfarmersData {
    const donor = remotePackDonor(data);
    const pack = donor && supplies(donor).pack;
    if (!pack) return data;
    const track = pack[kind];
    const used = Math.max(0, Math.min(track.max, track.used + remove));
    return { ...data, remotePack: { ...data.remotePack, [kind === "energy" ? "energyUsed" : "ammoUsed"]: used } };
}

// Tick off energy and rounds this pilot's backpack handed to a mek on another computer.
export function giveFromPack(pilot: Pilot, energy: number, ammo: number): Result {
    const pack = supplies(pilot).pack;
    if (!pack) return { error: "No supply backpack fitted." };
    const energyOut = Math.max(0, Math.min(Math.floor(energy), pack.energy.left));
    const ammoOut = Math.max(0, Math.min(Math.floor(ammo), pack.ammo.left));
    if (!energyOut && !ammoOut) return { error: "The backpack doesn't have that to give." };
    return { pilot: { ...pilot, packEnergyUsed: pack.energy.used + energyOut, packAmmoUsed: pack.ammo.used + ammoOut } };
}

// Out in the field: fill the mek from its own backpack.
const fromOwnPack = (pilot: Pilot, kind: PackDraw): Result => {
    const result = drawFromPack(pilot, pilot, kind);
    return "error" in result ? result : { pilot: result.receiver };
};
export const refuelFromPack = (pilot: Pilot) => fromOwnPack(pilot, "energy");
export const rearmFromPack = (pilot: Pilot) => fromOwnPack(pilot, "ammo");

// Other pilots whose fitted backpack has something left to give.
export const otherPacks = (pilot: Pilot, pilots: Pilot[]) =>
    pilots.filter((p) => {
        if (p.id === pilot.id) return false;
        const pack = supplies(p).pack;
        return !!pack && (pack.energy.left > 0 || pack.ammo.left > 0);
    });

// Per-unit prices times an amount, each resource rounded up.
function priceFor(perUnit: Partial<Resources> | undefined, amount: number): Resources {
    const cost = noResources();
    for (const r of RESOURCES) cost[r.id] = amount > 0 ? Math.ceil((perUnit?.[r.id] ?? 0) * amount) : 0;
    return cost;
}

// What topping up the energy charge costs, with the fitted core's fuel.
export const refuelCost = (pilot: Pilot): Resources => priceFor(partInfo(pilot.loadout.core)?.chargeCost, supplies(pilot).energy.used);

// What restocking the backpack costs: its energy at the core's fuel price, its rounds at PACK_AMMO_COST.
export function restockCost(pilot: Pilot): Resources {
    const pack = supplies(pilot).pack;
    if (!pack) return noResources();
    return addResources(priceFor(partInfo(pilot.loadout.core)?.chargeCost, pack.energy.used), priceFor(PACK_AMMO_COST, pack.ammo.used));
}

// What reloading every weapon costs.
export const rearmCost = (pilot: Pilot): Resources =>
    supplies(pilot).weapons.reduce((sum, w) => addResources(sum, priceFor(w.part.ammoCost, w.used)), noResources());

export function refuel(pilot: Pilot): Result {
    if (supplies(pilot).energy.used === 0) return { error: "The charge is already full." };
    const cost = refuelCost(pilot);
    if (!canAfford(pilot.stock, cost)) return { error: "Not enough resources to refuel." };
    return { pilot: { ...pilot, energyUsed: 0, stock: addResources(pilot.stock, cost, -1) } };
}

export function rearm(pilot: Pilot): Result {
    if (!supplies(pilot).weapons.some((w) => w.used > 0)) return { error: "Every weapon is already loaded." };
    const cost = rearmCost(pilot);
    if (!canAfford(pilot.stock, cost)) return { error: "Not enough resources to rearm." };
    return { pilot: { ...pilot, ammoUsed: {}, stock: addResources(pilot.stock, cost, -1) } };
}

// The farm's fill-up options: one price and one button for each.
export type FillOption = "energy" | "ammo" | "pack" | "all";

export const FILL_OPTIONS: { id: FillOption; label: string }[] = [
    { id: "energy", label: "Refuel energy" },
    { id: "ammo", label: "Rearm guns" },
    { id: "pack", label: "Restock backpack" },
    { id: "all", label: "Fill all" },
];

// The options that make sense for this mek: no backpack, no restocking it.
export const fillOptionsFor = (pilot: Pilot) => FILL_OPTIONS.filter((o) => o.id !== "pack" || supplies(pilot).pack);

export function fillCost(pilot: Pilot, option: FillOption): Resources {
    if (option === "energy") return refuelCost(pilot);
    if (option === "ammo") return rearmCost(pilot);
    if (option === "pack") return restockCost(pilot);
    return addResources(addResources(refuelCost(pilot), rearmCost(pilot)), restockCost(pilot));
}

// Whether the option would fill anything at all.
export function fillNeeded(pilot: Pilot, option: FillOption): boolean {
    const s = supplies(pilot);
    const energy = s.energy.used > 0;
    const ammo = s.weapons.some((w) => w.used > 0);
    const pack = !!s.pack && (s.pack.energy.used > 0 || s.pack.ammo.used > 0);
    if (option === "energy") return energy;
    if (option === "ammo") return ammo;
    if (option === "pack") return pack;
    return energy || ammo || pack;
}

export function fillUp(pilot: Pilot, option: FillOption): Result {
    if (option === "energy") return refuel(pilot);
    if (option === "ammo") return rearm(pilot);
    if (!fillNeeded(pilot, option)) return { error: option === "pack" ? "The backpack is already full." : "The mek is already full." };
    const cost = fillCost(pilot, option);
    if (!canAfford(pilot.stock, cost)) return { error: option === "pack" ? "Not enough resources to restock the backpack." : "Not enough resources to fill everything." };
    const restocked = { ...pilot, packEnergyUsed: 0, packAmmoUsed: 0, stock: addResources(pilot.stock, cost, -1) };
    return { pilot: option === "pack" ? restocked : { ...restocked, energyUsed: 0, ammoUsed: {} } };
}

// Tick energy off (positive) or give it back (negative) during a fight.
export function spendEnergy(pilot: Pilot, amount: number): Pilot {
    const { max, used } = supplies(pilot).energy;
    return { ...pilot, energyUsed: Math.max(0, Math.min(max, used + amount)) };
}

// Tick shots off (positive) or give them back (negative) for one weapon.
export function spendAmmo(pilot: Pilot, slot: SlotId, amount: number): Pilot {
    const weapon = supplies(pilot).weapons.find((w) => w.slot === slot);
    if (!weapon) return pilot;
    return { ...pilot, ammoUsed: { ...pilot.ammoUsed, [slot]: Math.max(0, Math.min(weapon.max, weapon.used + amount)) } };
}

export function totalHarvested(pilot: Pilot): Resources {
    return pilot.harvests.reduce((sum, h) => addResources(sum, h.gains), noResources());
}

// ---- Reading saved data

const text = (value: unknown) => (typeof value === "string" ? value : "");
const count = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0);

function normalizeResources(value: unknown): Resources {
    const v = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
    return { grain: count(v.grain), scrap: count(v.scrap), fuel: count(v.fuel), cores: count(v.cores) };
}

function normalizePilot(value: unknown): Pilot | null {
    if (!value || typeof value !== "object") return null;
    const p = value as Record<string, unknown>;
    const id = text(p.id);
    if (!id) return null;
    const savedLoadout = (p.loadout && typeof p.loadout === "object" ? p.loadout : {}) as Record<string, unknown>;
    const classId = classInfo(text(p.classId))?.id ?? "";
    const loadout = starterLoadout();
    for (const slot of SLOTS) {
        const partId = text(savedLoadout[slot.id]);
        if (partsFor(slot.id).some((part) => part.id === partId) && classAllowsPart(classId, partId)) loadout[slot.id] = partId;
    }
    const savedLevels = (p.levels && typeof p.levels === "object" ? p.levels : {}) as Record<string, unknown>;
    const levels = startingLevels();
    for (const b of BUILDINGS) if (b.id in savedLevels) levels[b.id] = Math.min(MAX_LEVEL, count(savedLevels[b.id]));
    const owned = (Array.isArray(p.owned) ? p.owned : []).filter((x): x is string => typeof x === "string" && !!partInfo(x) && !STARTER_PARTS.includes(x));
    const harvests = (Array.isArray(p.harvests) ? p.harvests : [])
        .filter((h): h is Record<string, unknown> => !!h && typeof h === "object")
        .map((h) => ({ id: text(h.id) || makeId(), at: text(h.at), gains: normalizeResources(h.gains) }))
        .slice(0, HARVEST_LOG_LIMIT);
    return {
        id,
        name: text(p.name),
        mekName: text(p.mekName),
        color: text(p.color) || PILOT_COLORS[0],
        classId,
        classUpgrades: [...new Set((Array.isArray(p.classUpgrades) ? p.classUpgrades : []).filter((x): x is string => typeof x === "string" && PILOT_CLASSES.some((c) => c.upgrades.some((u) => u.id === x))))],
        notes: text(p.notes),
        loadout,
        // Anything installed counts as owned.
        owned: [...new Set([...owned, ...Object.values(loadout).filter((x) => !STARTER_PARTS.includes(x))])],
        levels,
        stock: normalizeResources(p.stock),
        harvests,
        energyUsed: count(p.energyUsed),
        partLevels: Object.fromEntries(
            Object.entries(p.partLevels && typeof p.partLevels === "object" ? (p.partLevels as Record<string, unknown>) : {})
                .filter(([id]) => partInfo(id))
                .map(([id, level]) => [id, Math.min(MAX_PART_LEVEL, count(level))] as const)
                .filter(([, level]) => level > 0),
        ),
        packEnergyUsed: count(p.packEnergyUsed),
        packAmmoUsed: count(p.packAmmoUsed),
        ammoUsed: Object.fromEntries(
            SLOTS.filter((sl) => sl.kind === "weapon").map((sl) => [sl.id, count(((p.ammoUsed && typeof p.ammoUsed === "object" ? p.ammoUsed : {}) as Record<string, unknown>)[sl.id])]),
        ),
    };
}

export function normalizeData(value: unknown): MekfarmersData {
    const v = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
    const pilots: Pilot[] = [];
    for (const item of Array.isArray(v.pilots) ? v.pilots : []) {
        const pilot = normalizePilot(item);
        if (pilot && !pilots.some((x) => x.id === pilot.id)) pilots.push(pilot);
    }
    const active = text(v.activePilotId);
    // Saves from before levels hold a list of features; those count as level 1.
    const savedUnlocks: Record<string, unknown> = Array.isArray(v.unlocked)
        ? Object.fromEntries(v.unlocked.filter((x): x is string => typeof x === "string").map((x) => [x, 1]))
        : v.unlocked && typeof v.unlocked === "object"
          ? (v.unlocked as Record<string, unknown>)
          : {};
    const unlocked: MekfarmersData["unlocked"] = {};
    for (const feature of new Set(SECRET_CODES.map((c) => c.feature))) {
        const level = Math.min(REMOTE_PACK_LEVELS, count(savedUnlocks[feature]));
        if (level > 0) unlocked[feature] = level;
    }
    const pack = (v.remotePack && typeof v.remotePack === "object" ? v.remotePack : {}) as Record<string, unknown>;
    return {
        version: 1,
        pilots,
        activePilotId: pilots.some((p) => p.id === active) ? active : (pilots[0]?.id ?? null),
        unlocked,
        remotePack: { energyUsed: count(pack.energyUsed), ammoUsed: count(pack.ammoUsed) },
    };
}

export function loadData(storage: Pick<Storage, "getItem">): MekfarmersData {
    try {
        return normalizeData(JSON.parse(storage.getItem(STORAGE_KEY) ?? "null"));
    } catch {
        return emptyData();
    }
}

export function saveData(storage: Pick<Storage, "setItem">, data: MekfarmersData) {
    storage.setItem(STORAGE_KEY, JSON.stringify(data));
}
