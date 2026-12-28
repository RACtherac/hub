/// <reference types="node" />

import { test } from "node:test";
import assert from "node:assert/strict";

import {
    connectCousins,
    connectParentChild,
    connectRelation,
    connectSiblings,
    connectSpouses,
    createPerson,
} from "./FamilyTreeUtils";
import { buildConnectionPaths, type CardBox } from "./familyTreeLines";
import type { FamilyTreeData } from "../types/FamilyTreeTypes";

function person(firstName: string) {
    const member = createPerson();
    member.firstName = firstName;
    return member;
}

const box = (column: number, row: number): CardBox => ({
    left: column * 240,
    top: row * 260,
    width: 180,
    height: 190,
});

// Every path is made of straight horizontal and vertical segments only.
function isOrthogonal(d: string) {
    const points = d.split(/[ML]/).filter(Boolean).map(pair => pair.trim().split(" ").map(Number));
    return points.slice(1).every(([x, y], i) => x === points[i][0] || y === points[i][1]);
}

function family() {
    const dad = person("Dad");
    const mum = person("Mum");
    const kid1 = person("Kid1");
    const kid2 = person("Kid2");

    let tree: FamilyTreeData = { members: [dad, mum, kid1, kid2] };
    tree = connectSpouses(tree, dad.id, mum.id);
    [kid1, kid2].forEach(kid => {
        tree = connectParentChild(tree, dad.id, kid.id);
        tree = connectParentChild(tree, mum.id, kid.id);
    });
    tree = connectSiblings(tree, kid1.id, kid2.id);

    const boxes = {
        [dad.id]: box(0, 0),
        [mum.id]: box(1, 0),
        [kid1.id]: box(0, 1),
        [kid2.id]: box(1, 1),
    };

    return { tree, boxes, dad, mum, kid1, kid2 };
}

test("couple's children hang from one bus dropped from the marriage line", () => {
    const { tree, boxes } = family();
    const lines = buildConnectionPaths(tree.members, boxes);

    const parentLines = lines.filter(line => line.type === "parent");
    const drops = parentLines.filter(line => line.id.includes("-drop-"));
    const buses = parentLines.filter(line => line.id.endsWith("-bus"));

    assert.equal(drops.length, 1, "one drop for the couple, not one per parent");
    assert.equal(buses.length, 1);
    // The drop starts in the gap between the two cards, on the marriage line.
    assert.equal(drops[0].d, "M 210 40 L 210 225");
    assert.ok(lines.every(line => isOrthogonal(line.d)), "only straight segments");
});

test("marriage line joins the facing edges of two cards on the same row", () => {
    const { tree, boxes } = family();
    const spouse = buildConnectionPaths(tree.members, boxes).find(line => line.type === "spouse");

    assert.equal(spouse?.d, "M 180 40 L 240 40");
});

test("family friends get a distinct connection line", () => {
    const a = person("A");
    const b = person("B");
    const tree = connectRelation({ members: [a, b] }, a.id, b.id, "family-friend").tree;
    const lines = buildConnectionPaths(tree.members, { [a.id]: box(0, 1), [b.id]: box(2, 1) });

    assert.equal(lines.filter(line => line.type === "family-friend").length, 1);
});

test("siblings who share a parent get no extra line", () => {
    const { tree, boxes } = family();
    const lines = buildConnectionPaths(tree.members, boxes);

    assert.ok(!lines.some(line => line.type === "sibling"));
});

test("siblings without parents in the tree get a bracket above their cards", () => {
    const a = person("A");
    const b = person("B");
    const tree = connectSiblings({ members: [a, b] }, a.id, b.id);

    const lines = buildConnectionPaths(tree.members, { [a.id]: box(0, 1), [b.id]: box(2, 1) });

    // Drawn from whichever id sorts first, so accept both directions.
    assert.equal(lines.length, 1);
    assert.ok([
        "M 90 260 L 90 246 L 570 246 L 570 260",
        "M 570 260 L 570 246 L 90 246 L 90 260",
    ].includes(lines[0].d), lines[0].d);
});

test("cousins through parents get no line; hand-added cousins do", () => {
    const g = person("G");
    const a = person("A");
    const b = person("B");
    const a1 = person("A1");
    const b1 = person("B1");
    const loner = person("Loner");

    let tree: FamilyTreeData = { members: [g, a, b, a1, b1, loner] };
    tree = connectParentChild(tree, g.id, a.id);
    tree = connectParentChild(tree, g.id, b.id);
    tree = connectSiblings(tree, a.id, b.id);
    tree = connectParentChild(tree, a.id, a1.id);
    tree = connectParentChild(tree, b.id, b1.id);
    tree = connectCousins(tree, a1.id, b1.id);
    tree = connectCousins(tree, a1.id, loner.id);

    const boxes = {
        [g.id]: box(0, 0),
        [a.id]: box(0, 1),
        [b.id]: box(1, 1),
        [a1.id]: box(0, 2),
        [b1.id]: box(1, 2),
        [loner.id]: box(3, 2),
    };

    const cousinLines = buildConnectionPaths(tree.members, boxes).filter(line => line.type === "cousin");

    assert.equal(cousinLines.length, 1);
    assert.ok(cousinLines[0].id.includes(loner.id));
});

