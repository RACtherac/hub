import { test } from "node:test";
import assert from "node:assert/strict";

import { createCrest, normalizeCrest, rollCrest, tinctureClashes } from "./dmCrest";

// A small seeded random so rolled crests are repeatable.
function seeded(seed: number) {
    return () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    };
}

test("rolled crests keep to the rule of tincture", () => {
    for (let seed = 1; seed <= 300; seed++) {
        const crest = rollCrest(seeded(seed));
        assert.deepEqual(tinctureClashes(crest), [], JSON.stringify(crest));
        assert.ok([1, 2, 3].includes(crest.chargeCount));
    }
});

test("tinctureClashes spots metal on metal and colour on colour", () => {
    assert.equal(tinctureClashes(createCrest({ field: "or", charge: "mullet", chargeTincture: "argent" })).length, 1);
    assert.equal(tinctureClashes(createCrest({ field: "gules", ordinary: "fess", ordinaryTincture: "azure", charge: "none" })).length, 1);
    assert.deepEqual(tinctureClashes(createCrest({ field: "azure", ordinary: "fess", ordinaryTincture: "or", charge: "tower", chargeTincture: "sable" })), []);
});

test("normalizeCrest falls back on unknown parts", () => {
    assert.equal(normalizeCrest(null), null);
    const crest = normalizeCrest({ shape: "triangle", field: "pink", charge: "dragon", chargeCount: 7, motto: 5 })!;
    assert.equal(crest.shape, "heater");
    assert.equal(crest.field, "azure");
    assert.equal(crest.charge, "mullet");
    assert.equal(crest.chargeCount, 1);
    assert.equal(crest.motto, "");
});
