/// <reference types="node" />

import { test } from "node:test";
import assert from "node:assert/strict";

import {
    addClock,
    addFaction,
    createClock,
    createFaction,
    finishedClocks,
    normalizeFactions,
    relationsTowards,
    removeFaction,
    removeRelation,
    setRelation,
    sortedFactions,
    tickClock,
    unrelatedFactions,
    updateClock,
    updateFaction,
    wrapName,
} from "./dmFactions";
import { changeWorld, createWorld, normalizeWorlds } from "./dmWorld";

function worldWith(...names: string[]) {
    let world = createWorld({ name: "Test" });
    for (const name of names) world = addFaction(world, createFaction({ name }));
    const [a, b, c] = world.factions;
    return { world, a, b, c };
}

test("old saved worlds without factions load with none", () => {
    const list = normalizeWorlds({ worlds: [{ id: "w", name: "Old" }] });
    assert.deepEqual(list.worlds[0].factions, []);
});

test("normalizeFactions cleans clocks, power and relations", () => {
    const factions = normalizeFactions([
        {
            id: "a",
            name: "Cult",
            power: 9,
            clocks: [{ id: "c", label: "Ritual", segments: 40, filled: 99 }, "junk"],
            relations: [
                { factionId: "b", stance: "war" },
                { factionId: "b", stance: "ally" },
                { factionId: "a", stance: "ally" },
                { factionId: "ghost", stance: "rival" },
                { factionId: "b2", stance: "nonsense" },
            ],
        },
        { id: "b", name: "Church" },
        { id: "b2" },
        { id: "a", name: "Duplicate" },
        { name: "No id" },
    ]);
    assert.deepEqual(factions.map((f) => f.name), ["Cult", "Church", ""]);
    const [cult] = factions;
    assert.equal(cult.power, 5);
    assert.deepEqual(cult.clocks.map((c) => [c.segments, c.filled]), [[12, 12]]);
    // Only the first relation to b counts, none to itself or to missing factions, and bad stances become neutral.
    assert.deepEqual(cult.relations, [
        { factionId: "b", stance: "war", note: "" },
        { factionId: "b2", stance: "neutral", note: "" },
    ]);
});

test("relations are one-way and can be changed and removed", () => {
    const { world, a, b, c } = worldWith("A", "B", "C");
    let next = updateFaction(world, a.id, setRelation(a, b.id, { stance: "rival", note: "Old feud" }));
    const fromA = next.factions[0];
    assert.deepEqual(fromA.relations, [{ factionId: b.id, stance: "rival", note: "Old feud" }]);
    // Changing the stance keeps the note.
    assert.deepEqual(setRelation(fromA, b.id, { stance: "war" }).relations, [{ factionId: b.id, stance: "war", note: "Old feud" }]);
    // A faction can't have feelings about itself.
    assert.equal(setRelation(fromA, a.id, { stance: "ally" }), fromA);
    assert.deepEqual(relationsTowards(next, b.id).map(({ from }) => from.name), ["A"]);
    assert.deepEqual(relationsTowards(next, a.id), []);
    assert.deepEqual(unrelatedFactions(next, fromA).map((f) => f.name), ["C"]);
    next = updateFaction(next, a.id, removeRelation(fromA, b.id));
    assert.deepEqual(next.factions[0].relations, []);
    assert.ok(c);
});

test("removing a faction removes how others see it", () => {
    const { world, a, b } = worldWith("A", "B");
    const linked = updateFaction(world, a.id, setRelation(a, b.id, { stance: "ally" }));
    const next = removeFaction(linked, b.id);
    assert.deepEqual(next.factions.map((f) => f.name), ["A"]);
    assert.deepEqual(next.factions[0].relations, []);
});

test("clocks tick within their segments and report when full", () => {
    const clock = createClock({ label: "Ritual", segments: 4 });
    let faction = addClock(createFaction({ name: "Cult" }), clock);
    faction = tickClock(faction, clock.id, 3);
    assert.equal(faction.clocks[0].filled, 3);
    faction = tickClock(faction, clock.id, 5);
    assert.equal(faction.clocks[0].filled, 4);
    faction = tickClock(faction, clock.id, -10);
    assert.equal(faction.clocks[0].filled, 0);
    // Shrinking a clock keeps filled within it.
    faction = updateClock(tickClock(faction, clock.id, 4), clock.id, { segments: 2 });
    assert.deepEqual([faction.clocks[0].segments, faction.clocks[0].filled], [2, 2]);
    const world = addFaction(createWorld(), faction);
    assert.deepEqual(finishedClocks(world).map(({ faction: f, clock: c }) => `${f.name}: ${c.label}`), ["Cult: Ritual"]);
});

test("factions sort by power, then name", () => {
    const sorted = sortedFactions([
        createFaction({ name: "Bandits", power: 1 }),
        createFaction({ name: "Empire", power: 5 }),
        createFaction({ name: "Abbey", power: 1 }),
    ]);
    assert.deepEqual(sorted.map((f) => f.name), ["Empire", "Abbey", "Bandits"]);
});

test("changeWorld applies a change to one world and bumps updatedAt", () => {
    const world = createWorld({ name: "W" }, 1);
    const other = createWorld({ name: "Other" }, 1);
    const list = changeWorld({ version: 1, worlds: [world, other] }, world.id, (w) => addFaction(w, createFaction({ name: "Guild" })), 50);
    assert.deepEqual(list.worlds.map((w) => [w.factions.length, w.updatedAt]), [[1, 50], [0, 1]]);
});

test("wrapName splits long faction names and caps the lines", () => {
    assert.deepEqual(wrapName("Iron Crown"), ["Iron Crown"]);
    assert.deepEqual(wrapName("The Watchers of the Silent Gate"), ["The Watchers of", "the Silent Gate"]);
    assert.deepEqual(wrapName("Supercalifragilisticexpialidocious"), ["Supercalifragilist", "icexpialidocious"]);
    const capped = wrapName("one two three four five six seven eight nine ten eleven twelve", 10, 2);
    assert.equal(capped.length, 2);
    assert.ok(capped[1].endsWith("…"));
    assert.ok(capped.every((line) => line.length <= 10));
});

test("faction crests and web positions load safely", () => {
    const [kept, cleaned] = normalizeFactions([
        { id: "a", name: "A", symbolImage: "data:image/png;base64,AAAA", crest: { shape: "kite", charge: "tower", chargeCount: 3 }, webPos: { x: 120, y: 300 } },
        { id: "b", name: "B", symbolImage: "https://example.com/crest.png", crest: "lion", webPos: { x: "1", y: 2 } },
    ]);
    assert.equal(kept.crest?.shape, "kite");
    assert.equal(kept.crest?.charge, "tower");
    assert.equal(kept.crest?.chargeCount, 3);
    assert.equal(kept.crest?.division, "plain");
    assert.equal(cleaned.crest, null);
    assert.equal(kept.symbolImage, "data:image/png;base64,AAAA");
    assert.deepEqual(kept.webPos, { x: 120, y: 300 });
    assert.equal(cleaned.symbolImage, "");
    assert.equal(cleaned.webPos, null);
});
