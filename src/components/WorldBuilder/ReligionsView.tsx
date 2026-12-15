import { useRef, useState } from "react";
import ConfirmButton from "../DmScreen/ConfirmButton";
import { resizeImageToDataUrl } from "../../utils/imageResize";
import type { Calendar } from "../../utils/dmCalendar";
import { FACTION_COLORS, findFaction, sortedFactions } from "../../utils/dmFactions";
import {
    RELIGION_KINDS,
    addHoliday,
    addReligion,
    createDeity,
    createHoliday,
    createReligion,
    findReligion,
    holidaysOf,
    removeReligion,
    sortedReligions,
    updateReligion,
    type Deity,
    type Religion,
} from "../../utils/dmReligions";
import { regionsOfReligion } from "../../utils/dmRegions";
import type { World } from "../../utils/dmWorld";
import { HolidayRow } from "./HolidaysView";
import { HistorySection } from "./WorldLinks";

// =====================================
// World Builder: Religions section
// =====================================

// A religion's holy symbol in a line of text: its uploaded picture, else its text symbol, else nothing.
export function ReligionSymbol({ religion }: { religion: Religion }) {
    if (religion.symbolImage) return <img className="dms-religion-symbol-img" src={religion.symbolImage} alt="" />;
    return religion.symbol ? <>{religion.symbol} </> : null;
}

// The symbol box on a religion's sheet: upload a picture (kept small and transparent), or type a symbol instead.
function SymbolPicker({ religion, onChange }: { religion: Religion; onChange: (fields: Partial<Religion>) => void }) {
    const input = useRef<HTMLInputElement>(null);
    const [error, setError] = useState("");

    async function upload(file: File | undefined) {
        if (!file) return;
        setError("");
        try {
            onChange({ symbolImage: await resizeImageToDataUrl(file, 160, 0.9, true) });
        } catch (e) {
            setError(e instanceof Error ? e.message : "That image couldn't be used.");
        }
    }

    return (
        <div className="dms-field dms-religion-symbol">
            <span>Symbol</span>
            {religion.symbolImage ? (
                <button type="button" className="dms-religion-symbol-box" title="Change the picture" onClick={() => input.current?.click()}>
                    <img src={religion.symbolImage} alt={`Holy symbol of ${religion.name || "this religion"}`} />
                </button>
            ) : (
                <input value={religion.symbol} placeholder="☀" maxLength={4} aria-label="Symbol" onChange={(e) => onChange({ symbol: e.target.value })} />
            )}
            <div className="dms-religion-symbol-actions">
                <button type="button" className="dms-link-button" onClick={() => input.current?.click()}>
                    {religion.symbolImage ? "Change" : "🖼 Image"}
                </button>
                {religion.symbolImage && (
                    <button type="button" className="dms-link-button" onClick={() => onChange({ symbolImage: "" })}>
                        Remove
                    </button>
                )}
            </div>
            <input
                ref={input}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                    void upload(e.target.files?.[0]);
                    e.target.value = "";
                }}
            />
            {error && <small className="dms-religion-symbol-error">{error}</small>}
        </div>
    );
}

interface ReligionsViewProps {
    world: World;
    calendar: Calendar;
    onChangeWorld: (change: (world: World) => World) => void;
    activeReligionId: string | null;
    onOpenReligion: (religionId: string | null) => void;
    onOpenFaction: (factionId: string) => void;
    onOpenRegion: (regionId: string) => void;
}

