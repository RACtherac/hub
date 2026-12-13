/// <reference types="node" />

import { test } from "node:test";
import assert from "node:assert/strict";

import { MINUTES_PER_DAY, advanceTime, createCalendar, normalizeCalendar, setMonths, type Calendar } from "./dmCalendar";
import { addClock, addFaction, createClock, createFaction, daysUntilFull, normalizeFactions, passClockDays, passDays, updateClock } from "./dmFactions";
import {
    addHoliday,
    addReligion,
    createHoliday,
    createReligion,
    holidayDate,
    holidaysBetween,
    holidaysOf,
    holidaysOn,
    normalizeHolidays,
    removeReligion,
    sortedHolidays,
} from "./dmReligions";
import { createWorld, normalizeWorlds, type World } from "./dmWorld";
import { clockDueDates, mergeNews, upcomingWorldEntries, worldAfterDays, worldEntriesOn } from "./dmWorldCalendar";

// Twelve 30-day months, today is 1 Deepwinter, year 1.
const calendar = (): Calendar => createCalendar();

function worldWithClock(everyDays: number, segments = 4) {
    const clock = createClock({ label: "Ritual", segments, everyDays });
    const faction = addClock(createFaction({ name: "Tide Cult" }), clock);
    return { world: addFaction(createWorld(), faction), clockId: clock.id };
}

test("advanceTime counts whole days passed, forwards and back, and month edits don't", () => {
    let c = calendar();
    assert.equal(c.daysPassed, 0);
    c = advanceTime(c, 3 * MINUTES_PER_DAY);
    assert.equal(c.daysPassed, 3);
    // 8:00 + 20 hours rolls over one day.
    c = advanceTime(c, 20 * 60);
    assert.equal(c.daysPassed, 4);
    c = advanceTime(c, -2 * MINUTES_PER_DAY);
    assert.equal(c.daysPassed, 2);
    assert.equal(setMonths(c, [{ name: "Only", days: 400 }]).daysPassed, 2);
    assert.equal(normalizeCalendar(c).daysPassed, 2);
    assert.equal(normalizeCalendar({}).daysPassed, 0);
});

test("a timed clock fills a segment every N days and stops when full", () => {
    let clock = createClock({ segments: 3, everyDays: 5 });
    clock = passClockDays(clock, 4);
    assert.deepEqual([clock.filled, clock.progressDays], [0, 4]);
    clock = passClockDays(clock, 1);
    assert.deepEqual([clock.filled, clock.progressDays], [1, 0]);
    clock = passClockDays(clock, 12);
    // Full on the 15th day, and 2 days since.
    assert.deepEqual([clock.filled, clock.progressDays], [3, 2]);
    assert.equal(daysUntilFull(clock), null);
    // Going back 2 days keeps it full; a third day back empties the last segment.
    assert.deepEqual([passClockDays(clock, -2).filled, passClockDays(clock, -3).filled], [3, 2]);
    assert.equal(passClockDays(clock, -3).progressDays, 4);
});

test("going back in time empties a timed clock again", () => {
    let clock = passClockDays(createClock({ segments: 6, everyDays: 5 }), 12);
    assert.deepEqual([clock.filled, clock.progressDays], [2, 2]);
    clock = passClockDays(clock, -12);
    assert.deepEqual([clock.filled, clock.progressDays], [0, 0]);
    clock = passClockDays(clock, -30);
    assert.deepEqual([clock.filled, clock.progressDays], [0, 0]);
});

test("clocks filled by hand ignore time", () => {
    const clock = createClock({ segments: 4, filled: 1 });
    assert.equal(passClockDays(clock, 100), clock);
    assert.equal(daysUntilFull(clock), null);
});

test("daysUntilFull counts the days already spent on the next segment", () => {
    const clock = passClockDays(createClock({ segments: 4, everyDays: 7 }), 10);
    // 1 filled, 3 days into the next; 3 segments left = 21 days, minus 3.
    assert.equal(daysUntilFull(clock), 18);
    // Turning the timer off leaves the progress empty.
    const faction = addClock(createFaction(), clock);
    assert.equal(updateClock(faction, clock.id, { everyDays: 0 }).clocks[0].progressDays, 0);
});

test("passDays moves every timed clock and reports the ones that changed", () => {
    const { world } = worldWithClock(2);
    const handClock = createClock({ label: "By hand", segments: 4 });
    const both = addFaction(world, addClock(createFaction({ name: "Guild" }), handClock));
    const { world: next, changes } = passDays(both, 5);
    assert.deepEqual(changes.map((c) => `${c.faction.name} ${c.clock.label} ${c.from}→${c.to}`), ["Tide Cult Ritual 0→2"]);
    assert.equal(next.factions[1].clocks[0].filled, 0);
    assert.deepEqual(passDays(both, 1).changes, []);
});

test("old clocks without timing load as filled by hand", () => {
    const [faction] = normalizeFactions([{ id: "f", clocks: [{ id: "c", segments: 4, filled: 2 }, { id: "d", segments: 4, everyDays: 3, progressDays: 9 }] }]);
    assert.deepEqual(faction.clocks.map((c) => [c.everyDays, c.progressDays]), [[0, 0], [3, 2]]);
});

