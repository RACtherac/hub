import dagre from "dagre";

import type {
    FamilyFolder,
    FamilyMember,
    FamilyTreeData,
    FamilyStatistics,
    GridPosition,
    Job,
    RelationshipType,
} from "../types/FamilyTreeTypes";

// =====================================
// ID Generator
// =====================================

export function generateId(): string {
    return crypto.randomUUID();
}

// =====================================
// Create Empty Person
// =====================================

export function createPerson(): FamilyMember {
    const now = new Date().toISOString();

    return {
        id: generateId(),

        firstName: "",
        lastName: "",

        gender: "other",

        birthDate: "",
        deathDate: "",

        birthPlace: "",
        burialPlace: "",
        causeOfDeath: "",

        jobs: [],
        email: "",
        phone: "",

        notes: "",

        image: "",

        parents: [],
        children: [],
        spouses: [],
        exSpouses: [],
        siblings: [],
        cousins: [],
        stepParents: [],
        stepChildren: [],
        stepSiblings: [],
        familyFriends: [],

        created: now,
        updated: now,
    };
}

// =====================================
// Full Name
// =====================================

export function getFullName(person: FamilyMember): string {
    return `${person.firstName} ${person.lastName}`.trim();
}

// =====================================
// Find Person
// =====================================

export function findPerson(
    members: FamilyMember[],
    id: string
): FamilyMember | undefined {
    return members.find((m) => m.id === id);
}

// =====================================
// Add Person
// =====================================

export function addPerson(
    tree: FamilyTreeData,
    person: FamilyMember
): FamilyTreeData {
    return {
        ...tree,
        members: [...tree.members, person],
    };
}

// =====================================
// Update Person
// =====================================

export function updatePerson(
    tree: FamilyTreeData,
    updated: FamilyMember
): FamilyTreeData {
    return {
        ...tree,
        members: tree.members.map((member) =>
            member.id === updated.id
                ? {
                      ...updated,
                      updated: new Date().toISOString(),
                  }
                : member
        ),
    };
}

// =====================================
// Delete Person
// =====================================

const RELATION_KEYS = [
    "parents",
    "children",
    "spouses",
    "exSpouses",
    "siblings",
    "cousins",
    "stepParents",
    "stepChildren",
    "stepSiblings",
    "familyFriends",
] as const;

export function deletePerson(
    tree: FamilyTreeData,
    id: string
): FamilyTreeData {
    const members = tree.members
        .filter((m) => m.id !== id)
        .map((member) => {
            if (!RELATION_KEYS.some((key) => member[key].includes(id))) {
                return member;
            }

            const cleaned = { ...member };
            RELATION_KEYS.forEach((key) => {
                cleaned[key] = member[key].filter((relatedId) => relatedId !== id);
            });
            return cleaned;
        });

    const positions = tree.positions ? { ...tree.positions } : undefined;
    if (positions) delete positions[id];

    return {
        ...tree,
        members,
        folders: tree.folders?.map((folder) =>
            folder.memberIds.includes(id)
                ? { ...folder, memberIds: folder.memberIds.filter((memberId) => memberId !== id) }
                : folder
        ),
        positions,
    };
}

// =====================================
// Relationship Helpers
// =====================================

function unique(array: string[]) {
    return [...new Set(array)];
}

export function connectParentChild(
    tree: FamilyTreeData,
    parentId: string,
    childId: string
): FamilyTreeData {
    const members = tree.members.map((member) => {
        if (member.id === parentId) {
            return {
                ...member,
                children: unique([...member.children, childId]),
            };
        }

        if (member.id === childId) {
            return {
                ...member,
                parents: unique([...member.parents, parentId]),
            };
        }

        return member;
    });

    return {
        ...tree,
        members,
    };
}

export function connectSpouses(
    tree: FamilyTreeData,
    firstId: string,
    secondId: string
): FamilyTreeData {
    const members = tree.members.map((member) => {
        if (member.id === firstId) {
            return {
                ...member,
                spouses: unique([...member.spouses.filter((id) => id !== secondId), secondId]),
                exSpouses: member.exSpouses.filter((id) => id !== secondId),
            };
        }

        if (member.id === secondId) {
            return {
                ...member,
                spouses: unique([...member.spouses.filter((id) => id !== firstId), firstId]),
                exSpouses: member.exSpouses.filter((id) => id !== firstId),
            };
        }

        return member;
    });

    return {
        ...tree,
        members,
    };
}

export function connectExSpouses(
    tree: FamilyTreeData,
    firstId: string,
    secondId: string
): FamilyTreeData {
    const members = tree.members.map((member) => {
        if (member.id === firstId) {
            return {
                ...member,
                exSpouses: unique([...member.exSpouses.filter((id) => id !== secondId), secondId]),
                spouses: member.spouses.filter((id) => id !== secondId),
            };
        }

        if (member.id === secondId) {
            return {
                ...member,
                exSpouses: unique([...member.exSpouses.filter((id) => id !== firstId), firstId]),
                spouses: member.spouses.filter((id) => id !== firstId),
            };
        }

        return member;
    });

    return {
        ...tree,
        members,
    };
}

