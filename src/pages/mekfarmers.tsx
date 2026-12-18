import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import "../components/styles/dm-screen.css";
import "../components/styles/mekfarmers.css";

import ConfirmButton from "../components/DmScreen/ConfirmButton";
import ClassUpgrades from "../components/Mekfarmers/ClassUpgrades";
import FarmView from "../components/Mekfarmers/FarmView";
import MekBuilder from "../components/Mekfarmers/MekBuilder";
import NewPilotForm from "../components/Mekfarmers/NewPilotForm";
import StatsBoard from "../components/Mekfarmers/StatsBoard";
import { PILOT_CLASSES, adjustRemotePack, changeClass, drawFromPack, drawFromRemotePack, featureLevel, redeemCode, remotePackDonor, removeFeature, type PackDraw, PILOT_COLORS, RESOURCES, loadData, saveData, type MekfarmersData, type Pilot, type PilotClassId, type Result } from "../utils/mekfarmers";

// =====================================
// Mekfarmers
// =====================================
//
// A homebrew D&D system: every pilot builds a mek from parts, and upgrades a
// farm whose harvests pay for them. Three tabs: the mek builder, the farm, and
// a stats board. Everything is saved in this browser.

const TABS = [
    { id: "mek", label: "Mek builder" },
    { id: "farm", label: "Farm" },
    { id: "stats", label: "Stats board" },
] as const;
type Tab = (typeof TABS)[number]["id"];

