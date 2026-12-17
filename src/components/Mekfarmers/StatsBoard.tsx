import { BUILDINGS, RESOURCES, harvestYield, mekStats, totalHarvested, type Pilot } from "../../utils/mekfarmers";
import MekSprite from "./MekSprite";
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
}

export default function StatsBoard({ pilot, pilots, onOpenPilot }: StatsBoardProps) {
    const stats = mekStats(pilot.loadout);
    const perHarvest = harvestYield(pilot.levels);
    const total = totalHarvested(pilot);
    const best = Math.max(1, ...pilots.map((p) => mekStats(p.loadout).rating));
    const mostPerHarvest = Math.max(1, ...pilots.flatMap((p) => RESOURCES.map((r) => harvestYield(p.levels)[r.id])));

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
                                <th scope="col">Farm makes a harvest</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[...pilots]
                                .sort((a, b) => mekStats(b.loadout).rating - mekStats(a.loadout).rating)
                                .map((p) => {
                                    const s = mekStats(p.loadout);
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
                                                <Cost cost={harvestYield(p.levels)} />
                                            </td>
                                        </tr>
                                    );
                                })}
                        </tbody>
                    </table>
                </section>
            )}
        </div>
    );
}
