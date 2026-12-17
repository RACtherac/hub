import { normalizeCrest, type Crest } from "./dmCrest";
import type { World } from "./dmWorld";
import { makeId } from "./makeId";

// =====================================
// World Builder: dynasties
// =====================================
//
// A royal or noble house and its family tree. Each member has at most one
// parent in the house (the line it descends through); a spouse who married in
// is written on the member, not added as a member of their own.

export interface DynastyMember {
    id: string;
    name: string;
    title: string;
    // The parent in this house, or "" for the founder and anyone not placed yet.
    parentId: string;
    spouse: string;
    born: string;
    died: string;
    notes: string;
}

export interface Dynasty {
    id: string;
    name: string;
    color: string;
    motto: string;
    // The coat of arms as a picture (uploaded or from the crest maker), and the
    // crest maker's settings when it was made there, so it can be edited again.
    symbolImage: string;
    crest: Crest | null;
    // Where they rule from, and the faction they belong to.
    seatId: string;
    factionId: string;
    notes: string;
    members: DynastyMember[];
}

export const DYNASTY_COLORS = ["#e8c547", "#ff7a5c", "#6fb4ff", "#c08bff", "#5fd39a", "#e88bd4", "#4fd1c5", "#f0a04b"];

export function createMember(fields: Partial<DynastyMember> = {}): DynastyMember {
    return { id: makeId(), name: "New member", title: "", parentId: "", spouse: "", born: "", died: "", notes: "", ...fields };
}

export function createDynasty(fields: Partial<Dynasty> = {}): Dynasty {
    return { id: makeId(), name: "New house", color: DYNASTY_COLORS[0], motto: "", symbolImage: "", crest: null, seatId: "", factionId: "", notes: "", members: [], ...fields };
}

// ---- Reading saved data

const text = (value: unknown) => (typeof value === "string" ? value : "");
const records = (value: unknown) => (Array.isArray(value) ? value : []).filter((v): v is Record<string, unknown> => !!v && typeof v === "object");

function normalizeMembers(value: unknown): DynastyMember[] {
    const members: DynastyMember[] = [];
    for (const m of records(value)) {
        const id = text(m.id);
        if (!id || members.some((x) => x.id === id)) continue;
        members.push({
            id,
            name: text(m.name),
            title: text(m.title),
            parentId: text(m.parentId),
            spouse: text(m.spouse),
            born: text(m.born),
            died: text(m.died),
            notes: text(m.notes),
        });
    }
    const ids = new Set(members.map((m) => m.id));
    const fixed = members.map((m) => (ids.has(m.parentId) && m.parentId !== m.id ? m : { ...m, parentId: "" }));
    // Break loops (A child of B child of A) where they come back round.
    for (const member of fixed) {
        const seen = new Set([member.id]);
        let current = member;
        while (current.parentId) {
            if (seen.has(current.parentId)) {
                current.parentId = "";
                break;
            }
            seen.add(current.parentId);
            current = fixed.find((m) => m.id === current.parentId)!;
        }
    }
    return fixed;
}

export function normalizeDynasties(value: unknown, known: { regions: Set<string>; factions: Set<string> }): Dynasty[] {
    const dynasties: Dynasty[] = [];
    for (const d of records(value)) {
        const id = text(d.id);
        if (!id || dynasties.some((x) => x.id === id)) continue;
        dynasties.push({
            id,
            name: text(d.name),
            color: text(d.color) || DYNASTY_COLORS[0],
            motto: text(d.motto),
            symbolImage: text(d.symbolImage).startsWith("data:image/") ? text(d.symbolImage) : "",
            crest: normalizeCrest(d.crest),
            seatId: known.regions.has(text(d.seatId)) ? text(d.seatId) : "",
            factionId: known.factions.has(text(d.factionId)) ? text(d.factionId) : "",
            notes: text(d.notes),
            members: normalizeMembers(d.members),
        });
    }
    return dynasties;
}

// ---- Changing houses

export const addDynasty = (world: World, dynasty: Dynasty): World => ({ ...world, dynasties: [...world.dynasties, dynasty] });
export const updateDynasty = (world: World, dynastyId: string, fields: Partial<Omit<Dynasty, "id" | "members">>): World =>
    ({ ...world, dynasties: world.dynasties.map((d) => (d.id === dynastyId ? { ...d, ...fields } : d)) });
export const removeDynasty = (world: World, dynastyId: string): World => ({ ...world, dynasties: world.dynasties.filter((d) => d.id !== dynastyId) });
export const findDynasty = (world: World, dynastyId: string | null | undefined) => (dynastyId ? world.dynasties.find((d) => d.id === dynastyId) : undefined);
export const sortedDynasties = (dynasties: readonly Dynasty[]) => [...dynasties].sort((a, b) => (a.name || "Untitled").localeCompare(b.name || "Untitled"));
export const dynastiesOfFaction = (world: World, factionId: string) => world.dynasties.filter((d) => d.factionId === factionId);
export const dynastiesSeatedIn = (world: World, regionId: string) => world.dynasties.filter((d) => d.seatId === regionId);

// ---- Changing members

export const addMember = (dynasty: Dynasty, member: DynastyMember): Dynasty => ({ ...dynasty, members: [...dynasty.members, member] });

/** A member and everyone descended from them. */
export function memberAndDescendants(dynasty: Dynasty, memberId: string): Set<string> {
    const found = new Set([memberId]);
    let grew = true;
    while (grew) {
        grew = false;
        for (const m of dynasty.members) {
            if (m.parentId && found.has(m.parentId) && !found.has(m.id)) {
                found.add(m.id);
                grew = true;
            }
        }
    }
    return found;
}

/** Changes a member; a parent that is the member or one of their descendants is ignored. */
export function updateMember(dynasty: Dynasty, memberId: string, fields: Partial<Omit<DynastyMember, "id">>): Dynasty {
    const safe = { ...fields };
    if (safe.parentId && memberAndDescendants(dynasty, memberId).has(safe.parentId)) delete safe.parentId;
    return { ...dynasty, members: dynasty.members.map((m) => (m.id === memberId ? { ...m, ...safe } : m)) };
}

/** Removes a member; their children move up to the removed member's parent. */
export function removeMember(dynasty: Dynasty, memberId: string): Dynasty {
    const removed = dynasty.members.find((m) => m.id === memberId);
    return {
        ...dynasty,
        members: dynasty.members
            .filter((m) => m.id !== memberId)
            .map((m) => (m.parentId === memberId ? { ...m, parentId: removed?.parentId ?? "" } : m)),
    };
}

export const childrenOf = (dynasty: Dynasty, memberId: string) => dynasty.members.filter((m) => m.parentId === memberId);

/** The family tree flattened in reading order: each member followed by their children, with depth. */
export function memberTree(dynasty: Dynasty): { member: DynastyMember; depth: number }[] {
    const out: { member: DynastyMember; depth: number }[] = [];
    const walk = (parentId: string, depth: number) => {
        for (const m of dynasty.members.filter((x) => x.parentId === parentId)) {
            out.push({ member: m, depth });
            walk(m.id, depth + 1);
        }
    };
    walk("", 0);
    return out;
}