export default function Mekfarmers() {
    const navigate = useNavigate();
    const [params, setParams] = useSearchParams();
    const tab: Tab = TABS.some((t) => t.id === params.get("tab")) ? (params.get("tab") as Tab) : "mek";
    const [data, setData] = useState<MekfarmersData>(() => loadData(localStorage));
    const [message, setMessage] = useState("");
    const [creating, setCreating] = useState(false);
    const pilot = data.pilots.find((p) => p.id === data.activePilotId) ?? null;
    // With no pilots yet, the form is open straight away so the page is never empty.
    const showForm = creating || data.pilots.length === 0;

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(""), 4000);
        return () => clearTimeout(timer);
    }, [message]);

    // Every change is saved straight away.
    const update = (change: (d: MekfarmersData) => MekfarmersData) => {
        const next = change(data);
        setData(next);
        try {
            saveData(localStorage, next);
        } catch {
            setMessage("Couldn't save: the browser's storage is full or blocked.");
        }
    };

    const setPilot = (id: string, change: (p: Pilot) => Pilot) => update((d) => ({ ...d, pilots: d.pilots.map((p) => (p.id === id ? change(p) : p)) }));

    // Run a change that might be refused (not enough resources), and say why if it is.
    const apply = (change: (p: Pilot) => Result) => {
        if (!pilot) return;
        const result = change(pilot);
        if ("error" in result) setMessage(result.error);
        else setPilot(pilot.id, () => result.pilot);
    };

    // Fill the open pilot's mek from another pilot's backpack: both pilots change.
    const drawFromOtherPack = (donorId: string, kind: PackDraw) => {
        const donor = data.pilots.find((p) => p.id === donorId);
        if (!pilot || !donor) return;
        const result = drawFromPack(pilot, donor, kind);
        if ("error" in result) return setMessage(result.error);
        update((d) => ({ ...d, pilots: d.pilots.map((p) => (p.id === result.receiver.id ? result.receiver : p.id === result.donor.id ? result.donor : p)) }));
    };

    // A secret code from the Stats board. Returns the problem, or null when it worked.
    const redeem = (code: string): string | null => {
        const result = redeemCode(data, code);
        if ("error" in result) return result.error;
        update(() => result.data);
        setMessage(`Unlocked: ${result.label}.`);
        return null;
    };

    // The backpack on another computer (unlocked with a secret code), and filling up from it.
    const remoteDonor = remotePackDonor(data);
    const drawFromRemote = (kind: PackDraw) => {
        if (!pilot) return;
        const result = drawFromRemotePack(data, pilot, kind);
        if ("error" in result) return setMessage(result.error);
        update((d) => ({ ...result.data, pilots: d.pilots.map((p) => (p.id === result.pilot.id ? result.pilot : p)) }));
    };

    const showTab = (id: Tab) => setParams((p) => { p.set("tab", id); return p; }, { replace: true });

    const addPilot = (fresh: Pilot) => {
        update((d) => ({ ...d, pilots: [...d.pilots, fresh], activePilotId: fresh.id }));
        setCreating(false);
    };

    return (
        <div className="dms-page mek-page">
            <header className="dms-topbar">
                <button className="dms-topbar-back" onClick={() => navigate("/")}>
                    ← OH<span>/</span>Hub
                </button>
                <span className="dms-topbar-title">Mekfarmers</span>
            </header>

            <section className="dms-hero">
                <p className="dms-eyebrow">// homebrew · tabletop</p>
                <h1 className="dms-title">
                    Mek<em>farmers</em>
                </h1>
                <p className="dms-subtitle-text">Build your mek from salvaged parts, and grow the farm that pays for them. Harvest, upgrade, build, repeat.</p>
            </section>

            {/* ---------------- Pilots ---------------- */}
            <section className="mek-pilots" aria-label="Pilots">
                <div className="mek-pilot-chips" role="group" aria-label="Pick a pilot">
                    {data.pilots.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            className={p.id === pilot?.id ? "dms-chip active" : "dms-chip"}
                            aria-pressed={p.id === pilot?.id}
                            onClick={() => update((d) => ({ ...d, activePilotId: p.id }))}
                        >
                            <span className="mek-dot" style={{ background: p.color }} aria-hidden="true" />
                            {p.name || "Unnamed pilot"}
                        </button>
                    ))}
                    {!showForm && (
                        <button type="button" className="dms-button dms-button--ghost mek-new-pilot" onClick={() => setCreating(true)}>
                            + New pilot
                        </button>
                    )}
                </div>

                {showForm && <NewPilotForm pilotCount={data.pilots.length} onCreate={addPilot} onCancel={data.pilots.length ? () => setCreating(false) : undefined} />}

                {pilot && !showForm && (
                    <div className="mek-pilot-edit">
                        <label className="dms-field">
                            <span>Pilot</span>
                            <input value={pilot.name} onChange={(e) => setPilot(pilot.id, (p) => ({ ...p, name: e.target.value }))} />
                        </label>
                        <label className="dms-field">
                            <span>Mek name</span>
                            <input value={pilot.mekName} placeholder="Old Bessie" onChange={(e) => setPilot(pilot.id, (p) => ({ ...p, mekName: e.target.value }))} />
                        </label>
                        <label className="dms-field" title="Changing class changes the bonus, ability and upgrade track. Fitted parts the new class can't use go back to the barn.">
                            <span>Class</span>
                            <select value={pilot.classId} onChange={(e) => setPilot(pilot.id, (p) => changeClass(p, e.target.value as PilotClassId | ""))}>
                                <option value="">No class</option>
                                {PILOT_CLASSES.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <div className="dms-field">
                            <span>Paint</span>
                            <div className="mek-colors" role="group" aria-label="Paint colour">
                                {PILOT_COLORS.map((color) => (
                                    <button
                                        key={color}
                                        type="button"
                                        className={color === pilot.color ? "mek-color active" : "mek-color"}
                                        style={{ background: color }}
                                        aria-label={`Paint ${color}`}
                                        aria-pressed={color === pilot.color}
                                        onClick={() => setPilot(pilot.id, (p) => ({ ...p, color }))}
                                    />
                                ))}
                            </div>
                        </div>
                        <ConfirmButton
                            label="Delete pilot"
                            onConfirm={() => update((d) => {
                                const pilots = d.pilots.filter((p) => p.id !== pilot.id);
                                return { ...d, pilots, activePilotId: pilots[0]?.id ?? null };
                            })}
                        />
                        <label className="dms-field mek-pilot-notes">
                            <span>Backstory and notes</span>
                            <textarea rows={2} value={pilot.notes} onChange={(e) => setPilot(pilot.id, (p) => ({ ...p, notes: e.target.value }))} />
                        </label>
                    </div>
                )}
            </section>

            {!pilot ? null : (
                <>
                    {/* ---------------- Stockpile ---------------- */}
                    <section className="mek-stockpile" aria-label="Stockpile">
                        <strong>{pilot.name || "This pilot"}'s stockpile</strong>
                        {RESOURCES.map((r) => (
                            <label key={r.id} className="mek-stock" title={`${r.label}: the DM can change this by hand`}>
                                <span className="mek-dot" style={{ background: r.color }} aria-hidden="true" />
                                <span className="mek-stock-label">{r.label}</span>
                                <input
                                    type="number"
                                    min={0}
                                    value={pilot.stock[r.id]}
                                    onChange={(e) => {
                                        const value = Math.max(0, Math.round(Number(e.target.value) || 0));
                                        setPilot(pilot.id, (p) => ({ ...p, stock: { ...p.stock, [r.id]: value } }));
                                    }}
                                />
                            </label>
                        ))}
                    </section>

                    <div className="dms-tabs" role="tablist" aria-label="Mekfarmers sections">
                        {TABS.map(({ id, label }) => (
                            <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? "dms-tab active" : "dms-tab"} onClick={() => showTab(id)}>
                                {label}
                            </button>
                        ))}
                    </div>

                    <main className="mek-main" role="tabpanel">
                        {tab === "mek" && (
                            <>
                                <MekBuilder key={pilot.id} pilot={pilot} onApply={apply} />
                                <ClassUpgrades pilot={pilot} onApply={apply} />
                            </>
                        )}
                        {tab === "farm" && (
                            <FarmView
                                pilot={pilot}
                                pilots={data.pilots}
                                onApply={apply}
                                onDrawFromPack={drawFromOtherPack}
                                remotePack={remoteDonor ? { donor: remoteDonor, level: featureLevel(data, "remote-backpack") } : null}
                                onRemoteDraw={drawFromRemote}
                                onRemoteAdjust={(kind, remove) => update((d) => adjustRemotePack(d, kind, remove))}
                            />
                        )}
                        {tab === "stats" && (
                            <StatsBoard
                                pilot={pilot}
                                pilots={data.pilots}
                                onOpenPilot={(id) => update((d) => ({ ...d, activePilotId: id }))}
                                unlocked={data.unlocked}
                                onRedeem={redeem}
                                onRemoveFeature={(feature) => update((d) => removeFeature(d, feature))}
                            />
                        )}
                    </main>
                </>
            )}

            {message && (
                <div className="mek-toast" role="alert">
                    {message}
                </div>
            )}
        </div>
    );
}