export function disconnectRelationship(
    tree: FamilyTreeData,
    sourceId: string,
    targetId: string,
    relationType: "parent" | "child" | "spouse" | "ex-spouse" | "sibling" | "cousin" | "family-friend"
): FamilyTreeData {
    const members = tree.members.map((member) => {
        if (member.id === sourceId) {
            switch (relationType) {
                case "parent":
                    return {
                        ...member,
                        parents: member.parents.filter((id) => id !== targetId),
                    };
                case "child":
                    return {
                        ...member,
                        children: member.children.filter((id) => id !== targetId),
                    };
                case "spouse":
                    return {
                        ...member,
                        spouses: member.spouses.filter((id) => id !== targetId),
                    };
                case "ex-spouse":
                    return {
                        ...member,
                        exSpouses: member.exSpouses.filter((id) => id !== targetId),
                    };
                case "cousin":
                    return {
                        ...member,
                        cousins: member.cousins.filter((id) => id !== targetId),
                    };
                case "family-friend":
                    return {
                        ...member,
                        familyFriends: member.familyFriends.filter((id) => id !== targetId),
                    };
                default:
                    return {
                        ...member,
                        siblings: member.siblings.filter((id) => id !== targetId),
                    };
            }
        }

        if (member.id === targetId) {
            switch (relationType) {
                case "parent":
                    return {
                        ...member,
                        children: member.children.filter((id) => id !== sourceId),
                    };
                case "child":
                    return {
                        ...member,
                        parents: member.parents.filter((id) => id !== sourceId),
                    };
                case "spouse":
                    return {
                        ...member,
                        spouses: member.spouses.filter((id) => id !== sourceId),
                    };
                case "ex-spouse":
                    return {
                        ...member,
                        exSpouses: member.exSpouses.filter((id) => id !== sourceId),
                    };
                case "cousin":
                    return {
                        ...member,
                        cousins: member.cousins.filter((id) => id !== sourceId),
                    };
                case "family-friend":
                    return {
                        ...member,
                        familyFriends: member.familyFriends.filter((id) => id !== sourceId),
                    };
                default:
                    return {
                        ...member,
                        siblings: member.siblings.filter((id) => id !== sourceId),
                    };
            }
        }

        return member;
    });

    return {
        ...tree,
        members,
    };
}

export function connectSiblings(
    tree: FamilyTreeData,
    firstId: string,
    secondId: string
): FamilyTreeData {
    const members = tree.members.map((member) => {
        if (member.id === firstId) {
            return {
                ...member,
                siblings: unique([...member.siblings, secondId]),
            };
        }

        if (member.id === secondId) {
            return {
                ...member,
                siblings: unique([...member.siblings, firstId]),
            };
        }

        return member;
    });

    return {
        ...tree,
        members,
    };
}

export function connectCousins(
    tree: FamilyTreeData,
    firstId: string,
    secondId: string
): FamilyTreeData {
    const members = tree.members.map((member) => {
        if (member.id === firstId) {
            return {
                ...member,
                cousins: unique([...member.cousins, secondId]),
            };
        }

        if (member.id === secondId) {
            return {
                ...member,
                cousins: unique([...member.cousins, firstId]),
            };
        }

        return member;
    });

    return {
        ...tree,
        members,
    };
}

// Cousins that follow from the tree: children of a parent's siblings.
export function getDerivedCousinIds(
    members: FamilyMember[],
    member: FamilyMember
): string[] {
    const byId = new Map(members.map((m) => [m.id, m]));
    const cousinIds = new Set<string>();

    member.parents.forEach((parentId) => {
        byId.get(parentId)?.siblings.forEach((auntUncleId) => {
            members.forEach((child) => {
                if (child.id !== member.id && child.parents.includes(auntUncleId)) {
                    cousinIds.add(child.id);
                }
            });
        });
    });

    return [...cousinIds];
}

// =====================================
// Step family (worked out, never stored)
// =====================================
//
// A step-parent is a parent's husband or wife who isn't your own parent.
// Step-children are the other way round. Step-siblings are a step-parent's
// children who share no parent with you (half-siblings share one, so they
// stay ordinary siblings).

export interface StepFamily {
    stepParents: string[];
    stepChildren: string[];
    stepSiblings: string[];
}

