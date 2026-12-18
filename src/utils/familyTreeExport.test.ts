import { test } from "node:test";
import assert from "node:assert/strict";

import { buildTreeSvg, exportMemberIds, fitText, pictureFileName } from "./familyTreeExport";
import { createSampleTree, fillMissingPositions, getFamilyBranches } from "./FamilyTreeUtils";

const tree = createSampleTree();
const positions = tree.positions ?? fillMissingPositions(tree.members, {});

test("the whole tree includes everyone", () => {
    assert.equal(exportMemberIds(tree, { kind: "all" }).size, tree.members.length);
});

test("a family branch, a group and the selection give just those people", () => {
    const branch = getFamilyBranches(tree.members)[0];
    assert.deepEqual([...exportMemberIds(tree, { kind: "branch", id: branch.id })].sort(), [...branch.memberIds].sort());
    const ids = tree.members.slice(0, 2).map((m) => m.id);
    const withGroup = { ...tree, folders: [{ id: "g", name: "G", memberIds: [...ids, "gone"] }] };
    assert.deepEqual([...exportMemberIds(withGroup, { kind: "group", id: "g" })].sort(), [...ids].sort());
    assert.deepEqual([...exportMemberIds(tree, { kind: "selected", ids: [ids[0], "gone"] })], [ids[0]]);
    assert.equal(exportMemberIds(tree, { kind: "branch", id: "nope" }).size, 0);
});

test("descendants bring their spouses but not their parents", () => {
    const parent = tree.members.find((m) => m.children.length > 0 && m.parents.length > 0) ?? tree.members.find((m) => m.children.length > 0)!;
    const ids = exportMemberIds(tree, { kind: "descendants", id: parent.id });
    assert.ok(ids.has(parent.id));
    parent.children.forEach((c) => assert.ok(ids.has(c)));
    parent.spouses.forEach((s) => assert.ok(ids.has(s)));
    parent.parents.forEach((p) => assert.ok(!ids.has(p)));
});

test("the picture has a card per person, lines only between them, and a title", () => {
    const all = buildTreeSvg(tree.members, positions, exportMemberIds(tree, { kind: "all" }), "classic", "Our family");
    assert.equal(all.count, tree.members.length);
    assert.equal((all.svg.match(/<clipPath /g) ?? []).length, tree.members.length);
    assert.match(all.svg, /Our family/);
    assert.match(all.svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
    const one = buildTreeSvg(tree.members, positions, new Set([tree.members[0].id]), "classic");
    assert.equal(one.count, 1);
    // Lines are the paths with a round cap (the arrowhead in <defs> is not one).
    assert.equal((one.svg.match(/stroke-linecap="round"/g) ?? []).length, 0);
    assert.ok((all.svg.match(/stroke-linecap="round"/g) ?? []).length > 0);
    // Cropped to the one card plus a margin.
    assert.equal(one.width, 180 + 96);
});

test("names are escaped and cut to fit, and files are named after the title", () => {
    const odd = { ...tree.members[0], firstName: "Ann <&>", lastName: "\"Q\"" };
    const svg = buildTreeSvg([odd], { [odd.id]: { x: 0, y: 0 } }, new Set([odd.id]), "curved").svg;
    assert.ok(svg.includes("Ann &lt;&amp;&gt; &quot;Q&quot;"));
    assert.equal(fitText("Bartholomew Montgomery-Smythe the Third", 24).length, 24);
    assert.equal(fitText("Short", 24), "Short");
    assert.equal(pictureFileName(" The Smith family! ", "png", new Date("2026-12-18T10:00:00Z")), "family-tree-the-smith-family-2026-12-18.png");
    assert.equal(pictureFileName("", "png", new Date("2026-12-18T10:00:00Z")), "family-tree-2026-12-18.png");
});
