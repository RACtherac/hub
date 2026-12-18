import { RESOURCES, type MekStats, type Resources } from "../../utils/mekfarmers";

// =====================================
// Mekfarmers: small shared pieces
// =====================================

// A list of resources, e.g. a price or a harvest. With a stockpile, the ones you're short of are marked.
export function Cost({ cost, stock, prefix }: { cost: Partial<Resources>; stock?: Resources; prefix?: string }) {
    const items = RESOURCES.filter((r) => cost[r.id]);
    if (!items.length) return <span className="mek-cost">Free</span>;
    return (
        <span className="mek-cost">
            {prefix}
            {items.map((r) => {
                const short = stock && stock[r.id] < (cost[r.id] ?? 0);
                return (
                    <span key={r.id} className={short ? "mek-cost-item short" : "mek-cost-item"} title={`${r.label}${short ? ` (you have ${stock![r.id]})` : ""}`}>
                        <span className="mek-dot" style={{ background: r.color }} aria-hidden="true" />{cost[r.id]}
                        <span className="mek-sr-only"> {r.label}</span>
                    </span>
                );
            })}
        </span>
    );
}

// The mek's numbers, D&D style.
export function StatBlock({ stats }: { stats: MekStats }) {
    const over = stats.energyDraw > stats.energySupply;
    return (
        <div className="mek-statblock">
            <dl className="mek-stats">
                <div>
                    <dt>HP</dt>
                    <dd>{stats.hp}</dd>
                </div>
                <div>
                    <dt>AC</dt>
                    <dd>{stats.ac}</dd>
                </div>
                <div>
                    <dt>Speed</dt>
                    <dd>{stats.speed} ft</dd>
                </div>
                <div>
                    <dt>To hit</dt>
                    <dd>+{stats.attack}</dd>
                </div>
                <div className="mek-stat-rating">
                    <dt>Power rating</dt>
                    <dd>{stats.rating}</dd>
                </div>
            </dl>
            <div className={over ? "mek-energy over" : "mek-energy"}>
                <div className="mek-energy-label">
                    <span>Energy</span>
                    <span>
                        {stats.energyDraw} used of {stats.energySupply}
                    </span>
                </div>
                <div className="mek-energy-bar" aria-hidden="true">
                    <span style={{ width: `${Math.min(100, (stats.energyDraw / Math.max(stats.energySupply, 1)) * 100)}%` }} />
                </div>
                {over && <small role="status">Overloaded by {stats.energyDraw - stats.energySupply}: fit a bigger core, or the DM decides what gives.</small>}
            </div>
            <ul className="mek-weapons">
                {stats.weapons.map((w) => (
                    <li key={w.slot}>
                        <strong>{w.part.name}</strong> · +{w.attack} to hit · {w.part.damage} · {w.part.range}
                        {w.ammo ? <span className="mek-ammo-tag">Ammo {w.ammo}</span> : null}
                    </li>
                ))}
            </ul>
        </div>
    );
}
