import { dayNumber, type Calendar, type CalendarDate } from "./dmCalendar";
import { FACTION_COLORS } from "./dmFactions";
import { makeId } from "./makeId";
import type { World } from "./dmWorld";

// =====================================
// World Builder: religions and holidays
// =====================================
//
// A religion has its gods, beliefs and clergy, and can be tied to a faction
// (the church as a political power). Holidays belong to the world: a holy day
// of one religion, or a civic one (religionId ""). They fall on the same
// month and day every year, and show on the DM screen calendar of every
// campaign set in the world.

export const RELIGION_KINDS = [
    "Pantheon",
    "Single god",
    "Mystery cult",
    "Ancestor worship",
    "Nature faith",
    "Philosophy",
    "Forbidden faith",
    "Dead religion",
];

export interface Deity {
    id: string;
    name: string;
    // "The Drowned Mother", "Lord of Ashes"…
    title: string;
    domains: string;
}

export interface Religion {
    id: string;
    name: string;
    kind: string;
    color: string;
    symbol: string;
    // An uploaded picture of the holy symbol (a small data URL), or "". Shown instead of symbol when set.
    symbolImage: string;
    deities: Deity[];
    tenets: string;
    clergy: string;
    holySites: string;
    followers: string;
    // Factions that follow it, from the Factions section. Several factions can share one religion.
    factionIds: string[];
    secret: string;
    notes: string;
}

export interface Holiday {
    id: string;
    name: string;
    // The religion it belongs to, or "" for a civic holiday.
    religionId: string;
    // 0-based month and 1-based day, like CalendarDate, every year.
    month: number;
    day: number;
    description: string;
}

export function createDeity(fields: Partial<Deity> = {}): Deity {
    return { id: makeId(), name: "", title: "", domains: "", ...fields };
}

export function createReligion(fields: Partial<Religion> = {}): Religion {
    return {
        id: makeId(),
        name: "New religion",
        kind: "",
        color: FACTION_COLORS[2],
        symbol: "",
        symbolImage: "",
        deities: [],
        tenets: "",
        clergy: "",
        holySites: "",
        followers: "",
        factionIds: [],
        secret: "",
        notes: "",
        ...fields,
    };
}

export function createHoliday(fields: Partial<Holiday> = {}): Holiday {
    return { id: makeId(), name: "New holiday", religionId: "", month: 0, day: 1, description: "", ...fields };
}

// ---- Reading saved data

const text = (value: unknown) => (typeof value === "string" ? value : "");
const whole = (value: unknown, fallback: number) => (typeof value === "number" && Number.isFinite(value) ? Math.round(value) : fallback);
const records = (value: unknown) => (Array.isArray(value) ? value : []).filter((v): v is Record<string, unknown> => !!v && typeof v === "object");

export function normalizeReligions(value: unknown): Religion[] {
    const religions: Religion[] = [];
    for (const r of records(value)) {
        const id = text(r.id);
        if (!id || religions.some((x) => x.id === id)) continue;
        religions.push({
            id,
            name: text(r.name),
            kind: text(r.kind),
            color: text(r.color) || FACTION_COLORS[2],
            symbol: text(r.symbol),
            symbolImage: text(r.symbolImage).startsWith("data:image/") ? text(r.symbolImage) : "",
            deities: records(r.deities).map((d) => ({ id: text(d.id) || makeId(), name: text(d.name), title: text(d.title), domains: text(d.domains) })),
            tenets: text(r.tenets),
            clergy: text(r.clergy),
            holySites: text(r.holySites),
            followers: text(r.followers),
            // Saves from before several factions held one factionId.
            factionIds: [...new Set((Array.isArray(r.factionIds) ? r.factionIds : [r.factionId]).map(text).filter(Boolean))],
            secret: text(r.secret),
            notes: text(r.notes),
        });
    }
    return religions;
}

/** Holidays of religions that no longer exist become civic ones. */
export function normalizeHolidays(value: unknown, religions: readonly Religion[]): Holiday[] {
    const holidays: Holiday[] = [];
    for (const h of records(value)) {
        const id = text(h.id);
        if (!id || holidays.some((x) => x.id === id)) continue;
        const religionId = text(h.religionId);
        holidays.push({
            id,
            name: text(h.name),
            religionId: religions.some((r) => r.id === religionId) ? religionId : "",
            month: Math.max(0, whole(h.month, 0)),
            day: Math.max(1, whole(h.day, 1)),
            description: text(h.description),
        });
    }
    return holidays;
}

