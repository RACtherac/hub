// How far along the painting is: per Paint Tracker mini, across the whole collection,
// and for an army in the army builder (a unit links to a mini by name or by hand).

import { findMatchingMini, type CustomImages } from "./customImages";
import { getPaintRecords } from "./paintTrackerStorage";

export const UNIT_TYPES = [
    "Character", "Battleline", "Infantry", "Vehicle", "Monster",
    "Mounted", "Beast", "Swarm", "Fortification", "Epic Hero", "Other",
] as const;

/** The steps a model goes through, in order. "Painted" is what the progress counts as painted. */
export const STAGES = [
    { id: "built", label: "Built" },
    { id: "primed", label: "Primed" },
   // { id: "basecoat", label: "Base coated" },
    { id: "based", label: "Based" },
    { id: "painted", label: "Battle Ready" },
    { id: "finished", label: "Finished" },

] as const;

export type StageId = (typeof STAGES)[number]["id"];
/** Number of models that have independently reached each stage. */
export type StageCounts = Record<StageId, number>;

/** The bits of a Paint Tracker record that progress needs. */
export interface ProgressRecord {
    id: string;
    name: string;
    faction: string;
    unitType?: string;
    recipeOnly?: boolean;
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
    for (const { id } of STAGES) {
        const raw = record.stages ? record.stages[id] : record.modelsPainted;
        counts[id] = clampCount(raw, models);
    }
    return counts;
}

/** Sets one stage's count, raising earlier stages and lowering later ones so the order still holds. */
export function setStage(counts: StageCounts, stage: StageId, value: number, models: number): StageCounts {
    return { ...counts, [stage]: clampCount(value, models) };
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
export function recordModels(record: Pick<ProgressRecord, "recipeOnly" | "modelCount" | "modelsPainted" | "stages">): { models: number; painted: number } {
    if (record.recipeOnly) return { models: 1, painted: 0 };
    const models = Math.max(1, Math.floor(Number(record.modelCount) || 1));
    return { models, painted: recordStages(record).painted };
}

/** A mini's proportion of models that reached one stage; recipe-only entries have no stage progress. */
export function stageProgressRatio(record: ProgressRecord, stage: StageId): number {
    if (record.recipeOnly) return 0;
    return recordStages(record)[stage] / recordModels(record).models;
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
export async function loadProgressRecords(): Promise<ProgressRecord[]> {
    const raw = await getPaintRecords<Record<string, unknown>>();
    return raw
        .filter((r) => typeof r.id === "string")
        .map((r) => ({
            id: String(r.id), name: String(r.name ?? ""), faction: String(r.faction ?? ""),
            unitType: typeof r.unitType === "string" ? r.unitType : undefined,
            recipeOnly: r.recipeOnly === true,
            modelCount: typeof r.modelCount === "number" ? r.modelCount : undefined,
            modelsPainted: typeof r.modelsPainted === "number" ? r.modelsPainted : undefined,
        }));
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
