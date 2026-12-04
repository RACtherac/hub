// A log of models painted over time, and an optional goal ("20 models this month").

export const HISTORY_KEY = "paint-tracker-history";
export const GOAL_KEY = "paint-tracker-goal";
/** Oldest entries are dropped beyond this, so the log can't fill the browser's storage. */
const MAX_ENTRIES = 5000;

/** One change to a mini's painted count. painted is negative when a count was corrected down. */
export interface HistoryEntry {
    date: string;
    recordId: string;
    painted: number;
}

export interface PaintGoal {
    models: number;
    period: "week" | "month";
}

export function loadHistory(): HistoryEntry[] {
    try {
        const raw: unknown = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
        if (!Array.isArray(raw)) return [];
        return raw.filter((e) => e && typeof e.date === "string" && typeof e.recordId === "string" && typeof e.painted === "number");
    } catch {
        return [];
    }
}

/** The history with a new entry when the painted count changed; the same array when it didn't. */
export function withChange(history: HistoryEntry[], recordId: string, before: number, after: number, now = new Date()): HistoryEntry[] {
    const painted = after - before;
    if (!painted) return history;
    return [...history, { date: now.toISOString(), recordId, painted }].slice(-MAX_ENTRIES);
}

export function saveHistory(history: HistoryEntry[]): void {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch { /* storage full: history is a nice-to-have */ }
}

export function loadGoal(): PaintGoal | null {
    try {
        const raw = JSON.parse(localStorage.getItem(GOAL_KEY) || "null");
        if (raw && typeof raw.models === "number" && raw.models > 0 && (raw.period === "week" || raw.period === "month")) return raw;
    } catch { /* fall through */ }
    return null;
}

export function saveGoal(goal: PaintGoal | null): void {
    try {
        if (goal) localStorage.setItem(GOAL_KEY, JSON.stringify(goal));
        else localStorage.removeItem(GOAL_KEY);
    } catch { /* storage full */ }
}

/** Monday 00:00 of the week the date is in, local time. */
export function startOfWeek(date: Date): Date {
    const day = (date.getDay() + 6) % 7; // Monday = 0
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() - day);
}

function startOfPeriod(period: PaintGoal["period"], now: Date): Date {
    return period === "week" ? startOfWeek(now) : new Date(now.getFullYear(), now.getMonth(), 1);
}

/** Net models painted from `from` (inclusive) to `to` (exclusive), never below zero. */
function paintedBetween(history: HistoryEntry[], from: Date, to: Date): number {
    let sum = 0;
    for (const entry of history) {
        const t = Date.parse(entry.date);
        if (t >= from.getTime() && t < to.getTime()) sum += entry.painted;
    }
    return Math.max(0, sum);
}

/** Models painted so far this week or month. */
export function goalProgress(history: HistoryEntry[], goal: PaintGoal, now = new Date()): { painted: number; target: number; reached: boolean } {
    const painted = paintedBetween(history, startOfPeriod(goal.period, now), new Date(now.getTime() + 1));
    return { painted, target: goal.models, reached: painted >= goal.models };
}

/** Models painted in each of the last `weeks` weeks, oldest first, the current week last. */
export function weeklyTotals(history: HistoryEntry[], weeks = 12, now = new Date()): Array<{ start: Date; painted: number }> {
    const current = startOfWeek(now);
    return Array.from({ length: weeks }, (_, i) => {
        const start = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 7 * (weeks - 1 - i));
        const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7);
        return { start, painted: paintedBetween(history, start, end) };
    });
}
