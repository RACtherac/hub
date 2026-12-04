import { test } from "node:test";
import assert from "node:assert/strict";
import { datasheetOrdinals, datasheetPoints } from "./armyPoints";

const raveners = { points: 165, laterUnitsPoints: { fromUnit: 3, points: 175 } };

test("later-units price applies from the given copy onward", () => {
  assert.equal(datasheetPoints(raveners, 1), 165);
  assert.equal(datasheetPoints(raveners, 2), 165);
  assert.equal(datasheetPoints(raveners, 3), 175);
  assert.equal(datasheetPoints(raveners, 4), 175);
});

test("datasheets without later-units pricing are unchanged", () => {
  assert.equal(datasheetPoints({ points: 80 }, 5), 80);
  assert.equal(datasheetPoints({ points: 45, pointsByModelCount: { 11: 45, 22: 90 } }, 3, 22), 90);
});

test("model-count pricing for later units", () => {
  const sheet = { pointsByModelCount: { 5: 100, 10: 200 }, laterUnitsPoints: { fromUnit: 2, pointsByModelCount: { 5: 110, 10: 220 } } };
  assert.equal(datasheetPoints(sheet, 1, 10), 200);
  assert.equal(datasheetPoints(sheet, 2, 10), 220);
});

test("copies are counted across attached and standalone slots, in list order", () => {
  const { units, characters } = datasheetOrdinals({
    armyUnits: [
      { id: 1, unitId: "raveners", attachedCharacter: "hyperadapted-raveners" },
      { id: 2, unitId: "raveners" },
    ],
    armyCharacters: [
      { id: 10, characterId: "hyperadapted-raveners" },
      { id: 11, characterId: "hyperadapted-raveners" },
    ],
  });
  assert.deepEqual(units.get(1), { unit: 1, character: 1, character2: 0, attachedUnit: 0 });
  assert.deepEqual(units.get(2), { unit: 2, character: 0, character2: 0, attachedUnit: 0 });
  assert.equal(characters.get(10), 2);
  assert.equal(characters.get(11), 3);
});
