/**
 * Warlord rules for the army builder.
 *
 * Every CHARACTER can be the Warlord unless its datasheet says otherwise:
 * - "never": "This model cannot be (selected as) your WARLORD."
 * - "must":  "Supreme Commander" / "If this model is in your army, it must be your WARLORD."
 * A datasheet can also state it outright with `warlord: "never" | "must"`, which wins over the text.
 */
export type WarlordRule = "can" | "never" | "must";

interface WarlordSource {
  warlord?: "never" | "must";
  abilities?: { name: string; description: string }[];
  keywords?: string[];
}

const NEVER = /cannot be (?:selected as )?your warlord/i;
const MUST = /must be your warlord/i;

export function warlordRule(source: WarlordSource): WarlordRule {
  if (source.warlord) return source.warlord;
  const abilities = source.abilities ?? [];
  if (abilities.some((a) => NEVER.test(a.description))) return "never";
  if (abilities.some((a) => /^supreme commander$/i.test(a.name.trim()) || MUST.test(a.description))) return "must";
  if (source.keywords?.some((k) => k.toUpperCase() === "SUPREME COMMANDER")) return "must";
  return "can";
}

/** One character in the army that could hold the Warlord title. `key` is unique within the army. */
export interface WarlordSlot {
  key: string;
  rule: WarlordRule;
  chosen: boolean;
}

/**
 * The key of the army's Warlord, or null if none is picked.
 * A "must" character always takes it (the first one, if several are in the list);
 * otherwise it is the chosen character, as long as that character is allowed to be Warlord.
 */
export function effectiveWarlord(slots: WarlordSlot[]): string | null {
  const musts = slots.filter((s) => s.rule === "must");
  if (musts.length) return (musts.find((s) => s.chosen) ?? musts[0]).key;
  return slots.find((s) => s.chosen && s.rule === "can")?.key ?? null;
}
