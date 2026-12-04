import type { LaterUnitsPoints } from "../types/warhammer";

interface Priced {
  points?: number;
  pointsByModelCount?: Record<number, number>;
  laterUnitsPoints?: LaterUnitsPoints;
}

/**
 * Base cost of one copy of a datasheet (before wargear). `nth` is which copy
 * this is in the army (1 = first); from `laterUnitsPoints.fromUnit` onward the
 * later-units price applies.
 */
export function datasheetPoints(sheet: Priced, nth: number, modelCount?: number): number {
  const byCount = (table?: Record<number, number>) => (modelCount === undefined ? undefined : table?.[modelCount]);
  const base = byCount(sheet.pointsByModelCount) ?? sheet.points ?? 0;
  const later = sheet.laterUnitsPoints;
  if (!later || nth < later.fromUnit) return base;
  return byCount(later.pointsByModelCount) ?? later.points ?? base;
}

interface ArmySlots {
  armyUnits: { id: number; unitId: string; attachedCharacter?: string; attachedCharacter2?: string; attachedUnit?: string }[];
  armyCharacters: { id: number; characterId: string }[];
}

export interface UnitOrdinals { unit: number; character: number; character2: number; attachedUnit: number }

/**
 * Numbers every copy of each datasheet in list order: deployed units and what
 * is attached to them first, then standalone characters. 0 = empty slot.
 */
export function datasheetOrdinals({ armyUnits, armyCharacters }: ArmySlots) {
  const seen = new Map<string, number>();
  const next = (id?: string) => {
    if (!id) return 0;
    const n = (seen.get(id) ?? 0) + 1;
    seen.set(id, n);
    return n;
  };
  const units = new Map<number, UnitOrdinals>();
  for (const u of armyUnits) {
    units.set(u.id, { unit: next(u.unitId), character: next(u.attachedCharacter), character2: next(u.attachedCharacter2), attachedUnit: next(u.attachedUnit) });
  }
  const characters = new Map<number, number>();
  for (const c of armyCharacters) characters.set(c.id, next(c.characterId));
  return { units, characters };
}