export function getStepFamily(members: FamilyMember[], member: FamilyMember): StepFamily {
    const byId = new Map(members.map((m) => [m.id, m]));
    // Linked by hand, plus worked out from marriages.
    const stepParents = new Set<string>(member.stepParents.filter((id) => byId.has(id)));
    member.parents.forEach((parentId) => {
        byId.get(parentId)?.spouses.forEach((spouseId) => {
            if (spouseId !== member.id && !member.parents.includes(spouseId) && byId.has(spouseId)) stepParents.add(spouseId);
        });
    });

    const stepChildren = new Set<string>(member.stepChildren.filter((id) => byId.has(id)));
    member.spouses.forEach((spouseId) => {
        byId.get(spouseId)?.children.forEach((childId) => {
            const child = byId.get(childId);
            if (child && childId !== member.id && !child.parents.includes(member.id)) stepChildren.add(childId);
        });
    });

    const stepSiblings = new Set<string>(member.stepSiblings.filter((id) => byId.has(id)));
    stepParents.forEach((stepParentId) => {
        byId.get(stepParentId)?.children.forEach((childId) => {
            const child = byId.get(childId);
            if (!child || childId === member.id) return;
            if (child.parents.some((p) => member.parents.includes(p))) return;
            stepSiblings.add(childId);
        });
    });

    return { stepParents: [...stepParents], stepChildren: [...stepChildren], stepSiblings: [...stepSiblings] };
}

// =====================================
// One relationship per pair
// =====================================

export const RELATIONSHIP_TYPES: { value: RelationshipType; label: string }[] = [
    { value: "parent", label: "Parent" },
    { value: "child", label: "Child" },
    { value: "spouse", label: "Spouse" },
    { value: "ex-spouse", label: "Ex-spouse" },
    { value: "sibling", label: "Sibling" },
    { value: "cousin", label: "Cousin" },
    { value: "step-parent", label: "Step-parent" },
    { value: "step-child", label: "Step-child" },
    { value: "step-sibling", label: "Step-sibling" },
    { value: "family-friend", label: "Family friend" },
];

// How `other` is related to `member` ("parent" means other is member's
// parent), or null when they aren't directly linked.
export function relationBetween(member: FamilyMember, otherId: string): RelationshipType | null {
    if (member.parents.includes(otherId)) return "parent";
    if (member.children.includes(otherId)) return "child";
    if (member.spouses.includes(otherId)) return "spouse";
    if (member.exSpouses.includes(otherId)) return "ex-spouse";
    if (member.siblings.includes(otherId)) return "sibling";
    if (member.cousins.includes(otherId)) return "cousin";
    if (member.stepParents.includes(otherId)) return "step-parent";
    if (member.stepChildren.includes(otherId)) return "step-child";
    if (member.stepSiblings.includes(otherId)) return "step-sibling";
    if (member.familyFriends.includes(otherId)) return "family-friend";
    return null;
}

// Every id below someone: children, grandchildren and so on.
export function getDescendantIds(members: FamilyMember[], id: string): Set<string> {
    const byId = new Map(members.map((m) => [m.id, m]));
    const found = new Set<string>();
    const queue = [id];
    while (queue.length > 0) {
        const current = byId.get(queue.shift()!);
        current?.children.forEach((childId) => {
            if (!found.has(childId)) {
                found.add(childId);
                queue.push(childId);
            }
        });
    }
    return found;
}

// Removes every direct link between two people, in both directions.
export function clearRelationsBetween(tree: FamilyTreeData, firstId: string, secondId: string): FamilyTreeData {
    const strip = (member: FamilyMember, otherId: string): FamilyMember => {
        if (!RELATION_KEYS.some((key) => member[key].includes(otherId))) return member;
        const cleaned = { ...member };
        RELATION_KEYS.forEach((key) => {
            cleaned[key] = member[key].filter((id) => id !== otherId);
        });
        return cleaned;
    };

    return {
        ...tree,
        members: tree.members.map((member) =>
            member.id === firstId ? strip(member, secondId)
                : member.id === secondId ? strip(member, firstId)
                    : member
        ),
    };
}

// Adds b to a's `keyA` list and a to b's `keyB` list, e.g. a step-parent and step-child.
function linkBothWays(
    tree: FamilyTreeData,
    aId: string,
    keyA: typeof RELATION_KEYS[number],
    bId: string,
    keyB: typeof RELATION_KEYS[number]
): FamilyTreeData {
    const now = new Date().toISOString();
    return {
        ...tree,
        members: tree.members.map((member) =>
            member.id === aId ? { ...member, [keyA]: unique([...member[keyA], bId]), updated: now }
                : member.id === bId ? { ...member, [keyB]: unique([...member[keyB], aId]), updated: now }
                    : member
        ),
    };
}

export type ConnectResult = { tree: FamilyTreeData; error?: string };

