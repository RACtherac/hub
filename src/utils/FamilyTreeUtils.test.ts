/// <reference types="node" />

import { test } from "node:test";
import assert from "node:assert/strict";

import {
    addRelative,
    alignToNeighbours,
    connectExSpouses,

    connectParentChild,

    clearRelationsBetween,
    createJob,
    jobSpan,
    normalizeTree,
    pinnedJobTitles,
    connectRelation,
    formatLifespan,
    getFamilyBranches,
    hasImpossibleDates,
    nearestFreeCell,
    relationBetween,
    searchPeople,
    connectSiblings,
    connectSpouses,
    createFolder,
    createPerson,
    createAutoLayoutPositions,
    deletePerson,
    fillMissingPositions,
    getBranchMembers,
    getDerivedCousinIds,
    getFolderMembers,
    getStatistics,

    getStepFamily,
    importJSON,
    saveFolder,
} from "./FamilyTreeUtils";
import type { FamilyTreeData } from "../types/FamilyTreeTypes";

function person(firstName: string) {
    const member = createPerson();
    member.firstName = firstName;
    return member;
}

// Grandparents G1+G2 with children A and B (siblings); A has child A1, B has child B1.
function cousinTree() {
    const g1 = person("G1");
    const g2 = person("G2");
    const a = person("A");
    const b = person("B");
    const a1 = person("A1");
    const b1 = person("B1");

    let tree: FamilyTreeData = { members: [g1, g2, a, b, a1, b1], folders: [] };
    tree = connectSpouses(tree, g1.id, g2.id);
    tree = connectParentChild(tree, g1.id, a.id);
    tree = connectParentChild(tree, g1.id, b.id);
    tree = connectSiblings(tree, a.id, b.id);
    tree = connectParentChild(tree, a.id, a1.id);
    tree = connectParentChild(tree, b.id, b1.id);

    return { tree, g1, g2, a, b, a1, b1 };
}

test("auto layout places descendants below their parents", () => {
    const rootA = createPerson();
    rootA.firstName = "Ada";
    rootA.lastName = "Lovelace";

    const rootB = createPerson();
    rootB.firstName = "Charles";
    rootB.lastName = "Babbage";

    const child = createPerson();
    child.firstName = "Emily";
    child.lastName = "Lovelace";

    let tree = {
        members: [rootA, rootB, child],
    };

    tree = connectSpouses(tree, rootA.id, rootB.id);
    tree = connectParentChild(tree, rootA.id, child.id);
    tree = connectParentChild(tree, rootB.id, child.id);

    const positions = createAutoLayoutPositions(tree.members);

    assert.equal(positions[rootA.id].y, 0);
    assert.equal(positions[rootB.id].y, 0);
    assert.ok(positions[child.id].y > positions[rootA.id].y);
    assert.ok(positions[child.id].y > positions[rootB.id].y);
    assert.ok(positions[rootA.id].x < positions[rootB.id].x || positions[rootA.id].x > positions[rootB.id].x);
});

test("getBranchMembers keeps the connected branch for a selected root", () => {
    const rootA = createPerson();
    rootA.firstName = "Ada";
    rootA.lastName = "Lovelace";

    const rootB = createPerson();
    rootB.firstName = "Charles";
    rootB.lastName = "Babbage";

    const child = createPerson();
    child.firstName = "Emily";
    child.lastName = "Lovelace";

    const outsider = createPerson();
    outsider.firstName = "Other";
    outsider.lastName = "Person";

    let tree = {
        members: [rootA, rootB, child, outsider],
    };

    tree = connectSpouses(tree, rootA.id, rootB.id);
    tree = connectParentChild(tree, rootA.id, child.id);
    tree = connectParentChild(tree, rootB.id, child.id);

    const branch = getBranchMembers(tree.members, rootA.id);
    const ids = branch.map(member => member.id);

    assert.ok(ids.includes(rootA.id));
    assert.ok(ids.includes(rootB.id));
    assert.ok(ids.includes(child.id));
    assert.ok(!ids.includes(outsider.id));
});

