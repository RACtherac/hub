import type { ModelStats, UnitStats } from "../../../types/warhammer";

export interface Statted {
  stats?: UnitStats;
  modelStats?: ModelStats[];
  coreAbilities?: string[];
}

// True if there is a statline (single or per model type) or core abilities to show.
export function hasStatline(x: Statted | null | undefined): boolean {
  return !!x && (!!x.stats || !!x.modelStats?.length || !!x.coreAbilities?.length);
}
