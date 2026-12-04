import { useState } from "react";
import { STAGES, setStage, stageSegments, type StageCounts, type StageId } from "../../utils/paintProgress";
import { goalProgress, weeklyTotals, type HistoryEntry, type PaintGoal } from "../../utils/paintHistory";

// Later stages are darker steps of the accent: one hue, light → dark, because the stages are ordered.
const STAGE_SHADE: Record<StageId, number> = { built: 0.25, primed: 0.4, basecoat: 0.55, painted: 0.78, based: 1 };

/** One bar split by how far each model has got. */
export function StageBar({ counts, models, legend = false }: { counts: StageCounts; models: number; legend?: boolean }) {
  const { notStarted, segments } = stageSegments(counts, models);
  const summary = [...segments.filter((s) => s.models).map((s) => `${s.models} ${s.label.toLowerCase()}`), notStarted ? `${notStarted} not started` : ""]
    .filter(Boolean).join(", ");
  return (
    <div className="pt-stage">
      <div className="pt-stage-bar" role="img" aria-label={`Of ${models} models: ${summary}`} title={summary}>
        {segments.map((s) => s.models > 0 && (
          <span key={s.id} className="pt-stage-seg" style={{ flexGrow: s.models, opacity: STAGE_SHADE[s.id] }} />
        ))}
        {notStarted > 0 && <span className="pt-stage-seg pt-stage-empty" style={{ flexGrow: notStarted }} />}
      </div>
      {legend && (
        <ul className="pt-stage-legend">
          {STAGES.map((s) => (
            <li key={s.id}>
              <span className="pt-stage-swatch" style={{ opacity: STAGE_SHADE[s.id] }} />
              {s.label} <strong>{counts[s.id]}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** A row per stage with − / + and "all". Changing one stage keeps the others in order. */
export function StageEditor({ counts, models, onChange }: { counts: StageCounts; models: number; onChange: (next: StageCounts) => void }) {
  const set = (id: StageId, value: number) => onChange(setStage(counts, id, value, models));
  return (
    <div className="pt-stage-editor">
      {STAGES.map((s) => (
        <div key={s.id} className="pt-stage-row">
          <span className="pt-stage-row-label">{s.label}</span>
          <button type="button" className="pt-step-btn" aria-label={`One fewer ${s.label.toLowerCase()}`} disabled={counts[s.id] <= 0} onClick={() => set(s.id, counts[s.id] - 1)}>−</button>
          <span className="pt-stage-row-count">{counts[s.id]} / {models}</span>
          <button type="button" className="pt-step-btn" aria-label={`One more ${s.label.toLowerCase()}`} disabled={counts[s.id] >= models} onClick={() => set(s.id, counts[s.id] + 1)}>+</button>
          <button type="button" className="pt-step-btn pt-step-all" disabled={counts[s.id] >= models} onClick={() => set(s.id, models)}>all</button>
        </div>
      ))}
    </div>
  );
}

const shortDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

/** Models painted per week for the last 12 weeks: one series, so no legend; hover a bar for its value. */
function WeeklyChart({ history }: { history: HistoryEntry[] }) {
  const weeks = weeklyTotals(history, 12);
  const max = Math.max(1, ...weeks.map((w) => w.painted));
  const [hover, setHover] = useState<number | null>(null);
  const total = weeks.reduce((sum, w) => sum + w.painted, 0);
  return (
    <figure className="pt-chart">
      <figcaption className="pt-chart-title">
        Models painted per week <span>· {total} in the last 12 weeks</span>
      </figcaption>
      <div className="pt-chart-plot">
        <span className="pt-chart-max">{max}</span>
        <div className="pt-chart-bars" onMouseLeave={() => setHover(null)}>
          {total === 0 && (
            <p className="pt-chart-empty">
              Nothing painted yet in these weeks. Press +1 on a mini, or raise its Painted stage, and it shows up here.
            </p>
          )}
          {weeks.map((w, i) => (
            <div
              key={w.start.toISOString()}
              className={hover === i ? "pt-chart-col is-hover" : "pt-chart-col"}
              onMouseEnter={() => setHover(i)}
              aria-label={`Week of ${shortDate(w.start)}: ${w.painted} models`}
              role="img"
            >
              <div className="pt-chart-bar" style={{ height: `${(w.painted / max) * 100}%` }} />
              {hover === i && (
                <div className="pt-chart-tip" role="tooltip">
                  Week of {shortDate(w.start)}<strong>{w.painted} model{w.painted !== 1 ? "s" : ""}</strong>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="pt-chart-axis">
        <span>{shortDate(weeks[0].start)}</span>
        <span>this week</span>
      </div>
      <table className="pt-visually-hidden">
        <caption>Models painted per week</caption>
        <tbody>
          {weeks.map((w) => <tr key={w.start.toISOString()}><th>{shortDate(w.start)}</th><td>{w.painted}</td></tr>)}
        </tbody>
      </table>
    </figure>
  );
}

/** The painting goal for this week or month, with a form to set or clear it, and the weekly chart. */
export function GoalPanel({ history, goal, onGoalChange }: { history: HistoryEntry[]; goal: PaintGoal | null; onGoalChange: (goal: PaintGoal | null) => void }) {
  const [editing, setEditing] = useState(false);
  const [models, setModels] = useState(goal?.models ?? 10);
  const [period, setPeriod] = useState<PaintGoal["period"]>(goal?.period ?? "month");
  const progress = goal ? goalProgress(history, goal) : null;

  return (
    <div className="pt-goal-panel">
      <div className="pt-goal">
        <p className="pt-recipe-label">// goal</p>
        {editing ? (
          <form
            className="pt-goal-form"
            onSubmit={(e) => { e.preventDefault(); onGoalChange({ models: Math.max(1, models), period }); setEditing(false); }}
          >
            <span>Paint</span>
            <input className="pt-input" type="number" min={1} value={models} onChange={(e) => setModels(Number(e.target.value) || 1)} aria-label="Models" />
            <span>models a</span>
            <select className="pt-input" value={period} onChange={(e) => setPeriod(e.target.value as PaintGoal["period"])} aria-label="Period">
              <option value="week">week</option>
              <option value="month">month</option>
            </select>
            <button type="submit" className="pt-io-btn">save</button>
            {goal && <button type="button" className="pt-io-btn" onClick={() => { onGoalChange(null); setEditing(false); }}>remove</button>}
            <button type="button" className="pt-io-btn" onClick={() => setEditing(false)}>cancel</button>
          </form>
        ) : progress && goal ? (
          <>
            <p className="pt-progress-big">
              {progress.painted}<span> / {progress.target} models this {goal.period}{progress.reached ? " · ✓ reached" : ""}</span>
            </p>
            <div className="pt-progress-bar"><div className="pt-progress-fill" style={{ width: `${Math.min(100, (progress.painted / progress.target) * 100)}%` }} /></div>
            <button type="button" className="pt-link-btn" onClick={() => setEditing(true)}>change goal</button>
          </>
        ) : (
          <>
            <p className="pt-progress-sub">No goal set. A goal counts the models you paint this week or month.</p>
            <button type="button" className="pt-io-btn" onClick={() => setEditing(true)}>set a goal</button>
          </>
        )}
      </div>
      <WeeklyChart history={history} />
    </div>
  );
}
