import { useState } from "react";
import {
    PILOT_CLASSES,
    PILOT_COLORS,
    RESOURCES,
    SLOTS,
    classKit,
    createPilot,
    mekStats,
    partInfo,
    partsForClass,
    type Loadout,
    type Pilot,
    type PilotClassId,
    type Resources,
} from "../../utils/mekfarmers";

// =====================================
// Mekfarmers: new pilot form
// =====================================
//
// Name the pilot, pick a class, and fill in what they start with. Picking a
// class fills the starting kit in from that class; every field can then be
// changed before the pilot is made.

const BONUS_LABELS = { hp: "HP", ac: "AC", speed: "Speed", attack: "To hit" } as const;

interface NewPilotFormProps {
    pilotCount: number;
    onCreate: (pilot: Pilot) => void;
    // Left out for the first pilot: there's nothing to go back to.
    onCancel?: () => void;
}

export default function NewPilotForm({ pilotCount, onCreate, onCancel }: NewPilotFormProps) {
    const [name, setName] = useState("");
    const [mekName, setMekName] = useState("");
    const [color, setColor] = useState(PILOT_COLORS[pilotCount % PILOT_COLORS.length]);
    const [classId, setClassId] = useState<PilotClassId | "">("");
    const [loadout, setLoadout] = useState<Loadout>(() => classKit("").loadout);
    const [stock, setStock] = useState<Resources>(() => classKit("").stock);
    const [notes, setNotes] = useState("");

    const pickClass = (id: PilotClassId | "") => {
        setClassId(id);
        const kit = classKit(id);
        setLoadout(kit.loadout);
        setStock(kit.stock);
    };

    const preview = mekStats(loadout, classId);
    const overdrawn = preview.energyDraw > preview.energySupply;

    const submit = () =>
        onCreate(createPilot({ name: name.trim() || `Pilot ${pilotCount + 1}`, mekName: mekName.trim(), color, classId, loadout, stock, notes: notes.trim() }));

    return (
        <form
            className="mek-card mek-new-pilot-form"
            aria-label="New pilot"
            onSubmit={(e) => {
                e.preventDefault();
                submit();
            }}
        >
            <h2 className="mek-name">{pilotCount ? "New pilot" : "Your first pilot"}</h2>
            {!pilotCount && (
                <p className="dms-inspector-help">
                    Make one pilot for each player. Pick a class, fill in what they start with, and everyone also gets a small wheat field and a scrap yard.
                </p>
            )}

            <div className="mek-new-pilot-row">
                <label className="dms-field">
                    <span>Pilot's name</span>
                    <input autoFocus value={name} placeholder={`Pilot ${pilotCount + 1}`} onChange={(e) => setName(e.target.value)} />
                </label>
                <label className="dms-field">
                    <span>Mek name</span>
                    <input value={mekName} placeholder="Old Bessie" onChange={(e) => setMekName(e.target.value)} />
                </label>
                <div className="dms-field">
                    <span>Paint</span>
                    <div className="mek-colors" role="group" aria-label="Paint colour">
                        {PILOT_COLORS.map((c) => (
                            <button
                                key={c}
                                type="button"
                                className={c === color ? "mek-color active" : "mek-color"}
                                style={{ background: c }}
                                aria-label={`Paint ${c}`}
                                aria-pressed={c === color}
                                onClick={() => setColor(c)}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <fieldset className="mek-class-picker">
                <legend>Class</legend>
                {PILOT_CLASSES.map((cls) => (
                    <button
                        key={cls.id}
                        type="button"
                        className={cls.id === classId ? "mek-class active" : "mek-class"}
                        aria-pressed={cls.id === classId}
                        onClick={() => pickClass(cls.id)}
                    >
                        <strong>{cls.label}</strong>
                        <span>{cls.description}</span>
                        <small className="mek-class-bonus">
                            {Object.entries(cls.bonus)
                                .map(([key, value]) => `${BONUS_LABELS[key as keyof typeof BONUS_LABELS]} ${value > 0 ? "+" : "−"}${Math.abs(value)}${key === "speed" ? " ft" : ""}`)
                                .join(" · ")}
                        </small>
                        <small>
                            <em>{cls.ability.name}.</em> {cls.ability.text}
                        </small>
                        <small>Upgrades: {cls.upgrades.map((u) => u.name).join(" → ")}</small>
                        <small className="mek-class-forbidden">Can't use: {cls.forbiddenParts.map((id) => partInfo(id)?.name ?? id).join(", ")}</small>
                    </button>
                ))}
                <button type="button" className={classId === "" ? "mek-class active" : "mek-class"} aria-pressed={classId === ""} onClick={() => pickClass("")}>
                    <strong>No class</strong>
                    <span>A plain farmer with the rusty starter mek.</span>
                </button>
            </fieldset>

            <div className="mek-new-pilot-kit">
                <fieldset>
                    <legend>Starting parts</legend>
                    {SLOTS.map((slot) => (
                        <label key={slot.id} className="dms-field">
                            <span>{slot.label}</span>
                            <select value={loadout[slot.id]} onChange={(e) => setLoadout({ ...loadout, [slot.id]: e.target.value })}>
                                {partsForClass(slot.id, classId).map((part) => (
                                    <option key={part.id} value={part.id}>
                                        {part.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                    ))}
                </fieldset>

                <fieldset>
                    <legend>Starting resources</legend>
                    {RESOURCES.map((r) => (
                        <label key={r.id} className="dms-field">
                            <span>
                                <span className="mek-dot" style={{ background: r.color }} aria-hidden="true" /> {r.label}
                            </span>
                            <input
                                type="number"
                                min={0}
                                value={stock[r.id]}
                                onChange={(e) => setStock({ ...stock, [r.id]: Math.max(0, Math.round(Number(e.target.value) || 0)) })}
                            />
                        </label>
                    ))}
                    <p className="mek-new-pilot-preview">
                        HP {preview.hp} · AC {preview.ac} · Speed {preview.speed} ft · To hit +{preview.attack} · Rating {preview.rating}
                        <br />
                        <span className={overdrawn ? "bad" : undefined}>
                            Energy {preview.energyDraw}/{preview.energySupply}
                            {overdrawn ? ": the core can't power all of this" : ""}
                        </span>
                    </p>
                </fieldset>
            </div>

            <label className="dms-field">
                <span>Backstory and notes</span>
                <textarea rows={3} value={notes} placeholder="Where they farm, why they fight, who they owe money to…" onChange={(e) => setNotes(e.target.value)} />
            </label>

            <p className="dms-inspector-help">The starting parts are free and go in the barn. Everything here can be changed later.</p>

            <div className="mek-new-pilot-actions">
                {onCancel && (
                    <button type="button" className="dms-button dms-button--ghost" onClick={onCancel}>
                        Cancel
                    </button>
                )}
                <button type="submit" className="dms-button">
                    Create pilot
                </button>
            </div>
        </form>
    );
}