test("saveFolder keeps a custom folder's selected members", () => {
    const rootA = createPerson();
    rootA.firstName = "Ada";
    rootA.lastName = "Lovelace";

    const rootB = createPerson();
    rootB.firstName = "Charles";
    rootB.lastName = "Babbage";

    const tree = {
        members: [rootA, rootB],
        folders: [],
    };

    const folder = createFolder("Smith side", [rootA.id, rootB.id]);
    const updatedTree = saveFolder(tree, folder);
    const folderMembers = getFolderMembers(updatedTree, folder.id);

    assert.equal(updatedTree.folders?.length, 1);
    assert.equal(folderMembers.length, 2);
    assert.ok(folderMembers.some(member => member.id === rootA.id));
    assert.ok(folderMembers.some(member => member.id === rootB.id));
});

test("auto layout puts spouses next to each other on the same row", () => {
    const { tree, g1, g2 } = cousinTree();
    const positions = createAutoLayoutPositions(tree.members);

    assert.equal(positions[g1.id].y, positions[g2.id].y);
    assert.equal(Math.abs(positions[g1.id].x - positions[g2.id].x), 1);
});

test("auto layout never puts two people in the same cell", () => {
    const { tree } = cousinTree();
    const cells = Object.values(createAutoLayoutPositions(tree.members)).map(p => `${p.x},${p.y}`);

    assert.equal(new Set(cells).size, cells.length);
});

test("cousins are derived, not stored as siblings", () => {
    const { tree, a1, b1 } = cousinTree();
    const storedA1 = tree.members.find(m => m.id === a1.id)!;

    assert.ok(!storedA1.siblings.includes(b1.id));
    assert.deepEqual(getDerivedCousinIds(tree.members, storedA1), [b1.id]);
});

test("deletePerson removes every reference to the deleted person", () => {
    const { tree, a, g1, a1 } = cousinTree();
    const folder = createFolder("Branch A", [a.id, a1.id]);
    const withFolder = { ...saveFolder(tree, folder), positions: { [a.id]: { x: 0, y: 1 } } };

    const updated = deletePerson(withFolder, a.id);

    assert.ok(!updated.members.some(m => m.id === a.id));
    for (const member of updated.members) {
        for (const key of ["parents", "children", "spouses", "exSpouses", "siblings", "cousins", "familyFriends"] as const) {
            assert.ok(!member[key].includes(a.id), `${member.firstName}.${key} still has A`);
        }
    }
    assert.deepEqual(updated.folders?.[0].memberIds, [a1.id]);
    assert.equal(updated.positions?.[a.id], undefined);
    assert.ok(updated.members.find(m => m.id === g1.id)!.children.length === 1);
});

test("importJSON fills missing fields, drops dangling links and makes links two-way", () => {
    const json = JSON.stringify({
        members: [
            { id: "p", firstName: "Parent", lastName: "X", children: ["c", "ghost"] },
            { id: "c", firstName: "Child", lastName: "X", parents: [] },
        ],
        positions: { p: { x: 2, y: 0 }, ghost: { x: 9, y: 9 }, c: { x: "bad" } },
    });

    const tree = importJSON(json);
    const parent = tree.members.find(m => m.id === "p")!;
    const child = tree.members.find(m => m.id === "c")!;

    assert.deepEqual(parent.children, ["c"]);
    assert.deepEqual(child.parents, ["p"]);
    assert.deepEqual(child.cousins, []);
    assert.deepEqual(tree.folders, []);
    assert.deepEqual(tree.positions, { p: { x: 2, y: 0 } });
});

test("importJSON rejects files that aren't family trees", () => {
    assert.throws(() => importJSON("{}"));
    assert.throws(() => importJSON("[1, 2, 3]"));
});

test("importJSON moves cousins saved as siblings by older versions out of siblings", () => {
    const { tree, a1, b1 } = cousinTree();
    const legacy = {
        members: tree.members.map(m =>
            m.id === a1.id ? { ...m, siblings: [b1.id] } :
            m.id === b1.id ? { ...m, siblings: [a1.id] } : m
        ),
    };

    const imported = importJSON(JSON.stringify(legacy));

    assert.deepEqual(imported.members.find(m => m.id === a1.id)!.siblings, []);
    assert.deepEqual(imported.members.find(m => m.id === b1.id)!.siblings, []);
});

