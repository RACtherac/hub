import ConfirmButton from "../DmScreen/ConfirmButton";
import { sortedFactions } from "../../utils/dmFactions";
import {
    ERA_COLORS,
    addEra,
    addHistoryEvent,
    createEra,
    createHistoryEvent,
    eraOf,
    historyByEra,
    removeEra,
    removeHistoryEvent,
    sortedHistory,
    updateEra,
    updateHistoryEvent,
    yearsAgo,
    type Era,
    type HistoryEvent,
} from "../../utils/dmHistory";
import { findRegion, regionTree } from "../../utils/dmRegions";
import { sortedReligions } from "../../utils/dmReligions";
import type { World } from "../../utils/dmWorld";
import { ToggleChips } from "./WorldLinks";
import { useWorldNav } from "./worldNav";

// =====================================
// World Builder: History section
// =====================================
//
// A timeline of eras and events, oldest first. Years are on the campaigns'
// own year count, so "years ago" is from the connected campaign's today.

interface HistoryViewProps {
    world: World;
    onChangeWorld: (change: (world: World) => World) => void;
    // The open event or era (they share the ?event= parameter; ids never clash).
    activeId: string | null;
}

export default function HistoryView({ world, onChangeWorld, activeId }: HistoryViewProps) {
    const { calendar, openEvent } = useWorldNav();
    const now = calendar.today.year;
    const groups = historyByEra(world);
    const event = world.history.find((e) => e.id === activeId);
    const era = world.eras.find((e) => e.id === activeId);
    const shownEvent = event ?? (era ? undefined : sortedHistory(world.history).at(-1));

    const newEvent = () => {
        const created = createHistoryEvent({ title: `Event ${world.history.length + 1}`, year: now });
        onChangeWorld((w) => addHistoryEvent(w, created));
        openEvent(created.id);
    };
    const newEra = () => {
        const created = createEra({
            name: `Era ${world.eras.length + 1}`,
            startYear: now,
            color: ERA_COLORS.find((c) => !world.eras.some((e) => e.color === c)) ?? ERA_COLORS[world.eras.length % ERA_COLORS.length],
        });
        onChangeWorld((w) => addEra(w, created));
        openEvent(created.id);
    };

    return (
        <div className="dms-faction-layout">
            <aside className="dms-faction-list" aria-label="Timeline">
                {groups.length > 0 && (
                    <ol className="dms-timeline">
                        {groups.map(({ era: g, events }) => (
                            <li key={g?.id ?? "before"} className="dms-timeline-era" style={{ borderColor: g?.color ?? "var(--dms-line, #444)" }}>
                                {g ? (
                                    <button
                                        type="button"
                                        className={g.id === era?.id ? "dms-timeline-era-name active" : "dms-timeline-era-name"}
                                        aria-current={g.id === era?.id}
                                        onClick={() => openEvent(g.id)}
                                    >
                                        <span>{g.name || "Untitled era"}</span>
                                        <small>from year {g.startYear}</small>
                                    </button>
                                ) : (
                                    <span className="dms-timeline-era-name dms-timeline-before">Before the first era</span>
                                )}
                                {events.length > 0 && (
                                    <ul>
                                        {events.map((e) => (
                                            <li key={e.id}>
                                                <button
                                                    type="button"
                                                    className={e.id === shownEvent?.id ? "dms-encounter-item active" : "dms-encounter-item"}
                                                    aria-current={e.id === shownEvent?.id}
                                                    onClick={() => openEvent(e.id)}
                                                >
                                                    <span>{e.title || "Untitled event"}</span>
                                                    <small>Year {e.year} · {yearsAgo(e.year, now)}</small>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ol>
                )}
                <div className="dms-inspector-buttons">
                    <button type="button" className="dms-button dms-button--ghost" onClick={newEvent}>+ Event</button>
                    <button type="button" className="dms-button dms-button--ghost" onClick={newEra}>+ Era</button>
                </div>
                <p className="dms-inspector-help">It is year {now} on {world.name || "this world"}'s calendar now.</p>
            </aside>

            <div className="dms-faction-main">
                {era ? (
                    <EraSheet key={era.id} era={era} world={world} onChangeWorld={onChangeWorld} />
                ) : shownEvent ? (
                    <EventSheet key={shownEvent.id} event={shownEvent} world={world} onChangeWorld={onChangeWorld} />
                ) : (
                    <p className="dms-empty">
                        No history yet. Add the events that shaped the world, like wars, founding of kingdoms, and the day the gods went quiet, then group
                        them into eras. Years count on the same calendar as your campaigns, so each event shows how long ago it was.
                    </p>
                )}
            </div>
        </div>
    );
}

function EventSheet({ event, world, onChangeWorld }: { event: HistoryEvent; world: World; onChangeWorld: (change: (world: World) => World) => void }) {
    const { calendar, openEvent, openFaction, openRegion, openReligion } = useWorldNav();
    const set = (fields: Partial<Omit<HistoryEvent, "id">>) => onChangeWorld((w) => updateHistoryEvent(w, event.id, fields));
    const era = eraOf(world, event.year);
    const links = [
        ...event.factionIds.map((id) => ({ id, label: world.factions.find((f) => f.id === id)?.name, open: openFaction, icon: "⚔" })),
        ...event.regionIds.map((id) => ({ id, label: findRegion(world, id)?.name, open: openRegion, icon: "🗺" })),
        ...event.religionIds.map((id) => ({ id, label: world.religions.find((r) => r.id === id)?.name, open: openReligion, icon: "🕯" })),
    ].filter((l) => l.label !== undefined);

    return (
        <>
            <div className="dms-encounter-header">
                <label className="dms-field dms-encounter-name">
                    <span>Event</span>
                    <input value={event.title} onChange={(e) => set({ title: e.target.value })} />
                </label>
                <ConfirmButton label="Delete event" onConfirm={() => { onChangeWorld((w) => removeHistoryEvent(w, event.id)); openEvent(""); }} />
            </div>
            <div className="dms-npc-sheet">
                <div className="dms-recap-main dms-faction-fields">
                    <div className="dms-world-row">
                        <label className="dms-field">
                            <span>Year</span>
                            <input type="number" step={1} value={event.year} onChange={(e) => set({ year: Math.round(Number(e.target.value) || 0) })} />
                        </label>
                        <div className="dms-field">
                            <span>When</span>
                            <p className="dms-history-when">
                                {yearsAgo(event.year, calendar.today.year)}
                                {era && (
                                    <>
                                        {" · "}
                                        <button type="button" className="dms-link-button" onClick={() => openEvent(era.id)}>
                                            <span className="dms-faction-dot" style={{ background: era.color }} aria-hidden="true" />
                                            {era.name || "Untitled era"}
                                        </button>
                                    </>
                                )}
                            </p>
                        </div>
                    </div>
                    <label className="dms-field">
                        <span>What happened</span>
                        <textarea rows={6} value={event.description} placeholder="Who did what, and why it still matters" onChange={(e) => set({ description: e.target.value })} />
                    </label>
                    <div className="dms-field">
                        <span>Factions involved</span>
                        <ToggleChips
                            label="Factions involved"
                            items={sortedFactions(world.factions).map((f) => ({ id: f.id, label: f.name || "Untitled faction", color: f.color }))}
                            selected={event.factionIds}
                            onChange={(factionIds) => set({ factionIds })}
                            empty="Add factions in the Factions section to link them."
                        />
                    </div>
                    <div className="dms-field">
                        <span>Where</span>
                        <ToggleChips
                            label="Where"
                            items={regionTree(world).map(({ region }) => ({ id: region.id, label: region.name || "Untitled region" }))}
                            selected={event.regionIds}
                            onChange={(regionIds) => set({ regionIds })}
                            empty="Add regions in the Regions section to link them."
                        />
                    </div>
                    <div className="dms-field">
                        <span>Faiths involved</span>
                        <ToggleChips
                            label="Faiths involved"
                            items={sortedReligions(world.religions).map((r) => ({ id: r.id, label: r.name || "Untitled religion", color: r.color }))}
                            selected={event.religionIds}
                            onChange={(religionIds) => set({ religionIds })}
                            empty="Add religions in the Religions section to link them."
                        />
                    </div>
                </div>
                <div className="dms-npc-side">
                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Part of it</span>
                        {links.length === 0 ? (
                            <p className="dms-inspector-help">Pick the factions, places and faiths involved; the event then shows on their sheets.</p>
                        ) : (
                            <ul className="dms-connection-list">
                                {links.map((l) => (
                                    <li key={l.id}>
                                        <button type="button" className="dms-link-button" onClick={() => l.open(l.id)}>
                                            {l.icon} {l.label || "Untitled"} →
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

function EraSheet({ era, world, onChangeWorld }: { era: Era; world: World; onChangeWorld: (change: (world: World) => World) => void }) {
    const { calendar, openEvent } = useWorldNav();
    const set = (fields: Partial<Omit<Era, "id">>) => onChangeWorld((w) => updateEra(w, era.id, fields));
    const events = historyByEra(world).find((g) => g.era?.id === era.id)?.events ?? [];

    return (
        <>
            <div className="dms-encounter-header">
                <label className="dms-field dms-encounter-name">
                    <span>Era</span>
                    <input value={era.name} onChange={(e) => set({ name: e.target.value })} />
                </label>
                <div className="dms-faction-colors" role="group" aria-label="Colour">
                    {ERA_COLORS.map((color) => (
                        <button
                            key={color}
                            type="button"
                            className={color === era.color ? "dms-faction-swatch active" : "dms-faction-swatch"}
                            style={{ background: color }}
                            aria-label={`Colour ${color}`}
                            aria-pressed={color === era.color}
                            onClick={() => set({ color })}
                        />
                    ))}
                </div>
                <ConfirmButton label="Delete era" confirmLabel="Click again (its events stay)" onConfirm={() => { onChangeWorld((w) => removeEra(w, era.id)); openEvent(""); }} />
            </div>
            <div className="dms-npc-sheet">
                <div className="dms-recap-main dms-faction-fields">
                    <label className="dms-field">
                        <span>Starts in year</span>
                        <input type="number" step={1} value={era.startYear} onChange={(e) => set({ startYear: Math.round(Number(e.target.value) || 0) })} />
                    </label>
                    <p className="dms-inspector-help">It began {yearsAgo(era.startYear, calendar.today.year)} and lasts until the next era starts.</p>
                    <label className="dms-field">
                        <span>What it was like</span>
                        <textarea rows={6} value={era.description} placeholder="Who ruled, what people believed, how it ended" onChange={(e) => set({ description: e.target.value })} />
                    </label>
                </div>
                <div className="dms-npc-side">
                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Events in it</span>
                        {events.length === 0 ? (
                            <p className="dms-inspector-help">None yet. Events land in this era by their year.</p>
                        ) : (
                            <ul className="dms-connection-list">
                                {events.map((e) => (
                                    <li key={e.id}>
                                        <button type="button" className="dms-link-button" onClick={() => openEvent(e.id)}>
                                            {e.title || "Untitled event"} →
                                        </button>
                                        <small> · year {e.year}</small>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
