import type { CampaignStore } from "./dmCampaigns";
import { normalizeCultures, type Culture } from "./dmCultures";
import { normalizeDynasties, type Dynasty } from "./dmDynasties";
import { normalizeCurrencies, normalizeGoods, type Currency, type TradeGood } from "./dmEconomy";
import { normalizeEras, normalizeHistory, type Era, type HistoryEvent } from "./dmHistory";
import { normalizeFactions, type Faction } from "./dmFactions";
import { normalizeRegions, normalizeRoutes, type Region, type Route } from "./dmRegions";
import { normalizeHolidays, normalizeReligions, type Holiday, type Religion } from "./dmReligions";
import { normalizeWorldMap, type WorldMap } from "./dmWorldMap";
import { makeId } from "./makeId";

// =====================================
// World Builder
// =====================================
//
// A world is the setting a campaign plays in. It is kept apart from the
// campaign's own DM screen data, so several campaigns can share one world.
// Campaigns point at it with Campaign.worldId.

export const WORLDS_KEY = "dm-worlds-v1";

export interface World {
    id: string;
    name: string;
    // One line: what the world is about.
    pitch: string;
    summary: string;
    tone: string;
    themes: string;
    notes: string;
    factions: Faction[];
    religions: Religion[];
    // Civic holidays and religions' holy days, every year on the campaigns' calendars.
    holidays: Holiday[];
    // Places, nested inside each other, and the routes between them.
    regions: Region[];
    routes: Route[];
    // The history timeline.
    eras: Era[];
    history: HistoryEvent[];
    // Peoples and their naming rules.
    cultures: Culture[];
    // Royal and noble houses with their family trees.
    dynasties: Dynasty[];
    // Coins and trade goods; regions say which goods they make and want.
    currencies: Currency[];
    goods: TradeGood[];
    // A picture of the world with faction markers and region borders on it, or null.
    map: WorldMap | null;
    createdAt: number;
    updatedAt: number;
}

export interface WorldList {
    version: 1;
    worlds: World[];
}

export function createWorld(fields: Partial<World> = {}, now = Date.now()): World {
    return { id: makeId(), name: "New world", pitch: "", summary: "", tone: "", themes: "", notes: "", factions: [], religions: [], holidays: [], regions: [], routes: [], eras: [], history: [], cultures: [], dynasties: [], currencies: [], goods: [], map: null, createdAt: now, updatedAt: now, ...fields };
}

const text = (value: unknown) => (typeof value === "string" ? value : "");
const time = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? value : 0);

export function normalizeWorlds(value: unknown): WorldList {
    const raw = value && typeof value === "object" ? (value as { worlds?: unknown }).worlds : undefined;
    const worlds: World[] = [];
    const seen = new Set<string>();
    for (const item of Array.isArray(raw) ? raw : []) {
        if (!item || typeof item !== "object") continue;
        const w = item as Record<string, unknown>;
        const id = text(w.id);
        if (!id || seen.has(id)) continue;
        seen.add(id);
        const factions = normalizeFactions(w.factions);
        const factionIds = new Set(factions.map((f) => f.id));
        // Religions keep only factions that still exist.
        const religions = normalizeReligions(w.religions).map((r) => ({ ...r, factionIds: r.factionIds.filter((id) => factionIds.has(id)) }));
        const religionIds = new Set(religions.map((r) => r.id));
        const cultures = normalizeCultures(w.cultures);
        const goods = normalizeGoods(w.goods);
        const cultureIds = new Set(cultures.map((c) => c.id));
        const goodIds = new Set(goods.map((g) => g.id));
        // Regions keep only cultures and goods that still exist.
        const regions = normalizeRegions(w.regions, factionIds, religionIds).map((r) => ({
            ...r,
            cultureIds: r.cultureIds.filter((id) => cultureIds.has(id)),
            produces: r.produces.filter((id) => goodIds.has(id)),
            needs: r.needs.filter((id) => goodIds.has(id) && !r.produces.includes(id)),
        }));
        const regionIds = new Set(regions.map((r) => r.id));
        worlds.push({
            id,
            name: text(w.name),
            pitch: text(w.pitch),
            summary: text(w.summary),
            tone: text(w.tone),
            themes: text(w.themes),
            notes: text(w.notes),
            factions,
            religions,
            holidays: normalizeHolidays(w.holidays, religions),
            regions,
            routes: normalizeRoutes(w.routes, regions),
            eras: normalizeEras(w.eras),
            history: normalizeHistory(w.history, { factions: factionIds, regions: regionIds, religions: religionIds }),
            cultures,
            dynasties: normalizeDynasties(w.dynasties, { regions: regionIds, factions: factionIds }),
            currencies: normalizeCurrencies(w.currencies, { regions: regionIds, factions: factionIds }),
            goods,
            map: normalizeWorldMap(w.map, factionIds, regionIds),
            createdAt: time(w.createdAt),
            updatedAt: time(w.updatedAt),
        });
    }
    return { version: 1, worlds };
}

