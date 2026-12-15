import { historyOf, yearsAgo } from "../../utils/dmHistory";
import type { World } from "../../utils/dmWorld";
import { useWorldNav } from "./worldNav";

// =====================================
// World Builder: small shared pieces
// =====================================

export interface ChipItem {
    id: string;
    label: string;
    color?: string;
}

interface ToggleChipsProps {
    label: string;
    items: ChipItem[];
    selected: readonly string[];
    onChange: (selected: string[]) => void;
    // Shown when there is nothing to pick.
    empty: string;
}

/** A row of chips that each switch one id on or off. */
export function ToggleChips({ label, items, selected, onChange, empty }: ToggleChipsProps) {
    if (!items.length) return <p className="dms-inspector-help">{empty}</p>;
    return (
        <div className="dms-region-faiths" role="group" aria-label={label}>
            {items.map((item) => {
                const on = selected.includes(item.id);
                return (
                    <button
                        key={item.id}
                        type="button"
                        className={on ? "dms-chip active" : "dms-chip"}
                        aria-pressed={on}
                        onClick={() => onChange(on ? selected.filter((id) => id !== item.id) : [...selected, item.id])}
                    >
                        {item.color && <span className="dms-faction-dot" style={{ background: item.color }} aria-hidden="true" />}
                        {item.label}
                    </button>
                );
            })}
        </div>
    );
}

/** "In history": the events a faction, region or religion took part in. Nothing when there are none. */
export function HistorySection({ world, kind, id }: { world: World; kind: "faction" | "region" | "religion"; id: string }) {
    const { calendar, openEvent } = useWorldNav();
    const events = historyOf(world, kind, id);
    if (!events.length) return null;
    return (
        <div className="dms-inspector-section">
            <span className="dms-subtitle">In history</span>
            <ul className="dms-connection-list">
                {events.map((e) => (
                    <li key={e.id}>
                        <button type="button" className="dms-link-button" onClick={() => openEvent(e.id)}>
                            {e.title || "Untitled event"} →
                        </button>
                        <small> · year {e.year}, {yearsAgo(e.year, calendar.today.year)}</small>
                    </li>
                ))}
            </ul>
        </div>
    );
}
