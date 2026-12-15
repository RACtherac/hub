import type { World } from "./dmWorld";
import { makeId } from "./makeId";

// =====================================
// World Builder: history timeline
// =====================================
//
// Eras and events, by year on the same year count as the campaigns'
// calendars, so "312 years ago" is measured from the campaign's today.
// An era runs from its start year until the next era starts.

export interface Era {
    id: string;
    name: string;
    startYear: number;
    color: string;
    description: string;
}

export interface HistoryEvent {
    id: string;
    year: number;
    title: string;
    description: string;
    // Who and where it involved.
    factionIds: string[];
    regionIds: string[];
    religionIds: string[];
}

export const ERA_COLORS = ["#c08bff", "#6fb4ff", "#5fd39a", "#e8c547", "#ff7a5c", "#4fd1c5", "#e88bd4", "#f0a04b"];

export function createEra(fields: Partial<Era> = {}): Era {
    return { id: makeId(), name: "New era", startYear: 0, color: ERA_COLORS[0], description: "", ...fields };
}

export function createHistoryEvent(fields: Partial<HistoryEvent> = {}): HistoryEvent {
    return { id: makeId(), year: 0, title: "New event", description: "", factionIds: [], regionIds: [], religionIds: [], ...fields };
}

// ---- Reading saved data

const text = (value: unknown) => (typeof value === "string" ? value : "");
const year = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? Math.round(value) : 0);
const records = (value: unknown) => (Array.isArray(value) ? value : []).filter((v): v is Record<string, unknown> => !!v && typeof v === "object");
const idList = (value: unknown, known: Set<string>) =>
    [...new Set((Array.isArray(value) ? value : []).filter((x): x is string => typeof x === "string" && known.has(x)))];

export function normalizeEras(value: unknown): Era[] {
    const eras: Era[] = [];
    for (const e of records(value)) {
        const id = text(e.id);
        if (!id || eras.some((x) => x.id === id)) continue;
        eras.push({ id, name: text(e.name), startYear: year(e.startYear), color: text(e.color) || ERA_COLORS[0], description: text(e.description) });
    }
    return eras;
}

export function normalizeHistory(value: unknown, known: { factions: Set<string>; regions: Set<string>; religions: Set<string> }): HistoryEvent[] {
    const events: HistoryEvent[] = [];
    for (const e of records(value)) {
        const id = text(e.id);
        if (!id || events.some((x) => x.id === id)) continue;
        events.push({
            id,
            year: year(e.year),
            title: text(e.title),
            description: text(e.description),
            factionIds: idList(e.factionIds, known.factions),
            regionIds: idList(e.regionIds, known.regions),
            religionIds: idList(e.religionIds, known.religions),
        });
    }
    return events;
}

// ---- Changing

export const addEra = (world: World, era: Era): World => ({ ...world, eras: [...world.eras, era] });
export const updateEra = (world: World, eraId: string, fields: Partial<Omit<Era, "id">>): World =>
    ({ ...world, eras: world.eras.map((e) => (e.id === eraId ? { ...e, ...fields } : e)) });
export const removeEra = (world: World, eraId: string): World => ({ ...world, eras: world.eras.filter((e) => e.id !== eraId) });

export const addHistoryEvent = (world: World, event: HistoryEvent): World => ({ ...world, history: [...world.history, event] });
export const updateHistoryEvent = (world: World, eventId: string, fields: Partial<Omit<HistoryEvent, "id">>): World =>
    ({ ...world, history: world.history.map((e) => (e.id === eventId ? { ...e, ...fields } : e)) });
export const removeHistoryEvent = (world: World, eventId: string): World => ({ ...world, history: world.history.filter((e) => e.id !== eventId) });

// ---- Reading

/** Oldest first. */
export const sortedEras = (eras: readonly Era[]) => [...eras].sort((a, b) => a.startYear - b.startYear || a.name.localeCompare(b.name));

/** Oldest first; same-year events by title. */
export const sortedHistory = (events: readonly HistoryEvent[]) => [...events].sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));

/** The era a year falls in, or undefined before the first era starts. */
export function eraOf(world: World, atYear: number): Era | undefined {
    let found: Era | undefined;
    for (const era of sortedEras(world.eras)) {
        if (era.startYear <= atYear) found = era;
    }
    return found;
}

/** The timeline split by era, oldest first. Events before any era come first with era undefined. */
export function historyByEra(world: World): { era: Era | undefined; events: HistoryEvent[] }[] {
    const groups: { era: Era | undefined; events: HistoryEvent[] }[] = [];
    const eras = sortedEras(world.eras);
    const before = sortedHistory(world.history).filter((e) => !eraOf(world, e.year));
    if (before.length) groups.push({ era: undefined, events: before });
    for (const era of eras) {
        groups.push({ era, events: sortedHistory(world.history).filter((e) => eraOf(world, e.year)?.id === era.id) });
    }
    return groups;
}

/** "this year", "1 year ago", "312 years ago", "in 5 years". */
export function yearsAgo(atYear: number, currentYear: number): string {
    const diff = currentYear - atYear;
    if (diff === 0) return "this year";
    if (diff < 0) return `in ${-diff === 1 ? "1 year" : `${-diff} years`}`;
    return diff === 1 ? "1 year ago" : `${diff} years ago`;
}

/** Events a faction, region or religion took part in, oldest first. */
export function historyOf(world: World, kind: "faction" | "region" | "religion", id: string): HistoryEvent[] {
    const key = kind === "faction" ? "factionIds" : kind === "region" ? "regionIds" : "religionIds";
    return sortedHistory(world.history.filter((e) => e[key].includes(id)));
}
