import { test } from "node:test";
import assert from "node:assert/strict";

import { createCalendar, MINUTES_PER_DAY } from "./dmCalendar";
import { addCulture, createCulture, culturesOfRegion, generatePersonName, generatePlaceName, nameList, removeCulture } from "./dmCultures";
import { addMember, createDynasty, createMember, memberTree, removeMember, updateMember } from "./dmDynasties";
import { addCurrency, addGood, createCurrency, createGood, currenciesIn, currenciesOfFaction, formatPrice, marketOf, priceAt, removeGood, setMarket, tradeRuns } from "./dmEconomy";
import { createCrest } from "./dmCrest";
import { addFaction, createClock, createFaction, removeFaction } from "./dmFactions";
import { createEra, createHistoryEvent, eraOf, historyByEra, historyOf, yearsAgo } from "./dmHistory";
import { addRegion, addRoute, createRegion, createRoute, removeRegion, updateRegion } from "./dmRegions";
import { pickRumours, rumourSeeds } from "./dmRumours";
import { createDefaultData, parseData } from "./dmScreen";
import { partyTravelPlan, travelParty } from "./dmTravel";
import { createWorld, exportWorld, normalizeWorlds, parseWorldExport, worldFileName, type World } from "./dmWorld";

// Kingdom > (Port, Mine); Port —2d— Mine —3d— Isle.
function sample() {
    const kingdom = createRegion({ name: "Kingdom" });
    const port = createRegion({ name: "Port", parentId: kingdom.id });
    const mine = createRegion({ name: "Mine", parentId: kingdom.id });
    const isle = createRegion({ name: "Isle" });
    let world: World = createWorld();
    for (const r of [kingdom, port, mine, isle]) world = addRegion(world, r);
    world = addRoute(world, createRoute(port.id, mine.id, { days: 2 }));
    world = addRoute(world, createRoute(mine.id, isle.id, { days: 3 }));
    return { world, kingdom, port, mine, isle };
}

// A random that walks through the given values.
const seq = (...values: number[]) => {
    let i = 0;
    return () => values[i++ % values.length];
};

// ---- Travel

test("travelParty moves the calendar on by the quickest route and puts the party there", () => {
    const { world, port, isle } = sample();
    const data = { ...createDefaultData(), partyRegionId: port.id };
    assert.equal(partyTravelPlan(data, world, isle.id)?.days, 5);
    const moved = travelParty(data, world, isle.id);
    assert.equal(moved.partyRegionId, isle.id);
    assert.equal(moved.calendar.daysPassed - data.calendar.daysPassed, 5);
});

test("travelParty with no start just places the party; with no way it changes nothing", () => {
    const { world, kingdom, isle } = sample();
    const placed = travelParty(createDefaultData(), world, isle.id);
    assert.equal(placed.partyRegionId, isle.id);
    assert.equal(placed.calendar.daysPassed, 0);
    const stuck = { ...createDefaultData(), partyRegionId: kingdom.id };
    assert.equal(partyTravelPlan(stuck, world, isle.id), null);
    assert.equal(travelParty(stuck, world, isle.id), stuck);
});

test("half a day of travel moves the clock 12 hours", () => {
    const { world, port, mine } = sample();
    const w = { ...world, routes: world.routes.map((r) => ({ ...r, days: 0.5 })) };
    const data = { ...createDefaultData(), partyRegionId: port.id };
    const moved = travelParty(data, w, mine.id);
    const before = data.calendar.daysPassed * MINUTES_PER_DAY + data.calendar.minutes;
    assert.equal(moved.calendar.daysPassed * MINUTES_PER_DAY + moved.calendar.minutes - before, 12 * 60);
});

test("DM screen saves keep the party's region and each location's region", () => {
    const data = { ...createDefaultData(), partyRegionId: "r1" };
    data.locations = [{ id: "l1", name: "Inn", kind: "", description: "", feature: "", npc: "", rumour: "", danger: "", notes: "", regionId: "r2" }];
    const loaded = parseData(JSON.stringify(data))!;
    assert.equal(loaded.partyRegionId, "r1");
    assert.equal(loaded.locations[0].regionId, "r2");
    // Old saves have neither.
    assert.equal(parseData(JSON.stringify({ ...data, partyRegionId: undefined }))!.partyRegionId, "");
});

