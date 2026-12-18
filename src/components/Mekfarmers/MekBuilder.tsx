import { useState } from "react";
import {
    RESOURCES,
    SLOTS,
    canAfford,
    classAllowsPart,
    classInfo,
    MAX_PART_LEVEL,
    installPart,
    packCapacity,
    partLevel,
    partTiers,
    partUpgradeCost,
    upgradePart,
    weaponAmmo,
    type PartUpgradeTier,
    pilotMekStats,
    owns,
    partCost,
    partInfo,
    partsFor,
    type Part,
    type PartStats,
    type Pilot,
    type Result,
    type SlotId,
} from "../../utils/mekfarmers";
import MekSprite from "./MekSprite";
import { Cost, StatBlock } from "./bits";

// =====================================
// Mekfarmers: Mek builder tab
// =====================================

const STAT_LABELS: { key: keyof PartStats; label: string; unit?: string }[] = [
    { key: "hp", label: "HP" },
    { key: "ac", label: "AC" },
    { key: "speed", label: "Speed", unit: " ft" },
    { key: "attack", label: "To hit" },
    { key: "energy", label: "Energy" },
];

// What one upgrade level gives, in a few words.
function tierSummary(tier: PartUpgradeTier): string {
    const bits: string[] = [];
    for (const s of STAT_LABELS) {
        const value = tier.stats?.[s.key];
        if (value) bits.push(`${s.label} ${value > 0 ? "+" : "−"}${Math.abs(value)}${s.unit ?? ""}`);
    }
    if (tier.ammo) bits.push(`+${tier.ammo} ammo`);
    if (tier.pack) bits.push(`backpack +${tier.pack.energy} energy, +${tier.pack.ammo} ammo`);
    if (tier.ability) bits.push(tier.ability);
    return bits.join(" · ");
}

// Level pips, what's reached, and the next upgrade with its price.
function PartUpgrades({ pilot, part, onApply }: { pilot: Pilot; part: Part; onApply: MekBuilderProps["onApply"] }) {
    const tiers = partTiers(part);
    if (!tiers.length || !owns(pilot, part.id)) return null;
    const level = partLevel(pilot, part.id);
    const cost = partUpgradeCost(part, level, pilot.levels);
    const next = tiers[level];
    return (
        <div className="mek-part-upgrades">
            <div className="mek-level" aria-label={`Upgrade level ${level} of ${MAX_PART_LEVEL}`}>
                {tiers.map((t, i) => (
                    <span key={t.name} className={i < level ? "on" : ""} title={`${t.name}: ${tierSummary(t)}`} />
                ))}
                <small>{level ? `Level ${level}: ${tiers[level - 1].name}` : "Not upgraded"}</small>
            </div>
            {next && cost ? (
                <div className="mek-part-foot">
                    <span className="mek-part-next">
                        <strong>Next, {next.name}:</strong> {tierSummary(next)} <Cost cost={cost} stock={pilot.stock} />
                    </span>
                    <button
                        type="button"
                        className="dms-button dms-button--ghost"
                        disabled={!canAfford(pilot.stock, cost)}
                        title={canAfford(pilot.stock, cost) ? undefined : "Not enough resources: harvest or trade for more"}
                        onClick={() => onApply((p) => upgradePart(p, part.id))}
                    >
                        Upgrade
                    </button>
                </div>
            ) : (
                <span className="mek-tag">Fully upgraded</span>
            )}
        </div>
    );
}

function PartStatsList({ part, level = 0 }: { part: Part; level?: number }) {
    const shown = STAT_LABELS.filter((s) => part.stats[s.key]);
    const pack = packCapacity(part, level);
    if (!shown.length && !part.damage && !part.chargeCost && !pack) return null;
    return (
        <ul className="mek-part-stats">
            {part.damage && <li className="mek-part-damage">{part.damage} · {part.range}</li>}
            {part.ammo && <li className="mek-part-ammo">Ammo {weaponAmmo(part, level)}</li>}
            {pack && <li className="mek-part-ammo">Carries {pack.energy} energy · {pack.ammo} ammo</li>}
            {part.chargeCost && <li className="mek-part-ammo">Refuels with {RESOURCES.filter((r) => part.chargeCost?.[r.id]).map((r) => r.label.toLowerCase()).join(", ")}</li>}
            {shown.map((s) => {
                const value = part.stats[s.key]!;
                return (
                    <li key={s.key} className={s.key === "energy" ? (value > 0 ? "good" : "cost") : value > 0 ? "good" : "bad"}>
                        {s.label} {value > 0 ? "+" : "−"}
                        {Math.abs(value)}
                        {s.unit}
                    </li>
                );
            })}
        </ul>
    );
}

