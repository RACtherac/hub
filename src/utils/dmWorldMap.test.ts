import { test } from "node:test";
import assert from "node:assert/strict";

import { createWorld, exportWorld, normalizeWorlds } from "./dmWorld";
import {
    addRegionPoint,
    borderCentre,
    clearRegion,
    fitMapSize,
    moveRegionPoint,
    normalizeWorldMap,
    placeFaction,
    removeFaction,
    removeRegionPoint,
    setRegionBorder,
    simplifyStroke,
    setMapImage,
    undoRegionPoint,
} from "./dmWorldMap";

const IMAGE = "data:image/jpeg;base64,AAAA";
const blank = () => setMapImage(null, IMAGE, 800, 600);

test("big pictures are shrunk to 1600 pixels on the long side, small ones are kept", () => {
    assert.deepEqual(fitMapSize(4000, 2000), { width: 1600, height: 800 });
    assert.deepEqual(fitMapSize(1000, 3200), { width: 500, height: 1600 });
    assert.deepEqual(fitMapSize(640, 480), { width: 640, height: 480 });
});

test("faction markers are placed, moved, kept on the map and removed", () => {
    let map = placeFaction(blank(), "f1", { x: 0.2, y: 0.3 });
    map = placeFaction(map, "f2", { x: 1.4, y: -1 });
    assert.deepEqual(map.factions.find((f) => f.factionId === "f2")?.at, { x: 1, y: 0 });
    map = placeFaction(map, "f1", { x: 0.5, y: 0.5 });
    assert.equal(map.factions.filter((f) => f.factionId === "f1").length, 1);
    assert.deepEqual(map.factions.find((f) => f.factionId === "f1")?.at, { x: 0.5, y: 0.5 });
    assert.deepEqual(removeFaction(map, "f1").factions.map((f) => f.factionId), ["f2"]);
});

test("a region's border is drawn corner by corner, and corners move and undo", () => {
    let map = addRegionPoint(blank(), "r1", { x: 0.1, y: 0.1 });
    map = addRegionPoint(map, "r1", { x: 0.5, y: 0.1 });
    map = addRegionPoint(map, "r1", { x: 0.3, y: 0.7 });
    assert.equal(map.regions[0].points.length, 3);
    map = moveRegionPoint(map, "r1", 2, { x: 0.3, y: 0.4 });
    assert.deepEqual(map.regions[0].points[2], { x: 0.3, y: 0.4 });
    const centre = borderCentre(map.regions[0].points);
    assert.ok(Math.abs(centre.x - 0.3) < 1e-9 && Math.abs(centre.y - 0.2) < 1e-9);
    map = undoRegionPoint(map, "r1");
    assert.equal(map.regions[0].points.length, 2);
    map = undoRegionPoint(undoRegionPoint(map, "r1"), "r1");
    assert.equal(map.regions.length, 0);
    assert.equal(clearRegion(addRegionPoint(blank(), "r2", { x: 0, y: 0 }), "r2").regions.length, 0);
});

test("replacing the picture keeps the markers and borders", () => {
    const map = addRegionPoint(placeFaction(blank(), "f1", { x: 0.2, y: 0.2 }), "r1", { x: 0.4, y: 0.4 });
    const replaced = setMapImage(map, "data:image/png;base64,BBBB", 1200, 900);
    assert.equal(replaced.image, "data:image/png;base64,BBBB");
    assert.equal(replaced.width, 1200);
    assert.deepEqual(replaced.factions, map.factions);
    assert.deepEqual(replaced.regions, map.regions);
});

test("a saved map drops markers and borders for deleted factions and regions, and bad pictures", () => {
    const saved = {
        image: IMAGE,
        width: 800,
        height: 600,
        factions: [{ factionId: "f1", at: { x: 0.2, y: 0.2 } }, { factionId: "gone", at: { x: 0.1, y: 0.1 } }, { factionId: "f1", at: { x: 0.9, y: 0.9 } }],
        regions: [{ regionId: "r1", points: [{ x: 0.1, y: 0.1 }, { x: "x", y: 1 }, { x: 2, y: 0.5 }] }, { regionId: "gone", points: [{ x: 0, y: 0 }] }],
    };
    const map = normalizeWorldMap(saved, new Set(["f1"]), new Set(["r1"]))!;
    assert.deepEqual(map.factions, [{ factionId: "f1", at: { x: 0.2, y: 0.2 } }]);
    assert.deepEqual(map.regions, [{ regionId: "r1", points: [{ x: 0.1, y: 0.1 }, { x: 1, y: 0.5 }] }]);
    assert.equal(normalizeWorldMap({ ...saved, image: "https://example.com/map.png" }, new Set(), new Set()), null);
    assert.equal(normalizeWorldMap(null, new Set(), new Set()), null);
});

test("the map is saved with the world and comes along in a world export", () => {
    const world = createWorld({ name: "Map test" });
    assert.equal(world.map, null);
    const withMap = { ...world, map: blank() };
    const loaded = normalizeWorlds({ worlds: [withMap] }).worlds[0];
    assert.equal(loaded.map?.image, IMAGE);
    assert.equal(JSON.parse(exportWorld(withMap)).world.map.image, IMAGE);
    // Worlds saved before maps load with none.
    assert.equal(normalizeWorlds({ worlds: [{ id: "old", name: "Old" }] }).worlds[0].map, null);
});

test("a freehand stroke becomes a few draggable corners", () => {
    // A square drawn with many small steps along each side, back to the start.
    const stroke = [];
    for (let i = 0; i <= 20; i++) stroke.push({ x: 0.2 + i * 0.03, y: 0.2 });
    for (let i = 1; i <= 20; i++) stroke.push({ x: 0.8, y: 0.2 + i * 0.03 });
    for (let i = 1; i <= 20; i++) stroke.push({ x: 0.8 - i * 0.03, y: 0.8 });
    for (let i = 1; i <= 20; i++) stroke.push({ x: 0.2, y: 0.8 - i * 0.03 });
    const corners = simplifyStroke(stroke);
    assert.equal(corners.length, 4);
    // Even a wiggly stroke is capped.
    const wiggle = Array.from({ length: 500 }, (_, i) => ({ x: i / 500, y: 0.5 + (i % 2 ? 0.05 : -0.05) }));
    assert.ok(simplifyStroke(wiggle, 0.001, 30).length <= 30);
});

test("a drawn outline replaces the border, and single corners can be removed", () => {
    let map = addRegionPoint(blank(), "r1", { x: 0.1, y: 0.1 });
    map = setRegionBorder(map, "r1", [{ x: 0.2, y: 0.2 }, { x: 0.6, y: 0.2 }, { x: 0.4, y: 0.6 }]);
    assert.equal(map.regions.length, 1);
    assert.equal(map.regions[0].points.length, 3);
    map = removeRegionPoint(map, "r1", 1);
    assert.deepEqual(map.regions[0].points, [{ x: 0.2, y: 0.2 }, { x: 0.4, y: 0.6 }]);
    assert.equal(removeRegionPoint(removeRegionPoint(map, "r1", 0), "r1", 0).regions.length, 0);
});

test("map settings default to faction colours with names, and load safely", () => {
    assert.deepEqual(blank().style, { held: "colour", names: true });
    const saved = { image: IMAGE, width: 10, height: 10, style: { held: "crest", names: false } };
    assert.deepEqual(normalizeWorldMap(saved, new Set(), new Set())!.style, { held: "crest", names: false });
    assert.deepEqual(normalizeWorldMap({ ...saved, style: { held: "glitter" } }, new Set(), new Set())!.style, { held: "colour", names: true });
});
