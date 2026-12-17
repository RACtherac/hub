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

export const RESOURCES: { id: ResourceId; label: string; icon: string; color: string }[] = [
    { id: "grain", label: "Grain", icon: "🌾", color: "#e3b12b" },
    { id: "scrap", label: "Scrap", icon: "⚙️", color: "#9aa3b5" },
    { id: "fuel", label: "Biofuel", icon: "🛢️", color: "#5fd39a" },
    { id: "cores", label: "Power cores", icon: "💠", color: "#6fb4ff" },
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
    icon: string;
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
    { id: "fields", label: "Wheat fields", icon: "🌾", description: "Rows of grain. Feeds the farm and the furnaces.", yields: { grain: 6 }, baseCost: { grain: 4, scrap: 2 } },
    { id: "scrapyard", label: "Scrap yard", icon: "🔩", description: "Dead machines, picked clean for metal.", yields: { scrap: 4 }, baseCost: { grain: 6, scrap: 2 } },
    { id: "still", label: "Biofuel still", icon: "🛢️", description: "Turns spoiled crops into fuel.", yields: { fuel: 3 }, baseCost: { grain: 8, scrap: 6 } },
    { id: "forge", label: "Core forge", icon: "💠", description: "Presses power cores. Slow, and worth it.", yields: { cores: 1 }, baseCost: { scrap: 12, fuel: 6 } },
    { id: "workshop", label: "Workshop", icon: "🛠️", description: `Every level takes ${WORKSHOP_DISCOUNT * 100}% off mek parts.`, yields: {}, baseCost: { grain: 6, scrap: 10 } },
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
    { id: "boiler", kind: "core", name: "Steam boiler", description: "Wood in, steam out.", stats: { energy: 4 }, cost: {} },
    { id: "engine", kind: "core", name: "Biofuel engine", description: "Loud and reliable.", stats: { hp: 5, energy: 6 }, cost: { scrap: 4, fuel: 6 } },
    { id: "furnace", kind: "core", name: "Grain furnace", description: "Burns the harvest for power.", stats: { energy: 7 }, cost: { grain: 12, scrap: 6 }, ability: "Uses 1 grain per fight." },
    { id: "fusion", kind: "core", name: "Fusion core", description: "A small sun in a box.", stats: { energy: 10 }, cost: { scrap: 10, fuel: 6, cores: 3 } },

    // Weapons
    { id: "pitchfork", kind: "weapon", name: "Pitchfork arm", description: "A farm tool, scaled up.", stats: {}, cost: {}, damage: "1d8 piercing", range: "Melee" },
    { id: "claw", kind: "weapon", name: "Wrecking claw", description: "Grabs and crushes.", stats: { energy: -1 }, cost: { scrap: 8 }, damage: "1d10 bludgeoning", range: "Melee", ability: "On a hit, grapple a creature up to Large." },
    { id: "cannon", kind: "weapon", name: "Scrap cannon", description: "Fires whatever's in the hopper.", stats: { energy: -1 }, cost: { scrap: 8, fuel: 2 }, damage: "2d6 bludgeoning", range: "60 ft" },
    { id: "seedgun", kind: "weapon", name: "Seed shotgun", description: "A spray of hard seed.", stats: { energy: -1 }, cost: { grain: 6, scrap: 6 }, damage: "3d4 piercing", range: "30 ft cone" },
    { id: "saw", kind: "weapon", name: "Harvester saw", description: "A combine's blades on an arm.", stats: { energy: -2 }, cost: { scrap: 10, fuel: 3 }, damage: "2d8 slashing", range: "Melee" },
    { id: "flamer", kind: "weapon", name: "Flamethrower", description: "Clears fields, and enemies.", stats: { energy: -2 }, cost: { scrap: 6, fuel: 10 }, damage: "2d6 fire", range: "15 ft cone", ability: "Sets flammable things alight." },
    { id: "railgun", kind: "weapon", name: "Rail rifle", description: "Magnets throw a bolt very fast.", stats: { attack: 1, energy: -3 }, cost: { scrap: 12, cores: 2 }, damage: "2d10 piercing", range: "120 ft" },

    // Specialties
    { id: "none", kind: "specialty", name: "Nothing yet", description: "An empty mount.", stats: {}, cost: {} },
    { id: "sprayer", kind: "specialty", name: "Irrigation sprayer", description: "Water for crops and fires.", stats: { energy: -1 }, cost: { grain: 6, fuel: 4 }, ability: "Put out fires in a 15 ft cone, or heal an ally mek 1d6." },
    { id: "siren", kind: "specialty", name: "Scarecrow siren", description: "A wail that empties fields.", stats: { energy: -1 }, cost: { grain: 4, scrap: 6 }, ability: "Once per fight: creatures within 30 ft make a DC 13 Wisdom save or are frightened." },
    { id: "smoke", kind: "specialty", name: "Smoke launchers", description: "Chaff and smoke.", stats: { ac: 1 }, cost: { scrap: 4, fuel: 6 }, ability: "Once per fight: a 20 ft sphere of smoke (heavily obscured)." },
    { id: "drones", kind: "specialty", name: "Repair drones", description: "Little welders that swarm the hull.", stats: { hp: 10, energy: -2 }, cost: { scrap: 10, cores: 1 }, ability: "Bonus action: heal 1d8 HP, 3 times a day." },
    { id: "jets", kind: "specialty", name: "Jump jets", description: "Rockets in the back.", stats: { speed: 10, energy: -2 }, cost: { fuel: 8, cores: 1 }, ability: "Fly 30 ft once per round." },
    { id: "shield", kind: "specialty", name: "Shield generator", description: "A shimmering bubble.", stats: { ac: 2, energy: -3 }, cost: { scrap: 8, cores: 2 } },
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
    weapons: { slot: SlotId; part: Part; attack: number }[];
    abilities: { part: Part; text: string }[];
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

export function mekStats(loadout: Loadout): MekStats {
    const stats = { ...BASE_STATS };
    let energySupply = 0;
    let energyDraw = 0;
    const abilities: MekStats["abilities"] = [];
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
        if (part.ability && !abilities.some((a) => a.part.id === part.id)) abilities.push({ part, text: part.ability });
    }
    const weapons = SLOTS.filter((s) => s.kind === "weapon")
        .map((s) => ({ slot: s.id, part: partInfo(loadout[s.id])! }))
        .filter((w) => w.part)
        .map((w) => ({ ...w, attack: stats.attack }));
    // A rough "how strong" number, to compare meks: toughness, defence, movement, accuracy and damage.
    const damage = weapons.reduce((sum, w) => sum + averageDamage(w.part.damage), 0);
    const rating = Math.round(stats.hp / 2 + (stats.ac - 10) * 3 + stats.speed / 5 + stats.attack * 3 + damage * 2 + abilities.length * 3);
    return { ...stats, energySupply, energyDraw, weapons, abilities, rating };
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
    loadout: Loadout;
    // Parts bought (starter parts are always owned).
    owned: string[];
    levels: Levels;
    stock: Resources;
    harvests: Harvest[];
}

