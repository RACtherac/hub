// =====================================
// Crest maker: the model
// =====================================
//
// A coat of arms is built from layers: a shield shape, a field (one tincture,
// or two split by a division), an optional ordinary (a bold band or shape),
// optional charges (pictures, 1 to 3 of them) and an optional motto. The crest
// is saved as these settings so it can be edited again; CrestSvg draws it.

export type TinctureId = "or" | "argent" | "gules" | "azure" | "vert" | "sable" | "purpure";

export const TINCTURES: { id: TinctureId; label: string; color: string; metal: boolean }[] = [
    { id: "or", label: "Or (gold)", color: "#e3b12b", metal: true },
    { id: "argent", label: "Argent (silver)", color: "#eeeeea", metal: true },
    { id: "gules", label: "Gules (red)", color: "#c0262d", metal: false },
    { id: "azure", label: "Azure (blue)", color: "#1f4e9c", metal: false },
    { id: "vert", label: "Vert (green)", color: "#1f7a3a", metal: false },
    { id: "sable", label: "Sable (black)", color: "#1d1d1f", metal: false },
    { id: "purpure", label: "Purpure (purple)", color: "#6b2c84", metal: false },
];

export const SHAPES = [
    { id: "heater", label: "Heater" },
    { id: "kite", label: "Kite" },
    { id: "spade", label: "Rounded" },
    { id: "round", label: "Round" },
    { id: "lozenge", label: "Lozenge" },
] as const;

export const DIVISIONS = [
    { id: "plain", label: "Plain" },
    { id: "perPale", label: "Per pale (halves, side by side)" },
    { id: "perFess", label: "Per fess (halves, top and bottom)" },
    { id: "quarterly", label: "Quarterly" },
    { id: "perBend", label: "Per bend (diagonal)" },
    { id: "perBendSinister", label: "Per bend sinister (other diagonal)" },
    { id: "perChevron", label: "Per chevron" },
    { id: "perSaltire", label: "Per saltire (X)" },
    { id: "paly", label: "Paly (upright stripes)" },
    { id: "barry", label: "Barry (flat stripes)" },
    { id: "chequy", label: "Chequy (checks)" },
] as const;

export const ORDINARIES = [
    { id: "none", label: "None" },
    { id: "fess", label: "Fess (band across)" },
    { id: "pale", label: "Pale (band down)" },
    { id: "bend", label: "Bend (diagonal band)" },
    { id: "bendSinister", label: "Bend sinister" },
    { id: "chevron", label: "Chevron" },
    { id: "cross", label: "Cross" },
    { id: "saltire", label: "Saltire (X)" },
    { id: "chief", label: "Chief (top band)" },
    { id: "pile", label: "Pile (wedge)" },
    { id: "bordure", label: "Bordure (border)" },
] as const;

export const CHARGES = [
    { id: "none", label: "None" },
    { id: "mullet", label: "Star" },
    { id: "sun", label: "Sun" },
    { id: "crescent", label: "Crescent moon" },
    { id: "crown", label: "Crown" },
    { id: "tower", label: "Tower" },
    { id: "sword", label: "Sword" },
    { id: "key", label: "Key" },
    { id: "hammer", label: "Hammer" },
    { id: "tree", label: "Tree" },
    { id: "flame", label: "Flame" },
    { id: "heart", label: "Heart" },
    { id: "cross", label: "Cross" },
    { id: "roundel", label: "Roundel (disc)" },
    { id: "lozenge", label: "Lozenge (diamond)" },
] as const;

export type ShapeId = (typeof SHAPES)[number]["id"];
export type DivisionId = (typeof DIVISIONS)[number]["id"];
export type OrdinaryId = (typeof ORDINARIES)[number]["id"];
export type ChargeId = (typeof CHARGES)[number]["id"];

export interface Crest {
    shape: ShapeId;
    division: DivisionId;
    // The main tincture, and the second one used by the division.
    field: TinctureId;
    field2: TinctureId;
    ordinary: OrdinaryId;
    ordinaryTincture: TinctureId;
    charge: ChargeId;
    chargeTincture: TinctureId;
    chargeCount: 1 | 2 | 3;
    motto: string;
}