// Links `targetId` to `memberId` as their `type` ("parent" makes the target
// the member's parent). Two people only ever have one link, so any old one
// is replaced. Refuses links that would make someone their own ancestor.
export function connectRelation(
    tree: FamilyTreeData,
    memberId: string,
    targetId: string,
    type: RelationshipType
): ConnectResult {
    if (memberId === targetId) return { tree, error: "Someone can't be related to themselves." };

    const member = tree.members.find((m) => m.id === memberId);
    const target = tree.members.find((m) => m.id === targetId);
    if (!member || !target) return { tree, error: "That person isn't in the tree any more." };

    const cleared = clearRelationsBetween(tree, memberId, targetId);

    if (type === "parent" || type === "child") {
        const parentId = type === "parent" ? targetId : memberId;
        const childId = type === "parent" ? memberId : targetId;
        if (getDescendantIds(cleared.members, childId).has(parentId)) {
            const parent = cleared.members.find((m) => m.id === parentId)!;
            const child = cleared.members.find((m) => m.id === childId)!;
            return {
                tree,
                error: `${getFullName(parent) || "They"} is already a descendant of ${getFullName(child) || "this person"}, so can't be their parent.`,
            };
        }
        return { tree: connectParentChild(cleared, parentId, childId) };
    }

    if (type === "step-parent" || type === "step-child") {
        const parentId = type === "step-parent" ? targetId : memberId;
        const childId = type === "step-parent" ? memberId : targetId;
        return { tree: linkBothWays(cleared, childId, "stepParents", parentId, "stepChildren") };
    }
    if (type === "step-sibling") return { tree: linkBothWays(cleared, memberId, "stepSiblings", targetId, "stepSiblings") };
    if (type === "family-friend") return { tree: linkBothWays(cleared, memberId, "familyFriends", targetId, "familyFriends") };

    switch (type) {
        case "spouse": return { tree: connectSpouses(cleared, memberId, targetId) };
        case "ex-spouse": return { tree: connectExSpouses(cleared, memberId, targetId) };
        case "sibling": return { tree: connectSiblings(cleared, memberId, targetId) };
        default: return { tree: connectCousins(cleared, memberId, targetId) };
    }
}

// Makes a new person and links them to `memberId` as their `type`. A new
// sibling also gets the member's parents.
export function addRelative(
    tree: FamilyTreeData,
    memberId: string,
    type: RelationshipType
): { tree: FamilyTreeData; person: FamilyMember } {
    const member = tree.members.find((m) => m.id === memberId);
    const person = createPerson();
    person.firstName = "New";
    person.lastName = member?.lastName ?? "";

    let next = addPerson(tree, person);
    next = connectRelation(next, memberId, person.id, type).tree;

    if (member && type === "sibling") {
        member.parents.forEach((parentId) => {
            next = connectParentChild(next, parentId, person.id);
        });
    }

    return { tree: next, person: next.members.find((m) => m.id === person.id)! };
}

// =====================================
// Families (sidebar)
// =====================================

export interface FamilyBranch {
    // The first root's id, so it stays the same while people are added.
    id: string;
    label: string;
    // The root couple, everyone descended from them, their spouses, and
    // brothers and sisters linked by hand who have no parents in the tree.
    memberIds: string[];
}

// One entry per founding couple: people with no parents in the tree who have
// children. Someone who married into a family isn't a family of their own.
export function getFamilyBranches(members: FamilyMember[]): FamilyBranch[] {
    const byId = new Map(members.map((m) => [m.id, m]));
    const used = new Set<string>();
    const branches: FamilyBranch[] = [];

    sortPeople(members).forEach((member) => {
        if (used.has(member.id) || member.parents.length > 0 || member.children.length === 0) return;

        const roots = [member, ...member.spouses
            .map((id) => byId.get(id))
            .filter((spouse): spouse is FamilyMember => !!spouse && spouse.parents.length === 0)];
        roots.forEach((root) => used.add(root.id));

        const ids = new Set(roots.map((root) => root.id));
        roots.forEach((root) => getDescendantIds(members, root.id).forEach((id) => ids.add(id)));
        [...ids].forEach((id) => byId.get(id)?.spouses.forEach((spouseId) => ids.add(spouseId)));
        // Siblings linked by hand belong here too, unless they have parents in
        // the tree (then they belong to their parents' family). Their spouses come along.
        [...ids].forEach((id) => byId.get(id)?.siblings.forEach((siblingId) => {
            const sibling = byId.get(siblingId);
            if (!sibling || sibling.parents.some((p) => byId.has(p))) return;
            ids.add(sibling.id);
            sibling.spouses.forEach((spouseId) => ids.add(spouseId));
        }));

        const lastNames = [...new Set(roots.map((root) => root.lastName).filter(Boolean))];
        const label = roots.length > 1 && lastNames.length === 1
            ? `${roots.map((root) => root.firstName || "?").join(" & ")} ${lastNames[0]}`
            : roots.map((root) => getFullName(root) || "Unnamed").join(" & ");

        branches.push({ id: member.id, label, memberIds: members.filter((m) => ids.has(m.id)).map((m) => m.id) });
    });

    return branches;
}

// =====================================
// Dates
// =====================================

const yearOf = (date?: string) => (date && /^\d{4}/.test(date) ? date.slice(0, 4) : "");

