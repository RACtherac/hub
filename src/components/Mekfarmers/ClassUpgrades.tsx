import { buyClassUpgrade, canAfford, classInfo, nextClassUpgrade, RESOURCES, type ClassUpgrade, type Pilot, type Result } from "../../utils/mekfarmers";
import { Cost } from "./bits";

// =====================================
// Mekfarmers: class upgrade track
// =====================================
//
// Each class has three upgrades, bought in order. Shown under the mek builder.

const BONUS_LABELS = { hp: "HP", ac: "AC", speed: "Speed", attack: "To hit" } as const;

function upgradeEffects(upgrade: ClassUpgrade): string[] {
    const effects: string[] = [];
    for (const [key, value] of Object.entries(upgrade.bonus ?? {})) {
        if (value) effects.push(`${BONUS_LABELS[key as keyof typeof BONUS_LABELS]} ${value > 0 ? "+" : "−"}${Math.abs(value)}${key === "speed" ? " ft" : ""}`);
    }
    const harvest = RESOURCES.filter((r) => upgrade.harvestBonus?.[r.id]);
    if (harvest.length && !upgrade.ability) effects.push(`Harvest ${harvest.map((r) => `+${upgrade.harvestBonus![r.id]} ${r.label.toLowerCase()}`).join(", ")}`);
    return effects;
}

interface ClassUpgradesProps {
    pilot: Pilot;
    onApply: (change: (pilot: Pilot) => Result) => void;
}

export default function ClassUpgrades({ pilot, onApply }: ClassUpgradesProps) {
    const cls = classInfo(pilot.classId);
    if (!cls) {
        return (
            <section className="mek-card mek-class-upgrades" aria-label="Class upgrades">
                <h2>Class upgrades</h2>
                <p className="dms-inspector-help">This pilot has no class. Pick one above to unlock a class ability and its upgrade track.</p>
            </section>
        );
    }
    const next = nextClassUpgrade(pilot);

    return (
        <section className="mek-card mek-class-upgrades" aria-label="Class upgrades">
            <h2>
                {cls.label} upgrades
            </h2>
            <p className="dms-inspector-help">
                <strong>{cls.ability.name}.</strong> {cls.ability.text} Upgrades are bought in order.
            </p>
            <ol className="mek-upgrade-track">
                {cls.upgrades.map((upgrade, i) => {
                    const bought = pilot.classUpgrades.includes(upgrade.id);
                    const isNext = next?.id === upgrade.id;
                    const affordable = canAfford(pilot.stock, upgrade.cost);
                    const effects = upgradeEffects(upgrade);
                    return (
                        <li key={upgrade.id} className={`mek-part mek-upgrade ${bought ? "bought" : isNext ? "next" : "locked"}`}>
                            <div className="mek-part-head">
                                <strong>
                                    {i + 1}. {upgrade.name}
                                </strong>
                            </div>
                            {effects.length > 0 && <p className="mek-upgrade-effects">{effects.join(" · ")}</p>}
                            {upgrade.ability && <p className="mek-part-ability">✦ {upgrade.ability}</p>}
                            <div className="mek-part-foot">
                                {bought ? (
                                    <span className="mek-tag">Bought</span>
                                ) : (
                                    <Cost cost={upgrade.cost} stock={pilot.stock} />
                                )}
                                {isNext && (
                                    <button
                                        type="button"
                                        className="dms-button"
                                        disabled={!affordable}
                                        title={affordable ? undefined : "Not enough resources: harvest or trade for more"}
                                        onClick={() => onApply((p) => buyClassUpgrade(p, upgrade.id))}
                                    >
                                        Upgrade
                                    </button>
                                )}
                                {!bought && !isNext && <span className="mek-tag">Needs {cls.upgrades[i - 1]?.name}</span>}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}
