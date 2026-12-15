import { advanceTime, MINUTES_PER_DAY } from "./dmCalendar";
import { culturesOfRegion, generatePersonName, generatePlaceName, namesPeople, namesPlaces, type Culture } from "./dmCultures";
import { findRegion, quickestRoute, type TravelPlan } from "./dmRegions";
import type { DmScreenData } from "./dmScreen";
import type { World } from "./dmWorld";

// =====================================
// DM screen: travelling between world regions
// =====================================
//
// The party is in one of the world's regions (DmScreenData.partyRegionId).
// Travelling takes the quickest route and moves the campaign's calendar on
// by the trip's days, so the world moves too: faction clocks tick and
// holidays pass, as with any other time skip.

/** How the party would get there, or null when no routes join the two. With no start, arriving is instant. */
export function partyTravelPlan(data: DmScreenData, world: World, toId: string): TravelPlan | null {
    if (!findRegion(world, toId)) return null;
    if (!findRegion(world, data.partyRegionId)) return { days: 0, steps: [] };
    return quickestRoute(world, data.partyRegionId, toId);
}

/** Sends the party there: the calendar moves on by the trip and the party arrives. Unchanged when there's no way. */
export function travelParty(data: DmScreenData, world: World, toId: string): DmScreenData {
    const plan = partyTravelPlan(data, world, toId);
    if (!plan) return data;
    return {
        ...data,
        partyRegionId: toId,
        calendar: plan.days > 0 ? advanceTime(data.calendar, Math.round(plan.days * MINUTES_PER_DAY)) : data.calendar,
    };
}

/** Puts the party somewhere without time passing, e.g. at the start of a campaign. */
export const placeParty = (data: DmScreenData, regionId: string): DmScreenData => ({ ...data, partyRegionId: regionId });

// =====================================
// DM screen: names and rumours from the world
// =====================================

/** The cultures that name things in a region: its own peoples, or every people in the world when it has none. */
export function namingCultures(world: World | undefined, regionId: string | null | undefined): Culture[] {
    if (!world) return [];
    const here = culturesOfRegion(world, regionId);
    return here.length ? here : world.cultures;
}

/** The region a location named like this is in, for NPCs whose location is free text. */
export function regionOfPlace(data: DmScreenData, placeName: string): string {
    const wanted = placeName.trim().toLowerCase();
    return wanted ? data.locations.find((l) => l.name.trim().toLowerCase() === wanted)?.regionId ?? "" : "";
}

/** A person's name from one of these cultures that has given names, or "" when none do. */
export function cultureNpcName(cultures: readonly Culture[], random: () => number = Math.random): string {
    const naming = cultures.filter(namesPeople);
    return naming.length ? generatePersonName(naming[Math.floor(random() * naming.length) % naming.length], random) : "";
}

/** A place name from one of these cultures that has place parts, or "" when none do. */
export function culturePlaceName(cultures: readonly Culture[], random: () => number = Math.random): string {
    const naming = cultures.filter(namesPlaces);
    return naming.length ? generatePlaceName(naming[Math.floor(random() * naming.length) % naming.length], random) : "";
}