// "1950 – 2020", "b. 1950", "d. 2020", or "".
export function formatLifespan(member: FamilyMember): string {
    const born = yearOf(member.birthDate);
    const died = yearOf(member.deathDate);
    if (born && died) return `${born} – ${died}`;
    if (born) return `b. ${born}`;
    if (died) return `d. ${died}`;
    return "";
}

// =====================================
// Jobs
// =====================================

export function createJob(fields: Partial<Job> = {}): Job {
    return { id: generateId(), title: "", place: "", from: "", to: "", pinned: false, ...fields };
}

const asYear = (value: string) => (/^\d{3,4}$/.test(value.trim()) ? Number(value.trim()) : null);

// How long a job lasted: "1950 – 1972 · 22 years", "since 2010 · 14 years", "until 1972", or "".
// With no end year it runs to their death, or to this year if they're alive.
export function jobSpan(job: Job, person: FamilyMember, thisYear = new Date().getFullYear()): string {
    const from = asYear(job.from);
    const to = asYear(job.to);
    const died = asYear(yearOf(person.deathDate));
    const years = (end: number) => {
        const n = end - from!;
        return n < 0 ? "" : n === 0 ? " · under a year" : ` · ${n} ${n === 1 ? "year" : "years"}`;
    };
    if (from !== null && to !== null) return `${from} – ${to}${years(to)}`;
    if (from !== null) return died !== null ? `from ${from}${years(died)}` : `since ${from}${years(thisYear)}`;
    if (to !== null) return `until ${to}`;
    return "";
}

// Jobs in the order they were held; ones with no start year go last.
export function sortedJobs(jobs: readonly Job[] = []): Job[] {
    return [...jobs].sort((a, b) => (asYear(a.from) ?? Infinity) - (asYear(b.from) ?? Infinity));
}

// The pinned jobs' titles, oldest first, for the card.
export function pinnedJobTitles(person: FamilyMember): string[] {
    return sortedJobs(person.jobs).filter((job) => job.pinned && job.title.trim()).map((job) => job.title.trim());
}

function normalizeJobs(value: unknown, legacyOccupation: unknown): Job[] {
    const jobs = (Array.isArray(value) ? value : [])
        .filter((j): j is Record<string, unknown> => !!j && typeof j === "object")
        .map((j) => createJob({
            id: typeof j.id === "string" && j.id ? j.id : generateId(),
            title: typeof j.title === "string" ? j.title : "",
            place: typeof j.place === "string" ? j.place : "",
            from: typeof j.from === "string" || typeof j.from === "number" ? String(j.from) : "",
            to: typeof j.to === "string" || typeof j.to === "number" ? String(j.to) : "",
            pinned: j.pinned === true,
        }));
    // Saves from before jobs had one occupation: it becomes a pinned job.
    if (!jobs.length && typeof legacyOccupation === "string" && legacyOccupation.trim()) {
        jobs.push(createJob({ title: legacyOccupation.trim(), pinned: true }));
    }
    return jobs;
}

// ISO dates compare as strings, so this works for "YYYY-MM-DD".
export function hasImpossibleDates(member: FamilyMember): boolean {
    return !!member.birthDate && !!member.deathDate && member.deathDate < member.birthDate;
}

// =====================================
// Grid
// =====================================

// The free cell nearest to `wanted`, ignoring `movingId`'s own cell, so a
// dropped card never lands on top of another one.
export function nearestFreeCell(
    positions: Record<string, GridPosition>,
    wanted: GridPosition,
    movingId: string
): GridPosition {
    const taken = new Set(
        Object.entries(positions)
            .filter(([id]) => id !== movingId)
            .map(([, p]) => `${Math.round(p.x)},${Math.round(p.y)}`)
    );
    const start = { x: Math.max(0, wanted.x), y: Math.max(0, wanted.y) };
    if (!taken.has(`${start.x},${start.y}`)) return start;

    for (let ring = 1; ring < 200; ring++) {
        const candidates: GridPosition[] = [];
        for (let dx = -ring; dx <= ring; dx++) {
            for (let dy = -ring; dy <= ring; dy++) {
                if (Math.max(Math.abs(dx), Math.abs(dy)) !== ring) continue;
                const cell = { x: start.x + dx, y: start.y + dy };
                if (cell.x >= 0 && cell.y >= 0 && !taken.has(`${cell.x},${cell.y}`)) candidates.push(cell);
            }
        }
        if (candidates.length > 0) {
            // Prefer staying on the same row, then the closest cell.
            candidates.sort((a, b) =>
                (Math.abs(a.y - start.y) - Math.abs(b.y - start.y))
                || (Math.abs(a.x - start.x) - Math.abs(b.x - start.x))
            );
            return candidates[0];
        }
    }
    return start;
}

