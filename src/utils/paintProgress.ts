// How far along the painting is: per Paint Tracker mini, across the whole collection,
// and for an army in the army builder (a unit links to a mini by name or by hand).

import { findMatchingMini, PAINT_RECORDS_KEY, type CustomImages } from "./customImages";

export const UNIT_TYPES = [
    "Character", "Battleline", "Infantry", "Vehicle", "Monster",
    "Mounted", "Beast", "Swarm", "Fortification", "Other",
] as const;

/** The steps a model goes through, in order. "Painted" is what the progress counts as painted. */
export const STAGES = [
    { id: "built", label: "Built" },
    { id: "primed", label: "Primed" },
    { id: "basecoat", label: "Base coated" },
    { id: "painted", label: "Painted" },
    { id: "based", label: "Based" },
] as const;

export type StageId = (typeof STAGES)[number]["id"];
/** Models that have reached each stage. A later stage never has more than an earlier one. */
export type StageCounts = Record<StageId, number>;

/** The bits of a Paint Tracker record that progress needs. */
export interface ProgressRecord {
    id: string;
    name: string;
    faction: string;
    unitType?: string;
    /** Models in the unit. Missing means one. */
    modelCount?: number;
    /** Kept equal to stages.painted, so older code and backups still read it. */
    modelsPainted?: number;
    stages?: Partial<StageCounts>;
}

const clampCount = (value: unknown, models: number) => Math.min(models, Math.max(0, Math.floor(Number(value) || 0)));

/**
 * Models at each stage. Records from before stages existed only have modelsPainted:
 * those models count as having reached every stage.
 */
export function recordStages(record: Pick<ProgressRecord, "modelCount" | "modelsPainted" | "stages">): StageCounts {
    const models = Math.max(1, Math.floor(Number(record.modelCount) || 1));
    const counts = {} as StageCounts;
    let previous = models;
    for (const { id } of STAGES) {
        const raw = record.stages ? record.stages[id] : record.modelsPainted;
        counts[id] = Math.min(previous, clampCount(raw, models));
        previous = counts[id];
    }
    return counts;
}

/** Sets one stage's count, raising earlier stages and lowering later ones so the order still holds. */
export function setStage(counts: StageCounts, stage: StageId, value: number, models: number): StageCounts {
    const target = clampCount(value, models);
    const index = STAGES.findIndex((s) => s.id === stage);
    const next = { ...counts };
    STAGES.forEach(({ id }, i) => {
        if (i < index) next[id] = Math.max(Math.min(next[id], models), target);
        else if (i === index) next[id] = target;
        else next[id] = Math.min(next[id], target);
    });
    return next;
}

/** Models whose furthest stage is each one, plus those not started, for a stacked bar. */
export function stageSegments(counts: StageCounts, models: number): { notStarted: number; segments: Array<{ id: StageId; label: string; models: number }> } {
    const segments = STAGES.map((stage, i) => {
        const next = STAGES[i + 1];
        return { id: stage.id, label: stage.label, models: counts[stage.id] - (next ? counts[next.id] : 0) };
    });
    return { notStarted: models - counts.built, segments };
}

export interface Progress {
    models: number;
    painted: number;
    units: number;
    /** Units with every model painted. */
    unitsDone: number;
}

const empty = (): Progress => ({ models: 0, painted: 0, units: 0, unitsDone: 0 });

/** A record's model count (at least one) and painted models (never more than that). */
export function recordModels(record: Pick<ProgressRecord, "modelCount" | "modelsPainted" | "stages">): { models: number; painted: number } {
    const models = Math.max(1, Math.floor(Number(record.modelCount) || 1));
    return { models, painted: recordStages(record).painted };
}

function add(total: Progress, models: number, painted: number) {
    total.models += models;
    total.painted += painted;
    total.units += 1;
    if (painted >= models) total.unitsDone += 1;
}

