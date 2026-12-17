import { test } from "node:test";
import assert from "node:assert/strict";

import {
    PARTS,
    STARTER_PARTS,
    averageDamage,
    createPilot,
    harvest,
    harvestYield,
    installPart,
    mekStats,
    normalizeData,
    partCost,
    partInfo,
    starterLoadout,
    undoHarvest,
    upgradeBuilding,
    upgradeCost,
    type Pilot,
    type Result,
} from "./mekfarmers";

const ok = (result: Result): Pilot => {
    if ("error" in result) throw new Error(result.error);
    return result.pilot;
};

test("every slot has a free starter part, and every part has a unique id", () => {
    const ids = PARTS.map((p) => p.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const partId of Object.values(starterLoadout())) assert.ok(STARTER_PARTS.includes(partId), partId);
});

test("a starter mek adds up its parts", () => {
    const stats = mekStats(starterLoadout());
    assert.equal(stats.hp, 30);
    assert.equal(stats.ac, 12);
    assert.equal(stats.speed, 20);
    assert.equal(stats.attack, 3);
    assert.equal(stats.energySupply, 4);
    assert.equal(stats.energyDraw, 1);
    assert.equal(stats.weapons.length, 2);
    assert.ok(stats.rating > 0);
});

test("averageDamage reads dice", () => {
    assert.equal(averageDamage("2d6 fire"), 7);
    assert.equal(averageDamage("1d8 + 2 piercing"), 6.5);
    assert.equal(averageDamage("3d4-1"), 6.5);
    assert.equal(averageDamage(undefined), 0);
});

test("building a part costs resources once; refitting it is free", () => {
    let pilot = createPilot({ stock: { grain: 0, scrap: 20, fuel: 5, cores: 0 } });
    pilot = ok(installPart(pilot, "legs", "treads"));
    assert.deepEqual(pilot.stock, { grain: 0, scrap: 12, fuel: 3, cores: 0 });
    assert.equal(pilot.loadout.legs, "treads");
    pilot = ok(installPart(pilot, "legs", "stompers"));
    pilot = ok(installPart(pilot, "legs", "treads"));
    assert.deepEqual(pilot.stock, { grain: 0, scrap: 12, fuel: 3, cores: 0 });
});

test("parts that are too dear or in the wrong slot are refused", () => {
    const pilot = createPilot({ stock: { grain: 0, scrap: 0, fuel: 0, cores: 0 } });
    assert.ok("error" in installPart(pilot, "legs", "spider"));
    assert.ok("error" in installPart(pilot, "legs", "cannon"));
});

test("the workshop makes parts cheaper", () => {
    const fusion = partInfo("fusion")!;
    const pilot = createPilot();
    assert.deepEqual(partCost(fusion, pilot.levels), { grain: 0, scrap: 10, fuel: 6, cores: 3 });
    assert.deepEqual(partCost(fusion, { ...pilot.levels, workshop: 5 }), { grain: 0, scrap: 5, fuel: 3, cores: 2 });
});

test("upgrading a building costs more each level and raises the harvest", () => {
    assert.deepEqual(upgradeCost("fields", 1), { grain: 8, scrap: 4, fuel: 0, cores: 0 });
    assert.equal(upgradeCost("fields", 5), null);
    let pilot = createPilot({ stock: { grain: 8, scrap: 4, fuel: 0, cores: 0 } });
    assert.equal(harvestYield(pilot.levels).grain, 6);
    pilot = ok(upgradeBuilding(pilot, "fields"));
    assert.equal(pilot.levels.fields, 2);
    assert.equal(harvestYield(pilot.levels).grain, 12);
    assert.ok("error" in upgradeBuilding(pilot, "fields"));
});

test("harvests add to the stockpile and can be undone", () => {
    let pilot = createPilot();
    pilot = harvest(pilot, "2026-12-16T10:00:00Z");
    assert.deepEqual(pilot.stock, { grain: 16, scrap: 14, fuel: 0, cores: 0 });
    assert.equal(pilot.harvests.length, 1);
    pilot = undoHarvest(pilot);
    assert.deepEqual(pilot.stock, { grain: 10, scrap: 10, fuel: 0, cores: 0 });
    assert.equal(pilot.harvests.length, 0);
});

test("normalizeData cleans bad saves", () => {
    const data = normalizeData({
        pilots: [
            { id: "a", name: "Ada", loadout: { legs: "treads", core: "rocket", leftArm: "treads" }, levels: { fields: 9, still: -2 }, stock: { grain: 3.6, scrap: "x" }, owned: ["cannon", "nope", "stompers"] },
            { id: "a", name: "Duplicate" },
            { name: "No id" },
        ],
        activePilotId: "missing",
    });
    assert.equal(data.pilots.length, 1);
    const [ada] = data.pilots;
    assert.equal(ada.loadout.legs, "treads");
    assert.equal(ada.loadout.core, "boiler");
    assert.equal(ada.loadout.leftArm, "pitchfork");
    assert.equal(ada.levels.fields, 5);
    assert.equal(ada.levels.still, 0);
    assert.deepEqual(ada.stock, { grain: 4, scrap: 0, fuel: 0, cores: 0 });
    assert.deepEqual([...ada.owned].sort(), ["cannon", "treads"]);
    assert.equal(data.activePilotId, "a");
    assert.deepEqual(normalizeData(null), { version: 1, pilots: [], activePilotId: null });
});