// While a card is dragged freely, pulls it onto the row (top edge) or column
// (left edge) of the nearest card within `threshold` px, like the guides in a
// drawing app. Cards on exactly the same row get straight marriage lines.
// Points are top-left corners in px; the guides say where it lined up.
export function alignToNeighbours(
    point: { x: number; y: number },
    others: { x: number; y: number }[],
    threshold: number
): { x: number; y: number; guideX?: number; guideY?: number } {
    let bestX: number | undefined;
    let bestY: number | undefined;

    others.forEach((other) => {
        if (Math.abs(other.x - point.x) <= threshold && (bestX === undefined || Math.abs(other.x - point.x) < Math.abs(bestX - point.x))) {
            bestX = other.x;
        }
        if (Math.abs(other.y - point.y) <= threshold && (bestY === undefined || Math.abs(other.y - point.y) < Math.abs(bestY - point.y))) {
            bestY = other.y;
        }
    });

    return { x: bestX ?? point.x, y: bestY ?? point.y, guideX: bestX, guideY: bestY };
}

// =====================================
// Search
// =====================================

export function searchPeople(
    members: FamilyMember[],
    text: string
): FamilyMember[] {
    const search = text.trim().toLowerCase();
    if (!search) return members;

    return members.filter((person) =>
        [getFullName(person), ...(person.jobs ?? []).flatMap((job) => [job.title, job.place]), person.birthPlace ?? "", yearOf(person.birthDate)]
            .some((value) => value.toLowerCase().includes(search))
    );
}

export function createFolder(
    name = "New Folder",
    memberIds: string[] = []
): FamilyFolder {
    return {
        id: generateId(),
        name,
        memberIds: [...new Set(memberIds)],
    };
}

export function saveFolder(
    tree: FamilyTreeData,
    folder: FamilyFolder
): FamilyTreeData {
    const folders = tree.folders ?? [];
    const nextFolders = folders.some(existing => existing.id === folder.id)
        ? folders.map(existing => existing.id === folder.id ? folder : existing)
        : [...folders, folder];

    return {
        ...tree,
        folders: nextFolders,
    };
}

export function removeFolder(
    tree: FamilyTreeData,
    folderId: string
): FamilyTreeData {
    return {
        ...tree,
        folders: (tree.folders ?? []).filter(folder => folder.id !== folderId),
    };
}

export function getFolderMembers(
    tree: FamilyTreeData,
    folderId: string
): FamilyMember[] {
    const folder = (tree.folders ?? []).find(item => item.id === folderId);
    if (!folder) return [];

    return tree.members.filter(member => folder.memberIds.includes(member.id));
}

export function getBranchMembers(
    members: FamilyMember[],
    rootId: string
): FamilyMember[] {
    const root = members.find((member) => member.id === rootId);
    if (!root) {
        return members;
    }

    const ids = new Set<string>([root.id]);
    const queue = [root.id];

    while (queue.length > 0) {
        const currentId = queue.shift()!;
        const current = members.find((member) => member.id === currentId);
        if (!current) continue;

        [
            ...current.parents,
            ...current.children,
            ...current.spouses,
            ...current.exSpouses,
            ...current.siblings,
            ...current.cousins,
            ...current.stepParents,
            ...current.stepChildren,
            ...current.stepSiblings,
        ].forEach((relatedId) => {
            if (!ids.has(relatedId)) {
                ids.add(relatedId);
                queue.push(relatedId);
            }
        });
    }

    return members.filter((member) => ids.has(member.id));
}

// =====================================
// Sort
// =====================================

export function sortPeople(
    members: FamilyMember[]
): FamilyMember[] {
    return [...members].sort((a, b) =>
        getFullName(a).localeCompare(getFullName(b))
    );
}

// =====================================
// Auto Layout
// =====================================

export const GRID_STEP_X = 240;
export const GRID_STEP_Y = 260;
const NODE_WIDTH = 180;
const NODE_HEIGHT = 200;

