// Conditional weapon keywords, written as "KEYWORD: CONDITION", for example
// "DEVASTATING WOUNDS: INFANTRY" or "SUSTAINED HITS 1: non-MONSTER/VEHICLE".
// The condition lists target keywords split by "/" (any of them); a leading
// "non-" means the keyword applies to targets with none of them.

export interface KeywordCondition {
    negated: boolean;
    keywords: string[];
}

export function splitCondition(raw: string): { base: string; condition?: KeywordCondition } {
    const at = raw.indexOf(":");
    if (at < 0) return { base: raw.trim() };

    const base = raw.slice(0, at).trim();
    let text = raw.slice(at + 1).trim();
    const negated = /^non-/i.test(text);
    if (negated) text = text.slice(4);
    const keywords = text.split("/").map((k) => k.trim().toUpperCase()).filter(Boolean);
    return keywords.length ? { base, condition: { negated, keywords } } : { base };
}

export function conditionMet(condition: KeywordCondition | undefined, targetKeywords: string[]): boolean {
    if (!condition) return true;
    const target = targetKeywords.map((k) => k.toUpperCase());
    const any = condition.keywords.some((k) => target.includes(k));
    return condition.negated ? !any : any;
}

export function describeCondition(condition: KeywordCondition): string {
    const list = condition.keywords.join(" or ");
    return condition.negated ? `Only against targets that aren't ${list}.` : `Only against ${list} targets.`;
}
