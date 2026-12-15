import { useRef, useState } from "react";
import {
    CHARGES,
    DIVISIONS,
    ORDINARIES,
    SHAPES,
    TINCTURES,
    createCrest,
    rollCrest,
    tinctureClashes,
    type Crest,
    type TinctureId,
} from "../../utils/dmCrest";
import CrestSvg from "./CrestSvg";

// =====================================
// Crest maker
// =====================================
//
// Build a coat of arms layer by layer, or roll one. Saving hands back the
// settings (so it can be edited again) and a small PNG of it, which is used
// like an uploaded crest picture everywhere else.

const PNG_WIDTH = 160;

// Draw the crest's SVG onto a canvas and return it as a PNG data URL.
async function crestToPng(svg: SVGSVGElement): Promise<string> {
    const markup = new XMLSerializer().serializeToString(svg);
    const url = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml" }));
    try {
        const image = new Image();
        image.src = url;
        await image.decode();
        const box = svg.viewBox.baseVal;
        const canvas = document.createElement("canvas");
        canvas.width = PNG_WIDTH;
        canvas.height = Math.round((PNG_WIDTH * box.height) / box.width);
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Couldn't draw the crest.");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL("image/png");
    } finally {
        URL.revokeObjectURL(url);
    }
}

function Tinctures({ label, value, onChange }: { label: string; value: TinctureId; onChange: (id: TinctureId) => void }) {
    return (
        <div className="dms-crest-tinctures" role="group" aria-label={label}>
            {TINCTURES.map((t) => (
                <button
                    key={t.id}
                    type="button"
                    className={t.id === value ? "dms-crest-tincture active" : "dms-crest-tincture"}
                    style={{ background: t.color }}
                    title={`${t.label}${t.metal ? " · metal" : " · colour"}`}
                    aria-label={t.label}
                    aria-pressed={t.id === value}
                    onClick={() => onChange(t.id)}
                />
            ))}
        </div>
    );
}

interface CrestMakerProps {
    initial: Crest | null;
    name: string;
    onSave: (crest: Crest, image: string) => void;
    onCancel: () => void;
}

export default function CrestMaker({ initial, name, onSave, onCancel }: CrestMakerProps) {
    const [crest, setCrest] = useState<Crest>(() => initial ?? createCrest());
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const svg = useRef<SVGSVGElement>(null);
    const set = (fields: Partial<Crest>) => setCrest((c) => ({ ...c, ...fields }));
    const clashes = tinctureClashes(crest);

    async function save() {
        if (!svg.current) return;
        setSaving(true);
        setError("");
        try {
            onSave(crest, await crestToPng(svg.current));
        } catch (e) {
            setError(e instanceof Error ? e.message : "Couldn't save the crest.");
            setSaving(false);
        }
    }

    return (
        <section className="dms-crest-maker" aria-label="Crest maker">
            <div className="dms-crest-preview">
                <CrestSvg ref={svg} crest={crest} title={`Crest of ${name || "this faction"}`} />
                {clashes.length > 0 && (
                    <p className="dms-crest-warning">
                        ⚠ {clashes.join(" ")} Heralds keep metal off metal and colour off colour so arms read from afar, but it's your world.
                    </p>
                )}
            </div>

            <div className="dms-crest-controls">
                <div className="dms-world-row">
                    <label className="dms-field">
                        <span>Shield</span>
                        <select value={crest.shape} onChange={(e) => set({ shape: e.target.value as Crest["shape"] })}>
                            {SHAPES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                        </select>
                    </label>
                    <label className="dms-field">
                        <span>Field</span>
                        <select value={crest.division} onChange={(e) => set({ division: e.target.value as Crest["division"] })}>
                            {DIVISIONS.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
                        </select>
                    </label>
                </div>
                <Tinctures label="Field colour" value={crest.field} onChange={(field) => set({ field })} />
                {crest.division !== "plain" && <Tinctures label="Second field colour" value={crest.field2} onChange={(field2) => set({ field2 })} />}

                <label className="dms-field">
                    <span>Ordinary</span>
                    <select value={crest.ordinary} onChange={(e) => set({ ordinary: e.target.value as Crest["ordinary"] })}>
                        {ORDINARIES.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                    </select>
                </label>
                {crest.ordinary !== "none" && <Tinctures label="Ordinary colour" value={crest.ordinaryTincture} onChange={(ordinaryTincture) => set({ ordinaryTincture })} />}

                <div className="dms-world-row">
                    <label className="dms-field">
                        <span>Charge</span>
                        <select value={crest.charge} onChange={(e) => set({ charge: e.target.value as Crest["charge"] })}>
                            {CHARGES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                        </select>
                    </label>
                    {crest.charge !== "none" && (
                        <div className="dms-field">
                            <span>How many</span>
                            <div className="dms-item-filters" role="group" aria-label="How many charges">
                                {([1, 2, 3] as const).map((n) => (
                                    <button key={n} type="button" className={crest.chargeCount === n ? "dms-chip active" : "dms-chip"} aria-pressed={crest.chargeCount === n} onClick={() => set({ chargeCount: n })}>
                                        {n}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                {crest.charge !== "none" && <Tinctures label="Charge colour" value={crest.chargeTincture} onChange={(chargeTincture) => set({ chargeTincture })} />}

                <label className="dms-field">
                    <span>Motto</span>
                    <input value={crest.motto} maxLength={40} placeholder="None" onChange={(e) => set({ motto: e.target.value })} />
                </label>

                <div className="dms-crest-actions">
                    <button type="button" className="dms-button dms-button--ghost" onClick={() => setCrest(rollCrest())}>
                        🎲 Roll a crest
                    </button>
                    <span className="dms-crest-actions-end">
                        <button type="button" className="dms-link-button" onClick={onCancel}>
                            Cancel
                        </button>
                        <button type="button" className="dms-button" disabled={saving} onClick={() => void save()}>
                            {saving ? "Saving…" : "Use this crest"}
                        </button>
                    </span>
                </div>
                {error && <p className="dms-religion-symbol-error">{error}</p>}
            </div>
        </section>
    );
}
