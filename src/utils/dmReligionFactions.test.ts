import { test } from "node:test";
import assert from "node:assert/strict";

import { createWorld, normalizeWorlds } from "./dmWorld";
import { removeFaction } from "./dmFactions";
import { createReligion, religionsOfFaction } from "./dmReligions";

test("several factions can follow one religion", () => {
    const faith = createReligion({ name: "The Drowned Mother", factionIds: ["f1", "f2"] });
    const world = createWorld({ factions: [{ id: "f1" }, { id: "f2" }, { id: "f3" }] as never, religions: [faith] });
    const loaded = normalizeWorlds({ worlds: [world] }).worlds[0];
    assert.deepEqual(religionsOfFaction(loaded, "f1").map((r) => r.name), ["The Drowned Mother"]);
    assert.deepEqual(religionsOfFaction(loaded, "f2").map((r) => r.name), ["The Drowned Mother"]);
    assert.deepEqual(religionsOfFaction(loaded, "f3"), []);
});

test("deleting a faction takes it off its religions, and the others stay", () => {
    const world = normalizeWorlds({ worlds: [createWorld({ factions: [{ id: "f1" }, { id: "f2" }] as never, religions: [createReligion({ factionIds: ["f1", "f2"] })] })] }).worlds[0];
    assert.deepEqual(removeFaction(world, "f1").religions[0].factionIds, ["f2"]);
});

test("old saves with one faction per religion still load, and missing factions are dropped", () => {
    const saved = { worlds: [{ id: "w", factions: [{ id: "f1" }], religions: [{ id: "r1", factionId: "f1" }, { id: "r2", factionId: "gone" }, { id: "r3", factionIds: ["f1", "f1", "gone"] }] }] };
    const [r1, r2, r3] = normalizeWorlds(saved).worlds[0].religions;
    assert.deepEqual(r1.factionIds, ["f1"]);
    assert.deepEqual(r2.factionIds, []);
    assert.deepEqual(r3.factionIds, ["f1"]);
});