export function createCrest(fields: Partial<Crest> = {}): Crest {
    return {
        shape: "heater",
        division: "plain",
        field: "azure",
        field2: "or",
        ordinary: "none",
        ordinaryTincture: "or",
        charge: "mullet",
        chargeTincture: "or",
        chargeCount: 1,
        motto: "",
        ...fields,
    };
}

export const tincture = (id: TinctureId) => TINCTURES.find((t) => t.id === id) ?? TINCTURES[0];

// ---- The rule of tincture: metal never on metal, colour never on colour.

export function tinctureClashes(crest: Crest): string[] {
    const clash = (a: TinctureId, b: TinctureId) => tincture(a).metal === tincture(b).metal;
    const kind = (id: TinctureId) => (tincture(id).metal ? "metal" : "colour");
    const problems: string[] = [];
    if (crest.ordinary !== "none" && clash(crest.ordinaryTincture, crest.field)) {
        problems.push(`The ${label(ORDINARIES, crest.ordinary).split(" (")[0].toLowerCase()} is ${kind(crest.ordinaryTincture)} on ${kind(crest.field)}.`);
    }
    if (crest.charge !== "none") {
        const under = crest.ordinary !== "none" ? crest.ordinaryTincture : crest.field;
        if (clash(crest.chargeTincture, under)) problems.push(`The charge is ${kind(crest.chargeTincture)} on ${kind(under)}.`);
    }
    return problems;
}

function label<T extends { id: string; label: string }>(list: readonly T[], id: string) {
    return list.find((x) => x.id === id)?.label ?? id;
}

// ---- Rolling a crest

const MOTTOS = ["Ever vigilant", "By blood and iron", "Faith and fire", "We do not kneel", "Hold fast", "From the deep", "First to the breach", "Light in the dark", "Patience and steel", "The tide returns"];

const pick = <T,>(list: readonly T[], random: () => number) => list[Math.floor(random() * list.length) % list.length];
const opposite = (id: TinctureId, random: () => number) => pick(TINCTURES.filter((t) => t.metal !== tincture(id).metal), random).id;

// A random crest that keeps to the rule of tincture.
export function rollCrest(random: () => number = Math.random, keep: Partial<Crest> = {}): Crest {
    const field = pick(TINCTURES, random).id;
    const division = random() < 0.45 ? "plain" : pick(DIVISIONS, random).id;
    const ordinary = random() < 0.4 ? "none" : pick(ORDINARIES, random).id;
    const ordinaryTincture = opposite(field, random);
    const charge = random() < 0.15 ? "none" : pick(CHARGES.filter((c) => c.id !== "none"), random).id;
    const chargeTincture = opposite(ordinary !== "none" ? ordinaryTincture : field, random);
    const chargeCount = ordinary === "none" ? pick([1, 1, 2, 3] as const, random) : pick([1, 3] as const, random);
    return createCrest({
        shape: pick(SHAPES, random).id,
        division,
        field,
        field2: opposite(field, random),
        ordinary,
        ordinaryTincture,
        charge,
        chargeTincture,
        chargeCount,
        motto: random() < 0.5 ? pick(MOTTOS, random) : "",
        ...keep,
    });
}

// ---- Reading saved data

const oneOf = <T extends string>(list: readonly { id: T }[], value: unknown, fallback: T): T => (list.some((x) => x.id === value) ? (value as T) : fallback);

export function normalizeCrest(value: unknown): Crest | null {
    if (!value || typeof value !== "object") return null;
    const c = value as Record<string, unknown>;
    const base = createCrest();
    return {
        shape: oneOf(SHAPES, c.shape, base.shape),
        division: oneOf(DIVISIONS, c.division, base.division),
        field: oneOf(TINCTURES, c.field, base.field),
        field2: oneOf(TINCTURES, c.field2, base.field2),
        ordinary: oneOf(ORDINARIES, c.ordinary, base.ordinary),
        ordinaryTincture: oneOf(TINCTURES, c.ordinaryTincture, base.ordinaryTincture),
        charge: oneOf(CHARGES, c.charge, base.charge),
        chargeTincture: oneOf(TINCTURES, c.chargeTincture, base.chargeTincture),
        chargeCount: c.chargeCount === 2 || c.chargeCount === 3 ? c.chargeCount : 1,
        motto: typeof c.motto === "string" ? c.motto.slice(0, 40) : "",
    };
}
