import { test } from "node:test";
import assert from "node:assert/strict";

import {
    PARTS,
    MAX_PART_LEVEL,
    PILOT_CLASSES,
    emptyData,
    giveFromPack,
    redeemCode,
    SECRET_CODES,
    adjustRemotePack,
    drawFromRemotePack,
    remotePackDonor,
    removeFeature,
    type MekfarmersData,
    drawFromPack,
    otherPacks,
    packDrawNeeded,
    fillOptionsFor,
    partTiers,
    partUpgradeCost,
    rearmFromPack,
    refuelFromPack,
    upgradePart,
    fillCost,
    fillNeeded,
    fillUp,
    rearm,
    rearmCost,
    refuel,
    refuelCost,
    spendAmmo,
    spendEnergy,
    supplies,
    changeClass,
    classAllowsPart,
    partsForClass,
    addResources,
    buyClassUpgrade,
    nextClassUpgrade,
    pilotMekStats,
    pilotYield,
    SLOTS,
    classKit,
    owns,
    partsFor,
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
    assert.deepEqual(normalizeData(null), { version: 1, pilots: [], activePilotId: null, unlocked: {}, remotePack: { energyUsed: 0, ammoUsed: 0 } });
});

test("every class starts with parts that fit and a core that can power them", () => {
    for (const cls of PILOT_CLASSES) {
        const { loadout } = classKit(cls.id);
        for (const slot of SLOTS) assert.ok(partsFor(slot.id).some((p) => p.id === loadout[slot.id]), `${cls.id} ${slot.id}`);
        const stats = mekStats(loadout, cls.id);
        assert.ok(stats.energyDraw <= stats.energySupply, cls.id);
    }
});

test("a class adds its bonus and ability to the mek", () => {
    const base = mekStats(starterLoadout());
    const scout = mekStats(starterLoadout(), "scout");
    assert.equal(scout.speed, base.speed + 10);
    assert.ok(scout.abilities.some((a) => a.name === "Spotter"));
    assert.equal(mekStats(starterLoadout(), "medic").hp, base.hp + 5);
});

test("a new pilot owns its class's starting parts for free", () => {
    const gunner = createPilot({ classId: "gunner" });
    assert.equal(gunner.loadout.legs, "treads");
    assert.equal(gunner.loadout.rightArm, "cannon");
    assert.ok(owns(gunner, "treads") && owns(gunner, "cannon"));
    assert.deepEqual(gunner.stock, classKit("gunner").stock);
});

test("a filled-in starting kit wins over the class's", () => {
    const pilot = createPilot({ classId: "medic", loadout: { ...starterLoadout(), legs: "spider" }, stock: { grain: 1, scrap: 2, fuel: 3, cores: 4 } });
    assert.equal(pilot.loadout.legs, "spider");
    assert.ok(owns(pilot, "spider"));
    assert.deepEqual(pilot.stock, { grain: 1, scrap: 2, fuel: 3, cores: 4 });
});

test("pilots saved before classes load with no class", () => {
    const data = normalizeData({ pilots: [{ id: "a", name: "Old" }, { id: "b", classId: "wizard" }, { id: "c", classId: "scout", notes: "Hi" }] });
    assert.deepEqual(data.pilots.map((p) => p.classId), ["", "", "scout"]);
    assert.equal(data.pilots[2].notes, "Hi");
});

test("every class has three upgrades with unique ids", () => {
    const ids = PILOT_CLASSES.flatMap((c) => c.upgrades.map((u) => u.id));
    assert.equal(new Set(ids).size, ids.length);
    for (const cls of PILOT_CLASSES) assert.equal(cls.upgrades.length, 3, cls.id);
});

