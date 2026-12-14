import { test } from "node:test";
import assert from "node:assert/strict";

import { addFaction, createFaction, removeFaction } from "./dmFactions";
import {
    addRegion,
    addRoute,
    createRegion,
    createRoute,
    formatDays,
    normalizeRegions,
    normalizeRoutes,
    quickestRoute,
    regionPath,
    regionTree,
    removeRegion,
    routesOf,
    updateRegion,
    updateRoute,
} from "./dmRegions";
import { addReligion, createReligion, removeReligion } from "./dmReligions";
import { createWorld, normalizeWorlds, type World } from "./dmWorld";

// Continent > Kingdom > (City, Forest); Isle on its own.
function sample() {
    const continent = createRegion({ name: "Varn" });
    const kingdom = createRegion({ name: "Kingdom", parentId: continent.id });
    const city = createRegion({ name: "Saltmere", parentId: kingdom.id });
    const forest = createRegion({ name: "Darkwood", parentId: kingdom.id });
    const isle = createRegion({ name: "Tide Isle" });
    let world: World = createWorld();
    for (const r of [continent, kingdom, city, forest, isle]) world = addRegion(world, r);
    return { world, continent, kingdom, city, forest, isle };
}

test("regionTree lists parents before what lies inside them, A–Z", () => {
    const { world } = sample();
    assert.deepEqual(
        regionTree(world).map((e) => `${"-".repeat(e.depth)}${e.region.name}`),
        ["Tide Isle", "Varn", "-Kingdom", "--Darkwood", "--Saltmere"],
    );
});

test("regionPath gives the regions it lies in, outermost first", () => {
    const { world, city } = sample();
    assert.deepEqual(regionPath(world, city.id).map((r) => r.name), ["Varn", "Kingdom"]);
});

test("a region can't be moved inside itself or its own parts", () => {
    const { world, continent, city, isle } = sample();
    const looped = updateRegion(world, continent.id, { parentId: city.id, name: "Varn!" });
    assert.equal(looped.regions.find((r) => r.id === continent.id)?.parentId, "");
    assert.equal(looped.regions.find((r) => r.id === continent.id)?.name, "Varn!");
    const moved = updateRegion(world, isle.id, { parentId: continent.id });
    assert.equal(moved.regions.find((r) => r.id === isle.id)?.parentId, continent.id);
});

test("removing a region moves what was inside it up and drops its routes", () => {
    const { world, continent, kingdom, city, isle } = sample();
    const withRoute = addRoute(world, createRoute(kingdom.id, isle.id, { days: 2 }));
    const after = removeRegion(withRoute, kingdom.id);
    assert.equal(after.regions.find((r) => r.id === city.id)?.parentId, continent.id);
    assert.equal(after.routes.length, 0);
});

test("quickestRoute finds the fewest days, not the fewest steps", () => {
    const { world, city, forest, isle, continent } = sample();
    let w = addRoute(world, createRoute(city.id, isle.id, { days: 10, kind: "sea" }));
    w = addRoute(w, createRoute(city.id, forest.id, { days: 2 }));
    w = addRoute(w, createRoute(isle.id, forest.id, { days: 3, kind: "river" }));
    const plan = quickestRoute(w, city.id, isle.id);
    assert.equal(plan?.days, 5);
    assert.deepEqual(plan?.steps.map((s) => s.to), [forest.id, isle.id]);
    // Routes work both ways.
    assert.equal(quickestRoute(w, isle.id, city.id)?.days, 5);
    assert.equal(quickestRoute(w, city.id, continent.id), null);
    assert.deepEqual(quickestRoute(w, city.id, city.id), { days: 0, steps: [] });
    assert.equal(routesOf(w, forest.id).length, 2);
});

test("route days are kept between 0 and 365 in quarter days", () => {
    const { world, city, isle } = sample();
    const route = createRoute(city.id, isle.id);
    let w = addRoute(world, route);
    w = updateRoute(w, route.id, { days: 2.3 });
    assert.equal(w.routes[0].days, 2.25);
    w = updateRoute(w, route.id, { days: -4 });
    assert.equal(w.routes[0].days, 0);
    assert.equal(formatDays(0.5), "12 hours");
    assert.equal(formatDays(1), "1 day");
    assert.equal(formatDays(3), "3 days");
});

test("deleting a faction or religion clears it from regions", () => {
    const { world, city } = sample();
    const crown = createFaction({ name: "Crown" });
    const faith = createReligion({ name: "Tide" });
    let w = addReligion(addFaction(world, crown), faith);
    w = updateRegion(w, city.id, { factionId: crown.id, religionIds: [faith.id] });
    w = removeReligion(removeFaction(w, crown.id), faith.id);
    const saved = w.regions.find((r) => r.id === city.id)!;
    assert.equal(saved.factionId, "");
    assert.deepEqual(saved.religionIds, []);
});

test("saved regions are cleaned: missing parents, loops, unknown ids and bad routes", () => {
    const regions = normalizeRegions(
        [
            { id: "a", name: "A", parentId: "b", factionId: "gone", religionIds: ["r1", "r1", "nope", 4] },
            { id: "b", name: "B", parentId: "a" },
            { id: "c", name: "C", parentId: "missing" },
            { id: "a", name: "duplicate" },
            { name: "no id" },
        ],
        new Set(["f1"]),
        new Set(["r1"]),
    );
    assert.deepEqual(regions.map((r) => r.id), ["a", "b", "c"]);
    assert.deepEqual(regions[0].religionIds, ["r1"]);
    assert.equal(regions[0].factionId, "");
    assert.equal(regions[2].parentId, "");
    // The A ↔ B loop is broken somewhere.
    assert.ok(regions[0].parentId === "" || regions[1].parentId === "");

    const routes = normalizeRoutes(
        [
            { id: "x", from: "a", to: "b", days: 3, kind: "sea" },
            { id: "y", from: "a", to: "a" },
            { id: "z", from: "a", to: "gone" },
            { id: "w", from: "b", to: "c", kind: "teleport", days: "lots" },
        ],
        regions,
    );
    assert.deepEqual(routes.map((r) => `${r.id}:${r.kind}:${r.days}`), ["x:sea:3", "w:road:1"]);
});

test("worlds saved before regions load with none", () => {
    const list = normalizeWorlds({ worlds: [{ id: "w1", name: "Old" }] });
    assert.deepEqual(list.worlds[0].regions, []);
    assert.deepEqual(list.worlds[0].routes, []);
});