export function createAutoLayoutPositions(members: FamilyMember[]): Record<string, GridPosition> {
    const positions: Record<string, GridPosition> = {};

    if (!members || members.length === 0) return positions;

    const byId = new Map(members.map((m) => [m.id, m]));

    // Current spouses share one layout node so couples sit side by side
    // and their children are centred under them.
    const groupOf = new Map<string, string>();
    const groups = new Map<string, string[]>();

    members.forEach((m) => {
        if (groupOf.has(m.id)) return;

        const memberIds: string[] = [];
        const queue = [m.id];
        groupOf.set(m.id, m.id);

        while (queue.length > 0) {
            const id = queue.shift()!;
            memberIds.push(id);
            byId.get(id)?.spouses.forEach((spouseId) => {
                if (byId.has(spouseId) && !groupOf.has(spouseId)) {
                    groupOf.set(spouseId, m.id);
                    queue.push(spouseId);
                }
            });
        }

        groups.set(m.id, memberIds);
    });

    // Node sizes and spacing line up with the grid, so every rank is one
    // grid row and every person in a couple gets their own grid column.
    const g = new dagre.graphlib.Graph();
    g.setGraph({
        rankdir: "TB",
        nodesep: GRID_STEP_X - NODE_WIDTH,
        ranksep: GRID_STEP_Y - NODE_HEIGHT,
    });
    g.setDefaultEdgeLabel(() => ({}));

    groups.forEach((memberIds, groupId) => {
        g.setNode(groupId, {
            width: memberIds.length * GRID_STEP_X - (GRID_STEP_X - NODE_WIDTH),
            height: NODE_HEIGHT,
        });
    });

    members.forEach((m) => {
        m.parents.forEach((p) => {
            const from = groupOf.get(p);
            const to = groupOf.get(m.id)!;
            if (from && from !== to) g.setEdge(from, to);
        });
    });

    try {
        dagre.layout(g);

        groups.forEach((memberIds, groupId) => {
            const node = g.node(groupId);
            if (!node) return;
            const column = Math.round((node.x - node.width / 2) / GRID_STEP_X);
            const row = Math.round((node.y - NODE_HEIGHT / 2) / GRID_STEP_Y);
            memberIds.forEach((id, index) => {
                positions[id] = { x: column + index, y: row };
            });
        });
    } catch {
        // Fallback to simple grid layout
        members.forEach((m, i) => {
            positions[m.id] = { x: i, y: 0 };
        });
    }

    return positions;
}

// Keeps existing (possibly hand-placed) positions and only lays out people
// who don't have one yet, nudging them right until they hit a free cell.
export function fillMissingPositions(
    members: FamilyMember[],
    existing: Record<string, GridPosition>
): Record<string, GridPosition> {
    const positions: Record<string, GridPosition> = {};
    const missing: FamilyMember[] = [];

    members.forEach((m) => {
        if (existing[m.id]) positions[m.id] = existing[m.id];
        else missing.push(m);
    });

    if (missing.length === 0) return positions;

    const auto = createAutoLayoutPositions(members);
    // Freely dragged cards sit between cells; each counts as the cell it mostly covers.
    const taken = new Set(Object.values(positions).map((p) => `${Math.round(p.x)},${Math.round(p.y)}`));

    missing.forEach((m) => {
        const position = { ...(auto[m.id] ?? { x: 0, y: 0 }) };
        while (taken.has(`${position.x},${position.y}`)) position.x += 1;
        taken.add(`${position.x},${position.y}`);
        positions[m.id] = position;
    });

    return positions;
}

// =====================================
// Statistics
// =====================================

export function getGenerationLevels(
    members: FamilyMember[]
): Record<string, number> {
    const byId = new Map(members.map((m) => [m.id, m]));
    const levels: Record<string, number> = {};

    const levelOf = (member: FamilyMember, visiting: Set<string>): number => {
        if (levels[member.id] !== undefined) return levels[member.id];
        if (visiting.has(member.id)) return 0;
        visiting.add(member.id);

        const parentLevels = member.parents
            .map((id) => byId.get(id))
            .filter((parent): parent is FamilyMember => !!parent)
            .map((parent) => levelOf(parent, visiting) + 1);

        visiting.delete(member.id);
        levels[member.id] = Math.max(0, ...parentLevels);
        return levels[member.id];
    };

    members.forEach((member) => levelOf(member, new Set()));

    return levels;
}

export function getStatistics(
    members: FamilyMember[]
): FamilyStatistics {
    const living = members.filter(
        (m) => !m.deathDate || m.deathDate === ""
    ).length;

    const deceased = members.length - living;

    const male = members.filter(
        (m) => m.gender === "male"
    ).length;

    const female = members.filter(
        (m) => m.gender === "female"
    ).length;

    const other = members.filter(
        (m) => m.gender === "other"
    ).length;

    const levels = Object.values(getGenerationLevels(members));
    const generations = levels.length === 0 ? 0 : Math.max(...levels) + 1;

    return {
        totalMembers: members.length,
        livingMembers: living,
        deceasedMembers: deceased,

        maleMembers: male,
        femaleMembers: female,
        otherMembers: other,

        generations,
    };
}

// =====================================
// Normalize (load / import)
// =====================================

const MIRRORED_RELATIONS: [typeof RELATION_KEYS[number], typeof RELATION_KEYS[number]][] = [
    ["parents", "children"],
    ["children", "parents"],
    ["spouses", "spouses"],
    ["exSpouses", "exSpouses"],
    ["siblings", "siblings"],
    ["cousins", "cousins"],
    ["stepParents", "stepChildren"],
    ["stepChildren", "stepParents"],
    ["stepSiblings", "stepSiblings"],
    ["familyFriends", "familyFriends"],
];