// ---- Changing a world

export function addReligion(world: World, religion: Religion): World {
    return { ...world, religions: [...world.religions, religion] };
}

export function updateReligion(world: World, religionId: string, fields: Partial<Omit<Religion, "id">>): World {
    return { ...world, religions: world.religions.map((r) => (r.id === religionId ? { ...r, ...fields } : r)) };
}

/** Removes a religion; its holy days stay, as civic holidays, unless removeHolidays is set. */
export function removeReligion(world: World, religionId: string, removeHolidays = false): World {
    return {
        ...world,
        religions: world.religions.filter((r) => r.id !== religionId),
        holidays: removeHolidays
            ? world.holidays.filter((h) => h.religionId !== religionId)
            : world.holidays.map((h) => (h.religionId === religionId ? { ...h, religionId: "" } : h)),
        regions: world.regions.map((r) => (r.religionIds.includes(religionId) ? { ...r, religionIds: r.religionIds.filter((id) => id !== religionId) } : r)),
    };
}

export function findReligion(world: World, religionId: string | null | undefined): Religion | undefined {
    return religionId ? world.religions.find((r) => r.id === religionId) : undefined;
}

export function sortedReligions(religions: readonly Religion[]): Religion[] {
    return [...religions].sort((a, b) => (a.name || "Untitled").localeCompare(b.name || "Untitled"));
}

/** Religions a faction follows, shown on its sheet. */
export const religionsOfFaction = (world: World, factionId: string) => world.religions.filter((r) => r.factionIds.includes(factionId));

export function addHoliday(world: World, holiday: Holiday): World {
    return { ...world, holidays: [...world.holidays, holiday] };
}

export function updateHoliday(world: World, holidayId: string, fields: Partial<Omit<Holiday, "id">>): World {
    return { ...world, holidays: world.holidays.map((h) => (h.id === holidayId ? { ...h, ...fields } : h)) };
}

export function removeHoliday(world: World, holidayId: string): World {
    return { ...world, holidays: world.holidays.filter((h) => h.id !== holidayId) };
}

/** In calendar order, from the first day of the year. */
export function sortedHolidays(holidays: readonly Holiday[]): Holiday[] {
    return [...holidays].sort((a, b) => a.month - b.month || a.day - b.day || a.name.localeCompare(b.name));
}

export const holidaysOf = (world: World, religionId: string) => sortedHolidays(world.holidays.filter((h) => h.religionId === religionId));

// ---- Holidays on a campaign's calendar

/**
 * Where a holiday falls in a given year of this calendar. A day past the end
 * of a short month moves to its last day; a month the calendar doesn't have
 * means it isn't on this calendar.
 */
export function holidayDate(calendar: Calendar, holiday: Holiday, year: number): CalendarDate | null {
    const month = calendar.months[holiday.month];
    if (!month) return null;
    return { year, month: holiday.month, day: Math.min(holiday.day, month.days) };
}

export function holidaysOn(world: World, calendar: Calendar, date: CalendarDate): Holiday[] {
    return sortedHolidays(world.holidays).filter((h) => {
        const on = holidayDate(calendar, h, date.year);
        return on !== null && on.month === date.month && on.day === date.day;
    });
}

/** Holidays on the days after `fromDay` up to and including `toDay` (day numbers), in order. */
export function holidaysBetween(world: World, calendar: Calendar, fromDay: number, toDay: number): { holiday: Holiday; date: CalendarDate }[] {
    if (toDay <= fromDay || world.holidays.length === 0) return [];
    const years = calendar.months.reduce((sum, m) => sum + m.days, 0) || 1;
    const firstYear = Math.floor((fromDay + 1) / years);
    const lastYear = Math.floor(toDay / years);
    const found: { holiday: Holiday; date: CalendarDate; at: number }[] = [];
    // A very long jump only reports the last few years.
    for (let year = Math.max(firstYear, lastYear - 5); year <= lastYear; year++) {
        for (const holiday of world.holidays) {
            const date = holidayDate(calendar, holiday, year);
            if (!date) continue;
            const at = dayNumber(calendar, date);
            if (at > fromDay && at <= toDay) found.push({ holiday, date, at });
        }
    }
    return found.sort((a, b) => a.at - b.at).map(({ holiday, date }) => ({ holiday, date }));
}
