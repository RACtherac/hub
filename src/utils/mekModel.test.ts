import { test } from "node:test";
import assert from "node:assert/strict";

import { buildMekModel, projectPoint, projectSegments } from "../components/Mekfarmers/mekModel";
import { PARTS, SLOTS, starterLoadout } from "./mekfarmers";

test("every part changes the wireframe", () => {
    const base = JSON.stringify(buildMekModel(starterLoadout()));
    for (const slot of SLOTS) {
        const kind = slot.kind;
        for (const part of PARTS.filter((p) => p.kind === kind && p.id !== starterLoadout()[slot.id])) {
            assert.notEqual(JSON.stringify(buildMekModel({ ...starterLoadout(), [slot.id]: part.id })), base, `${slot.id}: ${part.id}`);
        }
    }
});

test("the model is drawn inside the screen", () => {
    const model = buildMekModel({ legs: "spider", cockpit: "dome", core: "fusion", leftArm: "railgun", rightArm: "saw", specialty: "shield" });
    for (const angle of [0, 1, 2, 3, 4, 5]) {
        for (const [a, b] of [...model.main, ...model.bright, ...model.faint]) {
            for (const [x, y] of [projectPoint(a, angle), projectPoint(b, angle)]) {
                assert.ok(x > 0 && x < 200 && y > 0 && y < 200, `${x}, ${y} at ${angle}`);
            }
        }
    }
    assert.match(projectSegments(model.main.slice(0, 1), 0), /^M[\d.]+ [\d.]+L[\d.]+ [\d.]+$/);
});