export function loadWorlds(store: Pick<CampaignStore, "getItem">): WorldList {
    try {
        return normalizeWorlds(JSON.parse(store.getItem(WORLDS_KEY) ?? "null"));
    }
    catch {
        return { version: 1, worlds: [] };
    }
}

export function saveWorlds(store: Pick<CampaignStore, "setItem">, list: WorldList): void {
    store.setItem(WORLDS_KEY, JSON.stringify(list));
}

/** Reads the latest list, changes it and saves it, like changeCampaigns(). */
export function changeWorlds(store: Pick<CampaignStore, "getItem" | "setItem">, change: (list: WorldList) => WorldList): WorldList {
    const next = change(loadWorlds(store));
    saveWorlds(store, next);
    return next;
}

export function addWorld(list: WorldList, world: World): WorldList {
    return { ...list, worlds: [...list.worlds, world] };
}

export function updateWorld(list: WorldList, id: string, fields: Partial<Omit<World, "id" | "createdAt" | "updatedAt">>, now = Date.now()): WorldList {
    return { ...list, worlds: list.worlds.map((w) => (w.id === id ? { ...w, ...fields, updatedAt: now } : w)) };
}

/** Changes one world with a function, like adding a faction, and bumps its updatedAt. */
export function changeWorld(list: WorldList, id: string, change: (world: World) => World, now = Date.now()): WorldList {
    return { ...list, worlds: list.worlds.map((w) => (w.id === id ? { ...change(w), updatedAt: now } : w)) };
}

export function removeWorld(list: WorldList, id: string): WorldList {
    return { ...list, worlds: list.worlds.filter((w) => w.id !== id) };
}

export function findWorld(list: WorldList, id: string | null | undefined): World | undefined {
    return id ? list.worlds.find((w) => w.id === id) : undefined;
}

/** Alphabetical, for pickers. */
export function sortedWorlds(worlds: readonly World[]): World[] {
    return [...worlds].sort((a, b) => (a.name || "Untitled").localeCompare(b.name || "Untitled"));
}

// ---- Export and import one world ----

/** Marks a file as one exported world, so other JSON files aren't loaded by mistake. */
export const WORLD_EXPORT_KIND = "hub-world";

/** One world as a JSON file. Campaign links aren't in it: campaigns point at worlds, not the other way. */
export function exportWorld(world: World, now = Date.now()): string {
    return JSON.stringify({ kind: WORLD_EXPORT_KIND, version: 1, exportedAt: new Date(now).toISOString(), world }, null, 2);
}

/** A file name like world-the-shattered-coast-2026-12-18.json. */
export function worldFileName(world: World, now = Date.now()): string {
    const slug = world.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return `world-${slug ? `${slug}-` : ""}${new Date(now).toISOString().slice(0, 10)}.json`;
}

/**
 * Reads an exported world, as a new world: it gets a new id, so it never
 * replaces one you have, and "(imported)" when a world already has its name.
 * Returns null when the text isn't a world export.
 */
export function parseWorldExport(text: string, existing: readonly World[], now = Date.now()): World | null {
    let parsed: unknown;
    try {
        parsed = JSON.parse(text);
    }
    catch {
        return null;
    }
    if (!parsed || typeof parsed !== "object") return null;
    const file = parsed as { kind?: unknown; world?: unknown };
    if (file.kind !== WORLD_EXPORT_KIND || !file.world || typeof file.world !== "object") return null;
    const [world] = normalizeWorlds({ worlds: [{ ...(file.world as object), id: "imported" }] }).worlds;
    if (!world) return null;
    const names = new Set(existing.map((w) => w.name.trim().toLowerCase()));
    let name = world.name.trim() || "Imported world";
    if (names.has(name.toLowerCase())) {
        name = `${name} (imported)`;
        for (let n = 2; names.has(name.toLowerCase()); n++) name = `${world.name.trim()} (imported ${n})`;
    }
    return { ...world, id: makeId(), name, createdAt: now, updatedAt: now };
}
