import { normalizeCrest, type Crest } from "./dmCrest";
import { makeId } from "./makeId";
import type { World } from "./dmWorld";

// =====================================
// World Builder: factions
// =====================================
//
// The groups that push the world around: who they are, what they want, how
// strong they are, how they feel about each other, and progress clocks for
// their plans, filled in between sessions as the world moves on.

export type Stance = "ally" | "friendly" | "neutral" | "rival" | "war";

export const STANCES: { value: Stance; label: string; color: string }[] = [
    { value: "ally", label: "Allies", color: "#5fd39a" },
    { value: "friendly", label: "Friendly", color: "#6fb4ff" },
    { value: "neutral", label: "Neutral", color: "#8b93ad" },
    { value: "rival", label: "Rivals", color: "#f0a04b" },
    { value: "war", label: "At war", color: "#ff6b6b" },
];

export const FACTION_KINDS = [
    "Kingdom",
    "Noble house",
    "Church",
    "Cult",
    "Guild",
    "Merchant company",
    "Thieves' guild",
    "Criminal syndicate",
    "Mercenary company",
    "Knightly order",
    "Arcane circle",
    "Secret society",
    "Tribe",
    "Rebellion",
    "Monster horde",
];

export const FACTION_COLORS = ["#e8c547", "#ff7a5c", "#6fb4ff", "#5fd39a", "#c08bff", "#e88bd4", "#4fd1c5", "#f0a04b", "#8b93ad"];

export const CLOCK_SIZES = [4, 6, 8, 10, 12] as const;

export const POWER_LEVELS = [
    { value: 1, label: "Fringe" },
    { value: 2, label: "Local" },
    { value: 3, label: "Regional" },
    { value: 4, label: "Major" },
    { value: 5, label: "Dominant" },
] as const;

/** A plan in motion: when it fills up, it happens. */
export interface FactionClock {
    id: string;
    label: string;
    segments: number;
    filled: number;
    // Fills a segment on its own every this many in-game days, or 0 to fill by hand.
    everyDays: number;
    // Days counted towards the next segment, or once the clock is full, days
    // since it filled (so going back in time only empties it past that day).
    progressDays: number;
}

/** How this faction sees another. One-way: the other side can feel differently. */
export interface FactionRelation {
    factionId: string;
    stance: Stance;
    note: string;
}

export interface Faction {
    id: string;
    name: string;
    kind: string;
    color: string;
    // The crest picture (a small data URL), uploaded or made in the crest maker, or "".
    symbolImage: string;
    // The crest maker's settings when the picture was made there, so it can be edited again.
    crest: Crest | null;
    // Where it was dragged to on the relationship web, or null to sit on the circle.
    webPos: { x: number; y: number } | null;
    motto: string;
    // What they want, and how they go about it.
    goal: string;
    methods: string;
    leader: string;
    // The leader as an NPC on a connected campaign's DM screen, or "" for none.
    leaderCampaignId: string;
    leaderNpcId: string;
    base: string;
    resources: string;
    // 1 (fringe) to 5 (dominant).
    power: number;
    // For the DM: what the players don't know yet.
    secret: string;
    notes: string;
    clocks: FactionClock[];
    relations: FactionRelation[];
}

export function createClock(fields: Partial<FactionClock> = {}): FactionClock {
    return { id: makeId(), label: "", segments: 6, filled: 0, everyDays: 0, progressDays: 0, ...fields };
}

export function createFaction(fields: Partial<Faction> = {}): Faction {
    return {
        id: makeId(),
        name: "New faction",
        kind: "",
        color: FACTION_COLORS[0],
        symbolImage: "",
        crest: null,
        webPos: null,
        motto: "",
        goal: "",
        methods: "",
        leader: "",
        leaderCampaignId: "",
        leaderNpcId: "",
        base: "",
        resources: "",
        power: 2,
        secret: "",
        notes: "",
        clocks: [],
        relations: [],
        ...fields,
    };
}

// ---- Reading saved data

const text = (value: unknown) => (typeof value === "string" ? value : "");
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const whole = (value: unknown, fallback: number) => (typeof value === "number" && Number.isFinite(value) ? Math.round(value) : fallback);
const isStance = (value: unknown): value is Stance => STANCES.some((s) => s.value === value);

const MAX_DAYS = 999999;

function progressLimit(everyDays: number, filled: number, segments: number, progress: number): number {
    if (!everyDays) return 0;
    return clamp(progress, 0, filled >= segments ? MAX_DAYS : everyDays - 1);
}

function normalizeClock(value: unknown): FactionClock | null {
    if (!value || typeof value !== "object") return null;
    const c = value as Record<string, unknown>;
    const segments = clamp(whole(c.segments, 6), 2, 12);
    const everyDays = clamp(whole(c.everyDays, 0), 0, 9999);
    const filled = clamp(whole(c.filled, 0), 0, segments);
    return { id: text(c.id) || makeId(), label: text(c.label), segments, filled, everyDays, progressDays: progressLimit(everyDays, filled, segments, whole(c.progressDays, 0)) };
}

