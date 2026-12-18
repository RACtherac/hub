import { useState } from "react";
import {
    BUILDINGS,
    MAX_LEVEL,
    addResources,
    canAfford,
    harvest,
    fillCost,
    fillNeeded,
    fillOptionsFor,
    fillUp,
    giveFromPack,
    otherPacks,
    packDrawNeeded,
    type PackDraw,
    rearmFromPack,
    refuelFromPack,
    partInfo,
    pilotYield,
    type FillOption,
    spendAmmo,
    spendEnergy,
    supplies,
    undoHarvest,
    upgradeBuilding,
    upgradeCost,
    type Pilot,
    type Result,
} from "../../utils/mekfarmers";
import { Cost } from "./bits";

// =====================================
// Mekfarmers: Farm tab
// =====================================

interface FarmViewProps {
    pilot: Pilot;
    // Every pilot, to fill up from another player's backpack.
    pilots: Pilot[];
    onApply: (change: (pilot: Pilot) => Result) => void;
    onDrawFromPack: (donorId: string, kind: PackDraw) => void;
    // Unlocked with a secret code: the backpack on another computer, as a pilot carrying it, and its level.
    remotePack: { donor: Pilot; level: number } | null;
    onRemoteDraw: (kind: PackDraw) => void;
    // Positive removes, negative puts back.
    onRemoteAdjust: (kind: "energy" | "ammo", remove: number) => void;
}

// Energy and ammo amounts for one hand-over, with a button.
function HandOver({ title, help, maxEnergy, maxAmmo, button, onSubmit }: {
    title: string;
    help: string;
    maxEnergy: number;
    maxAmmo: number;
    button: string;
    onSubmit: (energy: number, ammo: number) => void;
}) {
    const [energy, setEnergy] = useState(0);
    const [ammo, setAmmo] = useState(0);
    const clamp = (v: string, max: number) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
    return (
        <form
            className="mek-handover"
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(energy, ammo);
                setEnergy(0);
                setAmmo(0);
            }}
        >
            <h4>{title}</h4>
            <p className="dms-inspector-help">{help}</p>
            <div className="mek-handover-fields">
                <label className="dms-field">
                    <span>Energy (up to {maxEnergy})</span>
                    <input type="number" min={0} max={maxEnergy} value={energy} onChange={(e) => setEnergy(clamp(e.target.value, maxEnergy))} />
                </label>
                <label className="dms-field">
                    <span>Ammo (up to {maxAmmo})</span>
                    <input type="number" min={0} max={maxAmmo} value={ammo} onChange={(e) => setAmmo(clamp(e.target.value, maxAmmo))} />
                </label>
                <button type="submit" className="dms-button" disabled={!energy && !ammo}>
                    {button}
                </button>
            </div>
        </form>
    );
}

// The fill dropdown: one of the farm's options, or "borrow:<pilot id>:<energy|ammo|all>" for another mek's backpack.
type FillChoice = FillOption | `borrow:${string}:${PackDraw}`;

const BORROW_LABELS: Record<PackDraw, string> = { energy: "Refuel energy", ammo: "Rearm guns", all: "Fill all" };

const when = (iso: string) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
};

// A "left of max" bar with buttons to tick one off or give one back.
function SupplyRow({ label, left, max, onUse, onReturn }: { label: string; left: number; max: number; onUse: () => void; onReturn: () => void }) {
    return (
        <li className="mek-supply">
            <div className="mek-supply-head">
                <strong>{label}</strong>
                <span className={left === 0 ? "mek-supply-count empty" : "mek-supply-count"}>
                    {left} / {max}
                </span>
            </div>
            <div className="mek-bar" aria-hidden="true">
                <span style={{ width: `${max ? (left / max) * 100 : 0}%` }} />
            </div>
            <div className="mek-supply-buttons">
                <button type="button" className="dms-button dms-button--ghost" disabled={left === 0} onClick={onUse} aria-label={`Use 1 ${label}`}>
                    − Use 1
                </button>
                <button type="button" className="dms-button dms-button--ghost" disabled={left === max} onClick={onReturn} aria-label={`Give back 1 ${label}`}>
                    + 1
                </button>
            </div>
        </li>
    );
}

