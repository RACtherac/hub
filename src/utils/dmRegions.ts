import { makeId } from "./makeId";
import type { World } from "./dmWorld";

// =====================================
// World Builder: regions and travel
// =====================================
//
// Regions are the places of a world, nested inside each other: a continent
// holds kingdoms, a kingdom holds provinces and cities, a city holds a
// district or a dungeon. Each can be held by a faction and have faiths.
// Routes join two regions both ways with a travel time in days, so the
// World Builder can work out the quickest way from one place to another.

export const REGION_KINDS = ["Continent", "Kingdom", "Province", "Wilderness", "Sea", "Island", "City", "Town", "Village", "District", "Fortress", "Dungeon", "Landmark"];

export type RouteKind = "road" | "trail" | "river" | "sea" | "magic";

export const ROUTE_KINDS: { value: RouteKind; label: string }[] = [
    { value: "road", label: "Road" },
    { value: "trail", label: "Trail" },
    { value: "river", label: "River" },
    { value: "sea", label: "Sea" },
    { value: "magic", label: "Magic" },
];

export interface Region {
    id: string;
    name: string;
    kind: string;
    // The region it lies in, or "" for a top-level region.
    parentId: string;
    // The faction that holds it, or "".
    factionId: string;
    // Religions worshipped there.
    religionIds: string[];
    // Peoples who live there; places inside it share them unless they have their own.
    cultureIds: string[];
    // Trade goods made here (cheap) and wanted here (dear).
    produces: string[];
    needs: string[];
    climate: string;
    population: string;
    description: string;
    secret: string;
    notes: string;
}

// A way between two regions, usable both ways.
export interface Route {
    id: string;
    from: string;
    to: string;
    // Travel time in days; 0.5 is half a day.
    days: number;
    kind: RouteKind;
    note: string;
}

export function createRegion(fields: Partial<Region> = {}): Region {
    return { id: makeId(), name: "New region", kind: "", parentId: "", factionId: "", religionIds: [], cultureIds: [], produces: [], needs: [], climate: "", population: "", description: "", secret: "", notes: "", ...fields };
}

export function createRoute(from: string, to: string, fields: Partial<Omit<Route, "from" | "to">> = {}): Route {
    return { id: makeId(), from, to, days: 1, kind: "road", note: "", ...fields };
}

// ---- Reading saved data

const text = (value: unknown) => (typeof value === "string" ? value : "");
// A list of ids; normalizeWorlds() keeps only the ones that still exist.
const idList = (value: unknown) => [...new Set((Array.isArray(value) ? value : []).filter((x): x is string => typeof x === "string" && x !== ""))];
const records = (value: unknown) => (Array.isArray(value) ? value : []).filter((v): v is Record<string, unknown> => !!v && typeof v === "object");

export function cleanDays(value: unknown): number {
    const days = typeof value === "number" && Number.isFinite(value) ? value : 1;
    return Math.min(365, Math.max(0, Math.round(days * 4) / 4));
}

// Known ids keep only real factions and religions; a parent that is missing or would loop is dropped.
export function normalizeRegions(value: unknown, factionIds: Set<string>, religionIds: Set<string>): Region[] {
    const regions: Region[] = [];
    for (const r of records(value)) {
        const id = text(r.id);
        if (!id || regions.some((x) => x.id === id)) continue;
        regions.push({
            id,
            name: text(r.name),
            kind: text(r.kind),
            parentId: text(r.parentId),
            factionId: factionIds.has(text(r.factionId)) ? text(r.factionId) : "",
            religionIds: [...new Set((Array.isArray(r.religionIds) ? r.religionIds : []).filter((x): x is string => typeof x === "string" && religionIds.has(x)))],
            cultureIds: idList(r.cultureIds),
            produces: idList(r.produces),
            needs: idList(r.needs),
            climate: text(r.climate),
            population: text(r.population),
            description: text(r.description),
            secret: text(r.secret),
            notes: text(r.notes),
        });
    }
    const ids = new Set(regions.map((r) => r.id));
    const fixed = regions.map((r) => (ids.has(r.parentId) && r.parentId !== r.id ? r : { ...r, parentId: "" }));
    // Break loops (A in B in A): walk up from each region and cut where it comes back round.
    for (const region of fixed) {
        const seen = new Set([region.id]);
        let current = region;
        while (current.parentId) {
            if (seen.has(current.parentId)) {
                current.parentId = "";
                break;
            }
            seen.add(current.parentId);
            current = fixed.find((r) => r.id === current.parentId)!;
        }
    }
    return fixed;
}

export function normalizeRoutes(value: unknown, regions: Region[]): Route[] {
    const ids = new Set(regions.map((r) => r.id));
    const routes: Route[] = [];
    for (const r of records(value)) {
        const id = text(r.id);
        const from = text(r.from);
        const to = text(r.to);
        if (!id || routes.some((x) => x.id === id) || !ids.has(from) || !ids.has(to) || from === to) continue;
        const kind = ROUTE_KINDS.some((k) => k.value === r.kind) ? (r.kind as RouteKind) : "road";
        routes.push({ id, from, to, days: cleanDays(r.days), kind, note: text(r.note) });
    }
    return routes;
}

// ---- Changing regions

export function findRegion(world: World, regionId: string | null | undefined): Region | undefined {
    return regionId ? world.regions.find((r) => r.id === regionId) : undefined;
}