export interface MekfarmersData {
    version: 1;
    pilots: Pilot[];
    activePilotId: string | null;
}

export const PILOT_COLORS = ["#e8c547", "#ff7a5c", "#6fb4ff", "#5fd39a", "#c08bff", "#ff8fc8"];

const makeId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export function createPilot(fields: Partial<Pilot> = {}): Pilot {
    return {
        id: makeId(),
        name: "New pilot",
        mekName: "",
        color: PILOT_COLORS[0],
        loadout: starterLoadout(),
        owned: [],
        levels: startingLevels(),
        stock: { grain: 10, scrap: 10, fuel: 0, cores: 0 },
        harvests: [],
        ...fields,
    };
}

export const emptyData = (): MekfarmersData => ({ version: 1, pilots: [], activePilotId: null });

export const owns = (pilot: Pilot, partId: string) => STARTER_PARTS.includes(partId) || pilot.owned.includes(partId);

// ---- Changing a pilot

export type Result = { pilot: Pilot } | { error: string };

// Fit a part to a slot: free if owned, otherwise it's bought from the stockpile.
export function installPart(pilot: Pilot, slot: SlotId, partId: string): Result {
    const part = partInfo(partId);
    if (!part || !partsFor(slot).includes(part)) return { error: "That part doesn't fit there." };
    const loadout = { ...pilot.loadout, [slot]: partId };
    if (owns(pilot, partId)) return { pilot: { ...pilot, loadout } };
    const cost = partCost(part, pilot.levels);
    if (!canAfford(pilot.stock, cost)) return { error: `Not enough resources for the ${part.name}.` };
    return { pilot: { ...pilot, loadout, owned: [...pilot.owned, partId], stock: addResources(pilot.stock, cost, -1) } };
}

export function upgradeBuilding(pilot: Pilot, id: BuildingId): Result {
    const cost = upgradeCost(id, pilot.levels[id]);
    if (!cost) return { error: `${buildingInfo(id).label} is already at the top level.` };
    if (!canAfford(pilot.stock, cost)) return { error: `Not enough resources to upgrade the ${buildingInfo(id).label.toLowerCase()}.` };
    return { pilot: { ...pilot, levels: { ...pilot.levels, [id]: pilot.levels[id] + 1 }, stock: addResources(pilot.stock, cost, -1) } };
}

export const HARVEST_LOG_LIMIT = 50;

export function harvest(pilot: Pilot, at = new Date().toISOString()): Pilot {
    const gains = harvestYield(pilot.levels);
    return { ...pilot, stock: addResources(pilot.stock, gains), harvests: [{ id: makeId(), at, gains }, ...pilot.harvests].slice(0, HARVEST_LOG_LIMIT) };
}

// Take back the latest harvest (the stockpile can't go below zero).
export function undoHarvest(pilot: Pilot): Pilot {
    const [last, ...rest] = pilot.harvests;
    return last ? { ...pilot, stock: addResources(pilot.stock, last.gains, -1), harvests: rest } : pilot;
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
    const loadout = starterLoadout();
    for (const slot of SLOTS) {
        const partId = text(savedLoadout[slot.id]);
        if (partsFor(slot.id).some((part) => part.id === partId)) loadout[slot.id] = partId;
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
        loadout,
        // Anything installed counts as owned.
        owned: [...new Set([...owned, ...Object.values(loadout).filter((x) => !STARTER_PARTS.includes(x))])],
        levels,
        stock: normalizeResources(p.stock),
        harvests,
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
    return { version: 1, pilots, activePilotId: pilots.some((p) => p.id === active) ? active : (pilots[0]?.id ?? null) };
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