test("a clock's fill day shows on the calendar", () => {
    const { world } = worldWithClock(3, 2);
    const due = clockDueDates(world, calendar());
    assert.deepEqual(due.map((d) => d.date), [{ year: 1, month: 0, day: 7 }]);
    assert.deepEqual(worldEntriesOn(world, calendar(), { year: 1, month: 0, day: 7 }).map((e) => e.title), ["Tide Cult: Ritual"]);
    assert.deepEqual(worldEntriesOn(world, calendar(), { year: 1, month: 0, day: 6 }), []);
    assert.deepEqual(worldEntriesOn(undefined, calendar(), { year: 1, month: 0, day: 7 }), []);
});

function worldWithHolidays(): { world: World; faithId: string } {
    const faith = createReligion({ name: "The Drowned Mother" });
    let world = addReligion(createWorld(), faith);
    world = addHoliday(world, createHoliday({ name: "Founding Day", month: 0, day: 10 }));
    world = addHoliday(world, createHoliday({ name: "Night of Tides", religionId: faith.id, month: 11, day: 40 }));
    world = addHoliday(world, createHoliday({ name: "Lost Month Feast", month: 20, day: 1 }));
    return { world, faithId: faith.id };
}

test("holidays fall on the same day every year, moved into short months", () => {
    const { world } = worldWithHolidays();
    const c = calendar();
    assert.deepEqual(holidayDate(c, world.holidays[1], 4), { year: 4, month: 11, day: 30 });
    // A month this calendar doesn't have: not on it at all.
    assert.equal(holidayDate(c, world.holidays[2], 4), null);
    assert.deepEqual(holidaysOn(world, c, { year: 9, month: 0, day: 10 }).map((h) => h.name), ["Founding Day"]);
    const entries = worldEntriesOn(world, c, { year: 2, month: 11, day: 30 });
    assert.deepEqual(entries.map((e) => [e.icon, e.title, e.section]), [["🕯", "Night of Tides", "religions"]]);
});

test("holidaysBetween finds the holidays passed over, across the new year", () => {
    const { world } = worldWithHolidays();
    const c = calendar();
    // From 25 Longnight year 1 to 15 Deepwinter year 2.
    const from = 1 * 360 + 11 * 30 + 24;
    const to = 2 * 360 + 14;
    assert.deepEqual(holidaysBetween(world, c, from, to).map(({ holiday, date }) => `${holiday.name} ${date.year}`), ["Night of Tides 1", "Founding Day 2"]);
    assert.deepEqual(holidaysBetween(world, c, to, from), []);
});

test("moving a campaign's time moves the world and reports holidays", () => {
    const { world: clocked } = worldWithClock(5, 2);
    const world = addHoliday(clocked, createHoliday({ name: "Founding Day", month: 0, day: 10 }));
    const moved = advanceTime(calendar(), 12 * MINUTES_PER_DAY);
    const { world: next, news } = worldAfterDays(world, moved, 12);
    assert.equal(next.factions[0].clocks[0].filled, 2);
    assert.deepEqual(news.changes.map((c) => [c.from, c.to]), [[0, 2]]);
    assert.deepEqual(news.holidays.map((h) => h.holiday.name), ["Founding Day"]);
    // Going back doesn't report holidays again.
    assert.deepEqual(worldAfterDays(next, calendar(), -12).news.holidays, []);
});

test("upcoming world entries are soonest first and include next year's holidays", () => {
    const { world } = worldWithHolidays();
    const c = advanceTime(calendar(), 20 * MINUTES_PER_DAY);
    assert.deepEqual(upcomingWorldEntries(world, c).map((u) => [u.entry.title, u.inDays]), [["Night of Tides", 339], ["Founding Day", 349]]);
});

test("removing a religion keeps its holy days as civic holidays, or removes them", () => {
    const { world, faithId } = worldWithHolidays();
    assert.deepEqual(holidaysOf(world, faithId).map((h) => h.name), ["Night of Tides"]);
    assert.deepEqual(removeReligion(world, faithId).holidays.map((h) => h.religionId), ["", "", ""]);
    assert.deepEqual(removeReligion(world, faithId, true).holidays.map((h) => h.name), ["Founding Day", "Lost Month Feast"]);
});

test("saved holidays are cleaned and sorted by date", () => {
    const holidays = normalizeHolidays([{ id: "a", name: "Late", month: 5, day: 0, religionId: "gone" }, { id: "b", name: "Early", month: -2, day: 3 }, { id: "a" }], []);
    assert.deepEqual(sortedHolidays(holidays).map((h) => [h.name, h.month, h.day, h.religionId]), [["Early", 0, 3, ""], ["Late", 5, 1, ""]]);
    const world = normalizeWorlds({ worlds: [{ id: "w" }] }).worlds[0];
    assert.deepEqual([world.religions, world.holidays], [[], []]);
});

test("news from several time moves merges per clock", () => {
    const { world } = worldWithClock(1, 6);
    const first = passDays(world, 2);
    const second = passDays(first.world, 1);
    const merged = mergeNews({ changes: first.changes, holidays: [] }, { changes: second.changes, holidays: [] });
    assert.deepEqual(merged.changes.map((c) => [c.from, c.to]), [[0, 3]]);
    // Moving back to where it started drops it.
    const back = passDays(second.world, -3);
    assert.deepEqual(mergeNews(merged, { changes: back.changes, holidays: [] }).changes, []);
    assert.equal(mergeNews(null, merged), merged);
});