test("fillMissingPositions keeps existing positions and places new people in free cells", () => {
    const { tree, g1, a1 } = cousinTree();
    const existing = createAutoLayoutPositions(tree.members);
    existing[g1.id] = { x: 7, y: 5 };
    delete existing[a1.id];

    const positions = fillMissingPositions(tree.members, existing);

    assert.deepEqual(positions[g1.id], { x: 7, y: 5 });
    assert.ok(positions[a1.id]);
    const cells = Object.values(positions).map(p => `${p.x},${p.y}`);
    assert.equal(new Set(cells).size, cells.length);
});

test("getStatistics counts generations", () => {
    const { tree } = cousinTree();
    assert.equal(getStatistics(tree.members).generations, 3);
});

test("importJSON keeps valid line colours and drops anything else", () => {
    const tree = importJSON(JSON.stringify({
        members: [
            { id: "a", firstName: "A", lineColor: "#FF6B6B" },
            { id: "b", firstName: "B", lineColor: "red; background: url(x)" },
        ],
    }));

    assert.equal(tree.members[0].lineColor, "#FF6B6B");
    assert.equal(tree.members[1].lineColor, undefined);
});

test("connectRelation keeps one link per pair, replacing the old one", () => {
    const { tree, a, b } = cousinTree();
    const asCousins = connectRelation(tree, a.id, b.id, "cousin").tree;
    const a2 = asCousins.members.find(m => m.id === a.id)!;
    const b2 = asCousins.members.find(m => m.id === b.id)!;

    assert.equal(relationBetween(a2, b.id), "cousin");
    assert.equal(relationBetween(b2, a.id), "cousin");
    assert.ok(!a2.siblings.includes(b.id));
    assert.ok(!b2.siblings.includes(a.id));
});

test("family-friend links are two-way and replace the previous relationship", () => {
    const a = person("A");
    const b = person("B");
    let tree: FamilyTreeData = { members: [a, b] };
    tree = connectRelation(tree, a.id, b.id, "family-friend").tree;

    assert.deepEqual(tree.members.find(m => m.id === a.id)!.familyFriends, [b.id]);
    assert.deepEqual(tree.members.find(m => m.id === b.id)!.familyFriends, [a.id]);
    assert.equal(relationBetween(tree.members.find(m => m.id === a.id)!, b.id), "family-friend");

    tree = connectRelation(tree, a.id, b.id, "sibling").tree;
    assert.deepEqual(tree.members.find(m => m.id === a.id)!.familyFriends, []);
    assert.deepEqual(tree.members.find(m => m.id === b.id)!.familyFriends, []);
});

test("connectRelation refuses to make someone their own ancestor", () => {
    const { tree, g1, a1 } = cousinTree();
    const result = connectRelation(tree, g1.id, a1.id, "parent");

    assert.ok(result.error);
    assert.equal(result.tree, tree);
    assert.ok(!result.tree.members.find(m => m.id === g1.id)!.parents.includes(a1.id));
});

test("connectRelation turns a spouse into a child cleanly", () => {
    const { tree, g1, g2 } = cousinTree();
    const next = connectRelation(tree, g1.id, g2.id, "child").tree;
    const parent = next.members.find(m => m.id === g1.id)!;

    assert.equal(relationBetween(parent, g2.id), "child");
    assert.ok(!parent.spouses.includes(g2.id));
});

test("addRelative does not assume a spouse is the new child's parent", () => {
    const { tree, g1, g2 } = cousinTree();
    const { tree: next, person } = addRelative(tree, g1.id, "child");

    assert.deepEqual(person.parents, [g1.id]);
    assert.ok(!person.parents.includes(g2.id));
    assert.equal(person.lastName, g1.lastName);
    assert.equal(next.members.length, tree.members.length + 1);
});

test("addRelative gives a new sibling the same parents", () => {
    const { tree, a, g1 } = cousinTree();
    const { person } = addRelative(tree, a.id, "sibling");

    assert.ok(person.parents.includes(g1.id));
    assert.ok(person.siblings.includes(a.id));
});

