import { test } from "node:test";
import assert from "node:assert/strict";
import { armyProgress, collectionProgress, modelMismatch, progressBreakdown, recordModels, recordStages, setStage, stageProgressRatio, type ProgressRecord } from "./paintProgress";

/** armyProgress() without the per-unit details, for comparing totals. */
const totals = (p: ReturnType<typeof armyProgress>) => ({ models: p.models, painted: p.painted, units: p.units, unitsDone: p.unitsDone, linked: p.linked });

const records: ProgressRecord[] = [
    { id: "a", name: "Intercessors", faction: "Ultramarines", unitType: "Battleline", modelCount: 10, modelsPainted: 4 },
    { id: "b", name: "Captain", faction: "Ultramarines", unitType: "Character", modelCount: 1, modelsPainted: 1 },
    { id: "c", name: "Redemptor Dreadnought", faction: "", unitType: "Vehicle", modelCount: 1 },
    { id: "d", name: "Old mini", faction: "" },
];

test("a record counts at least one model and never more painted than it has", () => {
    assert.deepEqual(recordModels({}), { models: 1, painted: 0 });
    assert.deepEqual(recordModels({ modelCount: 5, modelsPainted: 9 }), { models: 5, painted: 5 });
    assert.deepEqual(recordModels({ modelCount: 0, modelsPainted: -2 }), { models: 1, painted: 0 });
});

test("collection totals, per unit type in the usual order", () => {
    const { total, byType } = collectionProgress(records);
    assert.deepEqual(total, { models: 13, painted: 5, units: 4, unitsDone: 1 });
    assert.deepEqual(byType.map((t) => t.type), ["Character", "Battleline", "Vehicle", "Other"]);
    assert.deepEqual(byType[1], { type: "Battleline", models: 10, painted: 4, units: 1, unitsDone: 0 });
});

test("army progress uses a chosen mini first, then a name match, and caps at the army's models", () => {
    const army = [
        { id: "intercessor-squad", name: "Intercessor Squad", faction: "space-marines", models: 5 },
        { id: "captain", name: "Captain", faction: "space-marines", models: 1 },
        { id: "hellblasters", name: "Hellblasters", faction: "space-marines", models: 5 },
    ];
    assert.deepEqual(totals(armyProgress(army, records, {})), { models: 11, painted: 5, units: 3, unitsDone: 1, linked: 2 });

    const chosen = { hellblasters: { source: "paint" as const, recordId: "b" } };
    assert.deepEqual(totals(armyProgress(army, records, chosen)), { models: 11, painted: 6, units: 3, unitsDone: 1, linked: 3 });

    const fullyPainted = [{ ...records[0], modelsPainted: 10 }];
    assert.equal(armyProgress([army[0]], fullyPainted, {}).painted, 5);
});

test("the breakdown says which mini each unit counts", () => {
    // The mix-up that prompted it: a 1-model mini on a 10-model squad, a 10-model mini on a character.
    const minis: ProgressRecord[] = [
        { id: "single", name: "Single man", faction: "", modelCount: 1, modelsPainted: 1 },
        { id: "guy", name: "guy", faction: "", modelCount: 10, modelsPainted: 10 },
    ];
    const army = [
        { id: "intercessor-squad", name: "Intercessor Squad", faction: "space-marines", models: 10 },
        { id: "ancient", name: "Ancient", faction: "space-marines", models: 1 },
        { id: "apothecary", name: "Apothecary", faction: "space-marines", models: 1 },
    ];
    const custom = {
        "intercessor-squad": { source: "paint" as const, recordId: "single" },
        ancient: { source: "paint" as const, recordId: "guy" },
    };
    const progress = armyProgress(army, minis, custom);
    assert.equal(progress.painted, 2);
    assert.equal(
        progressBreakdown(progress.details),
        "Intercessor Squad: 1 / 10 (from Single man)\nAncient: 1 / 1 (from guy)\nApothecary: 0 / 1 (no Paint Tracker mini)",
    );
});

test("a mini with a different model count from the unit gets a warning", () => {
    assert.equal(modelMismatch({ modelCount: 10, modelsPainted: 10 }, 10), undefined);
    assert.equal(modelMismatch({ modelCount: 1, modelsPainted: 1 }, 10), "This mini has 1 model and the unit has 10, so 1 counts as painted.");
    assert.equal(modelMismatch({ modelCount: 10, modelsPainted: 10 }, 1), "This mini has 10 models and the unit has 1, so 1 counts as painted.");
    assert.equal(modelMismatch({ modelCount: 5, modelsPainted: 0 }, 10), "This mini has 5 models and the unit has 10, so 0 count as painted.");
});

test("stages: older records count every stage as painted, and each count is clamped independently", () => {
    assert.deepEqual(recordStages({ modelCount: 10, modelsPainted: 4 }), { built: 4, primed: 4, based: 4, painted: 4, finished: 4 });
    assert.deepEqual(
        recordStages({ modelCount: 10, stages: { built: 10, primed: 12, based: 3, painted: 5 } }),
        { built: 10, primed: 10, based: 3, painted: 5, finished: 0 },
    );
    assert.equal(recordModels({ modelCount: 10, modelsPainted: 9, stages: { built: 10, primed: 10, based: 6, painted: 6 } }).painted, 6);
});

test("stage progress ratios compare different model counts and ignore recipe-only entries", () => {
    assert.equal(stageProgressRatio({ id: "large", name: "", faction: "", modelCount: 10, stages: { primed: 3 } }, "primed"), 0.3);
    assert.equal(stageProgressRatio({ id: "small", name: "", faction: "", modelCount: 2, modelsPainted: 1 }, "built"), 0.5);
    assert.equal(stageProgressRatio({ id: "recipe", name: "", faction: "", recipeOnly: true, modelCount: 1, stages: { finished: 1 } }, "finished"), 0);
});

test("setting a stage leaves all other stages unchanged", () => {
    const start = { built: 2, primed: 2, based: 0, painted: 0, finished: 0 };
    assert.deepEqual(setStage(start, "painted", 5, 10), { built: 2, primed: 2, based: 0, painted: 5, finished: 0 });
    assert.deepEqual(setStage({ built: 10, primed: 10, based: 10, painted: 8, finished: 8 }, "primed", 6, 10), { built: 10, primed: 6, based: 10, painted: 8, finished: 8 });
    assert.deepEqual(setStage(start, "based", 1, 10), { ...start, based: 1 });
    assert.deepEqual(setStage(start, "built", 99, 10).built, 10);
});

test("collection progress adds up every stage", () => {
    const { stages } = collectionProgress([
        { id: "x", name: "", faction: "", modelCount: 10, stages: { built: 10, primed: 5 } },
        { id: "y", name: "", faction: "", modelCount: 1, modelsPainted: 1 },
    ]);
    assert.deepEqual(stages, { built: 11, primed: 6, based: 1, painted: 1, finished: 1 });
});