test("class upgrades are bought in order and cost resources", () => {
    let pilot = createPilot({ classId: "sniper", stock: { grain: 50, scrap: 50, fuel: 50, cores: 50 } });
    assert.ok("error" in buyClassUpgrade(pilot, "sniper-called"));
    assert.ok("error" in buyClassUpgrade(pilot, "medic-kit"));
    pilot = ok(buyClassUpgrade(pilot, "sniper-scope"));
    assert.deepEqual(pilot.stock, { grain: 50, scrap: 42, fuel: 48, cores: 50 });
    assert.ok("error" in buyClassUpgrade(pilot, "sniper-scope"));
    pilot = ok(buyClassUpgrade(pilot, "sniper-camo"));
    assert.equal(nextClassUpgrade(pilot)?.id, "sniper-called");
    assert.ok("error" in buyClassUpgrade({ ...pilot, stock: { grain: 0, scrap: 0, fuel: 0, cores: 0 } }, "sniper-called"));
});

test("bought upgrades add their stats and abilities, only for the current class", () => {
    const pilot = { ...createPilot({ classId: "scout" }), classUpgrades: ["scout-frame", "scout-mast"] };
    const base = mekStats(pilot.loadout, "scout");
    const upgraded = pilotMekStats(pilot);
    assert.equal(upgraded.speed, base.speed + 10);
    assert.ok(upgraded.abilities.some((a) => a.name === "Sensor mast"));
    // Switched to medic: the scout upgrades stay saved but don't count.
    assert.equal(pilotMekStats({ ...pilot, classId: "medic" }).abilities.some((a) => a.name === "Sensor mast"), false);
});

test("the farmer's class and upgrades add to every harvest", () => {
    const farmer = createPilot({ classId: "farmer" });
    const plain = createPilot();
    assert.equal(pilotYield(farmer).grain, pilotYield(plain).grain + 3);
    const upgraded = { ...farmer, classUpgrades: ["farmer-rotation", "farmer-heart", "farmer-bumper"] };
    assert.deepEqual(pilotYield(upgraded), addResources(pilotYield(plain), { grain: 7, scrap: 2, fuel: 2 }));
    assert.equal(harvest(upgraded, "2026-12-18T10:00:00Z").harvests[0].gains.grain, pilotYield(upgraded).grain);
});

test("saved class upgrades drop unknown ids", () => {
    const data = normalizeData({ pilots: [{ id: "a", classId: "farmer", classUpgrades: ["farmer-rotation", "nope", 3] }] });
    assert.deepEqual(data.pilots[0].classUpgrades, ["farmer-rotation"]);
});

test("no class forbids a free starter part or its own starting parts", () => {
    for (const cls of PILOT_CLASSES) {
        for (const id of cls.forbiddenParts) {
            assert.ok(partInfo(id), `${cls.id}: unknown part ${id}`);
            assert.ok(!STARTER_PARTS.includes(id), `${cls.id} forbids starter part ${id}`);
        }
        for (const id of Object.values(cls.startingParts)) assert.ok(classAllowsPart(cls.id, id!), `${cls.id} starts with forbidden ${id}`);
        for (const slot of SLOTS) assert.ok(partsForClass(slot.id, cls.id).length > 0, `${cls.id} ${slot.id}`);
    }
});

test("a class can't fit a part it's forbidden", () => {
    const medic = createPilot({ classId: "medic", stock: { grain: 99, scrap: 99, fuel: 99, cores: 99 } });
    const refused = installPart(medic, "rightArm", "flamer");
    assert.ok("error" in refused && /medic/i.test(refused.error));
    assert.equal(ok(installPart(medic, "rightArm", "cannon")).loadout.rightArm, "cannon");
    // No class: everything goes.
    assert.equal(ok(installPart({ ...medic, classId: "" }, "rightArm", "flamer")).loadout.rightArm, "flamer");
});

test("switching class sends parts the new class can't use back to the barn", () => {
    const gunner = createPilot({ classId: "gunner" });
    const scout = changeClass(gunner, "scout");
    assert.equal(scout.loadout.legs, "stompers");
    assert.equal(scout.loadout.rightArm, "pitchfork");
    assert.ok(owns(scout, "treads") && owns(scout, "cannon"));
});