export default function ReligionsView({ world, calendar, onChangeWorld, activeReligionId, onOpenReligion, onOpenFaction, onOpenRegion }: ReligionsViewProps) {
    const religions = sortedReligions(world.religions);
    const religion = findReligion(world, activeReligionId) ?? religions[0];

    const newReligion = () => {
        const created = createReligion({
            name: `Religion ${world.religions.length + 1}`,
            color: FACTION_COLORS.find((c) => !world.religions.some((r) => r.color === c)) ?? FACTION_COLORS[2],
        });
        onChangeWorld((w) => addReligion(w, created));
        onOpenReligion(created.id);
    };

    return (
        <div className="dms-faction-layout">
            <aside className="dms-faction-list" aria-label="Religions">
                {religions.length > 0 && (
                    <ul>
                        {religions.map((r) => (
                            <li key={r.id}>
                                <button
                                    type="button"
                                    className={r.id === religion?.id ? "dms-encounter-item active" : "dms-encounter-item"}
                                    aria-current={r.id === religion?.id}
                                    onClick={() => onOpenReligion(r.id)}
                                >
                                    <span>
                                        <span className="dms-faction-dot" style={{ background: r.color }} aria-hidden="true" />
                                        <ReligionSymbol religion={r} />
                                        {r.name || "Untitled religion"}
                                    </span>
                                    <small>
                                        {[r.kind, r.deities.length ? `${r.deities.length} ${r.deities.length === 1 ? "god" : "gods"}` : "", holidaysOf(world, r.id).length ? `${holidaysOf(world, r.id).length} holy days` : ""].filter(Boolean).join(" · ")}
                                    </small>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                <button type="button" className="dms-button dms-button--ghost" onClick={newReligion}>
                    + New religion
                </button>
            </aside>

            <div className="dms-faction-main">
                {religion ? (
                    <ReligionSheet
                        key={religion.id}
                        religion={religion}
                        world={world}
                        calendar={calendar}
                        onChangeWorld={onChangeWorld}
                        onDelete={(removeHolidays) => {
                            onChangeWorld((w) => removeReligion(w, religion.id, removeHolidays));
                            onOpenReligion(null);
                        }}
                        onOpenFaction={onOpenFaction}
                        onOpenRegion={onOpenRegion}
                    />
                ) : (
                    <p className="dms-empty">
                        No religions yet. Add the faiths of this world: their gods, what they teach, who preaches it, and their holy days, which show
                        on the campaign calendar.
                    </p>
                )}
            </div>
        </div>
    );
}

interface ReligionSheetProps {
    religion: Religion;
    world: World;
    calendar: Calendar;
    onChangeWorld: (change: (world: World) => World) => void;
    onDelete: (removeHolidays: boolean) => void;
    onOpenFaction: (factionId: string) => void;
    onOpenRegion: (regionId: string) => void;
}

function ReligionSheet({ religion, world, calendar, onChangeWorld, onDelete, onOpenFaction, onOpenRegion }: ReligionSheetProps) {
    const set = (fields: Partial<Omit<Religion, "id">>) => onChangeWorld((w) => updateReligion(w, religion.id, fields));
    const setDeity = (id: string, fields: Partial<Deity>) => set({ deities: religion.deities.map((d) => (d.id === id ? { ...d, ...fields } : d)) });
    const holyDays = holidaysOf(world, religion.id);
    const faction = findFaction(world, religion.factionId);
    const worshippedIn = regionsOfReligion(world, religion.id);

    return (
        <>
            <div className="dms-encounter-header">
                <SymbolPicker religion={religion} onChange={set} />
                <label className="dms-field dms-encounter-name">
                    <span>Religion</span>
                    <input value={religion.name} onChange={(e) => set({ name: e.target.value })} />
                </label>
                <div className="dms-faction-colors" role="group" aria-label="Colour">
                    {FACTION_COLORS.map((color) => (
                        <button
                            key={color}
                            type="button"
                            className={color === religion.color ? "dms-faction-swatch active" : "dms-faction-swatch"}
                            style={{ background: color }}
                            aria-label={`Colour ${color}`}
                            aria-pressed={color === religion.color}
                            onClick={() => set({ color })}
                        />
                    ))}
                </div>
                <ConfirmButton
                    label="Delete religion"
                    confirmLabel={holyDays.length ? "Click again (holy days become civic holidays)" : "Click again to delete"}
                    onConfirm={() => onDelete(false)}
                />
            </div>

            <div className="dms-npc-sheet">
                <div className="dms-recap-main dms-faction-fields">
                    <div className="dms-world-row">
                        <label className="dms-field">
                            <span>Kind</span>
                            <input list="dms-religion-kinds" value={religion.kind} placeholder="Pantheon, mystery cult…" onChange={(e) => set({ kind: e.target.value })} />
                            <datalist id="dms-religion-kinds">
                                {RELIGION_KINDS.map((kind) => <option key={kind} value={kind} />)}
                            </datalist>
                        </label>
                        <label className="dms-field">
                            <span>Faction that speaks for it</span>
                            <select value={religion.factionId} onChange={(e) => set({ factionId: e.target.value })}>
                                <option value="">None</option>
                                {sortedFactions(world.factions).map((f) => <option key={f.id} value={f.id}>{f.name || "Untitled faction"}</option>)}
                            </select>
                        </label>
                    </div>

                    <div className="dms-field">
                        <span>Gods</span>
                        {religion.deities.length > 0 && (
                            <ul className="dms-deity-list">
                                {religion.deities.map((deity) => (
                                    <li key={deity.id} className="dms-deity">
                                        <input aria-label="Name" value={deity.name} placeholder="Name" onChange={(e) => setDeity(deity.id, { name: e.target.value })} />
                                        <input aria-label="Title" value={deity.title} placeholder="The Drowned Mother" onChange={(e) => setDeity(deity.id, { title: e.target.value })} />
                                        <input aria-label="Domains" value={deity.domains} placeholder="Sea, death, secrets" onChange={(e) => setDeity(deity.id, { domains: e.target.value })} />
                                        <button
                                            type="button"
                                            className="dms-icon-button"
                                            aria-label={`Remove ${deity.name || "god"}`}
                                            title="Remove"
                                            onClick={() => set({ deities: religion.deities.filter((d) => d.id !== deity.id) })}
                                        >
                                            ×
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <div>
                            <button type="button" className="dms-button dms-button--ghost" onClick={() => set({ deities: [...religion.deities, createDeity()] })}>
                                + Add god
                            </button>
                        </div>
                    </div>

                    <label className="dms-field">
                        <span>Tenets</span>
                        <textarea rows={3} value={religion.tenets} placeholder="What the faithful believe and must (or must never) do" onChange={(e) => set({ tenets: e.target.value })} />
                    </label>
                    <div className="dms-world-row">
                        <label className="dms-field">
                            <span>Clergy</span>
                            <textarea rows={2} value={religion.clergy} placeholder="Priests, ranks, how you join" onChange={(e) => set({ clergy: e.target.value })} />
                        </label>
                        <label className="dms-field">
                            <span>Followers</span>
                            <textarea rows={2} value={religion.followers} placeholder="Who worships, and how many" onChange={(e) => set({ followers: e.target.value })} />
                        </label>
                    </div>
                    <label className="dms-field">
                        <span>Holy sites</span>
                        <input value={religion.holySites} placeholder="Temples, shrines, pilgrimages" onChange={(e) => set({ holySites: e.target.value })} />
                    </label>
                    <label className="dms-field dms-faction-secret">
                        <span>🔒 Secret (DM only)</span>
                        <textarea rows={3} value={religion.secret} placeholder="What the faithful don't know" onChange={(e) => set({ secret: e.target.value })} />
                    </label>
                    <label className="dms-field">
                        <span>Notes</span>
                        <textarea rows={4} value={religion.notes} onChange={(e) => set({ notes: e.target.value })} />
                    </label>
                </div>

                <div className="dms-npc-side">
                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Holy days</span>
                        {holyDays.length === 0 && <p className="dms-inspector-help">Holy days show on the DM screen calendar every year.</p>}
                        <ul className="dms-holiday-list">
                            {holyDays.map((holiday) => (
                                <HolidayRow key={holiday.id} holiday={holiday} world={world} calendar={calendar} onChangeWorld={onChangeWorld} />
                            ))}
                        </ul>
                        <div className="dms-inspector-buttons">
                            <button
                                type="button"
                                className="dms-button dms-button--ghost"
                                onClick={() => onChangeWorld((w) => addHoliday(w, createHoliday({ name: "New holy day", religionId: religion.id, month: calendar.today.month, day: calendar.today.day })))}
                            >
                                + Add holy day
                            </button>
                        </div>
                    </div>
                    {faction && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Speaks for it</span>
                            <button type="button" className="dms-link-button" onClick={() => onOpenFaction(faction.id)}>
                                {faction.name || "Untitled faction"} →
                            </button>
                        </div>
                    )}
                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Worshipped in</span>
                        {worshippedIn.length ? (
                            <ul className="dms-connection-list">
                                {worshippedIn.map((r) => (
                                    <li key={r.id}>
                                        <button type="button" className="dms-link-button" onClick={() => onOpenRegion(r.id)}>
                                            {r.name || "Untitled region"} →
                                        </button>
                                        {r.kind && <small> · {r.kind}</small>}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="dms-inspector-help">Mark where it's worshipped under "Faiths here" on a region's sheet.</p>
                        )}
                    </div>
                    <HistorySection world={world} kind="religion" id={religion.id} />
                </div>
            </div>
        </>
    );
}
