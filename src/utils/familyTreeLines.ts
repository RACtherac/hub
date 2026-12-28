import type { FamilyMember } from "../types/FamilyTreeTypes";

import { getDerivedCousinIds, getStepFamily } from "./FamilyTreeUtils";

// =====================================
// Connection Lines
// =====================================
//
// Lines are drawn the way paper family trees are:
// - spouses are joined by a horizontal "marriage" line,
// - children hang from a horizontal bus below their parents
//   (dropping from the middle of the marriage line when the parents sit
//   side by side),
// - siblings who don't share a parent in the tree, and hand-added cousins,
//   get a bracket above their cards.
// Cousins through linked parents are already visible through the buses, so
// they get no line of their own.
//
// A child with a lineColor gets its own line in that colour, from the parents
// all the way down, on its own lane next to the bus so it can be followed
// even when it runs behind other cards.

export interface CardBox {
    left: number;
    top: number;
    width: number;
    height: number;
}

export type ConnectionType = "parent" | "spouse" | "ex-spouse" | "sibling" | "cousin" | "step-parent" | "step-sibling" | "family-friend";

// "classic": straight lines and buses like a paper tree.
// "curved": a smooth curve from the parents to each child, with an arrowhead,
// like the cards on the DM Screen story board.
export type LineStyle = "classic" | "curved";

// When siblings get the yellow bracket above their cards:
// "unlinked": only when the tree can't show them as siblings through shared parents;
// "always": every group of brothers and sisters, joined left to right.
export type SiblingLines = "unlinked" | "always";

// Whether step-parents, step-children and step-siblings get their orange dashed lines.
export type StepLines = "show" | "hide";

// When cousins get their arch, the same two choices:
// "unlinked": only cousins added by hand that the tree can't work out;
// "always": every pair of families that are cousins, one arch between their nearest cards.
export type CousinLines = SiblingLines;

export interface ConnectionPath {
    id: string;
    d: string;
    type: ConnectionType;
    // Set for a child's own coloured line; otherwise the type's CSS colour is used.
    color?: string;
    // Draw an arrowhead at the end of the line (parent to child, curved style).
    arrow?: boolean;
}

// Height of the marriage line, measured from the top of the cards
// (the middle of the 80px photo area in FamilyTree.css).
const MARRIAGE_LINE_OFFSET = 40;
const SIBLING_BRACKET_RISE = 14;
const COUSIN_BRACKET_RISE = 26;
// Above the sibling (14) and cousin (26) arcs, so the three can be told apart.
const STEP_SIBLING_RISE = 38;
// Step-parent lines cross over just below the step-parent's card, away from
// the children's own lines in the middle of the gap.
const STEP_DROP = 26;
// Step lines run a little to the side of the shared lines so both can be followed.
const STEP_OFFSET = 14;
const BUS_STAGGER = 8;
const COLOR_LANE_SPACING = 6;

const centerX = (box: CardBox) => box.left + box.width / 2;
const bottom = (box: CardBox) => box.top + box.height;

const round = (value: number) => Math.round(value * 10) / 10;