interface MekBuilderProps {
    pilot: Pilot;
    onApply: (change: (pilot: Pilot) => Result) => void;
}

export default function MekBuilder({ pilot, onApply }: MekBuilderProps) {
    const [slot, setSlot] = useState<SlotId>("legs");
    const stats = pilotMekStats(pilot);
    const mekName = pilot.mekName || `${pilot.name || "Pilot"}'s mek`;

    return (
        <div className="mek-builder">
            <aside className="mek-card mek-overview" aria-label="The mek">
                <MekSprite loadout={pilot.loadout} color={pilot.color} title={mekName} />
                <h2 className="mek-name">{mekName}</h2>
                <StatBlock stats={stats} />
                {stats.abilities.length > 0 && (
                    <ul className="mek-abilities">
                        {stats.abilities.map((a) => (
                            <li key={a.id}>
                                <strong>{a.name}.</strong> {a.text}
                            </li>
                        ))}
                    </ul>
                )}
            </aside>

            <section className="mek-card mek-parts" aria-label="Parts">
                <div className="mek-slots" role="tablist" aria-label="Part slots">
                    {SLOTS.map((s) => (
                        <button
                            key={s.id}
                            type="button"
                            role="tab"
                            aria-selected={slot === s.id}
                            className={slot === s.id ? "mek-slot active" : "mek-slot"}
                            onClick={() => setSlot(s.id)}
                        >
                            <small>{s.label}</small>
                            <span>{partInfo(pilot.loadout[s.id])?.name}</span>
                        </button>
                    ))}
                </div>

                <ul className="mek-part-list">
                    {partsFor(slot).map((part) => {
                        const installed = pilot.loadout[slot] === part.id;
                        const owned = owns(pilot, part.id);
                        const cost = partCost(part, pilot.levels);
                        const affordable = owned || canAfford(pilot.stock, cost);
                        const change = pilotMekStats(pilot, { ...pilot.loadout, [slot]: part.id }).rating - stats.rating;
                        // Shown, but locked, so players can see what other classes get.
                        const allowed = classAllowsPart(pilot.classId, part.id);
                        return (
                            <li key={part.id} className={installed ? "mek-part installed" : allowed ? "mek-part" : "mek-part forbidden"}>
                                <div className="mek-part-head">
                                    <strong>{part.name}</strong>
                                    {!installed && allowed && change !== 0 && (
                                        <span className={change > 0 ? "mek-rating-change good" : "mek-rating-change bad"} title="Change in power rating">
                                            {change > 0 ? "▲" : "▼"} {Math.abs(change)}
                                        </span>
                                    )}
                                </div>
                                <p>{part.description}</p>
                                <PartStatsList part={part} level={partLevel(pilot, part.id)} />
                                {part.ability && <p className="mek-part-ability">✦ {part.ability}</p>}
                                {allowed && <PartUpgrades pilot={pilot} part={part} onApply={onApply} />}
                                <div className="mek-part-foot">
                                    {installed ? (
                                        <span className="mek-tag">Fitted</span>
                                    ) : !allowed ? (
                                        <span className="mek-tag">Not for a {classInfo(pilot.classId)!.label.toLowerCase()}</span>
                                    ) : owned ? (
                                        <span className="mek-tag">In the barn</span>
                                    ) : (
                                        <Cost cost={cost} stock={pilot.stock} />
                                    )}
                                    {!installed && allowed && (
                                        <button
                                            type="button"
                                            className={owned ? "dms-button dms-button--ghost" : "dms-button"}
                                            disabled={!affordable}
                                            title={affordable ? undefined : "Not enough resources: harvest or trade for more"}
                                            onClick={() => onApply((p) => installPart(p, slot, part.id))}
                                        >
                                            {owned ? "Fit" : "Build and fit"}
                                        </button>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
                <p className="dms-inspector-help">
                    Parts you've built stay in the barn when you swap them out, so fitting them again is free. Each Workshop level takes 10% off new parts.
                </p>
            </section>
        </div>
    );
}
