import { findRegion, regionPath } from "./dmRegions";
import type { World } from "./dmWorld";
import { makeId } from "./makeId";

// =====================================
// World Builder: peoples and cultures
// =====================================
//
// A culture's naming rules are lists of names and name parts, separated by
// commas or new lines. They name NPCs and places so they fit where they are
// from: a region's cultures, or the cultures of a region it lies in.

export interface Culture {
    id: string;
    name: string;
    color: string;
    language: string;
    appearance: string;
    customs: string;
    values: string;
    notes: string;
    // Naming rules.
    givenNames: string;
    familyNames: string;
    placeStarts: string;
    placeEnds: string;
}

export const CULTURE_COLORS = ["#4fd1c5", "#f0a04b", "#c08bff", "#5fd39a", "#ff7a5c", "#6fb4ff", "#e8c547", "#e88bd4"];

/** Ready-made naming rules to start from. */
export const NAME_PRESETS: { label: string; fields: Pick<Culture, "givenNames" | "familyNames" | "placeStarts" | "placeEnds"> }[] = [
    {
        label: "Northern",
        fields: {
            givenNames: "Bjorn, Astrid, Ulf, Sigrid, Ragnar, Ingrid, Torvald, Freya, Halvar, Solveig, Eirik, Runa",
            familyNames: "Ironside, Stormborn, Ravensdottir, Ulfsson, Frostbeard, Hallsson, Greycloak",
            placeStarts: "Frost, Skal, Ulf, Hjal, Isen, Raven, Storm, Varg",
            placeEnds: "heim, fjord, holm, vik, gard, stad",
        },
    },
    {
        label: "Desert",
        fields: {
            givenNames: "Amir, Zahra, Karim, Leila, Rashid, Samira, Tariq, Yasmin, Faris, Nadia",
            familyNames: "al-Sahir, ibn Qadir, al-Rashid, bint Halim, al-Zarqa",
            placeStarts: "Qal, Zar, Sab, Kha, Mar, Dun, Ash",
            placeEnds: "abad, ra, mir, sun, qand, ara",
        },
    },
    {
        label: "Elvish",
        fields: {
            givenNames: "Aelar, Lyra, Thalion, Sylvaine, Erevan, Naivara, Caelynn, Faelar, Ilyndra",
            familyNames: "Moonwhisper, Silverfrond, Amakiir, Liadon, Galanodel, Starbloom",
            placeStarts: "Ael, Syl, Lor, Ith, Cael, Elen, Mith",
            placeEnds: "ondë, essë, wyn, thir, lórien, aran",
        },
    },
];

export function createCulture(fields: Partial<Culture> = {}): Culture {
    return {
        id: makeId(),
        name: "New people",
        color: CULTURE_COLORS[0],
        language: "",
        appearance: "",
        customs: "",
        values: "",
        notes: "",
        givenNames: "",
        familyNames: "",
        placeStarts: "",
        placeEnds: "",
        ...fields,
    };
}

const text = (value: unknown) => (typeof value === "string" ? value : "");
const records = (value: unknown) => (Array.isArray(value) ? value : []).filter((v): v is Record<string, unknown> => !!v && typeof v === "object");

export function normalizeCultures(value: unknown): Culture[] {
    const cultures: Culture[] = [];
    for (const c of records(value)) {
        const id = text(c.id);
        if (!id || cultures.some((x) => x.id === id)) continue;
        cultures.push({
            id,
            name: text(c.name),
            color: text(c.color) || CULTURE_COLORS[0],
            language: text(c.language),
            appearance: text(c.appearance),
            customs: text(c.customs),
            values: text(c.values),
            notes: text(c.notes),
            givenNames: text(c.givenNames),
            familyNames: text(c.familyNames),
            placeStarts: text(c.placeStarts),
            placeEnds: text(c.placeEnds),
        });
    }
    return cultures;
}

// ---- Changing

export const addCulture = (world: World, culture: Culture): World => ({ ...world, cultures: [...world.cultures, culture] });
export const updateCulture = (world: World, cultureId: string, fields: Partial<Omit<Culture, "id">>): World =>
    ({ ...world, cultures: world.cultures.map((c) => (c.id === cultureId ? { ...c, ...fields } : c)) });
/** Also takes it off the regions it lived in. */
export const removeCulture = (world: World, cultureId: string): World => ({
    ...world,
    cultures: world.cultures.filter((c) => c.id !== cultureId),
    regions: world.regions.map((r) => (r.cultureIds.includes(cultureId) ? { ...r, cultureIds: r.cultureIds.filter((id) => id !== cultureId) } : r)),
});

export const findCulture = (world: World, cultureId: string | null | undefined) => (cultureId ? world.cultures.find((c) => c.id === cultureId) : undefined);
export const sortedCultures = (cultures: readonly Culture[]) => [...cultures].sort((a, b) => (a.name || "Untitled").localeCompare(b.name || "Untitled"));

// ---- Names

type Random = () => number;
const pick = <T,>(list: readonly T[], random: Random): T => list[Math.floor(random() * list.length) % list.length];

/** "Bjorn, Astrid\nUlf" → ["Bjorn", "Astrid", "Ulf"]. */
export const nameList = (value: string) => value.split(/[,\n]/).map((s) => s.trim()).filter(Boolean);

export const namesPeople = (culture: Culture) => nameList(culture.givenNames).length > 0;
export const namesPlaces = (culture: Culture) => nameList(culture.placeStarts).length > 0 && nameList(culture.placeEnds).length > 0;

/** A given name, with a family name when the culture has them. Empty when it has no given names. */
export function generatePersonName(culture: Culture, random: Random = Math.random): string {
    const given = nameList(culture.givenNames);
    if (!given.length) return "";
    const family = nameList(culture.familyNames);
    return family.length ? `${pick(given, random)} ${pick(family, random)}` : pick(given, random);
}

/** A start and an end joined, like "Frost" + "heim". Empty when the culture has no place parts. */
export function generatePlaceName(culture: Culture, random: Random = Math.random): string {
    if (!namesPlaces(culture)) return "";
    const start = pick(nameList(culture.placeStarts), random);
    const end = pick(nameList(culture.placeEnds), random);
    return start + end;
}

/** The cultures living in a region: its own, or those of the nearest region it lies in that has some. */
export function culturesOfRegion(world: World, regionId: string | null | undefined): Culture[] {
    const region = findRegion(world, regionId);
    if (!region) return [];
    for (const place of [region, ...regionPath(world, region.id).reverse()]) {
        const found = place.cultureIds.map((id) => findCulture(world, id)).filter((c): c is Culture => !!c);
        if (found.length) return found;
    }
    return [];
}

/** Regions that name this culture themselves (not ones that inherit it). */
export const regionsOfCulture = (world: World, cultureId: string) => world.regions.filter((r) => r.cultureIds.includes(cultureId));