test("a new pilot or a saved one can't start with a forbidden part", () => {
    assert.equal(createPilot({ classId: "farmer", loadout: { ...starterLoadout(), core: "fusion" } }).loadout.core, "boiler");
    const data = normalizeData({ pilots: [{ id: "a", classId: "sniper", loadout: { rightArm: "flamer", leftArm: "cannon" } }] });
    assert.equal(data.pilots[0].loadout.rightArm, "pitchfork");
    assert.equal(data.pilots[0].loadout.leftArm, "cannon");
});

test("every core has a refuel price and every ranged gun has ammo", () => {
    for (const part of PARTS) {
        if (part.kind === "core") assert.ok(part.chargeCost, part.id);
        if (part.kind === "weapon") assert.equal(!!part.ammo, part.range !== "Melee", part.id);
    }
});

test("energy and ammo run down and are refilled at the farm for resources", () => {
    let pilot = createPilot({ classId: "gunner", stock: { grain: 10, scrap: 10, fuel: 10, cores: 0 } });
    assert.deepEqual(supplies(pilot).energy, { max: 4, left: 4, used: 0 });
    assert.ok("error" in refuel(pilot));
    pilot = spendEnergy(pilot, 3);
    pilot = spendEnergy(pilot, 5); // can't go below empty
    assert.equal(supplies(pilot).energy.left, 0);
    // Steam boiler: 1 grain a point.
    assert.deepEqual(refuelCost(pilot), { grain: 4, scrap: 0, fuel: 0, cores: 0 });
    pilot = ok(refuel(pilot));
    assert.equal(supplies(pilot).energy.left, 4);
    assert.equal(pilot.stock.grain, 6);

    // Scrap cannon in the right arm: 6 shots, 1 scrap each. The pitchfork has none.
    assert.deepEqual(supplies(pilot).weapons.map((w) => [w.slot, w.max]), [["rightArm", 6]]);
    pilot = spendAmmo(pilot, "rightArm", 4);
    pilot = spendAmmo(pilot, "leftArm", 2); // melee: nothing happens
    assert.equal(supplies(pilot).weapons[0].left, 2);
    assert.deepEqual(rearmCost(pilot), { grain: 0, scrap: 4, fuel: 0, cores: 0 });
    pilot = ok(rearm(pilot));
    assert.equal(supplies(pilot).weapons[0].left, 6);
    assert.equal(pilot.stock.scrap, 6);
});

test("refuel and rearm are refused when the pilot can't pay", () => {
    let pilot = createPilot({ classId: "sniper", stock: { grain: 0, scrap: 1, fuel: 0, cores: 0 } });
    pilot = spendAmmo(spendEnergy(pilot, 2), "rightArm", 1);
    assert.ok("error" in refuel(pilot));
    assert.ok("error" in rearm(pilot)); // a rail rifle shot costs 2 scrap
});

test("fractional refuel prices round up, and a new gun is fitted loaded", () => {
    let pilot = createPilot({ loadout: { ...starterLoadout(), core: "engine", rightArm: "cannon" }, stock: { grain: 99, scrap: 99, fuel: 99, cores: 0 } });
    pilot = spendEnergy(pilot, 3);
    assert.equal(refuelCost(pilot).fuel, 2);
    pilot = spendAmmo(pilot, "rightArm", 6);
    pilot = ok(installPart(pilot, "rightArm", "seedgun"));
    assert.equal(supplies(pilot).weapons[0].left, 5);
});

test("each fill-up option has its own price, and fill all pays for both", () => {
    let pilot = createPilot({ classId: "gunner", stock: { grain: 20, scrap: 20, fuel: 0, cores: 0 } });
    pilot = spendAmmo(spendEnergy(pilot, 2), "rightArm", 3);
    assert.deepEqual(fillCost(pilot, "energy"), { grain: 2, scrap: 0, fuel: 0, cores: 0 });
    assert.deepEqual(fillCost(pilot, "ammo"), { grain: 0, scrap: 3, fuel: 0, cores: 0 });
    assert.deepEqual(fillCost(pilot, "all"), { grain: 2, scrap: 3, fuel: 0, cores: 0 });
    const full = ok(fillUp(pilot, "all"));
    assert.equal(fillNeeded(full, "all"), false);
    assert.deepEqual(full.stock, { grain: 18, scrap: 17, fuel: 0, cores: 0 });
    assert.ok("error" in fillUp(full, "all"));
    // Only energy needed: fill all still works and only charges for energy.
    const energyOnly = spendEnergy(full, 1);
    assert.deepEqual(ok(fillUp(energyOnly, "all")).stock, { grain: 17, scrap: 17, fuel: 0, cores: 0 });
    assert.ok("error" in fillUp(energyOnly, "ammo"));
});