// ---- History

test("history groups by era and says how long ago", () => {
    let world = createWorld();
    const dawn = createEra({ name: "Dawn", startYear: -500 });
    const crowns = createEra({ name: "Crowns", startYear: 100 });
    const myth = createHistoryEvent({ title: "Before time", year: -900 });
    const war = createHistoryEvent({ title: "The Sundering", year: -200 });
    const crowning = createHistoryEvent({ title: "First king", year: 100 });
    world = { ...world, eras: [crowns, dawn], history: [crowning, war, myth] };
    assert.equal(eraOf(world, -200)?.name, "Dawn");
    assert.equal(eraOf(world, -900), undefined);
    assert.deepEqual(historyByEra(world).map((g) => [g.era?.name ?? "-", g.events.map((e) => e.title)]), [
        ["-", ["Before time"]],
        ["Dawn", ["The Sundering"]],
        ["Crowns", ["First king"]],
    ]);
    assert.equal(yearsAgo(-200, 112), "312 years ago");
    assert.equal(yearsAgo(113, 112), "in 1 year");
    assert.equal(yearsAgo(112, 112), "this year");
});

test("history links to factions, and loading drops links to deleted ones", () => {
    const faction = createFaction({ name: "Crown" });
    let world = addFaction(createWorld(), faction);
    const event = createHistoryEvent({ title: "Coup", factionIds: [faction.id, "gone"] });
    world = { ...world, history: [event] };
    assert.deepEqual(historyOf(world, "faction", faction.id).map((e) => e.title), ["Coup"]);
    const loaded = normalizeWorlds({ worlds: [world] }).worlds[0];
    assert.deepEqual(loaded.history[0].factionIds, [faction.id]);
});

// ---- Cultures

test("names come from a culture's lists", () => {
    const culture = createCulture({ givenNames: "Bjorn, Astrid\nUlf", familyNames: "Ironside", placeStarts: "Frost", placeEnds: "heim, vik" });
    assert.deepEqual(nameList(culture.givenNames), ["Bjorn", "Astrid", "Ulf"]);
    assert.equal(generatePersonName(culture, seq(0.4, 0)), "Astrid Ironside");
    assert.equal(generatePlaceName(culture, seq(0, 0.9)), "Frostvik");
    assert.equal(generatePlaceName(createCulture(), seq(0)), "");
});

test("a region without cultures uses the nearest region it lies in", () => {
    const { world: base, kingdom, port, isle } = sample();
    const north = createCulture({ name: "North" });
    const sea = createCulture({ name: "Sea folk" });
    let world = addCulture(addCulture(base, north), sea);
    world = { ...world, regions: world.regions.map((r) => (r.id === kingdom.id ? { ...r, cultureIds: [north.id] } : r)) };
    assert.deepEqual(culturesOfRegion(world, port.id).map((c) => c.name), ["North"]);
    assert.deepEqual(culturesOfRegion(world, isle.id), []);
    world = removeCulture(world, north.id);
    assert.deepEqual(culturesOfRegion(world, port.id), []);
});

// ---- Dynasties

test("a family tree reads parent first, and removing a member moves their children up", () => {
    const founder = createMember({ name: "Aldric" });
    const son = createMember({ name: "Bran", parentId: founder.id });
    const grandchild = createMember({ name: "Cora", parentId: son.id });
    let house = [founder, son, grandchild].reduce(addMember, createDynasty());
    assert.deepEqual(memberTree(house).map((e) => `${"-".repeat(e.depth)}${e.member.name}`), ["Aldric", "-Bran", "--Cora"]);
    // Aldric can't become his grandchild's child.
    house = updateMember(house, founder.id, { parentId: grandchild.id });
    assert.equal(house.members[0].parentId, "");
    house = removeMember(house, son.id);
    assert.deepEqual(memberTree(house).map((e) => `${"-".repeat(e.depth)}${e.member.name}`), ["Aldric", "-Cora"]);
});