export default function FarmView({ pilot, pilots, onApply, onDrawFromPack, remotePack, onRemoteDraw, onRemoteAdjust }: FarmViewProps) {
    const perHarvest = pilotYield(pilot);
    const supply = supplies(pilot);
    const remoteSupply = remotePack ? supplies(remotePack.donor).pack : null;
    const [chosenFill, setFill] = useState<FillChoice>("all");
    const donors = otherPacks(pilot, pilots);
    const options: { id: FillChoice; label: string }[] = [
        ...fillOptionsFor(pilot),
        ...donors.flatMap((d) => (["energy", "ammo", "all"] as const).map((kind) => ({ id: `borrow:${d.id}:${kind}` as FillChoice, label: `${BORROW_LABELS[kind]} from ${d.name || "Unnamed pilot"}'s backpack` }))),
    ];
    // An option goes away when it no longer applies (backpack taken off, or another pack ran dry).
    const fill = options.some((o) => o.id === chosenFill) ? chosenFill : "all";
    const borrow = fill.startsWith("borrow:") ? { donor: pilots.find((p) => p.id === fill.split(":")[1])!, kind: fill.split(":")[2] as PackDraw } : null;
    const cost = borrow ? {} : fillCost(pilot, fill as FillOption);
    const needed = borrow ? packDrawNeeded(pilot, borrow.donor, borrow.kind) : fillNeeded(pilot, fill as FillOption);
    // Borrowing from another backpack is free.
    const affordable = !!borrow || canAfford(pilot.stock, cost);

    return (
        <div className="mek-farm">
            <section className="mek-card mek-harvest" aria-label="Harvest">
                <div>
                    <h2>Harvest</h2>
                    <p>
                        Each harvest the farm makes <Cost cost={perHarvest} />. Harvest once per session, or whenever your table says the season turns.
                    </p>
                </div>
                <div className="mek-harvest-actions">
                    <button type="button" className="dms-button mek-harvest-button" onClick={() => onApply((p) => ({ pilot: harvest(p) }))}>
                        Harvest
                    </button>
                    {pilot.harvests.length > 0 && (
                        <button type="button" className="dms-link-button" onClick={() => onApply((p) => ({ pilot: undoHarvest(p) }))}>
                            Undo last harvest
                        </button>
                    )}
                </div>
                {pilot.harvests.length > 0 && (
                    <ol className="mek-harvest-log" aria-label="Past harvests">
                        {pilot.harvests.slice(0, 6).map((h, i) => (
                            <li key={h.id}>
                                <span>Harvest {pilot.harvests.length - i}</span>
                                <small>{when(h.at)}</small>
                                <Cost cost={h.gains} prefix="+ " />
                            </li>
                        ))}
                    </ol>
                )}
            </section>

            <section className="mek-card mek-resupply" aria-label="Fill up the mek">
                <h2>Fill up the mek</h2>
                <p className="dms-inspector-help">
                    Tick off energy and shots as the mek uses them in a fight, then refill them here back at the farm. The {partInfo(pilot.loadout.core)?.name.toLowerCase()} sets what fuel costs; each gun sets what its ammo costs.
                </p>
                <ul className="mek-supplies">
                    <SupplyRow
                        label="Energy charge"
                        left={supply.energy.left}
                        max={supply.energy.max}
                        onUse={() => onApply((p) => ({ pilot: spendEnergy(p, 1) }))}
                        onReturn={() => onApply((p) => ({ pilot: spendEnergy(p, -1) }))}
                    />
                    {supply.weapons.map((w) => (
                        <SupplyRow
                            key={w.slot}
                            label={`${w.part.name} ammo`}
                            left={w.left}
                            max={w.max}
                            onUse={() => onApply((p) => ({ pilot: spendAmmo(p, w.slot, 1) }))}
                            onReturn={() => onApply((p) => ({ pilot: spendAmmo(p, w.slot, -1) }))}
                        />
                    ))}
                </ul>
                {supply.weapons.length === 0 && <p className="dms-inspector-help">No fitted weapon uses ammo: melee arms never need rearming.</p>}
                {supply.pack && (
                    <div className="mek-pack">
                        <h3>Supply backpack</h3>
                        <ul className="mek-supplies">
                            {([["Spare energy", supply.pack.energy], ["Spare ammo", supply.pack.ammo]] as const).map(([label, t]) => (
                                <li key={label} className="mek-supply">
                                    <div className="mek-supply-head">
                                        <strong>{label}</strong>
                                        <span className={t.left === 0 ? "mek-supply-count empty" : "mek-supply-count"}>
                                            {t.left} / {t.max}
                                        </span>
                                    </div>
                                    <div className="mek-bar" aria-hidden="true">
                                        <span style={{ width: `${t.max ? (t.left / t.max) * 100 : 0}%` }} />
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <p className="dms-inspector-help">Out in the field, refill the mek from the pack for free. Restock the pack itself here at the farm.</p>
                        <div className="mek-supply-buttons">
                            <button
                                type="button"
                                className="dms-button dms-button--ghost"
                                disabled={!supply.energy.used || !supply.pack.energy.left}
                                onClick={() => onApply(refuelFromPack)}
                            >
                                Refuel from backpack
                            </button>
                            <button
                                type="button"
                                className="dms-button dms-button--ghost"
                                disabled={!supply.weapons.some((w) => w.used) || !supply.pack.ammo.left}
                                onClick={() => onApply(rearmFromPack)}
                            >
                                Rearm from backpack
                            </button>
                        </div>
                    </div>
                )}
                {remotePack && remoteSupply && (
                    <div className="mek-pack mek-remote-pack">
                        <h3>Backpack on another computer · level {remotePack.level}</h3>
                        <p className="dms-inspector-help">
                            For players on separate computers. It works like your own backpack, for free. Its owner ticks off what you take on their computer; when
                            they use or restock it over there, change it here with − and +.
                        </p>
                        <ul className="mek-supplies">
                            {(["energy", "ammo"] as const).map((kind) => {
                                const t = remoteSupply[kind];
                                const label = kind === "energy" ? "Spare energy" : "Spare ammo";
                                return (
                                    <li key={kind} className="mek-supply">
                                        <div className="mek-supply-head">
                                            <strong>{label}</strong>
                                            <span className={t.left === 0 ? "mek-supply-count empty" : "mek-supply-count"}>
                                                {t.left} / {t.max}
                                            </span>
                                        </div>
                                        <div className="mek-bar" aria-hidden="true">
                                            <span style={{ width: `${t.max ? (t.left / t.max) * 100 : 0}%` }} />
                                        </div>
                                        <div className="mek-supply-buttons">
                                            <button type="button" className="dms-button dms-button--ghost" disabled={t.left === 0} onClick={() => onRemoteAdjust(kind, 1)} aria-label={`Remove 1 ${label.toLowerCase()}`}>
                                                − 1
                                            </button>
                                            <button type="button" className="dms-button dms-button--ghost" disabled={t.left === t.max} onClick={() => onRemoteAdjust(kind, -1)} aria-label={`Put back 1 ${label.toLowerCase()}`}>
                                                + 1
                                            </button>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="mek-supply-buttons">
                            {(["energy", "ammo", "all"] as const).map((kind) => (
                                <button
                                    key={kind}
                                    type="button"
                                    className="dms-button dms-button--ghost"
                                    disabled={!packDrawNeeded(pilot, remotePack.donor, kind)}
                                    onClick={() => onRemoteDraw(kind)}
                                >
                                    {kind === "energy" ? "Refuel from it" : kind === "ammo" ? "Rearm from it" : "Fill all from it"}
                                </button>
                            ))}
                        </div>
                        <div className="mek-handover-grid">
                            {supply.pack && (
                                <HandOver
                                    title="Give from your backpack"
                                    help="Ticks off what your backpack handed to a mek on another computer."
                                    maxEnergy={supply.pack.energy.left}
                                    maxAmmo={supply.pack.ammo.left}
                                    button="Give"
                                    onSubmit={(energy, ammo) => onApply((p) => giveFromPack(p, energy, ammo))}
                                />
                            )}
                        </div>
                    </div>
                )}
                <div className="mek-resupply-actions">
                    <label className="dms-field">
                        <span>Fill</span>
                        <select value={fill} onChange={(e) => setFill(e.target.value as FillChoice)}>
                            <optgroup label="At the farm">
                                {options
                                    .filter((o) => !o.id.startsWith("borrow:"))
                                    .map((o) => (
                                        <option key={o.id} value={o.id}>
                                            {o.label}
                                        </option>
                                    ))}
                            </optgroup>
                            {donors.length > 0 && (
                                <optgroup label="From another mek's backpack (free)">
                                    {options
                                        .filter((o) => o.id.startsWith("borrow:"))
                                        .map((o) => (
                                            <option key={o.id} value={o.id}>
                                                {o.label}
                                            </option>
                                        ))}
                                </optgroup>
                            )}
                        </select>
                    </label>
                    <div className="mek-part-foot">
                        {needed ? (
                            <Cost cost={cost} stock={pilot.stock} />
                        ) : (
                            <span className="mek-tag">
                                {borrow ? "Nothing to fill from it" : fill === "energy" ? "Charge full" : fill === "ammo" ? "Fully loaded" : fill === "pack" ? "Backpack full" : "Already full"}
                            </span>
                        )}
                        <button
                            type="button"
                            className="dms-button"
                            disabled={!needed || !affordable}
                            onClick={() => (borrow ? onDrawFromPack(borrow.donor.id, borrow.kind) : onApply((p) => fillUp(p, fill as FillOption)))}
                        >
                            {borrow ? BORROW_LABELS[borrow.kind] : options.find((o) => o.id === fill)!.label}
                        </button>
                    </div>
                </div>
            </section>

            <ul className="mek-buildings">
                {BUILDINGS.map((b) => {
                    const level = pilot.levels[b.id];
                    const cost = upgradeCost(b.id, level);
                    const affordable = !!cost && canAfford(pilot.stock, cost);
                    const now = addResources({ grain: 0, scrap: 0, fuel: 0, cores: 0 }, b.yields, level);
                    const next = addResources({ grain: 0, scrap: 0, fuel: 0, cores: 0 }, b.yields, level + 1);
                    return (
                        <li key={b.id} className="mek-card mek-building">
                            <div className="mek-building-head">
                                <div>
                                    <strong>{b.label}</strong>
                                    <div className="mek-level" aria-label={`Level ${level} of ${MAX_LEVEL}`}>
                                        {Array.from({ length: MAX_LEVEL }, (_, i) => (
                                            <span key={i} className={i < level ? "on" : ""} />
                                        ))}
                                        <small>{level === 0 ? "Not built" : `Level ${level}`}</small>
                                    </div>
                                </div>
                            </div>
                            <p>{b.description}</p>
                            {Object.keys(b.yields).length > 0 && (
                                <p className="mek-building-yield">
                                    {level > 0 ? <>Makes <Cost cost={now} /> a harvest</> : "Makes nothing yet"}
                                    {cost && <> · next level <Cost cost={next} /></>}
                                </p>
                            )}
                            {b.id === "workshop" && <p className="mek-building-yield">Parts cost {level * 10}% less{cost && <> · next level {(level + 1) * 10}%</>}</p>}
                            <div className="mek-part-foot">
                                {cost ? <Cost cost={cost} stock={pilot.stock} /> : <span className="mek-tag">Top level</span>}
                                {cost && (
                                    <button type="button" className="dms-button" disabled={!affordable} onClick={() => onApply((p) => upgradeBuilding(p, b.id))}>
                                        {level === 0 ? "Build" : "Upgrade"}
                                    </button>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
