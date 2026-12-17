import {
    BUILDINGS,
    MAX_LEVEL,
    addResources,
    canAfford,
    harvest,
    harvestYield,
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
    onApply: (change: (pilot: Pilot) => Result) => void;
}

const when = (iso: string) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
};

export default function FarmView({ pilot, onApply }: FarmViewProps) {
    const perHarvest = harvestYield(pilot.levels);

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
                        🌾 Harvest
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
                                <span className="mek-building-icon" aria-hidden="true">{b.icon}</span>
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