// Only plain hex colours are accepted, since the value ends up in the SVG.
export function isLineColor(value: unknown): value is string {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

function isGridPosition(value: unknown): value is GridPosition {
    return !!value
        && typeof value === "object"
        && Number.isFinite((value as GridPosition).x)
        && Number.isFinite((value as GridPosition).y);
}

// Turns untrusted data (localStorage or an imported file) into a valid tree:
// fills in missing fields, drops links to people that don't exist, makes
// every relationship two-way, and moves cousins that older versions saved
// as siblings out of the sibling list.
export function normalizeTree(raw: unknown): FamilyTreeData {
    if (!raw || typeof raw !== "object" || !Array.isArray((raw as FamilyTreeData).members)) {
        throw new Error("Not a family tree file.");
    }

    const data = raw as Partial<FamilyTreeData>;

    const seen = new Set<string>();
    const members: FamilyMember[] = data.members!
        .filter((m): m is FamilyMember => !!m && typeof m === "object" && typeof m.id === "string" && m.id !== "")
        .filter((m) => !seen.has(m.id) && !!seen.add(m.id))
        .map((m) => ({ ...createPerson(), ...m }));

    const byId = new Map(members.map((m) => [m.id, m]));

    members.forEach((member) => {
        if (!isLineColor(member.lineColor)) delete member.lineColor;
        member.jobs = normalizeJobs(member.jobs, member.occupation);
        delete member.occupation;
        member.birthPlace = typeof member.birthPlace === "string" ? member.birthPlace : "";
        member.burialPlace = typeof member.burialPlace === "string" ? member.burialPlace : "";
        member.causeOfDeath = typeof member.causeOfDeath === "string" ? member.causeOfDeath : "";

        RELATION_KEYS.forEach((key) => {
            const ids = Array.isArray(member[key]) ? member[key] : [];
            member[key] = unique(ids.filter((id) => typeof id === "string" && id !== member.id && byId.has(id)));
        });
    });

    MIRRORED_RELATIONS.forEach(([key, mirror]) => {
        members.forEach((member) => {
            member[key].forEach((id) => {
                const other = byId.get(id)!;
                if (!other[mirror].includes(member.id)) other[mirror].push(member.id);
            });
        });
    });

    members.forEach((member) => {
        const derivedCousins = new Set(getDerivedCousinIds(members, member));
        member.siblings = member.siblings.filter((id) => {
            const sharesParent = byId.get(id)!.parents.some((p) => member.parents.includes(p));
            return sharesParent || !derivedCousins.has(id);
        });
    });

    const folders = Array.isArray(data.folders)
        ? data.folders
            .filter((folder) => !!folder && typeof folder.id === "string")
            .map((folder) => ({
                id: folder.id,
                name: typeof folder.name === "string" ? folder.name : "Folder",
                memberIds: unique((Array.isArray(folder.memberIds) ? folder.memberIds : []).filter((id) => byId.has(id))),
            }))
        : [];

    const positions: Record<string, GridPosition> = {};
    if (data.positions && typeof data.positions === "object") {
        Object.entries(data.positions).forEach(([id, position]) => {
            if (byId.has(id) && isGridPosition(position)) {
                positions[id] = { x: position.x, y: position.y };
            }
        });
    }

    return {
        members,
        folders,
        positions,
    };
}

// =====================================
// JSON
// =====================================

export function exportJSON(tree: FamilyTreeData): string {
    return JSON.stringify(tree, null, 4);
}

export function importJSON(json: string): FamilyTreeData {
    return normalizeTree(JSON.parse(json));
}

// =====================================
// Local Storage
// =====================================

const STORAGE_KEY = "family-tree-data";

// Returns false when the browser refused (usually storage full), so the page can say so.
export function saveTree(tree: FamilyTreeData): boolean {
    if (typeof window === "undefined") return false;

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tree)
        );
        return true;
    }
    catch {
        // Keep the tree usable in the browser even if it can't be saved.
        return false;
    }
}

// False on a first visit, so the sample family is only shown then, not
// again after someone deletes everybody.
export function hasSavedTree(): boolean {
    try {
        return typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY) !== null;
    }
    catch {
        return false;
    }
}

export function loadTree(): FamilyTreeData {
    if (typeof window === "undefined") {
        return {
            members: [],
        };
    }

    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return {
                members: [],
            };
        }

        return normalizeTree(JSON.parse(saved));
    }
    catch {
        return {
            members: [],
        };
    }
}

// =====================================
// Sample Data
// =====================================

export function createSampleTree(): FamilyTreeData {
    const john = createPerson();
    john.firstName = "John";
    john.lastName = "Smith";
    john.gender = "male";

    const jane = createPerson();
    jane.firstName = "Jane";
    jane.lastName = "Smith";
    jane.gender = "female";

    const emily = createPerson();
    emily.firstName = "Emily";
    emily.lastName = "Smith";
    emily.gender = "female";

    let tree: FamilyTreeData = {
        members: [john, jane, emily],
    };

    tree = connectSpouses(tree, john.id, jane.id);

    tree = connectParentChild(
        tree,
        john.id,
        emily.id
    );

    tree = connectParentChild(
        tree,
        jane.id,
        emily.id
    );

    return tree;
}
