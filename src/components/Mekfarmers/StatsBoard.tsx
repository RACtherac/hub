import { BUILDINGS, RESOURCES, SLOTS, pilotMekStats, pilotYield, supplies, totalHarvested, type MekfarmersData, type Pilot, type SecretFeature } from "../../utils/mekfarmers";
import MekSprite from "./MekSprite";
import SecretCodes from "./SecretCodes";
import { Cost, StatBlock } from "./bits";

// =====================================
// Mekfarmers: Stats board tab
// =====================================
//
// How much the farm earns and how strong the mek is, for the open pilot, then
// every pilot side by side.

interface StatsBoardProps {
    pilot: Pilot;
    pilots: Pilot[];
    onOpenPilot: (id: string) => void;
    unlocked: MekfarmersData["unlocked"];
    onRedeem: (code: string) => string | null;
    onRemoveFeature: (feature: SecretFeature) => void;
}

export default function StatsBoard({ pilot, pilots, onOpenPilot, unlocked, onRedeem, onRemoveFeature }: StatsBoardProps) {
    const stats = pilotMekStats(pilot);
    const perHarvest = pilotYield(pilot);
    const total = totalHarvested(pilot);
    const best = Math.max(1, ...pilots.map((p) => pilotMekStats(p).rating));
    const mostPerHarvest = Math.max(1, ...pilots.flatMap((p) => RESOURCES.map((r) => pilotYield(p)[r.id])));
    const supply = supplies(pilot);

    return (
        <div className="mek-stats-board">
            <section className="mek-card" aria-label="Farm earnings">
                <h2>Farm earnings</h2>
                <ul className="mek-tiles">
                    {RESOURCES.map((r) => (
                        <li key={r.id} className="mek-tile">
                            <small>
                                <span className="mek-dot" style={{ background: r.color }} aria-hidden="true" />{r.label}
                            </small>
                            <strong>+{perHarvest[r.id]}</strong>
                            <span>a harvest</span>
                            <div className="mek-bar" aria-hidden="true">
                                <span style={{ width: `${(perHarvest[r.id] / mostPerHarvest) * 100}%`, background: r.color }} />
                            </div>
                            <small>
                                {pilot.stock[r.id]} in store · {total[r.id]} harvested in all
                            </small>
                        </li>
                    ))}
                </ul>
                <table className="mek-table">
                    <caption>Where it comes from</caption>
                    <thead>
                        <tr>
                            <th scope="col">Building</th>
                            <th scope="col">Level</th>
                            <th scope="col">Makes a harvest</th>
                        </tr>
                    </thead>
                    <tbody>
                        {BUILDINGS.filter((b) => Object.keys(b.yields).length).map((b) => {
                            const made = Object.fromEntries(Object.entries(b.yields).map(([k, v]) => [k, (v ?? 0) * pilot.levels[b.id]]));
                            return (
                                <tr key={b.id}>
                                    <td>
                                        {b.label}
                                    </td>
                                    <td>{pilot.levels[b.id] || "–"}</td>
                                    <td>{pilot.levels[b.id] ? <Cost cost={made} /> : <small>Not built</small>}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                <p className="dms-inspector-help">{pilot.harvests.length === 1 ? "1 harvest so far." : `${pilot.harvests.length} harvests so far.`}</p>
            </section>

            <section className="mek-card mek-strength" aria-label="Mek strength">
                <h2>Mek strength</h2>
                <div className="mek-strength-body">
                    <MekSprite loadout={pilot.loadout} color={pilot.color} title={pilot.mekName || "The mek"} />
                    <StatBlock stats={stats} />
                </div>
                <p className="dms-inspector-help">
                    The power rating is a rough guide for comparing meks: half its HP, 3 per point of AC over 10, 1 per 5 ft of speed, 3 per point to hit, twice
                    its weapons' average damage, and 3 per special ability.
                </p>
            </section>

            <section className="mek-card mek-ammo-board" aria-label="Weapons and ammo">
                <h2>Weapons and ammo</h2>
                <table className="mek-table">
                    <thead>
                        <tr>
                            <th scope="col">Slot</th>
                            <th scope="col">Weapon</th>
                            <th scope="col">Damage · range</th>
                            <th scope="col">Ammo left</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.weapons.map((w) => {
                            const ammo = supply.weapons.find((x) => x.slot === w.slot);
                            return (
                                <tr key={w.slot}>
                                    <td>{SLOTS.find((s) => s.id === w.slot)?.label}</td>
                                    <td>{w.part.name}</td>
                                    <td>
                                        {w.part.damage} · {w.part.range}
                                    </td>
                                    <td className="mek-rating-cell">
                                        {ammo ? (
                                            <>
                                                <span className={ammo.left === 0 ? "mek-supply-count empty" : "mek-supply-count"}>
                                                    {ammo.left} / {ammo.max}
                                                </span>
                                                <div className="mek-bar" aria-hidden="true">
                                                    <span style={{ width: `${(ammo.left / ammo.max) * 100}%` }} />
                                                </div>
                                            </>
                                        ) : (
                                            <span className="mek-tag">Melee, no ammo</span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                        {supply.pack &&
                            ([["Spare energy", supply.pack.energy], ["Spare ammo", supply.pack.ammo]] as const).map(([label, t]) => (
                                <tr key={label}>
                                    <td>Specialty</td>
                                    <td>Backpack, {label.toLowerCase()}</td>
                                    <td />
                                    <td className="mek-rating-cell">
                                        <span className={t.left === 0 ? "mek-supply-count empty" : "mek-supply-count"}>
                                            {t.left} / {t.max}
                                        </span>
                                        <div className="mek-bar" aria-hidden="true">
                                            <span style={{ width: `${t.max ? (t.left / t.max) * 100 : 0}%` }} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        <tr>
                            <td>Core</td>
                            <td>Energy charge</td>
                            <td />
                            <td className="mek-rating-cell">
                                <span className={supply.energy.left === 0 ? "mek-supply-count empty" : "mek-supply-count"}>
                                    {supply.energy.left} / {supply.energy.max}
                                </span>
                                <div className="mek-bar" aria-hidden="true">
                                    <span style={{ width: `${supply.energy.max ? (supply.energy.left / supply.energy.max) * 100 : 0}%` }} />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <p className="dms-inspector-help">Use shots and energy, and fill them up again, on the Farm tab.</p>
            </section>

            {pilots.length > 1 && (
                <section className="mek-card mek-everyone" aria-label="All pilots">
                    <h2>Every pilot</h2>
                    <table className="mek-table">
                        <thead>
                            <tr>
                                <th scope="col">Pilot</th>
                                <th scope="col">Power rating</th>
                                <th scope="col">HP</th>
                                <th scope="col">AC</th>
                                <th scope="col">Speed</th>
                                <th scope="col">Energy · ammo</th>
                                <th scope="col">Farm makes a harvest</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[...pilots]
                                .sort((a, b) => pilotMekStats(b).rating - pilotMekStats(a).rating)
                                .map((p) => {
                                    const s = pilotMekStats(p);
                                    return (
                                        <tr key={p.id} className={p.id === pilot.id ? "current" : undefined}>
                                            <td>
                                                <button type="button" className="dms-link-button" onClick={() => onOpenPilot(p.id)}>
                                                    <span className="mek-dot" style={{ background: p.color }} aria-hidden="true" />
                                                    {p.name || "Unnamed pilot"}
                                                </button>
                                                {p.mekName && <small> · {p.mekName}</small>}
                                            </td>
                                            <td className="mek-rating-cell">
                                                <span>{s.rating}</span>
                                                <div className="mek-bar" aria-hidden="true">
                                                    <span style={{ width: `${(s.rating / best) * 100}%`, background: p.color }} />
                                                </div>
                                            </td>
                                            <td>{s.hp}</td>
                                            <td>{s.ac}</td>
                                            <td>{s.speed} ft</td>
                                            <td>
                                                {(() => {
                                                    const sp = supplies(p);
                                                    return [`Energy ${sp.energy.left}/${sp.energy.max}`, ...sp.weapons.map((w) => `${w.part.name} ${w.left}/${w.max}`)].join(" · ");
                                                })()}
                                            </td>
                                            <td>
                                                <Cost cost={pilotYield(p)} />
                                            </td>
                                        </tr>
                                    );
                                })}
                        </tbody>
                    </table>
                </section>
            )}

            <SecretCodes unlocked={unlocked} onRedeem={onRedeem} onRemove={onRemoveFeature} />
        </div>
    );
}
