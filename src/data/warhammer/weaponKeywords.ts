// Short explanations of 40k (10th edition) weapon abilities and core unit
// abilities, shown on hover and in the builder's Keywords glossary.
// Keywords with a value ("RAPID FIRE 2", "ANTI-INFANTRY 4+") are matched by
// pattern and the value is filled into the text.

import { describeCondition, splitCondition } from "../../utils/keywordCondition";

export type KeywordGroup = "weapon" | "core";

interface KeywordRule {
  /** How it's listed in the glossary, with X/Y for values. */
  name: string;
  group: KeywordGroup;
  match: RegExp;
  explain: (m: string[]) => string;
  /** Values used to fill the explanation for the glossary. */
  sample?: string[];
}

const RULES: KeywordRule[] = [
  // ── Weapon abilities ──────────────────────────────────────────────────
  { name: "ANTI-KEYWORD X+", group: "weapon", match: /^ANTI-(.+) (\d)\+$/, sample: ["", "KEYWORD", "X"], explain: (m) => `Wound rolls of an unmodified ${m[2]}+ against ${m[1]} units are Critical Wounds.` },
  { name: "ASSAULT", group: "weapon", match: /^ASSAULT$/, explain: () => "Can be shot even if the unit Advanced this turn." },
  { name: "BLAST", group: "weapon", match: /^BLAST$/, explain: () => "+1 Attack for every 5 models in the target unit (rounding down). Can't target a unit that is in Engagement Range of your own units." },
  { name: "BLAST X", group: "weapon", match: /^BLAST (\d+)$/, sample: ["", "X"], explain: (m) => `+${m[1]} Attack${m[1] === "1" ? "" : "s"} for every 5 models in the target unit (rounding down). Can't target a unit that is in Engagement Range of your own units.` },
  { name: "CLEAVE X", group: "weapon", match: /^CLEAVE (\d+)$/, sample: ["", "X"], explain: (m) => `If all of this weapon's attacks target one unit: +${m[1]} Attack${m[1] === "1" ? "" : "s"} for every 5 models in that unit (rounding down).` },
  { name: "CONVERSION", group: "weapon", match: /^CONVERSION$/, explain: () => "Critical Hits on 4+ instead of 6 when the target is more than 12\" away." },
  { name: "DEVASTATING WOUNDS", group: "weapon", match: /^DEVASTATING WOUNDS$/, explain: () => "Critical Wounds (unmodified 6s to Wound) can't be saved against, not even with an invulnerable save." },
  { name: "EXTRA ATTACKS", group: "weapon", match: /^EXTRA ATTACKS$/, explain: () => "Used in addition to the bearer's other melee weapon, not instead of it. Its Attacks can't be modified." },
  { name: "HAZARDOUS", group: "weapon", match: /^HAZARDOUS$/, explain: () => "After using it, roll a D6 for each Hazardous weapon. On a 1 a model is destroyed (Characters, Monsters and Vehicles take 3 mortal wounds instead)." },
  { name: "HEAVY", group: "weapon", match: /^HEAVY$/, explain: () => "+1 to Hit if the unit Remained Stationary this turn." },
  { name: "IGNORES COVER", group: "weapon", match: /^IGNORES COVER$/, explain: () => "The target doesn't get the Benefit of Cover against these attacks." },
  { name: "INDIRECT FIRE", group: "weapon", match: /^INDIRECT FIRE$/, explain: () => "Can target units that aren't visible. If none of the target is visible: -1 to Hit and the target has the Benefit of Cover." },
  { name: "LANCE", group: "weapon", match: /^LANCE$/, explain: () => "+1 to Wound if the bearer made a Charge move this turn." },
  { name: "LETHAL HITS", group: "weapon", match: /^LETHAL HITS$/, explain: () => "Critical Hits (unmodified 6s to Hit) automatically wound." },
  { name: "MELTA X", group: "weapon", match: /^MELTA (\S+)$/, sample: ["", "X"], explain: (m) => `+${m[1]} Damage when the target is within half range.` },
  { name: "ONE SHOT", group: "weapon", match: /^ONE SHOT$/, explain: () => "Can only be shot once per battle." },
  { name: "PISTOL", group: "weapon", match: /^PISTOL$/, explain: () => "Can be shot while in Engagement Range, but only at an enemy unit it is engaged with. Unless the bearer is a Monster or Vehicle, it shoots either its Pistols or its other weapons, not both." },
  { name: "PRECISION", group: "weapon", match: /^PRECISION$/, explain: () => "Attacks can be allocated to a visible Character in an attached unit, instead of to the bodyguard." },
  { name: "PSYCHIC", group: "weapon", match: /^PSYCHIC$/, explain: () => "A Psychic attack. Some rules and abilities only affect, or protect against, Psychic attacks." },
  { name: "RAPID FIRE X", group: "weapon", match: /^RAPID FIRE (\S+)$/, sample: ["", "X"], explain: (m) => `+${m[1]} Attacks when the target is within half range.` },
  { name: "SUSTAINED HITS X", group: "weapon", match: /^SUSTAINED HITS (\S+)$/, sample: ["", "X"], explain: (m) => `Critical Hits (unmodified 6s to Hit) score ${m[1]} extra hit${m[1] === "1" ? "" : "s"}.` },
  { name: "TORRENT", group: "weapon", match: /^TORRENT$/, explain: () => "Hits automatically, no Hit roll." },
  { name: "TWIN-LINKED", group: "weapon", match: /^TWIN-LINKED$/, explain: () => "Re-roll the Wound roll." },

  // ── Core unit abilities ───────────────────────────────────────────────
  { name: "DAMAGED X", group: "core", match: /^DAMAGED (\d+)$/, sample: ["", "X"], explain: (m) => `While this model has ${m[1]} or fewer wounds remaining, it is damaged: its attacks have -1 to Hit rolls.` },
  { name: "DEADLY DEMISE X", group: "core", match: /^DEADLY DEMISE (\S+)$/, sample: ["", "X"], explain: (m) => `When this model is destroyed, roll a D6. On a 6, each unit within 6" suffers ${m[1]} mortal wounds.` },
  { name: "DEEP STRIKE", group: "core", match: /^DEEP STRIKE$/, explain: () => "Can start in Reserves and arrive in your Reinforcements step anywhere more than 9\" from all enemy models." },
  { name: "FEEL NO PAIN X+", group: "core", match: /^FEEL NO PAIN (\d)\+$/, sample: ["", "X"], explain: (m) => `Each time a model would lose a wound, roll a D6. On a ${m[1]}+ that wound is not lost.` },
  { name: "FIGHTS FIRST", group: "core", match: /^FIGHTS FIRST$/, explain: () => "Fights in the Fights First step, before units that don't have this ability." },
  { name: "FIRING DECK X", group: "core", match: /^FIRING DECK (\S+)$/, sample: ["", "X"], explain: (m) => `When this transport shoots, pick up to ${m[1]} embarked models. The transport can use one ranged weapon from each of them.` },
  { name: "HOVER", group: "core", match: /^HOVER$/, explain: () => "When this aircraft is set up, it can switch to Hover mode for the battle. Its Move becomes 20\", and it loses the Aircraft rules." },
  { name: "INFILTRATORS", group: "core", match: /^INFILTRATORS$/, explain: () => "Can be deployed anywhere more than 9\" from the enemy deployment zone and all enemy models." },
  { name: "LEADER", group: "core", match: /^LEADER$/, explain: () => "Before the battle, can be attached to one of the units listed on its datasheet to form an Attached unit." },
  { name: "LONE OPERATIVE", group: "core", match: /^LONE OPERATIVE$/, explain: () => "Can't be targeted by ranged attacks unless the attacker is within 12\" (unless it is part of an Attached unit)." },
  { name: "SCOUTS X\"", group: "core", match: /^SCOUTS (\S+?)"?$/, sample: ["", "X"], explain: (m) => `Before the first turn, can make a Normal move of up to ${m[1]}".` },
  { name: "STEALTH", group: "core", match: /^STEALTH$/, explain: () => "Ranged attacks that target this unit get -1 to Hit (if every model has Stealth)." },
];

export function explainKeyword(keyword: string): string | undefined {
  const { base, condition } = splitCondition(keyword.trim().replace(/^\[|\]$/g, ""));
  const upper = base.toUpperCase();
  for (const rule of RULES) {
    const m = upper.match(rule.match);
    if (m) {
      const text = rule.explain([...m]);
      return condition ? `${text} ${describeCondition(condition)}` : text;
    }
  }
  return undefined;
}

export interface GlossaryEntry {
  name: string;
  group: KeywordGroup;
  explanation: string;
}

export const KEYWORD_GLOSSARY: GlossaryEntry[] = RULES.map((rule) => ({
  name: rule.name,
  group: rule.group,
  explanation: rule.explain(rule.sample ?? []),
}));

// Finds keywords inside ability text. Matches [BRACKETED] keywords and
// UPPERCASE ones; plain words like "heavy" or "assault" are left alone.
const TEXT_PATTERN = new RegExp(
  [
    String.raw`\[[^\]]+\]`,
    String.raw`\b(?:ANTI-[A-Z]+ \d\+|RAPID FIRE [0-9D+]+|SUSTAINED HITS [0-9D+]+|BLAST \d+|CLEAVE \d+|MELTA [0-9D+]+|DEADLY DEMISE [0-9D+]+|DAMAGED \d+|FEEL NO PAIN \d\+|FIRING DECK \d+|SCOUTS \d+"|LETHAL HITS|DEVASTATING WOUNDS|TWIN-LINKED|IGNORES COVER|INDIRECT FIRE|EXTRA ATTACKS|ONE SHOT|DEEP STRIKE|FIGHTS FIRST|LONE OPERATIVE|ASSAULT|HEAVY|PISTOL|BLAST|TORRENT|LANCE|PRECISION|HAZARDOUS|CONVERSION|INFILTRATORS|STEALTH)(?![A-Za-z0-9])`,
    String.raw`\b(?:Deep Strike|Feel No Pain \d\+|Lone Operative|Deadly Demise [0-9D+]+|Fights First|Firing Deck \d+)(?![A-Za-z0-9])`,
  ].join("|"),
  "g",
);

export type TextPart = { text: string } | { keyword: string };

export function splitKeywords(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const m of text.matchAll(TEXT_PATTERN)) {
    const raw = m[0];
    const keyword = raw.replace(/^\[|\]$/g, "");
    if (!explainKeyword(keyword)) continue;
    const at = m.index ?? 0;
    if (at > last) parts.push({ text: text.slice(last, at) });
    parts.push({ keyword });
    last = at + raw.length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