test("every upgradeable part has three levels, and the empty mount has none", () => {
    for (const part of PARTS) assert.equal(partTiers(part).length, part.id === "none" ? 0 : MAX_PART_LEVEL, part.id);
});

test("upgrading a gun adds ammo, to-hit for that gun only, and a top-level ability", () => {
    let pilot = createPilot({ classId: "gunner", stock: { grain: 0, scrap: 99, fuel: 99, cores: 9 } });
    const before = pilotMekStats(pilot);
    assert.equal(supplies(pilot).weapons[0].max, 6);
    pilot = ok(upgradePart(pilot, "cannon"));
    assert.equal(supplies(pilot).weapons[0].max, 8);
    pilot = ok(upgradePart(pilot, "cannon"));
    const cannon = pilotMekStats(pilot).weapons.find((w) => w.part.id === "cannon")!;
    const fork = pilotMekStats(pilot).weapons.find((w) => w.part.id === "pitchfork")!;
    assert.equal(cannon.attack, before.attack + 1);
    assert.equal(fork.attack, before.attack);
    pilot = ok(upgradePart(pilot, "cannon"));
    assert.equal(supplies(pilot).weapons[0].max, 12);
    assert.ok(pilotMekStats(pilot).abilities.some((a) => a.name === "Scrap cannon, Masterwork"));
    assert.ok("error" in upgradePart(pilot, "cannon"));
    // Level 1 costs 4 scrap, level 2 8 scrap and 2 fuel, level 3 12 scrap, 4 fuel and a core.
    assert.deepEqual(pilot.stock, { grain: 0, scrap: 75, fuel: 93, cores: 8 });
});

test("parts must be owned to upgrade, and the workshop makes upgrades cheaper", () => {
    const pilot = createPilot({ stock: { grain: 99, scrap: 99, fuel: 99, cores: 9 } });
    assert.ok("error" in upgradePart(pilot, "railgun"));
    assert.ok("error" in upgradePart(pilot, "none"));
    assert.deepEqual(partUpgradeCost(partInfo("stompers")!, 0, { ...pilot.levels, workshop: 5 }), { grain: 0, scrap: 2, fuel: 0, cores: 0 });
    // A core upgrade adds energy supply, so a bigger charge.
    const upgraded = ok(upgradePart(pilot, "boiler"));
    assert.equal(supplies(upgraded).energy.max, supplies(pilot).energy.max + 1);
});

test("the backpack carries spare energy and ammo that refill the mek in the field", () => {
    let pilot = createPilot({ loadout: { ...starterLoadout(), rightArm: "cannon", specialty: "backpack" }, stock: { grain: 20, scrap: 20, fuel: 0, cores: 0 } });
    assert.deepEqual(supplies(pilot).pack, { energy: { max: 4, left: 4, used: 0 }, ammo: { max: 6, left: 6, used: 0 } });
    pilot = spendAmmo(spendEnergy(pilot, 3), "rightArm", 5);
    pilot = ok(refuelFromPack(pilot));
    assert.equal(supplies(pilot).energy.left, supplies(pilot).energy.max);
    assert.equal(supplies(pilot).pack!.energy.left, 1);
    pilot = ok(rearmFromPack(pilot));
    assert.equal(supplies(pilot).weapons[0].left, 6);
    assert.equal(supplies(pilot).pack!.ammo.left, 1);
    // Empty pack: it can only give what it has.
    pilot = spendAmmo(pilot, "rightArm", 4);
    pilot = ok(rearmFromPack(pilot));
    assert.equal(supplies(pilot).weapons[0].left, 3);
    assert.ok("error" in rearmFromPack(pilot));
    // Restocking at the farm: 3 energy at the boiler's 1 grain each, 6 rounds at 1 scrap each.
    assert.deepEqual(fillCost(pilot, "pack"), { grain: 3, scrap: 6, fuel: 0, cores: 0 });
    assert.ok(fillOptionsFor(pilot).some((o) => o.id === "pack"));
    const full = ok(fillUp(pilot, "all"));
    assert.equal(fillNeeded(full, "all"), false);
    assert.deepEqual(full.stock, { grain: 17, scrap: 11, fuel: 0, cores: 0 });
});