test("getFamilyBranches lists one entry per founding couple, not per in-law", () => {
    const { tree, g1, g2, a1 } = cousinTree();
    // A1 marries someone from outside the family.
    const inLaw = person("Inlaw");
    let next: FamilyTreeData = { ...tree, members: [...tree.members, inLaw] };
    next = connectSpouses(next, a1.id, inLaw.id);

    const branches = getFamilyBranches(next.members);

    assert.equal(branches.length, 1);
    assert.ok(branches[0].memberIds.includes(g1.id));
    assert.ok(branches[0].memberIds.includes(g2.id));
    assert.ok(branches[0].memberIds.includes(inLaw.id));
    assert.equal(branches[0].memberIds.length, 7);
});

test("formatLifespan and hasImpossibleDates read ISO dates", () => {
    const p = person("P");
    assert.equal(formatLifespan(p), "");
    p.birthDate = "1950-04-02";
    assert.equal(formatLifespan(p), "b. 1950");
    p.deathDate = "2020-01-01";
    assert.equal(formatLifespan(p), "1950 – 2020");
    assert.equal(hasImpossibleDates(p), false);
    p.deathDate = "1940-01-01";
    assert.equal(hasImpossibleDates(p), true);
});

test("nearestFreeCell never drops a card onto another one", () => {
    const positions = { a: { x: 0, y: 0 }, b: { x: 1, y: 0 }, c: { x: 2, y: 0 } };

    assert.deepEqual(nearestFreeCell(positions, { x: 5, y: 3 }, "c"), { x: 5, y: 3 });
    assert.deepEqual(nearestFreeCell(positions, { x: 2, y: 0 }, "c"), { x: 2, y: 0 });
    assert.deepEqual(nearestFreeCell(positions, { x: 1, y: 0 }, "c"), { x: 2, y: 0 });
    assert.deepEqual(nearestFreeCell(positions, { x: -3, y: -1 }, "c"), { x: 0, y: 1 });
});

test("searchPeople ignores surrounding spaces and matches any job", () => {
    const { tree } = cousinTree();
    tree.members[0].jobs = [createJob({ title: "Farmhand" }), createJob({ title: "Blacksmith" })];

    assert.equal(searchPeople(tree.members, "  g1 ").length, 1);
    assert.equal(searchPeople(tree.members, "smith").length, 1);
    assert.equal(searchPeople(tree.members, "   ").length, tree.members.length);
});

test("freely placed cards still block the cell they mostly cover", () => {
    const positions = { a: { x: 0.9, y: 0.1 } };
    assert.notDeepEqual(nearestFreeCell(positions, { x: 1, y: 0 }, "b"), { x: 1, y: 0 });

    const a = person("A");
    const b = person("B");
    const placed = fillMissingPositions([a, b], { [a.id]: { x: 0.2, y: -0.1 } });
    assert.notDeepEqual(placed[b.id], { x: 0, y: 0 });
});

test("alignToNeighbours lines a dragged card up with the nearest row and column", () => {
    const others = [{ x: 0, y: 0 }, { x: 240, y: 260 }, { x: 500, y: 5 }];

    assert.deepEqual(alignToNeighbours({ x: 245, y: 8 }, others, 10), { x: 240, y: 5, guideX: 240, guideY: 5 });
    assert.deepEqual(alignToNeighbours({ x: 100, y: 100 }, others, 10), { x: 100, y: 100, guideX: undefined, guideY: undefined });
});

test("a family includes siblings linked by hand who have no parents in the tree", () => {
    const { tree, g1 } = cousinTree();
    // G1 (a founder) has a brother and a sister added by hand, with no parents in the tree.
    const brother = person("Brother");
    const sister = person("Sister");
    const sistersHusband = person("Husband");
    let next: FamilyTreeData = { ...tree, members: [...tree.members, brother, sister, sistersHusband] };
    next = connectSiblings(next, g1.id, brother.id);
    next = connectSiblings(next, g1.id, sister.id);
    next = connectSpouses(next, sister.id, sistersHusband.id);

    const [branch] = getFamilyBranches(next.members);
    assert.ok(branch.memberIds.includes(brother.id));
    assert.ok(branch.memberIds.includes(sister.id));
    assert.ok(branch.memberIds.includes(sistersHusband.id));
});