test("loading dynasties breaks parent loops", () => {
    const a = createMember({ id: "a", parentId: "b" });
    const b = createMember({ id: "b", parentId: "a" });
    const world = { ...createWorld(), dynasties: [{ ...createDynasty(), members: [a, b] }] };
    const loaded = normalizeWorlds({ worlds: [world] }).worlds[0];
    assert.ok(memberTree(loaded.dynasties[0]).length === 2);
});

// ---- Economy

test("prices are low where a good is made, high where it's wanted, and inherited by places inside", () => {
    const { world: base, kingdom, port, mine } = sample();
    const ore = createGood({ name: "Iron ore", price: 10 });
    let world = addGood(base, ore);
    world = setMarket(world, mine.id, ore.id, "produces");
    world = setMarket(world, kingdom.id, ore.id, "needs");
    assert.equal(marketOf(world, port.id, ore.id), "needs");
    assert.equal(priceAt(world, ore, mine.id), 6);
    assert.equal(priceAt(world, ore, port.id), 16);
    world = setMarket(world, port.id, ore.id, "needs");
    const [run] = tradeRuns(world);
    assert.equal(run.from, mine.id);
    assert.equal(run.to, port.id);
    assert.equal(run.profit, 10);
    assert.equal(run.perDay, 5);
    world = removeGood(world, ore.id);
    assert.deepEqual(world.regions.flatMap((r) => [...r.produces, ...r.needs]), []);
});

test("formatPrice uses the biggest coin that makes at least one", () => {
    let world = createWorld();
    assert.equal(formatPrice(world, 12.34), "12");
    world = addCurrency(world, createCurrency({ symbol: "cp", value: 1 }));
    world = addCurrency(world, createCurrency({ symbol: "gp", value: 100 }));
    assert.equal(formatPrice(world, 250), "2.5 gp");
    assert.equal(formatPrice(world, 40), "40 cp");
});

// ---- Rumours

test("rumours come from clocks close to filling, feuds and secrets", () => {
    const crown = createFaction({ name: "Iron Crown", secret: "The king is dead.", clocks: [createClock({ label: "Take the coast", segments: 4, filled: 3 })] });
    const cult = createFaction({ name: "Tide Cult" });
    let world = addFaction(addFaction(createWorld(), crown), cult);
    world = { ...world, factions: world.factions.map((f) => (f.id === crown.id ? { ...f, relations: [{ factionId: cult.id, stance: "war" as const, note: "" }] } : f)) };
    const ids = rumourSeeds(world).map((s) => s.id.split(":")[0]);
    assert.deepEqual(ids.sort(), ["clock", "faction-secret", "feud"]);
    assert.equal(pickRumours(world, { secrets: false, random: seq(0.5) }).some((r) => r.truth === "secret"), false);
});

test("rumours about the party's region come first", () => {
    const { world: base, port, isle } = sample();
    const crown = createFaction({ name: "Crown" });
    let world = addFaction(base, crown);
    world = { ...world, regions: world.regions.map((r) => ({ ...r, factionId: crown.id, secret: r.id === isle.id ? "Smugglers" : "" })) };
    const [first] = pickRumours(world, { regionId: isle.id, count: 1, random: seq(0.9, 0.1, 0.5, 0.2, 0.3, 0.7) });
    assert.ok(first.regionIds.includes(isle.id));
    assert.ok(rumourSeeds(world, createCalendar()).some((s) => s.id === `held:${port.id}`));
});

test("a house keeps its crest and picture when loaded, and drops a picture that isn't one", () => {
    const crest = { ...createCrest(), motto: "Ours is the fury" };
    const good = createDynasty({ name: "Stark", symbolImage: "data:image/png;base64,AAAA", crest });
    const bad = { ...createDynasty({ name: "Bolton" }), symbolImage: "https://example.com/x.png", crest: "nonsense" };
    const world = { ...createWorld(), dynasties: [good, bad] };
    const [loaded] = normalizeWorlds({ version: 1, worlds: [world] }).worlds;
    assert.equal(loaded.dynasties[0].symbolImage, good.symbolImage);
    assert.equal(loaded.dynasties[0].crest?.motto, "Ours is the fury");
    assert.equal(loaded.dynasties[1].symbolImage, "");
    assert.equal(loaded.dynasties[1].crest, null);
});

