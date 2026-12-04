import { test } from "node:test";
import assert from "node:assert/strict";
import { findMatchingMini, normalizeName, resolveImage, withCustomImage, type PaintedMini } from "./customImages";

const minis: PaintedMini[] = [
    { id: "a", name: "Intercessors", faction: "Space Marines", imageBase64: "data:intercessors" },
    { id: "b", name: "termagant", faction: "", imageBase64: "data:termagant" },
    { id: "c", name: "Captain", faction: "Ultramarines", imageBase64: "data:captain" },
];

test("names ignore case, spaces and punctuation", () => {
    assert.equal(normalizeName("Space Marines"), normalizeName("space-marines"));
    assert.equal(normalizeName("Skogsrå"), "skogsra");
});

test("a painted mini matches its unit by name, plural and 'Squad'", () => {
    assert.equal(findMatchingMini("Intercessor Squad", "space-marines", minis)?.id, "a");
    assert.equal(findMatchingMini("Termagants", "tyranids", minis)?.id, "b");
    assert.equal(findMatchingMini("Hormagaunts", "tyranids", minis), undefined);
});

const factions = ["space-marines", "chaos-space-marine", "death-guard", "chaos-daemons", "tyranids"];

test("a mini naming a different army does not match, a chapter name does", () => {
    assert.equal(findMatchingMini("Intercessor Squad", "chaos-daemons", minis, factions), undefined);
    assert.equal(findMatchingMini("Captain", "space-marines", minis, factions)?.id, "c");
    const deathGuard = [{ id: "d", name: "Captain", faction: "Death Guard", imageBase64: "x" }];
    assert.equal(findMatchingMini("Captain", "space-marines", deathGuard, factions), undefined);
});

test("'Chaos Space Marines' is not read as 'Space Marines'", () => {
    const csm = [{ id: "e", name: "Legionaries", faction: "Chaos Space Marines", imageBase64: "x" }];
    assert.equal(findMatchingMini("Legionaries", "space-marines", csm, factions), undefined);
    assert.equal(findMatchingMini("Legionaries", "chaos-space-marine", csm, factions)?.id, "e");
});

test("a chosen picture wins over an automatic match, which wins over the default", () => {
    const upload = { "intercessor-squad": { source: "upload" as const, image: "data:mine" } };
    assert.deepEqual(resolveImage("intercessor-squad", "Intercessor Squad", "space-marines", upload, minis, true), { kind: "upload", image: "data:mine" });

    const linked = { "intercessor-squad": { source: "paint" as const, recordId: "c" } };
    const fromLink = resolveImage("intercessor-squad", "Intercessor Squad", "space-marines", linked, minis, true);
    assert.equal(fromLink.kind === "paint" && fromLink.mini.id, "c");
    assert.equal(fromLink.kind === "paint" && fromLink.automatic, false);

    const auto = resolveImage("intercessor-squad", "Intercessor Squad", "space-marines", {}, minis, true);
    assert.equal(auto.kind === "paint" && auto.automatic, true);
    assert.equal(resolveImage("intercessor-squad", "Intercessor Squad", "space-marines", {}, minis, false).kind, "default");
});

test("a link to a deleted Paint Tracker mini falls back to matching", () => {
    const stale = { "intercessor-squad": { source: "paint" as const, recordId: "gone" } };
    const resolved = resolveImage("intercessor-squad", "Intercessor Squad", "space-marines", stale, minis, true);
    assert.equal(resolved.kind === "paint" && resolved.mini.id, "a");
});

test("the copy drops the default art's model-count pictures and credit", () => {
    const unit = { id: "termagants", name: "Termagants", faction: "tyranids", image: "default", image10: "ten", image20: "twenty", imageCredit: "GW" };
    const copy = withCustomImage(unit, {}, minis, true);
    assert.equal(copy.image, "data:termagant");
    assert.equal("image10" in copy, false);
    assert.equal(copy.imageCredit, undefined);
    assert.equal(withCustomImage(unit, {}, minis, false), unit);
});