test("a hand-linked sibling with parents in the tree stays in their parents' family", () => {
    const { tree, a1 } = cousinTree();
    // An outsider family: a couple with a son, who is linked as A1's sibling by hand.
    const mum = person("Mum");
    const dad = person("Dad");
    const son = person("Son");
    let next: FamilyTreeData = { ...tree, members: [...tree.members, mum, dad, son] };
    next = connectSpouses(next, mum.id, dad.id);
    next = connectParentChild(next, mum.id, son.id);
    next = connectParentChild(next, dad.id, son.id);
    next = connectSiblings(next, a1.id, son.id);

    const branches = getFamilyBranches(next.members);
    const own = branches.find((b) => b.memberIds.includes(a1.id))!;
    const theirs = branches.find((b) => b.memberIds.includes(mum.id))!;
    assert.ok(!own.memberIds.includes(son.id));
    assert.ok(theirs.memberIds.includes(son.id));
});

test("a job's span counts the years, to their death or this year when there's no end", () => {
    const p = person("P");
    assert.equal(jobSpan(createJob({ from: "1950", to: "1972" }), p, 2026), "1950 – 1972 · 22 years");
    assert.equal(jobSpan(createJob({ from: "1950", to: "1951" }), p, 2026), "1950 – 1951 · 1 year");
    assert.equal(jobSpan(createJob({ from: "1950", to: "1950" }), p, 2026), "1950 – 1950 · under a year");
    assert.equal(jobSpan(createJob({ from: "2010" }), p, 2026), "since 2010 · 16 years");
    assert.equal(jobSpan(createJob({ to: "1972" }), p, 2026), "until 1972");
    assert.equal(jobSpan(createJob({}), p, 2026), "");
    p.deathDate = "1990-05-01";
    assert.equal(jobSpan(createJob({ from: "1960" }), p, 2026), "from 1960 · 30 years");
    // Typed the wrong way round: no negative years.
    assert.equal(jobSpan(createJob({ from: "1980", to: "1970" }), p, 2026), "1980 – 1970");
});

test("only pinned jobs with a title show on the card, oldest first", () => {
    const p = person("P");
    p.jobs = [
        createJob({ title: "Teacher", from: "1990", pinned: true }),
        createJob({ title: "Farmhand", from: "1970", pinned: true }),
        createJob({ title: "Sailor", from: "1980" }),
        createJob({ title: "  ", pinned: true }),
    ];
    assert.deepEqual(pinnedJobTitles(p), ["Farmhand", "Teacher"]);
});

test("old saves: the single occupation becomes a pinned job, and the new fields load safely", () => {
    const tree = normalizeTree({
        members: [
            { id: "a", firstName: "A", occupation: "Miller", birthPlace: "Ystad", causeOfDeath: 5 },
            { id: "b", firstName: "B", occupation: "Miller", jobs: [{ title: "Baker", from: 1901, pinned: true }, "junk"] },
        ],
    });
    const [a, b] = tree.members;
    assert.deepEqual(a.jobs!.map((j) => [j.title, j.pinned]), [["Miller", true]]);
    assert.equal(a.occupation, undefined);
    assert.equal(a.birthPlace, "Ystad");
    assert.equal(a.causeOfDeath, "");
    assert.equal(a.burialPlace, "");
    // Someone who already has jobs keeps them; the old field isn't added again.
    assert.deepEqual(b.jobs!.map((j) => [j.title, j.from, j.pinned]), [["Baker", "1901", true]]);
});

