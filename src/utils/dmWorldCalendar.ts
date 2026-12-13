import { dateFromDayNumber, dayNumber, sameDate, type Calendar, type CalendarDate } from "./dmCalendar";
import { daysUntilFull, passDays, type ClockChange } from "./dmFactions";
import { findReligion, holidaysBetween, holidaysOn, type Holiday } from "./dmReligions";
import type { World } from "./dmWorld";

// =====================================
// The world on a campaign's calendar
// =====================================
//
// The DM screen calendar shows the campaign's own events, plus these from
// the world it is set in: holidays every year, and the day each timed
// faction clock fills if nothing stops it. They are worked out each time,
// never saved into the campaign, so editing the world updates every campaign.

export interface WorldEntry {
    id: string;
    kind: "holiday" | "clock";
    icon: string;
    title: string;
    detail: string;
    color: string;
    // Where it is edited in the World Builder.
    section: "holidays" | "religions" | "factions";
    targetId: string;
}

function holidayEntry(world: World, holiday: Holiday): WorldEntry {
    const religion = findReligion(world, holiday.religionId);
    return {
        id: `holiday:${holiday.id}`,
        kind: "holiday",
        icon: religion ? "🕯" : "🎉",
        title: holiday.name || "Untitled holiday",
        detail: [religion ? `Holy day of ${religion.name || "an untitled religion"}` : "Civic holiday", holiday.description].filter(Boolean).join(" · "),
        color: religion?.color ?? "#e88bd4",
        section: religion ? "religions" : "holidays",
        targetId: religion ? religion.id : holiday.id,
    };
}

/** Timed clocks that will fill, and the day they fill on. */
export function clockDueDates(world: World, calendar: Calendar): { entry: WorldEntry; date: CalendarDate }[] {
    const today = dayNumber(calendar, calendar.today);
    return world.factions.flatMap((faction) =>
        faction.clocks.flatMap((clock) => {
            const days = daysUntilFull(clock);
            if (days === null) return [];
            return [{
                date: dateFromDayNumber(calendar, today + days),
                entry: {
                    id: `clock:${clock.id}`,
                    kind: "clock" as const,
                    icon: "⏳",
                    title: `${faction.name || "Untitled faction"}: ${clock.label || "a plan"}`,
                    detail: `Fills if nothing stops it (${clock.filled}/${clock.segments}, one segment every ${clock.everyDays} day${clock.everyDays === 1 ? "" : "s"})`,
                    color: faction.color,
                    section: "factions" as const,
                    targetId: faction.id,
                },
            }];
        })
    );
}

export function worldEntriesOn(world: World | undefined, calendar: Calendar, date: CalendarDate): WorldEntry[] {
    if (!world) return [];
    return [
        ...holidaysOn(world, calendar, date).map((h) => holidayEntry(world, h)),
        ...clockDueDates(world, calendar).filter((c) => sameDate(c.date, date)).map((c) => c.entry),
    ];
}

/** The next world entries from today on, soonest first. */
export function upcomingWorldEntries(world: World | undefined, calendar: Calendar, limit = 6): { entry: WorldEntry; date: CalendarDate; inDays: number }[] {
    if (!world) return [];
    const today = dayNumber(calendar, calendar.today);
    const yearLength = calendar.months.reduce((sum, m) => sum + m.days, 0) || 1;
    const holidays = holidaysBetween(world, calendar, today - 1, today + yearLength - 1).map(({ holiday, date }) => ({ entry: holidayEntry(world, holiday), date }));
    return [...holidays, ...clockDueDates(world, calendar)]
        .map((item) => ({ ...item, inDays: dayNumber(calendar, item.date) - today }))
        .sort((a, b) => a.inDays - b.inDays || a.entry.title.localeCompare(b.entry.title))
        .slice(0, limit);
}

/** What happened in the world when a campaign's time moved: clocks that moved and holidays passed. */
export interface WorldNews {
    changes: ClockChange[];
    holidays: { holiday: Holiday; date: CalendarDate }[];
}

/**
 * Moves the world on by the days a campaign's calendar just moved. `calendar`
 * is the calendar after the move. Holidays only count when going forwards.
 */
export function worldAfterDays(world: World, calendar: Calendar, days: number): { world: World; news: WorldNews } {
    const moved = passDays(world, days);
    const today = dayNumber(calendar, calendar.today);
    return {
        world: moved.world,
        news: { changes: moved.changes, holidays: days > 0 ? holidaysBetween(world, calendar, today - days, today) : [] },
    };
}

export const hasNews = (news: WorldNews | null) => !!news && (news.changes.length > 0 || news.holidays.length > 0);

/** Adds more news to a banner that is still showing: a clock that moved twice shows once, from first to last. */
export function mergeNews(current: WorldNews | null, more: WorldNews): WorldNews {
    if (!current) return more;
    const changes = [...current.changes];
    for (const change of more.changes) {
        const i = changes.findIndex((c) => c.clock.id === change.clock.id);
        if (i === -1) changes.push(change);
        else changes[i] = { ...change, from: changes[i].from };
    }
    return { changes: changes.filter((c) => c.from !== c.to), holidays: [...current.holidays, ...more.holidays] };
}
