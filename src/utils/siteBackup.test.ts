import { test } from "node:test";
import assert from "node:assert/strict";

import { backupReminder, buildBackup, hasSavedData, LAST_BACKUP_KEY, parseBackup, restoreBackup, summarizeBackup, type KeyValueStore } from "./siteBackup";

function memoryStore(initial: Record<string, string> = {}): KeyValueStore & { data: Map<string, string> } {
    const data = new Map(Object.entries(initial));
    return {
        data,
        get length() {
            return data.size;
        },
        key: (i) => [...data.keys()][i] ?? null,
        getItem: (k) => data.get(k) ?? null,
        setItem: (k, v) => void data.set(k, v),
    };
}

test("buildBackup groups keys by project and skips empty values", () => {
    const store = memoryStore({
        "dm-screen-v1": JSON.stringify({ npcs: [{ name: "Bob" }] }),
        "kanban-app-items": "[]",
        "family-tree-line-style": "curved",
        "something-else": "x",
        "pixel-art-data": "",
    });
    const backup = buildBackup(store, new Date("2026-11-09T00:00:00Z"));

    assert.equal(backup.exportedAt, "2026-11-09T00:00:00.000Z");
    assert.deepEqual(backup.items["dm-screen-v1"], { project: "DM Screen", json: { npcs: [{ name: "Bob" }] } });
    assert.deepEqual(backup.items["family-tree-line-style"], { project: "Family Tree", text: "curved" });
    assert.equal(backup.items["something-else"].project, "Other");
    assert.equal(backup.items["pixel-art-data"], undefined);
    assert.deepEqual(summarizeBackup(backup), { "DM Screen": 1, "Kanban Board": 1, "Family Tree": 1, Other: 1 });
});

test("a backup round-trips through a file back to the exact same strings", () => {
    const original = {
        "dm-screen-v1": JSON.stringify({ a: 1, b: [true, null, "é"] }),
        "tools-json-draft": '{ "spaced": 1 }',
        "family-tree-line-style": "straight",
        "rpg-character-sheets": '"just a string"',
    };
    const file = JSON.stringify(buildBackup(memoryStore(original)));

    const target = memoryStore({ "kanban-app-items": "[1]" });
    const written = restoreBackup(parseBackup(file), target);

    assert.equal(written, 4);
    for (const [key, value] of Object.entries(original)) assert.equal(target.data.get(key), value);
    assert.equal(target.data.get("kanban-app-items"), "[1]");
});

test("parseBackup rejects files that aren't hub backups", () => {
    assert.throws(() => parseBackup("not json"), /valid JSON/);
    assert.throws(() => parseBackup(JSON.stringify({ records: [] })), /hub backup/);
    assert.throws(() => parseBackup(JSON.stringify({ app: "oh-hub", version: 99, items: {} })), /newer version/);
    assert.throws(
        () => parseBackup(JSON.stringify({ app: "oh-hub", version: 1, items: { k: { project: "x" } } })),
        /damaged/,
    );
});

test("the last-backup date is never exported or imported", () => {
    const store = memoryStore({ [LAST_BACKUP_KEY]: "2026-01-01T00:00:00.000Z", "kanban-app-items": "[]" });
    assert.deepEqual(Object.keys(buildBackup(store).items), ["kanban-app-items"]);

    const backup = { app: "oh-hub" as const, version: 1, exportedAt: "", items: { [LAST_BACKUP_KEY]: { project: "Other", text: "old" } } };
    const target = memoryStore({ [LAST_BACKUP_KEY]: "new" });
    restoreBackup(backup, target);
    assert.equal(target.data.get(LAST_BACKUP_KEY), "new");
});

test("hasSavedData ignores the last-backup date and empty values", () => {
    assert.equal(hasSavedData(memoryStore({ [LAST_BACKUP_KEY]: "x", empty: "" })), false);
    assert.equal(hasSavedData(memoryStore({ "kanban-app-items": "[]" })), true);
});

test("the backup reminder counts calendar days and asks again after two weeks", () => {
    const now = new Date(2026, 11, 3, 9, 0);
    assert.equal(backupReminder(null, false, now), undefined);
    assert.deepEqual(backupReminder(null, true, now), { text: "Never backed up: your data lives only in this browser", overdue: true });
    assert.deepEqual(backupReminder(new Date(2026, 11, 3, 8, 0).toISOString(), true, now), { text: "Last backup: today", overdue: false });
    assert.deepEqual(backupReminder(new Date(2026, 11, 2, 23, 30).toISOString(), true, now), { text: "Last backup: yesterday", overdue: false });
    assert.deepEqual(backupReminder(new Date(2026, 10, 20, 12, 0).toISOString(), true, now), { text: "Last backup: 13 days ago", overdue: false });
    assert.deepEqual(backupReminder(new Date(2026, 10, 19, 12, 0).toISOString(), true, now), { text: "Last backup: 14 days ago", overdue: true });
    assert.equal(backupReminder("not a date", true, now)?.overdue, true);
});