test("step family is worked out from marriages: step-parents, step-children and step-siblings", () => {
    // Mum and Dad had Kid. Mum is now married to Stepdad, who has Stepkid from before.
    // Mum and Stepdad also had Half, who shares Mum with Kid.
    const mum = person("Mum");
    const dad = person("Dad");
    const kid = person("Kid");
    const stepdad = person("Stepdad");
    const stepkid = person("Stepkid");
    const half = person("Half");
    let tree: FamilyTreeData = { members: [mum, dad, kid, stepdad, stepkid, half], folders: [] };
    tree = connectExSpouses(tree, mum.id, dad.id);
    tree = connectSpouses(tree, mum.id, stepdad.id);
    tree = connectParentChild(tree, mum.id, kid.id);
    tree = connectParentChild(tree, dad.id, kid.id);
    tree = connectParentChild(tree, stepdad.id, stepkid.id);
    tree = connectParentChild(tree, mum.id, half.id);
    tree = connectParentChild(tree, stepdad.id, half.id);
    const get = (m: { id: string }) => tree.members.find((x) => x.id === m.id)!;

    const kidSteps = getStepFamily(tree.members, get(kid));
    assert.deepEqual(kidSteps.stepParents, [stepdad.id]);
    // Half shares Mum, so is a half-sibling, not a step-sibling.
    assert.deepEqual(kidSteps.stepSiblings, [stepkid.id]);

    const stepdadSteps = getStepFamily(tree.members, get(stepdad));
    assert.deepEqual(stepdadSteps.stepChildren, [kid.id]);
    assert.deepEqual(getStepFamily(tree.members, get(mum)).stepChildren, [stepkid.id]);
    // Dad is an ex, not married to anyone with children: no step family.
    assert.deepEqual(getStepFamily(tree.members, get(dad)), { stepParents: [], stepChildren: [], stepSiblings: [] });
    // Half's parents are both their own: nobody is a step-parent to them.
    assert.deepEqual(getStepFamily(tree.members, get(half)).stepParents, []);
});

test("step family can be linked by hand when it can't be worked out", () => {
    const a = person("A");
    const b = person("B");
    const stepmum = person("Stepmum");
    let tree: FamilyTreeData = { members: [a, b, stepmum], folders: [] };
    tree = connectRelation(tree, a.id, b.id, "step-sibling").tree;
    tree = connectRelation(tree, a.id, stepmum.id, "step-parent").tree;
    const get = (id: string) => tree.members.find((m) => m.id === id)!;

    // Two-way links, and the right type from both sides.
    assert.equal(relationBetween(get(a.id), b.id), "step-sibling");
    assert.equal(relationBetween(get(b.id), a.id), "step-sibling");
    assert.equal(relationBetween(get(a.id), stepmum.id), "step-parent");
    assert.equal(relationBetween(get(stepmum.id), a.id), "step-child");
    assert.deepEqual(getStepFamily(tree.members, get(a.id)), { stepParents: [stepmum.id], stepChildren: [], stepSiblings: [b.id] });
    assert.deepEqual(getStepFamily(tree.members, get(stepmum.id)).stepChildren, [a.id]);

    // A hand-linked step-parent's own children become step-siblings too.
    const stepmumsKid = person("Kid");
    tree = { ...tree, members: [...tree.members, stepmumsKid] };
    tree = connectParentChild(tree, stepmum.id, stepmumsKid.id);
    assert.ok(getStepFamily(tree.members, get(a.id)).stepSiblings.includes(stepmumsKid.id));

    // Re-linking replaces the old link; removing and deleting clean up both sides.
    tree = connectRelation(tree, a.id, b.id, "sibling").tree;
    assert.equal(relationBetween(get(a.id), b.id), "sibling");
    assert.deepEqual(get(b.id).stepSiblings, []);
    tree = clearRelationsBetween(tree, a.id, stepmum.id);
    assert.deepEqual(get(stepmum.id).stepChildren, []);
    tree = connectRelation(tree, a.id, stepmum.id, "step-parent").tree;
    tree = deletePerson(tree, stepmum.id);
    assert.deepEqual(get(a.id).stepParents, []);
});

test("saved step links are made two-way on load, and older saves get empty lists", () => {
    const tree = normalizeTree({
        members: [
            { id: "a", firstName: "A", stepSiblings: ["b"], stepParents: ["m", "gone"] },
            { id: "b", firstName: "B" },
            { id: "m", firstName: "M" },
        ],
    });

    test("saved family-friend links are made two-way and older saves get empty lists", () => {
        const tree = normalizeTree({
            members: [
                { id: "a", firstName: "A", familyFriends: ["b"] },
                { id: "b", firstName: "B" },
            ],
        });

        assert.deepEqual(tree.members.find(m => m.id === "a")!.familyFriends, ["b"]);
        assert.deepEqual(tree.members.find(m => m.id === "b")!.familyFriends, ["a"]);
    });
    const [a, b, m] = tree.members;
    assert.deepEqual(a.stepParents, ["m"]);
    assert.deepEqual(b.stepSiblings, ["a"]);
    assert.deepEqual(m.stepChildren, ["a"]);
});
