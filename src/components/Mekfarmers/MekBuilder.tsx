import { useState } from "react";
import {
    SLOTS,
    canAfford,
    installPart,
    mekStats,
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

function PartStatsList({ part }: { part: Part }) {
    const shown = STAT_LABELS.filter((s) => part.stats[s.key]);
    if (!shown.length && !part.damage) return null;
    return (
        <ul className="mek-part-stats">
            {part.damage && <li className="mek-part-damage">⚔ {part.damage} · {part.range}</li>}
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
    const stats = mekStats(pilot.loadout);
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
                            <li key={a.part.id}>
                                <strong>{a.part.name}.</strong> {a.text}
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
                        const change = mekStats({ ...pilot.loadout, [slot]: part.id }).rating - stats.rating;
                        return (
                            <li key={part.id} className={installed ? "mek-part installed" : "mek-part"}>
                                <div className="mek-part-head">
                                    <strong>{part.name}</strong>
                                    {!installed && change !== 0 && (
                                        <span className={change > 0 ? "mek-rating-change good" : "mek-rating-change bad"} title="Change in power rating">
                                            {change > 0 ? "▲" : "▼"} {Math.abs(change)}
                                        </span>
                                    )}
                                </div>
                                <p>{part.description}</p>
                                <PartStatsList part={part} />
                                {part.ability && <p className="mek-part-ability">✦ {part.ability}</p>}
                                <div className="mek-part-foot">
                                    {installed ? (
                                        <span className="mek-tag">✔ Fitted</span>
                                    ) : owned ? (
                                        <span className="mek-tag">In the barn</span>
                                    ) : (
                                        <Cost cost={cost} stock={pilot.stock} />
                                    )}
                                    {!installed && (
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