test("an upgraded backpack holds more, and no backpack means no restock option", () => {
    const pilot = createPilot({ loadout: { ...starterLoadout(), specialty: "backpack" }, stock: { grain: 0, scrap: 99, fuel: 99, cores: 9 } });
    const upgraded = ok(upgradePart(ok(upgradePart(pilot, "backpack")), "backpack"));
    assert.deepEqual([supplies(upgraded).pack!.energy.max, supplies(upgraded).pack!.ammo.max], [8, 10]);
    assert.equal(fillOptionsFor(createPilot()).some((o) => o.id === "pack"), false);
    assert.ok("error" in refuelFromPack(createPilot()));
});

test("saved part levels and backpack use load safely", () => {
    const data = normalizeData({ pilots: [{ id: "a", partLevels: { cannon: 2, nope: 1, boiler: 9 }, packAmmoUsed: 3 }] });
    assert.deepEqual(data.pilots[0].partLevels, { cannon: 2, boiler: 3 });
    assert.equal(data.pilots[0].packAmmoUsed, 3);
});

test("a mek can fill up for free from another pilot's backpack", () => {
    const pack = { ...starterLoadout(), specialty: "backpack" };
    const donor = createPilot({ name: "Ada", loadout: pack });
    let me = createPilot({ loadout: { ...starterLoadout(), rightArm: "cannon" }, stock: { grain: 0, scrap: 0, fuel: 0, cores: 0 } });
    me = spendAmmo(spendEnergy(me, 3), "rightArm", 5);
    assert.deepEqual(otherPacks(me, [me, donor]).map((p) => p.name), ["Ada"]);
    assert.ok(packDrawNeeded(me, donor, "all"));

    const result = drawFromPack(me, donor, "all");
    assert.ok(!("error" in result));
    const { receiver, donor: after } = result as { receiver: Pilot; donor: Pilot };
    assert.equal(supplies(receiver).energy.left, supplies(receiver).energy.max);
    assert.equal(supplies(receiver).weapons[0].left, 6);
    assert.deepEqual(receiver.stock, me.stock); // free
    assert.deepEqual(supplies(after).pack, { energy: { max: 4, left: 1, used: 3 }, ammo: { max: 6, left: 1, used: 5 } });
});

test("borrowing only takes what the other pack has, and pilots without packs aren't offered", () => {
    const donor = { ...createPilot({ name: "Bo", loadout: { ...starterLoadout(), specialty: "backpack" } }), packAmmoUsed: 4 };
    let me = createPilot({ loadout: { ...starterLoadout(), rightArm: "cannon" } });
    me = spendAmmo(me, "rightArm", 5);
    const result = drawFromPack(me, donor, "ammo") as { receiver: Pilot; donor: Pilot };
    assert.equal(supplies(result.receiver).weapons[0].left, 3);
    assert.equal(supplies(result.donor).pack!.ammo.left, 0);
    assert.ok("error" in drawFromPack(result.receiver, result.donor, "ammo"));
    assert.ok("error" in drawFromPack(me, createPilot({ name: "No pack" }), "energy"));
    assert.deepEqual(otherPacks(me, [createPilot({ name: "No pack" }), result.donor]).map((p) => p.name), ["Bo"]);
    assert.equal(otherPacks(me, [{ ...result.donor, packEnergyUsed: 4 }]).length, 0);
});