/** Totals for the whole collection, and per unit type (records without one count as "Other"). */
export function collectionProgress(records: ProgressRecord[]): { total: Progress; byType: Array<Progress & { type: string }>; stages: StageCounts } {
    const total = empty();
    const types = new Map<string, Progress>();
    const stages = Object.fromEntries(STAGES.map((s) => [s.id, 0])) as StageCounts;
    for (const record of records) {
        const { models, painted } = recordModels(record);
        const counts = recordStages(record);
        for (const { id } of STAGES) stages[id] += counts[id];
        add(total, models, painted);
        const type = record.unitType || "Other";
        if (!types.has(type)) types.set(type, empty());
        add(types.get(type)!, models, painted);
    }
    const order = (type: string) => {
        const i = (UNIT_TYPES as readonly string[]).indexOf(type);
        return i === -1 ? UNIT_TYPES.length : i;
    };
    const byType = [...types].map(([type, p]) => ({ type, ...p })).sort((a, b) => order(a.type) - order(b.type) || a.type.localeCompare(b.type));
    return { total, byType, stages };
}

/** Every Paint Tracker record, photo or not. */
export function loadProgressRecords(): ProgressRecord[] {
    try {
        const raw: unknown = JSON.parse(localStorage.getItem(PAINT_RECORDS_KEY) || "[]");
        if (!Array.isArray(raw)) return [];
        return raw
            .filter((r) => r && typeof r.id === "string")
            .map((r) => ({
                id: r.id, name: String(r.name ?? ""), faction: String(r.faction ?? ""),
                unitType: typeof r.unitType === "string" ? r.unitType : undefined,
                modelCount: typeof r.modelCount === "number" ? r.modelCount : undefined,
                modelsPainted: typeof r.modelsPainted === "number" ? r.modelsPainted : undefined,
            }));
    } catch {
        return [];
    }
}

/** A unit or character in the army, with how many models it fields. */
export interface ArmyEntry {
    id: string;
    name: string;
    faction: string;
    models: number;
}

/**
 * How much of an army is painted. Each entry uses the mini picked for it in "Your images", or else the mini
 * named after it. A mini painted further than the army needs counts only as many models as the army fields.
 */
export function armyProgress(entries: ArmyEntry[], records: ProgressRecord[], custom: CustomImages, knownFactions: string[] = []): Progress & { linked: number; details: EntryProgress[] } {
    const total = { ...empty(), linked: 0, details: [] as EntryProgress[] };
    for (const entry of entries) {
        const models = Math.max(1, entry.models);
        const chosen = custom[entry.id];
        const record = (chosen?.source === "paint" && records.find((r) => r.id === chosen.recordId))
            || findMatchingMini(entry.name, entry.faction, records, knownFactions);
        if (record) total.linked += 1;
        const painted = record ? Math.min(models, recordModels(record).painted) : 0;
        add(total, models, painted);
        total.details.push({ name: entry.name, models, painted, from: record ? record.name || "Untitled Miniature" : undefined });
    }
    return total;
}

/** One army entry's share of armyProgress(): which mini it counts, if any. */
export interface EntryProgress {
    name: string;
    models: number;
    painted: number;
    /** The Paint Tracker mini's name, or undefined when none is linked. */
    from?: string;
}

/** The "Painted" tooltip: one line per unit, e.g. "Intercessor Squad: 1 / 10 (from Single man)". */
export function progressBreakdown(details: EntryProgress[]): string {
    return details
        .map((d) => `${d.name}: ${d.painted} / ${d.models}${d.from ? ` (from ${d.from})` : " (no Paint Tracker mini)"}`)
        .join("\n");
}

/**
 * A warning when a linked mini's model count doesn't match the unit's, since only as many models
 * as the unit has can count as painted. Undefined when they match.
 */
export function modelMismatch(mini: Pick<ProgressRecord, "modelCount" | "modelsPainted">, unitModels: number): string | undefined {
    const { models } = recordModels(mini);
    if (models === unitModels) return undefined;
    const counted = Math.min(unitModels, recordModels(mini).painted);
    return `This mini has ${models} model${models !== 1 ? "s" : ""} and the unit has ${unitModels}, so ${counted} count${counted !== 1 ? "" : "s"} as painted.`;
}