test("hidden people get no lines", () => {
    const { tree, boxes, kid2 } = family();
    delete boxes[kid2.id];

    const lines = buildConnectionPaths(tree.members, boxes);

    assert.ok(!lines.some(line => line.id.includes(kid2.id)));
});

test("a child with a line colour gets its own full line from each parent, in that colour", () => {
    const { tree, boxes, kid2 } = family();
    const coloured = {
        members: tree.members.map(m => m.id === kid2.id ? { ...m, lineColor: "#ff6b6b" } : m),
    };

    const lines = buildConnectionPaths(coloured.members, boxes);
    const colouredLines = lines.filter(line => line.color);

    // Parents are an adjacent couple, so one line from the middle of the marriage line.
    assert.equal(colouredLines.length, 1);
    assert.equal(colouredLines[0].color, "#ff6b6b");
    // Marriage line -> own lane 6px below the bus -> down to the child's top.
    assert.equal(colouredLines[0].d, "M 210 40 L 210 231 L 330 231 L 330 260");
    // Drawn on top of everything else.
    assert.equal(lines[lines.length - 1], colouredLines[0]);
    // The other child still uses the shared blue bus.
    assert.ok(lines.some(line => !line.color && line.id.endsWith("-bus")));
});

test("when every child is coloured there is no shared bus", () => {
    const { tree, boxes } = family();
    const coloured = tree.members.map(m => m.parents.length > 0 ? { ...m, lineColor: "#69db7c" } : m);

    const lines = buildConnectionPaths(coloured, boxes);

    assert.ok(!lines.some(line => line.type === "parent" && !line.color));
    const lanes = lines.filter(line => line.color).map(line => line.d.split(" ")[5]);
    assert.equal(new Set(lanes).size, 2, "each coloured child is on its own lane");
});

// ---- Curved style ----------------------------------------------------------

test("curved: each child gets its own curve with an arrow from the marriage line", () => {
    const { tree, boxes, kid1 } = family();
    const lines = buildConnectionPaths(tree.members, boxes, "curved");
    const parentLines = lines.filter(line => line.type === "parent");

    assert.equal(parentLines.length, 2, "one curve per child, no bus");
    assert.ok(parentLines.every(line => line.arrow));
    assert.ok(!lines.some(line => line.id.endsWith("-bus")));

    const toKid1 = parentLines.find(line => line.id.endsWith(kid1.id));
    // Straight down from the middle of the marriage line until clear of the
    // parents' cards, then a curve to the top centre of the child's card.
    assert.equal(toKid1?.d, "M 210 40 L 210 190 C 210 225, 90 225, 90 260");
});

test("curved: marriage on the same row stays a straight line", () => {
    const { tree, boxes } = family();
    const spouse = buildConnectionPaths(tree.members, boxes, "curved").find(line => line.type === "spouse");

    assert.equal(spouse?.d, "M 180 40 L 240 40");
    assert.ok(!spouse?.arrow);
});

test("curved: siblings without parents get an arch, not a bracket", () => {
    const a = person("A");
    const b = person("B");
    const tree = connectSiblings({ members: [a, b] }, a.id, b.id);

    const [line] = buildConnectionPaths(tree.members, { [a.id]: box(0, 1), [b.id]: box(2, 1) }, "curved");

    assert.ok(line.d.includes(" C "), line.d);
    assert.ok(!line.arrow);
});

test("curved: a coloured child's curve keeps its colour", () => {
    const { tree, boxes, kid2 } = family();
    const members = tree.members.map(member => member.id === kid2.id ? { ...member, lineColor: "#ff6b6b" } : member);
    const lines = buildConnectionPaths(members, boxes, "curved");

    const coloured = lines.filter(line => line.color);
    assert.equal(coloured.length, 1);
    assert.ok(coloured[0].id.endsWith(kid2.id));
});

test("sibling lines: only for siblings the parents can't connect, unless set to always", () => {
    const mum = person("Mum");
    const dad = person("Dad");
    const kids = ["A", "B", "C"].map(person);
    const loner = person("Loner");
    let tree: FamilyTreeData = { members: [mum, dad, ...kids, loner], folders: [] };
    tree = connectSpouses(tree, mum.id, dad.id);
    kids.forEach((kid) => {
        tree = connectParentChild(tree, mum.id, kid.id);
        tree = connectParentChild(tree, dad.id, kid.id);
    });
    // Loner is A's sibling by hand, with no parents in the tree.
    tree = connectSiblings(tree, kids[0].id, loner.id);
    const [m, d, a, b, c, l] = tree.members;
    const boxes = { [m.id]: box(1, 0), [d.id]: box(2, 0), [a.id]: box(0, 1), [b.id]: box(1, 1), [c.id]: box(2, 1), [l.id]: box(3, 1) };
    const siblingLines = (mode?: "unlinked" | "always") => buildConnectionPaths(tree.members, boxes, "classic", mode).filter((p) => p.type === "sibling");

    // Default: only A and Loner, who share no parent in the tree.
    assert.equal(siblingLines().length, 1);
    assert.equal(siblingLines("unlinked").length, 1);
    // Always: one group (A, B, C and Loner), joined neighbour to neighbour left to right.
    const always = siblingLines("always");
    assert.equal(always.length, 3);
    assert.deepEqual(always.map((p) => p.id), [`${a.id}-sib-${b.id}`, `${b.id}-sib-${c.id}`, `${c.id}-sib-${l.id}`]);
});