test("coins tied to a region, a faction or both show where they're used", () => {
    const { world: base, kingdom, port, isle } = sample();
    const crown = createFaction({ name: "Crown" });
    let world = updateRegion(addFaction(base, crown), isle.id, { factionId: crown.id });
    const gold = createCurrency({ name: "Gold", value: 100 });
    const crown$ = createCurrency({ name: "Crown mark", value: 10, factionIds: [crown.id] });
    const shell = createCurrency({ name: "Shell", value: 1, regionIds: [kingdom.id], factionIds: [crown.id], image: "data:image/png;base64,AAAA" });
    world = [gold, crown$, shell].reduce(addCurrency, world);

    // Port lies in the Kingdom; the Isle is held by the Crown.
    assert.deepEqual(currenciesIn(world, port.id).map((c) => c.name), ["Shell", "Gold"]);
    assert.deepEqual(currenciesIn(world, isle.id).map((c) => c.name), ["Shell", "Crown mark", "Gold"]);
    assert.deepEqual(currenciesOfFaction(world, crown.id).map((c) => c.name), ["Shell", "Crown mark"]);

    // Deleting the region or faction unties the coin, and loading drops unknown ids.
    const untied = removeFaction(removeRegion(world, kingdom.id), crown.id);
    assert.deepEqual(untied.currencies.find((c) => c.id === shell.id)?.regionIds, []);
    assert.deepEqual(untied.currencies.find((c) => c.id === shell.id)?.factionIds, []);
    const stale = { ...world, factions: [], regions: [] };
    const [loaded] = normalizeWorlds({ version: 1, worlds: [stale] }).worlds;
    const shellLoaded = loaded.currencies.find((c) => c.id === shell.id)!;
    assert.deepEqual([shellLoaded.regionIds, shellLoaded.factionIds, shellLoaded.image], [[], [], shell.image]);
});

test("a world exports to JSON and imports back as a new world", () => {
    const { world } = sample();
    const crown = createFaction({ name: "Iron Crown" });
    const full: World = {
        ...world,
        name: "The Shattered Coast",
        factions: [crown],
        dynasties: [{ ...createDynasty({ name: "House Varn", factionId: crown.id }), symbolImage: "data:image/png;base64,AAAA", crest: createCrest() }],
        currencies: [{ ...createCurrency({ name: "Crown" }), image: "data:image/png;base64,BBBB", factionIds: [crown.id] }],
    };
    const now = Date.UTC(2026, 11, 18);
    const text = exportWorld(full, now);
    assert.equal(worldFileName(full, now), "world-the-shattered-coast-2026-12-18.json");

    const fresh = parseWorldExport(text, [], now + 1000);
    assert.ok(fresh);
    assert.notEqual(fresh.id, full.id);
    assert.equal(fresh.name, "The Shattered Coast");
    assert.equal(fresh.createdAt, now + 1000);
    assert.deepEqual(fresh.regions, full.regions);
    assert.deepEqual(fresh.routes, full.routes);
    assert.deepEqual(fresh.factions, full.factions);
    assert.deepEqual(fresh.dynasties, full.dynasties);
    assert.deepEqual(fresh.currencies, full.currencies);

    // A world with that name already: the import is marked, again and again.
    const once = parseWorldExport(text, [full], now);
    assert.equal(once?.name, "The Shattered Coast (imported)");
    assert.equal(parseWorldExport(text, [full, once!], now)?.name, "The Shattered Coast (imported 2)");

    // Not a world export.
    assert.equal(parseWorldExport("not json", []), null);
    assert.equal(parseWorldExport(JSON.stringify(createDefaultData()), []), null);
    assert.equal(parseWorldExport(JSON.stringify({ kind: "hub-world" }), []), null);
});
