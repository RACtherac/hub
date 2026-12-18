import { test } from "node:test";
import assert from "node:assert/strict";
import { effectiveWarlord, warlordRule } from "./warlord";

test("characters can be Warlord by default", () => {
  assert.equal(warlordRule({ abilities: [{ name: "Oath", description: "Re-roll hits." }] }), "can");
  assert.equal(warlordRule({}), "can");
});

test("datasheet text that forbids the Warlord title", () => {
  assert.equal(warlordRule({ abilities: [{ name: "x", description: "This model cannot be your WARLORD." }] }), "never");
  assert.equal(warlordRule({ abilities: [{ name: "x", description: "This model cannot be selected as your WARLORD and cannot be given Enhancements." }] }), "never");
});

test("Supreme Commander must be Warlord", () => {
  assert.equal(warlordRule({ abilities: [{ name: "Supreme Commander", description: "If this model is in your army, it must be your Warlord." }] }), "must");
  assert.equal(warlordRule({ keywords: ["SUPREME COMMANDER"] }), "must");
});

test("an explicit warlord field wins over the text", () => {
  assert.equal(warlordRule({ warlord: "never", keywords: ["SUPREME COMMANDER"] }), "never");
  assert.equal(warlordRule({ warlord: "must" }), "must");
});

test("only the chosen character is Warlord", () => {
  assert.equal(effectiveWarlord([
    { key: "a", rule: "can", chosen: false },
    { key: "b", rule: "can", chosen: true },
  ]), "b");
  assert.equal(effectiveWarlord([{ key: "a", rule: "can", chosen: false }]), null);
});

test("a character that cannot be Warlord never is", () => {
  assert.equal(effectiveWarlord([{ key: "a", rule: "never", chosen: true }]), null);
});

test("a must-be-Warlord character takes the title from everyone else", () => {
  assert.equal(effectiveWarlord([
    { key: "a", rule: "can", chosen: true },
    { key: "b", rule: "must", chosen: false },
  ]), "b");
  assert.equal(effectiveWarlord([
    { key: "a", rule: "must", chosen: false },
    { key: "b", rule: "must", chosen: true },
  ]), "b");
});