test("always-on sibling lines leave only children and people without brothers or sisters alone", () => {
    const only = person("Only");
    const parent = person("Parent");
    let tree: FamilyTreeData = { members: [parent, only], folders: [] };
    tree = connectParentChild(tree, parent.id, only.id);
    const [p, o] = tree.members;
    const lines = buildConnectionPaths(tree.members, { [p.id]: box(0, 0), [o.id]: box(0, 1) }, "curved", "always");
    assert.equal(lines.filter((l) => l.type === "sibling").length, 0);
});

test("cousin lines: by default only hand-added cousins the tree can't work out; always gives one line per pair of cousin families", () => {
    // Grandparents with two children; each child has two kids. The two sets of kids are cousins
    // through the shared grandparents (no aunts or uncles linked by hand).
    const gran = person("Gran");
    const grandpa = person("Grandpa");
    const ann = person("Ann");
    const bob = person("Bob");
    const kidsA = ["A1", "A2"].map(person);
    const kidsB = ["B1", "B2"].map(person);
    let tree: FamilyTreeData = { members: [gran, grandpa, ann, bob, ...kidsA, ...kidsB], folders: [] };
    tree = connectSpouses(tree, gran.id, grandpa.id);
    [ann, bob].forEach((child) => {
        tree = connectParentChild(tree, gran.id, child.id);
        tree = connectParentChild(tree, grandpa.id, child.id);
    });
    kidsA.forEach((kid) => (tree = connectParentChild(tree, ann.id, kid.id)));
    kidsB.forEach((kid) => (tree = connectParentChild(tree, bob.id, kid.id)));
    const ids = tree.members.map((m) => m.id);
    const boxes: Record<string, CardBox> = {
        [ids[0]]: box(1, 0), [ids[1]]: box(2, 0), [ids[2]]: box(0, 1), [ids[3]]: box(3, 1),
        [ids[4]]: box(0, 2), [ids[5]]: box(1, 2), [ids[6]]: box(2, 2), [ids[7]]: box(3, 2),
    };
    const cousins = (mode?: "unlinked" | "always") => buildConnectionPaths(tree.members, boxes, "classic", "unlinked", mode).filter((p) => p.type === "cousin");

    assert.equal(cousins().length, 0);
    const always = cousins("always");
    // A1/A2 and B1/B2 are one pair of families: one arch, between the nearest cards (A2 and B1).
    assert.equal(always.length, 1);
    assert.equal(always[0].id, `${ids[5]}-cousin-${ids[6]}`);
});

test("always-on cousin lines include cousins added by hand, and never join siblings", () => {
    const a = person("A");
    const b = person("B");
    const c = person("C");
    let tree: FamilyTreeData = { members: [a, b, c], folders: [] };
    tree = connectSiblings(tree, a.id, b.id);
    tree = connectCousins(tree, a.id, c.id);
    tree = connectCousins(tree, b.id, c.id);
    const [x, y, z] = tree.members;
    const lines = buildConnectionPaths(tree.members, { [x.id]: box(0, 0), [y.id]: box(1, 0), [z.id]: box(3, 0) }, "curved", "unlinked", "always");
    // A and B are one family, C another: one cousin arch, from B (nearest) to C.
    assert.deepEqual(lines.filter((l) => l.type === "cousin").map((l) => l.id), [`${y.id}-cousin-${z.id}`]);
});

test("step lines: a step-parent to each step-child, and step-siblings, unless hidden", () => {
    const mum = person("Mum");
    const kid = person("Kid");
    const stepdad = person("Stepdad");
    const stepkid = person("Stepkid");
    let tree: FamilyTreeData = { members: [mum, kid, stepdad, stepkid], folders: [] };
    tree = connectSpouses(tree, mum.id, stepdad.id);
    tree = connectParentChild(tree, mum.id, kid.id);
    tree = connectParentChild(tree, stepdad.id, stepkid.id);
    const [m, k, s, sk] = tree.members;
    const boxes = { [m.id]: box(0, 0), [s.id]: box(1, 0), [k.id]: box(0, 1), [sk.id]: box(1, 1) };
    const step = (mode?: "show" | "hide") => buildConnectionPaths(tree.members, boxes, "classic", "unlinked", "unlinked", mode).filter((p) => p.type.startsWith("step"));

    const shown = step();
    // Stepdad to Kid, Mum to Stepkid, and Kid with Stepkid.
    assert.deepEqual(shown.map((p) => p.type).sort(), ["step-parent", "step-parent", "step-sibling"]);
    assert.ok(shown.every((p) => isOrthogonal(p.d)));
    assert.equal(step("hide").length, 0);
});
