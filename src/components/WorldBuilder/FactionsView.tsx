import { useState } from "react";

import ConfirmButton from "../DmScreen/ConfirmButton";
import { dateFromDayNumber, dayNumber, formatDate, type Calendar } from "../../utils/dmCalendar";
import {
    CLOCK_SIZES,
    FACTION_COLORS,
    FACTION_KINDS,
    POWER_LEVELS,
    STANCES,
    addClock,
    addFaction,
    clockDone,
    createClock,
    createFaction,
    daysUntilFull,
    finishedClocks,
    findFaction,
    relationsTowards,
    removeClock,
    removeFaction,
    removeRelation,
    setRelation,
    sortedFactions,
    stanceInfo,
    tickClock,
    unrelatedFactions,
    updateClock,
    updateFaction,
    type Faction,
    type FactionClock,
    type Stance,
} from "../../utils/dmFactions";
import { regionsHeldBy } from "../../utils/dmRegions";
import { religionsOfFaction } from "../../utils/dmReligions";
import type { World } from "../../utils/dmWorld";
import AutoTextarea from "./AutoTextarea";
import { dynastiesOfFaction } from "../../utils/dmDynasties";
import { currenciesOfFaction } from "../../utils/dmEconomy";
import RelationWeb from "./RelationWeb";
import { ReligionSymbol } from "./ReligionsView";
import SymbolPicker, { InlineSymbol } from "./SymbolPicker";
import CrestMaker from "./CrestMaker";
import { HistorySection } from "./WorldLinks";
import { useWorldNav } from "./worldNav";

// =====================================
// World Builder: Factions section
// =====================================

interface FactionsViewProps {
    world: World;
    // The picked campaign's calendar, for when timed clocks fill.
    calendar: Calendar;
    calendarName: string;
    onOpenReligion: (religionId: string) => void;
    onOpenRegion: (regionId: string) => void;
    // Changes the world, like adding a faction, and saves it.
    onChangeWorld: (change: (world: World) => World) => void;
    // The open faction, kept in the URL by the page.
    activeFactionId: string | null;
    onOpenFaction: (factionId: string | null) => void;
}

const powerLabel = (power: number) => POWER_LEVELS.find((p) => p.value === power)?.label ?? "";

