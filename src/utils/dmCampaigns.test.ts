/// <reference types="node" />

import { test } from "node:test";
import assert from "node:assert/strict";

import {
    CAMPAIGNS_KEY,
    addCampaign,
    campaignDataKey,
    campaignsInWorld,
    changeCampaigns,
    createCampaign,
    deleteCampaign,
    loadCampaigns,
    normalizeCampaigns,
    setCampaignWorld,
    sortedCampaigns,
    unlinkWorld,
    updateCampaign,
    type CampaignStore,
} from "./dmCampaigns";
import { STORAGE_KEY } from "./dmScreen";
import { WORLDS_KEY, addWorld, createWorld, loadWorlds, normalizeWorlds, removeWorld, saveWorlds, sortedWorlds, updateWorld } from "./dmWorld";

function memoryStore(initial: Record<string, string> = {}): CampaignStore & { items: Record<string, string> } {
    const items = { ...initial };
    return {
        items,
        getItem: (key) => (key in items ? items[key] : null),
        setItem: (key, value) => { items[key] = value; },
        removeItem: (key) => { delete items[key]; },
    };
}

test("an empty browser has no campaigns and writes nothing", () => {
    const store = memoryStore();
    assert.deepEqual(loadCampaigns(store), { version: 1, campaigns: [] });
    assert.deepEqual(store.items, {});
});

test("a DM screen saved before campaigns becomes 'My campaign'", () => {
    const store = memoryStore({ [STORAGE_KEY]: '{"version":1}' });
    const list = loadCampaigns(store, 500);
    assert.equal(list.campaigns.length, 1);
    const [campaign] = list.campaigns;
    assert.equal(campaign.name, "My campaign");
    assert.equal(campaign.createdAt, 500);
    assert.equal(store.items[campaignDataKey(campaign.id)], '{"version":1}');
    assert.equal(store.getItem(STORAGE_KEY), null);
    // Loading again doesn't migrate twice.
    assert.deepEqual(loadCampaigns(store), list);
});

test("normalizeCampaigns drops junk and duplicate ids", () => {
    const list = normalizeCampaigns({
        campaigns: [{ id: "a", name: "A", worldId: 3 }, { id: "a", name: "Again" }, null, { name: "No id" }, { id: "b" }],
    });
    assert.deepEqual(list.campaigns.map((c) => [c.id, c.name, c.worldId]), [["a", "A", ""], ["b", "", ""]]);
    assert.deepEqual(normalizeCampaigns("nonsense"), { version: 1, campaigns: [] });
});

test("a broken campaign list loads as empty", () => {
    assert.deepEqual(loadCampaigns(memoryStore({ [CAMPAIGNS_KEY]: "{oops" })).campaigns, []);
});

test("changeCampaigns reads the saved list, not a stale copy", () => {
    const store = memoryStore();
    const first = createCampaign({ name: "First" });
    changeCampaigns(store, (list) => addCampaign(list, first));
    // Another tab adds one.
    changeCampaigns(store, (list) => addCampaign(list, createCampaign({ name: "Second" })));
    assert.deepEqual(loadCampaigns(store).campaigns.map((c) => c.name), ["First", "Second"]);
});

test("deleteCampaign removes the campaign and its data", () => {
    const keep = createCampaign({ name: "Keep" });
    const gone = createCampaign({ name: "Gone" });
    const store = memoryStore({
        [CAMPAIGNS_KEY]: JSON.stringify({ version: 1, campaigns: [keep, gone] }),
        [campaignDataKey(keep.id)]: "{}",
        [campaignDataKey(gone.id)]: "{}",
    });
    const list = deleteCampaign(store, gone.id);
    assert.deepEqual(list.campaigns.map((c) => c.id), [keep.id]);
    assert.equal(store.getItem(campaignDataKey(gone.id)), null);
    assert.equal(store.getItem(campaignDataKey(keep.id)), "{}");
});

test("updateCampaign bumps updatedAt and sortedCampaigns puts the latest first", () => {
    const a = createCampaign({ name: "A" }, 1);
    const b = createCampaign({ name: "B" }, 2);
    const list = updateCampaign({ version: 1, campaigns: [a, b] }, a.id, { name: "A2" }, 10);
    assert.equal(list.campaigns[0].name, "A2");
    assert.equal(list.campaigns[0].updatedAt, 10);
    assert.deepEqual(sortedCampaigns(list.campaigns).map((c) => c.name), ["A2", "B"]);
});

test("campaigns link to worlds and are unlinked when the world goes", () => {
    const a = createCampaign({ name: "A" });
    const b = createCampaign({ name: "B" });
    let list = { version: 1 as const, campaigns: [a, b] };
    list = setCampaignWorld(list, a.id, "w1");
    list = setCampaignWorld(list, b.id, "w1");
    assert.deepEqual(campaignsInWorld(list, "w1").map((c) => c.name), ["A", "B"]);
    assert.deepEqual(campaignsInWorld(list, ""), []);
    list = unlinkWorld(list, "w1");
    assert.deepEqual(list.campaigns.map((c) => c.worldId), ["", ""]);
});

test("worlds save, load, update and sort", () => {
    const store = memoryStore();
    assert.deepEqual(loadWorlds(store).worlds, []);
    const zed = createWorld({ name: "Zed" }, 1);
    const ash = createWorld({ name: "Ash" }, 1);
    let list = addWorld(addWorld({ version: 1, worlds: [] }, zed), ash);
    list = updateWorld(list, zed.id, { pitch: "Sunken empires" }, 9);
    saveWorlds(store, list);
    const loaded = loadWorlds(store);
    assert.equal(loaded.worlds[0].pitch, "Sunken empires");
    assert.equal(loaded.worlds[0].updatedAt, 9);
    assert.deepEqual(sortedWorlds(loaded.worlds).map((w) => w.name), ["Ash", "Zed"]);
    assert.deepEqual(removeWorld(loaded, ash.id).worlds.map((w) => w.name), ["Zed"]);
});

test("normalizeWorlds keeps only well-formed worlds", () => {
    assert.deepEqual(normalizeWorlds({ worlds: [{ id: "w", name: 5 }, { id: "w" }, {}] }).worlds.map((w) => [w.id, w.name]), [["w", ""]]);
    assert.deepEqual(loadWorlds(memoryStore({ [WORLDS_KEY]: "not json" })).worlds, []);
});