export function addRegion(world: World, region: Region): World {
    return { ...world, regions: [...world.regions, region] };
}

// A region and everything inside it, at any depth.
export function regionAndInside(world: World, regionId: string): Set<string> {
    const found = new Set([regionId]);
    let grew = true;
    while (grew) {
        grew = false;
        for (const r of world.regions) {
            if (r.parentId && found.has(r.parentId) && !found.has(r.id)) {
                found.add(r.id);
                grew = true;
            }
        }
    }
    return found;
}

// Moving a region inside itself or one of its own parts is ignored.
export function updateRegion(world: World, regionId: string, fields: Partial<Omit<Region, "id">>): World {
    if (fields.parentId && regionAndInside(world, regionId).has(fields.parentId)) {
        const { parentId: _ignored, ...rest } = fields;
        void _ignored;
        fields = rest;
    }
    return { ...world, regions: world.regions.map((r) => (r.id === regionId ? { ...r, ...fields } : r)) };
}

// The places inside it move up to its own parent; its routes go with it.
export function removeRegion(world: World, regionId: string): World {
    const region = findRegion(world, regionId);
    if (!region) return world;
    return {
        ...world,
        regions: world.regions.filter((r) => r.id !== regionId).map((r) => (r.parentId === regionId ? { ...r, parentId: region.parentId } : r)),
        routes: world.routes.filter((r) => r.from !== regionId && r.to !== regionId),
        currencies: world.currencies.map((c) => (c.regionIds.includes(regionId) ? { ...c, regionIds: c.regionIds.filter((id) => id !== regionId) } : c)),
    };
}

export function childRegions(world: World, parentId: string): Region[] {
    return world.regions.filter((r) => r.parentId === parentId).sort((a, b) => a.name.localeCompare(b.name));
}

// Every region in tree order (parents before what lies inside them, names A–Z), with its depth.
export function regionTree(world: World): { region: Region; depth: number }[] {
    const out: { region: Region; depth: number }[] = [];
    const visit = (parentId: string, depth: number) => {
        for (const region of childRegions(world, parentId)) {
            out.push({ region, depth });
            visit(region.id, depth + 1);
        }
    };
    visit("", 0);
    return out;
}

// The regions it lies in, outermost first.
export function regionPath(world: World, regionId: string): Region[] {
    const path: Region[] = [];
    let current = findRegion(world, regionId);
    while (current?.parentId && path.length < world.regions.length) {
        const parent = findRegion(world, current.parentId);
        if (!parent) break;
        path.unshift(parent);
        current = parent;
    }
    return path;
}

export function regionsHeldBy(world: World, factionId: string): Region[] {
    return world.regions.filter((r) => r.factionId === factionId).sort((a, b) => a.name.localeCompare(b.name));
}

export function regionsOfReligion(world: World, religionId: string): Region[] {
    return world.regions.filter((r) => r.religionIds.includes(religionId)).sort((a, b) => a.name.localeCompare(b.name));
}

// ---- Routes and travel

export function addRoute(world: World, route: Route): World {
    if (route.from === route.to) return world;
    return { ...world, routes: [...world.routes, route] };
}

export function updateRoute(world: World, routeId: string, fields: Partial<Omit<Route, "id">>): World {
    const clean = fields.days === undefined ? fields : { ...fields, days: cleanDays(fields.days) };
    return { ...world, routes: world.routes.map((r) => (r.id === routeId ? { ...r, ...clean } : r)).filter((r) => r.from !== r.to) };
}

export function removeRoute(world: World, routeId: string): World {
    return { ...world, routes: world.routes.filter((r) => r.id !== routeId) };
}

// The routes touching a region, each with the region at its other end.
export function routesOf(world: World, regionId: string): { route: Route; otherId: string }[] {
    return world.routes.filter((r) => r.from === regionId || r.to === regionId).map((route) => ({ route, otherId: route.from === regionId ? route.to : route.from }));
}

export interface TravelStep {
    route: Route;
    from: string;
    to: string;
}

export interface TravelPlan {
    days: number;
    steps: TravelStep[];
}

// The quickest way from one region to another along the routes, or null when there is none.
export function quickestRoute(world: World, fromId: string, toId: string): TravelPlan | null {
    if (fromId === toId) return { days: 0, steps: [] };
    const best = new Map<string, number>([[fromId, 0]]);
    const came = new Map<string, TravelStep>();
    const open = new Set([fromId]);
    while (open.size) {
        let here = "";
        for (const id of open) if (!here || best.get(id)! < best.get(here)!) here = id;
        open.delete(here);
        if (here === toId) break;
        for (const { route, otherId } of routesOf(world, here)) {
            const days = best.get(here)! + route.days;
            if (days < (best.get(otherId) ?? Infinity)) {
                best.set(otherId, days);
                came.set(otherId, { route, from: here, to: otherId });
                open.add(otherId);
            }
        }
    }
    if (!best.has(toId)) return null;
    const steps: TravelStep[] = [];
    for (let at = toId; at !== fromId; ) {
        const step = came.get(at)!;
        steps.unshift(step);
        at = step.from;
    }
    return { days: best.get(toId)!, steps };
}

export function formatDays(days: number): string {
    if (days === 0) return "no time";
    if (days < 1) return `${days * 24} hours`;
    return `${days} ${days === 1 ? "day" : "days"}`;
}