test("pack mule codes unlock a backpack on another computer, and a higher level replaces a lower one", () => {
    const data = emptyData();
    assert.ok("error" in redeemCode(data, "PACKMULE"));
    const lv1 = redeemCode(data, " packmule lv1 ") as { data: MekfarmersData };
    assert.deepEqual(lv1.data.unlocked, { "remote-backpack": 1 });
    assert.ok("error" in redeemCode(lv1.data, "PACKMULELV1"));
    const lv3 = redeemCode(lv1.data, "PACKMULELV3") as { data: MekfarmersData };
    assert.deepEqual(lv3.data.unlocked, { "remote-backpack": 3 });
    assert.ok("error" in redeemCode(lv3.data, "PACKMULELV2"));
    assert.equal(SECRET_CODES.length, 4);
    // Same size as a supply backpack upgraded twice.
    assert.deepEqual(supplies(remotePackDonor(lv3.data)!).pack!.energy.max, 8);
    assert.deepEqual(removeFeature(lv3.data, "remote-backpack").unlocked, {});
    assert.equal(remotePackDonor(removeFeature(lv3.data, "remote-backpack")), null);
});

test("saved unlocks load safely, and old saves count as level 1", () => {
    assert.deepEqual(normalizeData({ unlocked: ["remote-backpack", "god-mode"] }).unlocked, { "remote-backpack": 1 });
    assert.deepEqual(normalizeData({ unlocked: { "remote-backpack": 9 }, remotePack: { energyUsed: 2 } }).unlocked, { "remote-backpack": 4 });
    assert.deepEqual(normalizeData({ remotePack: { energyUsed: 2, ammoUsed: "x" } }).remotePack, { energyUsed: 2, ammoUsed: 0 });
    assert.deepEqual(normalizeData({ pilots: [] }).unlocked, {});
});

test("the backpack on another computer fills a mek for free, and can be adjusted by hand", () => {
    const data = (redeemCode(emptyData(), "PACKMULELV1") as { data: MekfarmersData }).data;
    let pilot = createPilot({ loadout: { ...starterLoadout(), rightArm: "cannon" }, stock: { grain: 0, scrap: 0, fuel: 0, cores: 0 } });
    pilot = spendAmmo(spendEnergy(pilot, 3), "rightArm", 5);
    const filled = drawFromRemotePack(data, pilot, "all") as { data: MekfarmersData; pilot: Pilot };
    assert.equal(supplies(filled.pilot).energy.left, supplies(filled.pilot).energy.max);
    assert.equal(supplies(filled.pilot).weapons[0].left, 6);
    assert.deepEqual(filled.pilot.stock, pilot.stock);
    assert.deepEqual(filled.data.remotePack, { energyUsed: 3, ammoUsed: 5 });
    // The owner used the last energy over there; then restocked one round.
    let adjusted = adjustRemotePack(filled.data, "energy", 5);
    adjusted = adjustRemotePack(adjusted, "ammo", -1);
    assert.deepEqual(adjusted.remotePack, { energyUsed: 4, ammoUsed: 4 });
    assert.ok("error" in drawFromRemotePack(adjusted, spendEnergy(filled.pilot, 1), "energy"));
    assert.ok("error" in drawFromRemotePack(emptyData(), pilot, "all"));
});

test("giving from a backpack ticks off what it has, and needs a backpack", () => {
    const pilot = createPilot({ loadout: { ...starterLoadout(), specialty: "backpack" } });
    const gave = ok(giveFromPack(pilot, 3, 99));
    assert.deepEqual(supplies(gave).pack, { energy: { max: 4, left: 1, used: 3 }, ammo: { max: 6, left: 0, used: 6 } });
    assert.ok("error" in giveFromPack(createPilot(), 1, 1));
    assert.ok("error" in giveFromPack(gave, 0, 5));
});
