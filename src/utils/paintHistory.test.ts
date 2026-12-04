import { test } from "node:test";
import assert from "node:assert/strict";
import { goalProgress, startOfWeek, weeklyTotals, withChange, type HistoryEntry } from "./paintHistory";

// Thursday 3 December 2026, so the week started on Monday 30 November.
const now = new Date(2026, 11, 3, 18, 0);
const at = (y: number, m: number, d: number, painted: number, recordId = "a"): HistoryEntry =>
    ({ date: new Date(y, m, d, 12, 0).toISOString(), recordId, painted });

test("a change is logged only when the painted count moves", () => {
    assert.deepEqual(withChange([], "a", 3, 3, now), []);
    assert.deepEqual(withChange([], "a", 3, 5, now), [{ date: now.toISOString(), recordId: "a", painted: 2 }]);
    assert.equal(withChange([], "a", 5, 4, now)[0].painted, -1);
});

test("weeks start on Monday", () => {
    assert.deepEqual(startOfWeek(now), new Date(2026, 10, 30));
    assert.deepEqual(startOfWeek(new Date(2026, 10, 30, 0, 5)), new Date(2026, 10, 30));
    assert.deepEqual(startOfWeek(new Date(2026, 10, 29, 23, 0)), new Date(2026, 10, 23));
});

test("goal progress counts this week or this month, net of corrections", () => {
    const history = [at(2026, 10, 27, 4), at(2026, 11, 1, 3), at(2026, 11, 2, 2), at(2026, 11, 2, -1)];
    assert.deepEqual(goalProgress(history, { models: 5, period: "week" }, now), { painted: 4, target: 5, reached: false });
    assert.deepEqual(goalProgress(history, { models: 4, period: "month" }, now), { painted: 4, target: 4, reached: true });
    assert.equal(goalProgress([at(2026, 11, 1, -3)], { models: 1, period: "month" }, now).painted, 0);
});

test("weekly totals run oldest first and end with this week", () => {
    const weeks = weeklyTotals([at(2026, 10, 27, 4), at(2026, 11, 1, 3), at(2026, 8, 1, 9)], 3, now);
    assert.deepEqual(weeks.map((w) => w.start), [new Date(2026, 10, 16), new Date(2026, 10, 23), new Date(2026, 10, 30)]);
    assert.deepEqual(weeks.map((w) => w.painted), [0, 4, 3]);
});
