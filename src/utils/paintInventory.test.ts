import { test } from "node:test";
import assert from "node:assert/strict";
import { isSamePaint, missingPaints, paintUsage, searchInventory, shoppingListText } from "./paintInventory";

const items = [
    { id: "1", color: "Leadbelcher", brand: "Citadel", category: "base" },
    { id: "2", color: "Nuln Oil", brand: "Citadel", category: "wash" },
    { id: "3", color: "Black Templar", brand: "Citadel", category: "contrast" },
];

test("search matches colour, brand and category, name matches first", () => {
    assert.deepEqual(searchInventory(items, "wash").map((i) => i.id), ["2"]);
    assert.deepEqual(searchInventory(items, "l").map((i) => i.color), ["Leadbelcher", "Black Templar", "Nuln Oil"]);
    assert.equal(searchInventory(items, "").length, 3);
});

test("same paint ignores case and a missing brand", () => {
    assert.equal(isSamePaint({ color: "Nuln Oil", brand: "Citadel" }, { color: "nuln oil ", brand: "" }), true);
    assert.equal(isSamePaint({ color: "Nuln Oil", brand: "Citadel" }, { color: "Nuln Oil", brand: "Army Painter" }), false);
    assert.equal(isSamePaint({ color: "", brand: "" }, { color: "", brand: "" }), false);
});

test("usage lists the miniatures that use each paint", () => {
    const usage = paintUsage(items, [
        { id: "m1", name: "Intercessor", collections: [{ paints: [{ color: "Leadbelcher", brand: "" }, { color: "Nuln Oil", brand: "Citadel" }] }] },
        { id: "m2", name: "Terminator", collections: [{ paints: [{ color: "Leadbelcher", brand: "Citadel" }] }] },
    ]);
    assert.deepEqual(usage.get("1")?.map((m) => m.name), ["Intercessor", "Terminator"]);
    assert.deepEqual(usage.get("2")?.map((m) => m.name), ["Intercessor"]);
    assert.deepEqual(usage.get("3"), []);
});

test("usage marks pinned miniatures", () => {
    const usage = paintUsage(items, [{ id: "m1", name: "Captain", pinned: true, collections: [{ paints: [{ color: "Nuln Oil", brand: "" }] }] }]);
    assert.deepEqual(usage.get("2"), [{ id: "m1", name: "Captain", pinned: true }]);
});

test("missing paints are recipe paints not in the inventory, once each", () => {
    const missing = missingPaints(items, [
        { id: "m1", name: "Intercessor", collections: [{ paints: [{ color: "Macragge Blue", brand: "Citadel" }, { color: "Nuln Oil", brand: "" }] }] },
        { id: "m2", name: "Captain", collections: [{ paints: [{ color: "macragge blue", brand: "citadel" }, { color: "", brand: "" }] }] },
    ]);
    assert.deepEqual(missing, [{ color: "Macragge Blue", brand: "Citadel", usedOn: ["Intercessor", "Captain"] }]);
    assert.equal(shoppingListText([items[0]], [{ id: "s", color: "Agrax Earthshade", brand: "" }], missing),
        "- Leadbelcher (Citadel)\n- Agrax Earthshade\n- Macragge Blue (Citadel)");
});