export default function FactionsView({ world, calendar, calendarName, onOpenReligion, onOpenRegion, onChangeWorld, activeFactionId, onOpenFaction }: FactionsViewProps) {
    const [view, setView] = useState<"sheets" | "web">("sheets");
    const factions = sortedFactions(world.factions);
    const faction = findFaction(world, activeFactionId) ?? factions[0];
    const finished = finishedClocks(world);

    const changeFaction = (id: string, change: (faction: Faction) => Faction) =>
        onChangeWorld((w) => {
            const current = findFaction(w, id);
            return current ? updateFaction(w, id, change(current)) : w;
        });

    const newFaction = () => {
        const created = createFaction({
            name: `Faction ${world.factions.length + 1}`,
            // A colour the other factions aren't using yet, when there is one.
            color: FACTION_COLORS.find((c) => !world.factions.some((f) => f.color === c)) ?? FACTION_COLORS[world.factions.length % FACTION_COLORS.length],
        });
        onChangeWorld((w) => addFaction(w, created));
        onOpenFaction(created.id);
        setView("sheets");
    };

    return (
        <div className="dms-factions">
            {finished.length > 0 && (
                <div className="dms-time-alert" role="status">
                    <p>
                        <strong>Plans that came to pass:</strong>{" "}
                        {finished.map(({ faction: f, clock }, i) => (
                            <span key={clock.id}>
                                <button type="button" className="dms-link-button" onClick={() => { onOpenFaction(f.id); setView("sheets"); }}>
                                    {f.name || "Untitled"}
                                </button>
                                {": "}{clock.label || "Untitled clock"}
                                {i < finished.length - 1 ? ", " : "."}
                            </span>
                        ))}
                    </p>
                </div>
            )}

            <div className="dms-faction-layout">
                {/* ---------------- Faction list ---------------- */}
                <aside className="dms-faction-list" aria-label="Factions">
                    <div className="dms-item-filters" role="group" aria-label="View">
                        <button type="button" className={view === "sheets" ? "dms-chip active" : "dms-chip"} aria-pressed={view === "sheets"} onClick={() => setView("sheets")}>
                            Sheets
                        </button>
                        <button type="button" className={view === "web" ? "dms-chip active" : "dms-chip"} aria-pressed={view === "web"} onClick={() => setView("web")}>
                            Web
                        </button>
                    </div>
                    {factions.length > 0 && (
                        <ul>
                            {factions.map((f) => (
                                <li key={f.id}>
                                    <button
                                        type="button"
                                        className={f.id === faction?.id && view === "sheets" ? "dms-encounter-item active" : "dms-encounter-item"}
                                        aria-current={f.id === faction?.id}
                                        onClick={() => {
                                            onOpenFaction(f.id);
                                            setView("sheets");
                                        }}
                                    >
                                        <span>
                                            {f.symbolImage ? (
                                                <img className="dms-faction-crest" src={f.symbolImage} alt="" />
                                            ) : (
                                                <span className="dms-faction-dot" style={{ background: f.color }} aria-hidden="true" />
                                            )}
                                            {f.name || "Untitled faction"}
                                        </span>
                                        <small>
                                            {[f.kind, powerLabel(f.power)].filter(Boolean).join(" · ")}
                                            {f.clocks.length > 0 && ` · ${f.clocks.filter(clockDone).length}/${f.clocks.length} plans done`}
                                        </small>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                    <button type="button" className="dms-button dms-button--ghost" onClick={newFaction}>
                        + New faction
                    </button>
                </aside>

                {/* ---------------- Sheet or web ---------------- */}
                <div className="dms-faction-main">
                    {factions.length === 0 ? (
                        <p className="dms-empty">
                            No factions yet. Add the kingdoms, cults, guilds and gangs that push this world around: what they want, how strong they
                            are, who they hate, and clocks for their plans.
                        </p>
                    ) : view === "web" ? (
                        <RelationWeb
                            factions={factions}
                            onMoveFaction={(id, webPos) => changeFaction(id, (f) => ({ ...f, webPos }))}
                            onResetLayout={() => onChangeWorld((w) => ({ ...w, factions: w.factions.map((f) => ({ ...f, webPos: null })) }))}
                            onOpenFaction={(id) => {
                                onOpenFaction(id);
                                setView("sheets");
                            }}
                        />
                    ) : faction ? (
                        <FactionSheet
                            key={faction.id}
                            faction={faction}
                            world={world}
                            calendar={calendar}
                            calendarName={calendarName}
                            onOpenReligion={onOpenReligion}
                            onOpenRegion={onOpenRegion}
                            onChange={(change) => changeFaction(faction.id, change)}
                            onDelete={() => {
                                onChangeWorld((w) => removeFaction(w, faction.id));
                                onOpenFaction(null);
                            }}
                            onOpenFaction={onOpenFaction}
                        />
                    ) : null}
                </div>
            </div>
        </div>
    );
}

// =====================================
// One faction
// =====================================

interface FactionSheetProps {
    faction: Faction;
    world: World;
    calendar: Calendar;
    calendarName: string;
    onOpenReligion: (religionId: string) => void;
    onOpenRegion: (regionId: string) => void;
    onChange: (change: (faction: Faction) => Faction) => void;
    onDelete: () => void;
    onOpenFaction: (factionId: string) => void;
}

function FactionSheet({ faction, world, calendar, calendarName, onOpenReligion, onOpenRegion, onChange, onDelete, onOpenFaction }: FactionSheetProps) {
    const faiths = religionsOfFaction(world, faction.id);
    const holds = regionsHeldBy(world, faction.id);
    const set = (fields: Partial<Omit<Faction, "id">>) => onChange((f) => ({ ...f, ...fields }));
    const others = unrelatedFactions(world, faction);
    const [newRelation, setNewRelation] = useState("");
    const pickedRelation = others.some((f) => f.id === newRelation) ? newRelation : others[0]?.id ?? "";
    const towards = relationsTowards(world, faction.id);
    const name = (id: string) => findFaction(world, id)?.name || "Untitled faction";
    const { campaignNpcs, openNpc, openDynasty } = useWorldNav();
    const houses = dynastiesOfFaction(world, faction.id);
    const coins = currenciesOfFaction(world, faction.id);
    const leaderCampaign = campaignNpcs.find((c) => c.campaignId === faction.leaderCampaignId);
    const leaderNpc = leaderCampaign?.npcs.find((n) => n.id === faction.leaderNpcId);
    const npcCount = campaignNpcs.reduce((sum, c) => sum + c.npcs.length, 0);
    const [makingCrest, setMakingCrest] = useState(false);

    return (
        <>
            <div className="dms-encounter-header">
                <label className="dms-field dms-encounter-name">
                    <span>Faction</span>
                    <input value={faction.name} onChange={(e) => set({ name: e.target.value })} />
                </label>
                <SymbolPicker
                    label="Crest"
                    symbol=""
                    image={faction.symbolImage}
                    placeholder=""
                    alt={`Crest of ${faction.name || "this faction"}`}
                    allowText={false}
                    // An uploaded picture or a removed one no longer matches the crest maker's settings.
                    onChange={({ symbolImage = "" }) => set({ symbolImage, crest: null })}
                >
                    <button type="button" className="dms-link-button" aria-expanded={makingCrest} onClick={() => setMakingCrest((open) => !open)}>
                        {faction.crest ? "Edit crest" : "Crest maker"}
                    </button>
                </SymbolPicker>
                <div className="dms-faction-colors" role="group" aria-label="Colour">
                    {FACTION_COLORS.map((color) => (
                        <button
                            key={color}
                            type="button"
                            className={color === faction.color ? "dms-faction-swatch active" : "dms-faction-swatch"}
                            style={{ background: color }}
                            aria-label={`Colour ${color}`}
                            aria-pressed={color === faction.color}
                            onClick={() => set({ color })}
                        />
                    ))}
                </div>
                <ConfirmButton label="Delete faction" onConfirm={onDelete} />
            </div>

            {makingCrest && (
                <CrestMaker
                    initial={faction.crest}
                    name={faction.name}
                    onCancel={() => setMakingCrest(false)}
                    onSave={(crest, symbolImage) => {
                        set({ crest, symbolImage });
                        setMakingCrest(false);
                    }}
                />
            )}

            <div className="dms-npc-sheet">
                <div className="dms-recap-main dms-faction-fields">
                    <div className="dms-world-row">
                        <label className="dms-field">
                            <span>Kind</span>
                            <input list="dms-faction-kinds" value={faction.kind} placeholder="Cult, guild, kingdom…" onChange={(e) => set({ kind: e.target.value })} />
                            <datalist id="dms-faction-kinds">
                                {FACTION_KINDS.map((kind) => <option key={kind} value={kind} />)}
                            </datalist>
                        </label>
                        <label className="dms-field">
                            <span>Power</span>
                            <select value={faction.power} onChange={(e) => set({ power: Number(e.target.value) })}>
                                {POWER_LEVELS.map((p) => (
                                    <option key={p.value} value={p.value}>{p.value} · {p.label}</option>
                                ))}
                            </select>
                        </label>
                    </div>
                    <label className="dms-field">
                        <span>Motto</span>
                        <input value={faction.motto} placeholder="What they say about themselves" onChange={(e) => set({ motto: e.target.value })} />
                    </label>
                    <label className="dms-field">
                        <span>Goal</span>
                        <textarea rows={2} value={faction.goal} placeholder="What they want more than anything" onChange={(e) => set({ goal: e.target.value })} />
                    </label>
                    <label className="dms-field">
                        <span>Methods</span>
                        <textarea rows={2} value={faction.methods} placeholder="How they go about getting it" onChange={(e) => set({ methods: e.target.value })} />
                    </label>
                    <div className="dms-world-row">
                        <label className="dms-field">
                            <span>Leader</span>
                            <input value={faction.leader} placeholder="Who gives the orders" onChange={(e) => set({ leader: e.target.value })} />
                            {npcCount > 0 && (
                                <select
                                    aria-label="Leader is an NPC"
                                    className="dms-leader-npc"
                                    value={leaderNpc ? `${faction.leaderCampaignId}|${faction.leaderNpcId}` : ""}
                                    onChange={(e) => {
                                        const [campaignId = "", npcId = ""] = e.target.value.split("|");
                                        const npc = campaignNpcs.find((c) => c.campaignId === campaignId)?.npcs.find((n) => n.id === npcId);
                                        set({ leaderCampaignId: campaignId, leaderNpcId: npcId, ...(npc && npc.name ? { leader: npc.name } : {}) });
                                    }}
                                >
                                    <option value="">Not an NPC on a DM screen</option>
                                    {campaignNpcs.filter((c) => c.npcs.length).map((c) => (
                                        <optgroup key={c.campaignId} label={c.campaignName}>
                                            {c.npcs.map((n) => <option key={n.id} value={`${c.campaignId}|${n.id}`}>{n.name || "Unnamed NPC"}</option>)}
                                        </optgroup>
                                    ))}
                                </select>
                            )}
                            {leaderNpc && leaderCampaign && (
                                <button type="button" className="dms-link-button" onClick={() => openNpc(leaderCampaign.campaignId, leaderNpc.id)}>
                                    Open {leaderNpc.name || "the NPC"} in {leaderCampaign.campaignName} →
                                </button>
                            )}
                        </label>
                        <label className="dms-field">
                            <span>Base</span>
                            <input value={faction.base} placeholder="Where they are strongest" onChange={(e) => set({ base: e.target.value })} />
                        </label>
                    </div>
                    <label className="dms-field">
                        <span>Resources</span>
                        <textarea rows={2} value={faction.resources} placeholder="Money, soldiers, magic, secrets, friends in high places…" onChange={(e) => set({ resources: e.target.value })} />
                    </label>
                    <label className="dms-field dms-faction-secret">
                        <span>Secret (DM only)</span>
                        <textarea rows={3} value={faction.secret} placeholder="What the players don't know yet" onChange={(e) => set({ secret: e.target.value })} />
                    </label>
                    <label className="dms-field">
                        <span>Notes</span>
                        <textarea rows={5} value={faction.notes} onChange={(e) => set({ notes: e.target.value })} />
                    </label>
                </div>

                <div className="dms-npc-side">
                    {/* ---------------- Clocks ---------------- */}
                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Plans in motion</span>
                        {faction.clocks.length === 0 && (
                            <p className="dms-inspector-help">
                                A clock is a plan the faction is working on. Fill segments by hand, or let it fill on its own as days pass on the
                                calendar of any campaign in this world. When it's full, it happens.
                            </p>
                        )}
                        <ul className="dms-clock-list">
                            {faction.clocks.map((clock) => (
                                <ClockRow
                                    key={clock.id}
                                    clock={clock}
                                    color={faction.color}
                                    calendar={calendar}
                                    calendarName={calendarName}
                                    onChange={(fields) => onChange((f) => updateClock(f, clock.id, fields))}
                                    onTick={(step) => onChange((f) => tickClock(f, clock.id, step))}
                                    onRemove={() => onChange((f) => removeClock(f, clock.id))}
                                />
                            ))}
                        </ul>
                        <div className="dms-inspector-buttons">
                            <button
                                type="button"
                                className="dms-button dms-button--ghost"
                                onClick={() => onChange((f) => addClock(f, createClock({ label: f.clocks.length === 0 && f.goal.trim() ? f.goal.trim().split("\n")[0].slice(0, 60) : "" })))}
                            >
                                + Add clock
                            </button>
                        </div>
                    </div>

                    {/* ---------------- Relations ---------------- */}
                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">How they see others</span>
                        {faction.relations.length === 0 && <p className="dms-inspector-help">No feelings about other factions yet.</p>}
                        <ul className="dms-relation-list">
                            {faction.relations.map((relation) => (
                                <li key={relation.factionId} className="dms-relation" style={{ borderLeftColor: stanceInfo(relation.stance).color }}>
                                    <div className="dms-relation-head">
                                        <button type="button" className="dms-link-button" onClick={() => onOpenFaction(relation.factionId)}>
                                            {name(relation.factionId)}
                                        </button>
                                        <select
                                            aria-label={`How ${faction.name || "they"} see ${name(relation.factionId)}`}
                                            value={relation.stance}
                                            onChange={(e) => onChange((f) => setRelation(f, relation.factionId, { stance: e.target.value as Stance }))}
                                        >
                                            {STANCES.map((s) => (
                                                <option key={s.value} value={s.value}>{s.label}</option>
                                            ))}
                                        </select>
                                        <button
                                            type="button"
                                            className="dms-icon-button"
                                            aria-label={`Remove ${name(relation.factionId)}`}
                                            title="Remove"
                                            onClick={() => onChange((f) => removeRelation(f, relation.factionId))}
                                        >
                                            ×
                                        </button>
                                    </div>
                                    <AutoTextarea
                                        className="dms-relation-note"
                                        aria-label="Why"
                                        value={relation.note}
                                        placeholder="Why?"
                                        onChange={(e) => onChange((f) => setRelation(f, relation.factionId, { note: e.target.value }))}
                                    />
                                </li>
                            ))}
                        </ul>
                        {others.length > 0 && (
                            <div className="dms-relation-add">
                                <select aria-label="Faction" value={pickedRelation} onChange={(e) => setNewRelation(e.target.value)}>
                                    {others.map((f) => (
                                        <option key={f.id} value={f.id}>{f.name || "Untitled faction"}</option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    className="dms-button dms-button--ghost"
                                    onClick={() => pickedRelation && onChange((f) => setRelation(f, pickedRelation, {}))}
                                >
                                    + Add
                                </button>
                            </div>
                        )}
                        {world.factions.length < 2 && <p className="dms-inspector-help">Add another faction to say how these two get along.</p>}
                    </div>

                    {holds.length > 0 && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Holds</span>
                            <ul className="dms-connection-list">
                                {holds.map((r) => (
                                    <li key={r.id}>
                                        <button type="button" className="dms-link-button" onClick={() => onOpenRegion(r.id)}>
                                            {r.name || "Untitled region"} →
                                        </button>
                                        {r.kind && <small> · {r.kind}</small>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {faiths.length > 0 && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Speaks for</span>
                            <ul className="dms-connection-list">
                                {faiths.map((r) => (
                                    <li key={r.id}>
                                        <button type="button" className="dms-link-button" onClick={() => onOpenReligion(r.id)}>
                                            <ReligionSymbol religion={r} />
                                            {r.name || "Untitled religion"} →
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {coins.length > 0 && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Coins</span>
                            <ul className="dms-connection-list">
                                {coins.map((c) => (
                                    <li key={c.id}>
                                        <InlineSymbol symbol="" image={c.image} />
                                        {c.name || "Untitled coin"}{c.symbol && <small> · {c.symbol}</small>}
                                    </li>
                                ))}
                            </ul>
                            <p className="dms-inspector-help">Change these in the Economy section.</p>
                        </div>
                    )}

                    {houses.length > 0 && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Houses</span>
                            <ul className="dms-connection-list">
                                {houses.map((d) => (
                                    <li key={d.id}>
                                        <InlineSymbol symbol="" image={d.symbolImage} />
                                        <button type="button" className="dms-link-button" onClick={() => openDynasty(d.id)}>{d.name || "Untitled house"} →</button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <HistorySection world={world} kind="faction" id={faction.id} />

                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">How others see them</span>
                        {towards.length === 0 ? (
                            <p className="dms-inspector-help">No other faction has an opinion yet.</p>
                        ) : (
                            <ul className="dms-connection-list">
                                {towards.map(({ from, relation }) => (
                                    <li key={from.id}>
                                        <button type="button" className="dms-link-button" onClick={() => onOpenFaction(from.id)}>
                                            {from.name || "Untitled faction"}
                                        </button>
                                        {" "}<small><span className="dms-stance-dot" style={{ background: stanceInfo(relation.stance).color }} aria-hidden="true" />{stanceInfo(relation.stance).label}{relation.note && ` (${relation.note})`}</small>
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

// =====================================
// Progress clock
// =====================================

interface ClockRowProps {
    clock: FactionClock;
    color: string;
    calendar: Calendar;
    calendarName: string;
    onChange: (fields: Partial<Omit<FactionClock, "id">>) => void;
    onTick: (step: number) => void;
    onRemove: () => void;
}

const PACES = [
    { days: 0, label: "By hand" },
    { days: 1, label: "Every day" },
    { days: 3, label: "Every 3 days" },
    { days: 7, label: "Every week" },
    { days: 14, label: "Every 2 weeks" },
    { days: 30, label: "Every month" },
    { days: 90, label: "Every season" },
];

function ClockRow({ clock, color, calendar, calendarName, onChange, onTick, onRemove }: ClockRowProps) {
    const done = clockDone(clock);
    const dueIn = daysUntilFull(clock);
    const due = dueIn === null ? null : dateFromDayNumber(calendar, dayNumber(calendar, calendar.today) + dueIn);
    const paces = PACES.some((p) => p.days === clock.everyDays) ? PACES : [...PACES, { days: clock.everyDays, label: `Every ${clock.everyDays} days` }];
    return (
        <li className={done ? "dms-clock done" : "dms-clock"}>
            <ClockFace clock={clock} color={color} onSet={(filled) => onChange({ filled })} />
            <div className="dms-clock-body">
                <AutoTextarea singleLine aria-label="Plan" value={clock.label} placeholder="What happens when it fills" onChange={(e) => onChange({ label: e.target.value.replace(/\n/g, " ") })} />
                <div className="dms-clock-controls">
                    <button type="button" className="dms-icon-button" aria-label="Back one" title="Back one" disabled={clock.filled === 0} onClick={() => onTick(-1)}>
                        −
                    </button>
                    <span>{clock.filled}/{clock.segments}</span>
                    <button type="button" className="dms-icon-button" aria-label="Forward one" title="Forward one" disabled={done} onClick={() => onTick(1)}>
                        +
                    </button>
                    <select aria-label="Segments" value={clock.segments} onChange={(e) => onChange({ segments: Number(e.target.value) })}>
                        {CLOCK_SIZES.map((n) => <option key={n} value={n}>{n} segments</option>)}
                    </select>
                    <ConfirmButton label="Remove" confirmLabel="Click again" onConfirm={onRemove} />
                </div>
                <label className="dms-clock-pace">
                    <span>Fills a segment</span>
                    <select value={clock.everyDays} onChange={(e) => onChange({ everyDays: Number(e.target.value), progressDays: 0 })}>
                        {paces.map((p) => <option key={p.days} value={p.days}>{p.label}</option>)}
                    </select>
                </label>
                {due && dueIn !== null && (
                    <small className="dms-inspector-help" title={`On ${calendarName}`}>
                        Fills {formatDate(calendar, due)} ({dueIn === 0 ? "today" : dueIn === 1 ? "tomorrow" : `in ${dueIn} days`})
                    </small>
                )}
                {done && <small className="dms-clock-done">✓ It happened</small>}
            </div>
        </li>
    );
}

/** A pie split into segments. Clicking a segment fills the clock up to it, or empties it back if it's the last one filled. */
function ClockFace({ clock, color, onSet }: { clock: FactionClock; color: string; onSet: (filled: number) => void }) {
    const r = 26;
    const c = 30;
    const point = (i: number) => {
        const angle = (i / clock.segments) * Math.PI * 2 - Math.PI / 2;
        return [c + r * Math.cos(angle), c + r * Math.sin(angle)];
    };
    return (
        <svg className="dms-clock-face" viewBox="0 0 60 60" width="60" height="60" role="group" aria-label={`${clock.filled} of ${clock.segments} filled`}>
            {Array.from({ length: clock.segments }, (_, i) => {
                const [x1, y1] = point(i);
                const [x2, y2] = point(i + 1);
                const filled = i < clock.filled;
                return (
                    <path
                        key={i}
                        d={`M ${c} ${c} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
                        fill={filled ? color : "transparent"}
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="dms-clock-segment"
                        onClick={() => onSet(clock.filled === i + 1 ? i : i + 1)}
                    >
                        <title>{`Set to ${clock.filled === i + 1 ? i : i + 1}/${clock.segments}`}</title>
                    </path>
                );
            })}
        </svg>
    );
}
