import { test } from "node:test";
import assert from "node:assert/strict";
import { explainKeyword, splitKeywords, KEYWORD_GLOSSARY } from "../data/warhammer/weaponKeywords";

test("explainKeyword fills in values", () => {
    assert.match(explainKeyword("RAPID FIRE 2") ?? "", /\+2 Attacks/);
    assert.match(explainKeyword("ANTI-INFANTRY 4+") ?? "", /4\+ against INFANTRY/);
    assert.match(explainKeyword("[LANCE]") ?? "", /Charge/);
    assert.equal(explainKeyword("CLEAVE"), undefined);
});

test("splitKeywords finds bracketed and uppercase keywords, not plain words", () => {
    const parts = splitKeywords("Melee weapons have the [SUSTAINED HITS 1] and [LANCE] abilities. Heavy weapons get ANTI-VEHICLE 4+, Feel No Pain 5+ and SCOUTS 6\".");
    const keywords = parts.filter((p) => "keyword" in p).map((p) => (p as { keyword: string }).keyword);
    assert.deepEqual(keywords, ["SUSTAINED HITS 1", "LANCE", "ANTI-VEHICLE 4+", "Feel No Pain 5+", "SCOUTS 6\""]);
    assert.equal(parts.map((p) => ("text" in p ? p.text : `[${p.keyword}]`)).join(""), "Melee weapons have the [SUSTAINED HITS 1] and [LANCE] abilities. Heavy weapons get [ANTI-VEHICLE 4+], [Feel No Pain 5+] and [SCOUTS 6\"].");
});

test("glossary has an explanation for every entry", () => {
    assert.ok(KEYWORD_GLOSSARY.length > 25);
    KEYWORD_GLOSSARY.forEach((e) => assert.ok(e.explanation.length > 10 && !e.explanation.includes("undefined"), e.name));
});

test("conditional keywords explain their condition", () => {
    assert.match(explainKeyword("DEVASTATING WOUNDS: INFANTRY") ?? "", /Only against INFANTRY targets\.$/);
    assert.match(explainKeyword("SUSTAINED HITS 1: non-MONSTER/VEHICLE") ?? "", /aren't MONSTER or VEHICLE\.$/);
});