function path(points: [number, number][]): string {
    return points
        .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${round(x)} ${round(y)}`)
        .join(" ");
}

function sameRow(a: CardBox, b: CardBox) {
    return Math.abs(a.top - b.top) < 1;
}

// Horizontal line between two cards on the same row; an elbow otherwise.
function marriagePath(a: CardBox, b: CardBox): string {
    const [left, right] = a.left <= b.left ? [a, b] : [b, a];

    if (sameRow(left, right)) {
        const y = left.top + MARRIAGE_LINE_OFFSET;
        return path([[left.left + left.width, y], [right.left, y]]);
    }

    const fromY = left.top + MARRIAGE_LINE_OFFSET;
    const toY = right.top + MARRIAGE_LINE_OFFSET;
    const midX = (left.left + left.width + right.left) / 2;
    return path([[left.left + left.width, fromY], [midX, fromY], [midX, toY], [right.left, toY]]);
}

// Bracket above two cards: up from each card's top, joined by a horizontal line.
function bracketPath(a: CardBox, b: CardBox, rise: number): string {
    const y = Math.min(a.top, b.top) - rise;
    return path([[centerX(a), a.top], [centerX(a), y], [centerX(b), y], [centerX(b), b.top]]);
}

// ---- Curved style ----------------------------------------------------------

const MIN_BEND = 30;

function cubic(from: [number, number], c1: [number, number], c2: [number, number], to: [number, number]): string {
    const p = ([x, y]: [number, number]) => `${round(x)} ${round(y)}`;
    return `M ${p(from)} C ${p(c1)}, ${p(c2)}, ${p(to)}`;
}

// S-curve that leaves and arrives vertically. With `straightTo`, it first
// drops straight down to that height (to clear the parents' cards) and only
// then curves across.
function verticalCurve(from: [number, number], to: [number, number], straightTo?: number): string {
    const start: [number, number] = straightTo !== undefined && straightTo > from[1] && straightTo < to[1]
        ? [from[0], straightTo]
        : from;
    const sign = to[1] >= start[1] ? 1 : -1;
    const bend = Math.max(MIN_BEND, Math.abs(to[1] - start[1]) / 2);
    const curve = cubic(start, [start[0], start[1] + sign * bend], [to[0], to[1] - sign * bend], to);
    return start === from ? curve : `M ${round(from[0])} ${round(from[1])} L ${curve.slice(2)}`;
}

// Marriage line: straight on the same row, otherwise an S-curve between the
// facing edges of the two cards.
function curvedMarriagePath(a: CardBox, b: CardBox): string {
    const [left, right] = a.left <= b.left ? [a, b] : [b, a];
    if (sameRow(left, right)) return marriagePath(left, right);

    const from: [number, number] = [left.left + left.width, left.top + MARRIAGE_LINE_OFFSET];
    const to: [number, number] = [right.left, right.top + MARRIAGE_LINE_OFFSET];
    const bend = Math.max(MIN_BEND, Math.abs(to[0] - from[0]) / 2);
    return cubic(from, [from[0] + bend, from[1]], [to[0] - bend, to[1]], to);
}

// Arch above two cards, peaking `rise` above the higher card.
function archPath(a: CardBox, b: CardBox, rise: number): string {
    // A cubic with both control points at y peaks 3/4 of the way there.
    const y = Math.min(a.top, b.top) - (rise * 4) / 3;
    return cubic([centerX(a), a.top], [centerX(a), y], [centerX(b), y], [centerX(b), b.top]);
}

// Parents whose cards sit next to each other on the same row with nothing in
// between, so the children's line can drop from the middle of their marriage line.
function adjacentCouple(parents: CardBox[], allBoxes: CardBox[]): boolean {
    if (parents.length !== 2 || !sameRow(parents[0], parents[1])) return false;

    const [left, right] = parents[0].left <= parents[1].left ? parents : [parents[1], parents[0]];
    const gapStart = left.left + left.width;
    const gapEnd = right.left;

    return !allBoxes.some(box =>
        box !== left && box !== right && sameRow(box, left) && box.left < gapEnd && box.left + box.width > gapStart
    );
}

// Which group of brothers and sisters each person on screen is in (linked by
// hand, or sharing a parent): person id to the group's id.
function siblingGroups(visible: FamilyMember[]): Map<string, string> {
    const root = new Map(visible.map(m => [m.id, m.id]));
    const find = (id: string): string => {
        const up = root.get(id)!;
        if (up === id) return id;
        const top = find(up);
        root.set(id, top);
        return top;
    };
    const join = (a: string, b: string) => {
        if (root.has(a) && root.has(b)) root.set(find(a), find(b));
    };
    const childrenOf = new Map<string, string[]>();
    visible.forEach(member => {
        member.siblings.forEach(siblingId => join(member.id, siblingId));
        member.parents.forEach(parentId => childrenOf.set(parentId, [...(childrenOf.get(parentId) ?? []), member.id]));
    });
    childrenOf.forEach(children => children.slice(1).forEach(id => join(children[0], id)));
    return new Map(visible.map(m => [m.id, find(m.id)]));
}

// Every group of brothers and sisters on screen, as brackets between
// neighbours from left to right, so a big family gets one tidy row of arcs
// instead of an arc between every pair.
function allSiblingBrackets(
    visible: FamilyMember[],
    boxes: Record<string, CardBox>,
    bracket: (a: CardBox, b: CardBox, rise: number) => string
): ConnectionPath[] {
    const groupOf = siblingGroups(visible);
    const groups = new Map<string, FamilyMember[]>();
    visible.forEach(member => groups.set(groupOf.get(member.id)!, [...(groups.get(groupOf.get(member.id)!) ?? []), member]));
    const lines: ConnectionPath[] = [];
    groups.forEach(group => {
        const row = [...group].sort((a, b) => boxes[a.id].left - boxes[b.id].left || boxes[a.id].top - boxes[b.id].top);
        row.slice(1).forEach((member, i) => {
            const before = row[i];
            lines.push({ id: `${before.id}-sib-${member.id}`, d: bracket(boxes[before.id], boxes[member.id], SIBLING_BRACKET_RISE), type: "sibling" });
        });
    });
    return lines;
}

// Every pair of families that are cousins, as one arch between their two
// nearest cards. Cousins are children of a parent's brother or sister (linked
// by hand or through shared grandparents), plus cousins added by hand.
function allCousinBrackets(
    members: FamilyMember[],
    visible: FamilyMember[],
    boxes: Record<string, CardBox>,
    bracket: (a: CardBox, b: CardBox, rise: number) => string
): ConnectionPath[] {
    const byId = new Map(members.map(m => [m.id, m]));
    const childrenOf = new Map<string, string[]>();
    members.forEach(m => m.parents.forEach(p => childrenOf.set(p, [...(childrenOf.get(p) ?? []), m.id])));
    const groupOf = siblingGroups(visible);

    const cousinsOf = (member: FamilyMember): Set<string> => {
        const found = new Set(member.cousins);
        member.parents.forEach(parentId => {
            const parent = byId.get(parentId);
            if (!parent) return;
            const auntsAndUncles = new Set(parent.siblings);
            parent.parents.forEach(grandparentId => (childrenOf.get(grandparentId) ?? []).forEach(id => auntsAndUncles.add(id)));
            auntsAndUncles.delete(parentId);
            member.parents.forEach(id => auntsAndUncles.delete(id));
            auntsAndUncles.forEach(id => (childrenOf.get(id) ?? []).forEach(cousinId => found.add(cousinId)));
        });
        found.delete(member.id);
        return found;
    };

    const centre = (box: CardBox) => ({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
    const nearest = new Map<string, { a: string; b: string; distance: number }>();
    visible.forEach(member => {
        cousinsOf(member).forEach(cousinId => {
            const own = groupOf.get(member.id)!;
            const theirs = groupOf.get(cousinId);
            if (!theirs || theirs === own) return;
            const ca = centre(boxes[member.id]);
            const cb = centre(boxes[cousinId]);
            const distance = Math.hypot(ca.x - cb.x, ca.y - cb.y);
            const key = own < theirs ? `${own}|${theirs}` : `${theirs}|${own}`;
            const best = nearest.get(key);
            if (!best || distance < best.distance) nearest.set(key, { a: member.id, b: cousinId, distance });
        });
    });

    return [...nearest.values()].map(({ a, b }) => {
        const [left, right] = boxes[a].left <= boxes[b].left ? [a, b] : [b, a];
        return { id: `${left}-cousin-${right}`, d: bracket(boxes[left], boxes[right], COUSIN_BRACKET_RISE), type: "cousin" as const };
    });
}

// A step-parent to each step-child: down from the step-parent, across just
// below their card, and down to the child, beside the parents' own line.
// Each step line gets its own lane (0, 1, 2…) so lines crossing at the same height stay apart.
function stepParentPath(parent: CardBox, child: CardBox, curved: boolean, lane = 0): string {
    const from: [number, number] = [centerX(parent) + STEP_OFFSET, bottom(parent)];
    const to: [number, number] = [centerX(child) + STEP_OFFSET, child.top];
    if (curved) return verticalCurve(from, to);
    const crossY = Math.min(from[1] + STEP_DROP + (lane % 4) * 10, (from[1] + to[1]) / 2);
    return path([from, [from[0], crossY], [to[0], crossY], to]);
}

export function buildConnectionPaths(
    members: FamilyMember[],
    boxes: Record<string, CardBox>,
    style: LineStyle = "classic",
    siblingLines: SiblingLines = "unlinked",
    cousinLines: CousinLines = "unlinked",
    stepLines: StepLines = "show"
): ConnectionPath[] {
    const lines: ConnectionPath[] = [];
    const visible = members.filter(member => boxes[member.id]);
    const allBoxes = Object.values(boxes);
    const curved = style === "curved";
    const marriage = curved ? curvedMarriagePath : marriagePath;
    const bracket = curved ? archPath : bracketPath;

    // ---- Marriages -------------------------------------------------------
    visible.forEach(member => {
        member.spouses.forEach(spouseId => {
            if (member.id >= spouseId || !boxes[spouseId]) return;
            lines.push({
                id: `${member.id}-spouse-${spouseId}`,
                d: marriage(boxes[member.id], boxes[spouseId]),
                type: "spouse",
            });
        });

        member.exSpouses.forEach(spouseId => {
            if (member.id >= spouseId || !boxes[spouseId]) return;
            lines.push({
                id: `${member.id}-ex-spouse-${spouseId}`,
                d: marriage(boxes[member.id], boxes[spouseId]),
                type: "ex-spouse",
            });
        });
    });

    // ---- Parents to children --------------------------------------------
    // Children with the same set of visible parents share one bus.
    const families = new Map<string, { parentIds: string[]; childIds: string[] }>();

    visible.forEach(child => {
        const parentIds = child.parents.filter(id => boxes[id]).sort();
        if (parentIds.length === 0) return;

        const key = parentIds.join("|");
        if (!families.has(key)) families.set(key, { parentIds, childIds: [] });
        families.get(key)!.childIds.push(child.id);
    });

    // Buses between the same two rows are staggered so they don't overlap.
    const busesPerRowGap = new Map<string, number>();

    families.forEach(({ parentIds, childIds }, key) => {
        const parents = parentIds.map(id => boxes[id]);
        const children = childIds.map(id => boxes[id]);

        const parentsBottom = Math.max(...parents.map(bottom));
        const childrenTop = Math.min(...children.map(box => box.top));

        const gapKey = `${Math.round(parentsBottom)}:${Math.round(childrenTop)}`;
        const busIndex = busesPerRowGap.get(gapKey) ?? 0;
        busesPerRowGap.set(gapKey, busIndex + 1);

        const busY = childrenTop > parentsBottom
            ? (parentsBottom + childrenTop) / 2 + [0, 1, -1][busIndex % 3] * BUS_STAGGER
            : parentsBottom + 20;

        // Where the bus is fed from: the middle of the marriage line, or a
        // drop from the bottom of each parent's card.
        const drops: { x: number; points: [number, number][] }[] = [];

        const [firstParent] = parentIds.map(id => members.find(m => m.id === id)!);
        const parentsAreCouple = parentIds.length === 2 && (
            firstParent.spouses.includes(parentIds[1]) || firstParent.exSpouses.includes(parentIds[1])
        );

        if (parentsAreCouple && adjacentCouple(parents, allBoxes)) {
            const [left, right] = parents[0].left <= parents[1].left ? parents : [parents[1], parents[0]];
            const x = (left.left + left.width + right.left) / 2;
            drops.push({ x, points: [[x, left.top + MARRIAGE_LINE_OFFSET], [x, busY]] });
        }
        else {
            parents.forEach(parent => {
                const x = centerX(parent);
                drops.push({ x, points: [[x, bottom(parent)], [x, busY]] });
            });
        }

        const colorOf = (childId: string) => members.find(m => m.id === childId)?.lineColor;

        // Curved style: one curve from each drop point to each child.
        if (curved) {
            drops.forEach((drop, dropIndex) => {
                childIds.forEach(childId => {
                    const child = boxes[childId];
                    lines.push({
                        id: `${key}-curve-${dropIndex}-${childId}`,
                        d: verticalCurve(drop.points[0], [centerX(child), child.top], parentsBottom),
                        type: "parent",
                        color: colorOf(childId),
                        arrow: true,
                    });
                });
            });
            return;
        }

        const plainChildIds = childIds.filter(id => !colorOf(id));
        const coloredChildIds = childIds.filter(id => colorOf(id));

        // Shared bus for children without their own colour.
        if (plainChildIds.length > 0) {
            drops.forEach((drop, index) => {
                lines.push({ id: `${key}-drop-${index}`, d: path(drop.points), type: "parent" });
            });

            const xs = [...drops.map(drop => drop.x), ...plainChildIds.map(id => centerX(boxes[id]))];
            const busStart = Math.min(...xs);
            const busEnd = Math.max(...xs);
            if (busEnd - busStart > 0.5) {
                lines.push({ id: `${key}-bus`, d: path([[busStart, busY], [busEnd, busY]]), type: "parent" });
            }

            plainChildIds.forEach(childId => {
                const child = boxes[childId];
                lines.push({
                    id: `${key}-child-${childId}`,
                    d: path([[centerX(child), busY], [centerX(child), child.top]]),
                    type: "parent",
                });
            });
        }

        // Each coloured child gets a full line of its own, on a lane just
        // above or below the bus (+6, -6, +12, -12, ...).
        coloredChildIds.forEach((childId, index) => {
            const child = boxes[childId];
            const laneY = busY + (index % 2 === 0 ? 1 : -1) * COLOR_LANE_SPACING * (Math.floor(index / 2) + 1);

            drops.forEach((drop, dropIndex) => {
                lines.push({
                    id: `${key}-child-${childId}-drop-${dropIndex}`,
                    d: path([
                        drop.points[0],
                        [drop.x, laneY],
                        [centerX(child), laneY],
                        [centerX(child), child.top],
                    ]),
                    type: "parent",
                    color: colorOf(childId),
                });
            });
        });
    });

    // ---- Siblings and cousins -------------------------------------------
    if (siblingLines === "always") lines.push(...allSiblingBrackets(visible, boxes, bracket));
    if (cousinLines === "always") lines.push(...allCousinBrackets(members, visible, boxes, bracket));
    if (stepLines === "show") {
        let lane = 0;
        visible.forEach(member => {
            const step = getStepFamily(members, member);
            step.stepParents.forEach(parentId => {
                if (!boxes[parentId]) return;
                lines.push({ id: `${parentId}-step-${member.id}`, d: stepParentPath(boxes[parentId], boxes[member.id], curved, lane++), type: "step-parent" });
            });
            step.stepSiblings.forEach(siblingId => {
                if (member.id >= siblingId || !boxes[siblingId]) return;
                lines.push({ id: `${member.id}-stepsib-${siblingId}`, d: bracket(boxes[member.id], boxes[siblingId], STEP_SIBLING_RISE), type: "step-sibling" });
            });
        });
    }
    visible.forEach(member => {
        member.familyFriends.forEach(friendId => {
            if (member.id >= friendId || !boxes[friendId]) return;
            lines.push({
                id: `${member.id}-family-friend-${friendId}`,
                d: bracket(boxes[member.id], boxes[friendId], SIBLING_BRACKET_RISE),
                type: "family-friend",
            });
        });

        if (siblingLines === "unlinked") member.siblings.forEach(siblingId => {
            const sibling = members.find(m => m.id === siblingId);
            if (member.id >= siblingId || !sibling || !boxes[siblingId]) return;

            // Already shown by the shared parents' bus.
            const sharesVisibleParent = member.parents.some(id => boxes[id] && sibling.parents.includes(id));
            if (sharesVisibleParent) return;

            lines.push({
                id: `${member.id}-sib-${siblingId}`,
                d: bracket(boxes[member.id], boxes[siblingId], SIBLING_BRACKET_RISE),
                type: "sibling",
            });
        });

        if (cousinLines === "always") return;
        const derivedCousins = member.cousins.length > 0 ? getDerivedCousinIds(members, member) : [];
        member.cousins.forEach(cousinId => {
            if (member.id >= cousinId || !boxes[cousinId] || derivedCousins.includes(cousinId)) return;

            lines.push({
                id: `${member.id}-cousin-${cousinId}`,
                d: bracket(boxes[member.id], boxes[cousinId], COUSIN_BRACKET_RISE),
                type: "cousin",
            });
        });
    });

    // Coloured lines last so they're drawn on top of the shared ones.
    return [...lines.filter(line => !line.color), ...lines.filter(line => line.color)];
}
