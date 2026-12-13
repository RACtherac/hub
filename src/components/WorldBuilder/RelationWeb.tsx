import { useState } from "react";

import { STANCES, stanceInfo, type Faction } from "../../utils/dmFactions";

// =====================================
// World Builder: relationship web
// =====================================
//
// Every faction on a circle, bigger the more powerful, with an arrow for how
// each one sees another. When both sides have an opinion the two arrows bend
// apart so both stay visible.

const SIZE = 600;
const CENTRE = SIZE / 2;
const RING = 200;

const radius = (power: number) => 16 + power * 5;

export default function RelationWeb({ factions, onOpenFaction }: { factions: Faction[]; onOpenFaction: (factionId: string) => void }) {
    const [hover, setHover] = useState<string | null>(null);

    const positions = new Map(
        factions.map((f, i) => {
            const angle = (i / factions.length) * Math.PI * 2 - Math.PI / 2;
            const ring = factions.length === 1 ? 0 : RING;
            return [f.id, { x: CENTRE + ring * Math.cos(angle), y: CENTRE + ring * Math.sin(angle), r: radius(f.power), angle: ring ? angle : Math.PI / 2 }];
        })
    );

    const edges = factions.flatMap((from) =>
        from.relations.flatMap((relation) => {
            const a = positions.get(from.id);
            const b = positions.get(relation.factionId);
            if (!a || !b) return [];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const length = Math.hypot(dx, dy) || 1;
            const [ux, uy] = [dx / length, dy / length];
            // Bend to the right of the direction of travel, so A→B and B→A sit side by side.
            const bend = 34;
            const mx = (a.x + b.x) / 2 - uy * bend;
            const my = (a.y + b.y) / 2 + ux * bend;
            // Start and end at the circles' edges, not their centres.
            const sx = a.x + ux * a.r;
            const sy = a.y + uy * a.r;
            const ex = b.x - ux * (b.r + 6);
            const ey = b.y - uy * (b.r + 6);
            const faded = hover !== null && hover !== from.id && hover !== relation.factionId;
            return [{ key: `${from.id}>${relation.factionId}`, d: `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`, from, relation, faded }];
        })
    );

    const name = (id: string) => factions.find((f) => f.id === id)?.name || "Untitled faction";

    return (
        <div className="dms-relation-web">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="How the factions see each other">
                <defs>
                    {STANCES.map((s) => (
                        <marker key={s.value} id={`dms-arrow-${s.value}`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill={s.color} />
                        </marker>
                    ))}
                </defs>

                {edges.map((edge) => (
                    <path
                        key={edge.key}
                        d={edge.d}
                        fill="none"
                        stroke={stanceInfo(edge.relation.stance).color}
                        strokeWidth={edge.relation.stance === "war" || edge.relation.stance === "ally" ? 3 : 2}
                        strokeDasharray={edge.relation.stance === "neutral" ? "5 5" : undefined}
                        markerEnd={`url(#dms-arrow-${edge.relation.stance})`}
                        opacity={edge.faded ? 0.12 : 0.9}
                    >
                        <title>
                            {`${edge.from.name || "Untitled faction"} → ${name(edge.relation.factionId)}: ${stanceInfo(edge.relation.stance).label}${edge.relation.note ? ` (${edge.relation.note})` : ""}`}
                        </title>
                    </path>
                ))}

                {factions.map((f) => {
                    const p = positions.get(f.id)!;
                    const faded = hover !== null && hover !== f.id && !f.relations.some((r) => r.factionId === hover) && !factions.find((x) => x.id === hover)?.relations.some((r) => r.factionId === f.id);
                    return (
                        <g
                            key={f.id}
                            className="dms-web-node"
                            opacity={faded ? 0.35 : 1}
                            tabIndex={0}
                            role="button"
                            aria-label={`Open ${f.name || "Untitled faction"}`}
                            onClick={() => onOpenFaction(f.id)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    onOpenFaction(f.id);
                                }
                            }}
                            onMouseEnter={() => setHover(f.id)}
                            onMouseLeave={() => setHover(null)}
                            onFocus={() => setHover(f.id)}
                            onBlur={() => setHover(null)}
                        >
                            <circle cx={p.x} cy={p.y} r={p.r} fill={f.color} fillOpacity={0.25} stroke={f.color} strokeWidth={2.5} />
                            {/* The name sits on the outside of the circle, away from the arrows in the middle. */}
                            <text
                                x={p.x + Math.cos(p.angle) * (p.r + 10)}
                                y={p.y + Math.sin(p.angle) * (p.r + 10) + (Math.sin(p.angle) > 0.3 ? 12 : Math.sin(p.angle) < -0.3 ? -4 : 4)}
                                textAnchor={Math.cos(p.angle) > 0.3 ? "start" : Math.cos(p.angle) < -0.3 ? "end" : "middle"}
                                className="dms-web-label"
                            >
                                {f.name || "Untitled faction"}
                            </text>
                            <text x={p.x} y={p.y + 4} textAnchor="middle" className="dms-web-power">
                                {f.power}
                            </text>
                        </g>
                    );
                })}
            </svg>

            <ul className="dms-web-legend" aria-label="Legend">
                {STANCES.map((s) => (
                    <li key={s.value}>
                        <span className="dms-web-swatch" style={{ background: s.color }} aria-hidden="true" />
                        {s.icon} {s.label}
                    </li>
                ))}
                <li><small>Arrows point from who feels it to who it's about. Bigger circles are more powerful. Hover to focus, click to open.</small></li>
            </ul>
            {edges.length === 0 && <p className="dms-inspector-help">No relations yet. Open a faction and add how it sees the others.</p>}
        </div>
    );
}
