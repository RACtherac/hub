import { useState } from "react";

import { STANCES, stanceInfo, wrapName, type Faction } from "../../utils/dmFactions";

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

// Room left and right of the circle for names on the sides.
const MARGIN = 150;

const radius = (power: number) => 16 + power * 5;


export default function RelationWeb({ factions, onOpenFaction }: { factions: Faction[]; onOpenFaction: (factionId: string) => void }) {
    const [hover, setHover] = useState<string | null>(null);
    // The clicked arrow, as "fromId>toId".
    const [picked, setPicked] = useState<string | null>(null);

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
    const pickedEdge = edges.find((e) => e.key === picked);
    // The answer the other way, so the box can show both sides.
    const reply = pickedEdge && factions.find((f) => f.id === pickedEdge.relation.factionId)?.relations.find((r) => r.factionId === pickedEdge.from.id);

    return (
        <div className="dms-relation-web">
            <svg viewBox={`${-MARGIN} 0 ${SIZE + MARGIN * 2} ${SIZE}`} role="img" aria-label="How the factions see each other" onClick={(e) => e.target === e.currentTarget && setPicked(null)}>
                <defs>
                    {STANCES.map((s) => (
                        <marker key={s.value} id={`dms-arrow-${s.value}`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill={s.color} />
                        </marker>
                    ))}
                </defs>

                {edges.map((edge) => {
                    const active = edge.key === picked;
                    const label = `${edge.from.name || "Untitled faction"} → ${name(edge.relation.factionId)}: ${stanceInfo(edge.relation.stance).label}`;
                    return (
                        <g
                            key={edge.key}
                            className={active ? "dms-web-edge active" : "dms-web-edge"}
                            tabIndex={0}
                            role="button"
                            aria-label={`${label}. Show why`}
                            aria-pressed={active}
                            onClick={() => setPicked(active ? null : edge.key)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    setPicked(active ? null : edge.key);
                                }
                            }}
                        >
                            <path
                                d={edge.d}
                                fill="none"
                                stroke={stanceInfo(edge.relation.stance).color}
                                strokeWidth={(edge.relation.stance === "war" || edge.relation.stance === "ally" ? 3 : 2) + (active ? 2 : 0)}
                                strokeDasharray={edge.relation.stance === "neutral" ? "5 5" : undefined}
                                markerEnd={`url(#dms-arrow-${edge.relation.stance})`}
                                opacity={edge.faded && !active ? 0.12 : 0.9}
                            />
                            {/* A wide see-through copy so the thin line is easy to click. */}
                            <path d={edge.d} fill="none" stroke="transparent" strokeWidth={14} className="dms-web-edge-hit">
                                <title>{`${label}${edge.relation.note ? ` (${edge.relation.note})` : ""}`}</title>
                            </path>
                        </g>
                    );
                })}

                {factions.map((f) => {
                    const p = positions.get(f.id)!;
                    const lines = wrapName(f.name || "Untitled faction");
                    const below = Math.sin(p.angle) > 0.3;
                    const above = Math.sin(p.angle) < -0.3;
                    // Names above the circle grow upwards, names beside it are centred on it.
                    const firstY = p.y + Math.sin(p.angle) * (p.r + 10) + (below ? 12 : above ? -4 - (lines.length - 1) * 15 : 4 - ((lines.length - 1) * 15) / 2);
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
                                y={firstY}
                                textAnchor={Math.cos(p.angle) > 0.3 ? "start" : Math.cos(p.angle) < -0.3 ? "end" : "middle"}
                                className="dms-web-label"
                            >
                                {lines.map((line, i) => (
                                    <tspan key={i} x={p.x + Math.cos(p.angle) * (p.r + 10)} dy={i === 0 ? 0 : 15}>
                                        {line}
                                    </tspan>
                                ))}
                                <title>{f.name || "Untitled faction"}</title>
                            </text>
                            <text x={p.x} y={p.y + 4} textAnchor="middle" className="dms-web-power">
                                {f.power}
                            </text>
                        </g>
                    );
                })}
            </svg>

            {pickedEdge && (
                <div className="dms-web-edge-info" role="status">
                    {[{ from: pickedEdge.from.id, to: pickedEdge.relation.factionId, relation: pickedEdge.relation }, ...(reply ? [{ from: pickedEdge.relation.factionId, to: pickedEdge.from.id, relation: reply }] : [])].map((side) => (
                        <div key={side.from} className="dms-web-edge-side">
                            <span className="dms-web-swatch" style={{ background: stanceInfo(side.relation.stance).color }} aria-hidden="true" />
                            <strong>
                                {name(side.from)} → {name(side.to)}
                            </strong>{" "}
                            · {stanceInfo(side.relation.stance).icon} {stanceInfo(side.relation.stance).label}
                            <p>{side.relation.note || <em>No reason written yet. Add one on {name(side.from)}'s sheet.</em>}</p>
                        </div>
                    ))}
                    <div className="dms-web-edge-actions">
                        <button type="button" className="dms-link-button" onClick={() => onOpenFaction(pickedEdge.from.id)}>
                            Open {name(pickedEdge.from.id)} →
                        </button>
                        <button type="button" className="dms-link-button" onClick={() => setPicked(null)}>
                            Close
                        </button>
                    </div>
                </div>
            )}

            <ul className="dms-web-legend" aria-label="Legend">
                {STANCES.map((s) => (
                    <li key={s.value}>
                        <span className="dms-web-swatch" style={{ background: s.color }} aria-hidden="true" />
                        {s.icon} {s.label}
                    </li>
                ))}
                <li><small>Arrows point from who feels it to who it's about. Bigger circles are more powerful. Hover a faction to focus on it, click it to open it. Click a line to see why.</small></li>
            </ul>
            {edges.length === 0 && <p className="dms-inspector-help">No relations yet. Open a faction and add how it sees the others.</p>}
        </div>
    );
}
