import { test } from "node:test";
import assert from "node:assert/strict";
import type { Character, Unit } from "../types/warhammer";
import { loadArmyLoadouts, loadoutWeapons } from "../components/WarhammerToolkit/armyData";

const store = new Map<string, string>();
(globalThis as unknown as { localStorage: Pick<Storage, "getItem"> }).localStorage = {
    getItem: (key: string) => store.get(key) ?? null,
};

const profile = (range: string, keywords: string[] = []) => ({ range, attacks: "2", skill: "3+", strength: "4", ap: "0", damage: "1", keywords });

const units = [{
    id: "intercessor-squad", name: "Intercessor Squad", faction: "space-marines", category: "battleline", points: 80,
    defaultWargear: [
        { id: "bolt-rifle", name: "Bolt Rifle", image: "", profiles: [profile('24"'), profile('24"', ["ASSAULT"])] },
        { id: "bolt-pistol", name: "Bolt Pistol", image: "", profiles: [profile('12"', ["PISTOL"])] },
        { id: "fists", name: "Close combat weapon", image: "", profiles: [profile("Melee")] },
    ],
    wargear: [
        { id: "grenade-launcher", name: "Grenade launcher", image: "", countable: true, profiles: [profile('24"', ["BLAST"])] },
        { id: "power-weapon", name: "Power weapon", image: "", profiles: [profile("Melee")] },
    ],
}] as unknown as Unit[];

const characters = [{
    id: "ancient", name: "Ancient", faction: "space-marines", image: "", points: 40, canAttachTo: [],
    defaultWargear: [{ id: "ancient-pistol", name: "Bolt Pistol", image: "", profiles: [profile('12"', ["PISTOL"])] }],
    wargear: [],
}] as unknown as Character[];

store.set("army-builder-saves", JSON.stringify([{
    id: "a1", faction: "space-marines", name: "Test list", totalPoints: 120, savedAt: "",
    armyUnits: [{ unitId: "intercessor-squad", modelCount: 10, wargear: ["power-weapon"], wargearCounts: { "grenade-launcher": 2 }, attachedCharacter: "ancient", characterWargear: [] }],
    armyCharacters: [{ characterId: "ancient", wargear: [] }],
}]));

test("loads a saved unit with its leader as one entry", () => {
    const [army] = loadArmyLoadouts(units, characters);
    assert.equal(army.name, "Test list");
    assert.deepEqual(army.entries.map((e) => e.label), ["Intercessor Squad (10) + Ancient", "Ancient"]);
});

test("shooting: first profile only, counted options, pistols dropped when the group has guns", () => {
    const [army] = loadArmyLoadouts(units, characters);
    const shooting = loadoutWeapons(army.entries[0], "ranged");
    assert.deepEqual(shooting.map((w) => [w.name, w.models]), [
        ["Intercessor Squad: Bolt Rifle", 10],
        ["Intercessor Squad: Grenade launcher", 2],
        ["Ancient: Bolt Pistol", 1], // the Ancient has only a pistol, so it keeps it
    ]);
    assert.equal(shooting[0].weaponKey, "bolt-rifle:0");
    assert.equal(shooting[0].sheetId, "unit:intercessor-squad");
});

test("melee: default and selected melee weapons", () => {
    const [army] = loadArmyLoadouts(units, characters);
    const melee = loadoutWeapons(army.entries[0], "melee");
    assert.deepEqual(melee.map((w) => [w.name, w.models]), [
        ["Intercessor Squad: Close combat weapon", 10],
        ["Intercessor Squad: Power weapon", 1],
    ]);
});