function normalizeWebPos(value: unknown): Faction["webPos"] {
    if (!value || typeof value !== "object") return null;
    const { x, y } = value as Record<string, unknown>;
    return typeof x === "number" && typeof y === "number" && Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

function normalizeFaction(value: unknown): Faction | null {
    if (!value || typeof value !== "object") return null;
    const f = value as Record<string, unknown>;
    const id = text(f.id);
    if (!id) return null;
    const relations: FactionRelation[] = [];
    for (const r of Array.isArray(f.relations) ? f.relations : []) {
        if (!r || typeof r !== "object") continue;
        const rel = r as Record<string, unknown>;
        const factionId = text(rel.factionId);
        if (!factionId || factionId === id || relations.some((x) => x.factionId === factionId)) continue;
        relations.push({ factionId, stance: isStance(rel.stance) ? rel.stance : "neutral", note: text(rel.note) });
    }
    return {
        id,
        name: text(f.name),
        kind: text(f.kind),
        color: text(f.color) || FACTION_COLORS[0],
        crest: normalizeCrest(f.crest),
        symbolImage: text(f.symbolImage).startsWith("data:image/") ? text(f.symbolImage) : "",
        webPos: normalizeWebPos(f.webPos),
        motto: text(f.motto),
        goal: text(f.goal),
        methods: text(f.methods),
        leader: text(f.leader),
        leaderCampaignId: text(f.leaderCampaignId),
        leaderNpcId: text(f.leaderNpcId),
        base: text(f.base),
        resources: text(f.resources),
        power: clamp(whole(f.power, 2), 1, 5),
        secret: text(f.secret),
        notes: text(f.notes),
        clocks: (Array.isArray(f.clocks) ? f.clocks : []).map(normalizeClock).filter((c): c is FactionClock => c !== null),
        relations,
    };
}

/** Drops broken factions, duplicate ids and relations to factions that don't exist. */
export function normalizeFactions(value: unknown): Faction[] {
    const factions: Faction[] = [];
    for (const item of Array.isArray(value) ? value : []) {
        const faction = normalizeFaction(item);
        if (faction && !factions.some((f) => f.id === faction.id)) factions.push(faction);
    }
    const ids = new Set(factions.map((f) => f.id));
    return factions.map((f) => ({ ...f, relations: f.relations.filter((r) => ids.has(r.factionId)) }));
}

// ---- Changing a world's factions

export function addFaction(world: World, faction: Faction): World {
    return { ...world, factions: [...world.factions, faction] };
}

export function updateFaction(world: World, factionId: string, fields: Partial<Omit<Faction, "id">>): World {
    return { ...world, factions: world.factions.map((f) => (f.id === factionId ? { ...f, ...fields } : f)) };
}

/** Removes a faction and every other faction's feelings about it. */
export function removeFaction(world: World, factionId: string): World {
    return {
        ...world,
        factions: world.factions
            .filter((f) => f.id !== factionId)
            .map((f) => ({ ...f, relations: f.relations.filter((r) => r.factionId !== factionId) })),
        // Religions it spoke for and regions it held are left without one.
        religions: world.religions.map((r) => (r.factionIds.includes(factionId) ? { ...r, factionIds: r.factionIds.filter((id) => id !== factionId) } : r)),
        regions: world.regions.map((r) => (r.factionId === factionId ? { ...r, factionId: "" } : r)),
        currencies: world.currencies.map((c) => (c.factionIds.includes(factionId) ? { ...c, factionIds: c.factionIds.filter((id) => id !== factionId) } : c)),
    };
}

export function findFaction(world: World, factionId: string | null | undefined): Faction | undefined {
    return factionId ? world.factions.find((f) => f.id === factionId) : undefined;
}

export function sortedFactions(factions: readonly Faction[]): Faction[] {
    return [...factions].sort((a, b) => b.power - a.power || (a.name || "Untitled").localeCompare(b.name || "Untitled"));
}

// ---- Relations

/** Sets how one faction sees another, adding the relation if it's new. */
export function setRelation(faction: Faction, otherId: string, fields: Partial<Omit<FactionRelation, "factionId">>): Faction {
    if (otherId === faction.id) return faction;
    const existing = faction.relations.find((r) => r.factionId === otherId);
    const relation: FactionRelation = { factionId: otherId, stance: "neutral", note: "", ...existing, ...fields };
    return {
        ...faction,
        relations: existing ? faction.relations.map((r) => (r.factionId === otherId ? relation : r)) : [...faction.relations, relation],
    };
}

export function removeRelation(faction: Faction, otherId: string): Faction {
    return { ...faction, relations: faction.relations.filter((r) => r.factionId !== otherId) };
}

/** How every other faction sees this one. */
export function relationsTowards(world: World, factionId: string): { from: Faction; relation: FactionRelation }[] {
    return world.factions.flatMap((from) => {
        const relation = from.relations.find((r) => r.factionId === factionId);
        return relation ? [{ from, relation }] : [];
    });
}

/** Factions this one has no feelings about yet, for the "add relation" picker. */
export function unrelatedFactions(world: World, faction: Faction): Faction[] {
    return world.factions.filter((f) => f.id !== faction.id && !faction.relations.some((r) => r.factionId === f.id));
}

export const stanceInfo = (stance: Stance) => STANCES.find((s) => s.value === stance) ?? STANCES[2];

// ---- Clocks

export function addClock(faction: Faction, clock: FactionClock = createClock()): Faction {
    return { ...faction, clocks: [...faction.clocks, clock] };
}

export function updateClock(faction: Faction, clockId: string, fields: Partial<Omit<FactionClock, "id">>): Faction {
    return {
        ...faction,
        clocks: faction.clocks.map((c) => {
            if (c.id !== clockId) return c;
            const next = { ...c, ...fields };
            const segments = clamp(Math.round(next.segments), 2, 12);
            const everyDays = clamp(Math.round(next.everyDays), 0, 9999);
            const filled = clamp(Math.round(next.filled), 0, segments);
            return { ...next, segments, filled, everyDays, progressDays: progressLimit(everyDays, filled, segments, Math.round(next.progressDays)) };
        }),
    };
}

/** Moves a clock forward (or back, with a negative step), staying within its segments. */
export function tickClock(faction: Faction, clockId: string, step = 1): Faction {
    const clock = faction.clocks.find((c) => c.id === clockId);
    return clock ? updateClock(faction, clockId, { filled: clock.filled + step }) : faction;
}

export function removeClock(faction: Faction, clockId: string): Faction {
    return { ...faction, clocks: faction.clocks.filter((c) => c.id !== clockId) };
}

export const clockDone = (clock: FactionClock) => clock.filled >= clock.segments;

/** Every clock that is full, for a "these plans came to pass" reminder. */
export function finishedClocks(world: World): { faction: Faction; clock: FactionClock }[] {
    return world.factions.flatMap((faction) => faction.clocks.filter(clockDone).map((clock) => ({ faction, clock })));
}

// ---- Clocks and the calendar

/** How a clock changed when time passed. */
export interface ClockChange {
    faction: Faction;
    clock: FactionClock;
    from: number;
    to: number;
}

/**
 * Moves one clock by in-game days: every everyDays days fills a segment.
 * Going back in time (negative days) empties them again. A full clock keeps
 * counting the days since it filled, so a step back doesn't empty it.
 */
export function passClockDays(clock: FactionClock, days: number): FactionClock {
    if (!clock.everyDays || days === 0) return clock;
    let filled = clock.filled;
    let progress = clock.progressDays + Math.trunc(days);
    while (progress >= clock.everyDays && filled < clock.segments) {
        progress -= clock.everyDays;
        filled++;
    }
    while (progress < 0 && filled > 0) {
        progress += clock.everyDays;
        filled--;
    }
    return { ...clock, filled, progressDays: progressLimit(clock.everyDays, filled, clock.segments, progress) };
}

/** Moves every timed clock in the world, and says which ones changed. */
export function passDays(world: World, days: number): { world: World; changes: ClockChange[] } {
    const changes: ClockChange[] = [];
    const factions = world.factions.map((faction) => {
        const clocks = faction.clocks.map((clock) => {
            const next = passClockDays(clock, days);
            if (next.filled !== clock.filled) changes.push({ faction, clock: next, from: clock.filled, to: next.filled });
            return next;
        });
        return { ...faction, clocks };
    });
    return { world: { ...world, factions }, changes };
}

/** In-game days until a timed clock fills, or null for clocks filled by hand or already full. */
export function daysUntilFull(clock: FactionClock): number | null {
    if (!clock.everyDays || clockDone(clock)) return null;
    return (clock.segments - clock.filled) * clock.everyDays - clock.progressDays;
}

// For the relation web: a faction name in lines of about 18 characters, at most 3.
// Splits a name into short lines at spaces; a word longer than a line is cut, and a name past maxLines ends in "…".
export function wrapName(name: string, width = 18, maxLines = 3): string[] {
    const lines: string[] = [];
    let line = "";
    for (const word of name.split(/\s+/).filter(Boolean)) {
        const pieces = word.match(new RegExp(`.{1,${width}}`, "g")) ?? [];
        for (const piece of pieces) {
            if (!line) line = piece;
            else if (line.length + 1 + piece.length <= width) line += " " + piece;
            else {
                lines.push(line);
                line = piece;
            }
        }
    }
    if (line) lines.push(line);
    if (lines.length <= maxLines) return lines;
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].slice(0, width - 1).trimEnd() + "…";
    return kept;
}
