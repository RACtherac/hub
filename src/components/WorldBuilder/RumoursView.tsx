import { useState } from "react";

import { regionTree } from "../../utils/dmRegions";
import { pickRumours, rumourSeeds, type Rumour } from "../../utils/dmRumours";
import type { World } from "../../utils/dmWorld";
import { useWorldNav } from "./worldNav";

// =====================================
// World Builder: Rumours section
// =====================================
//
// Tavern talk rolled from the world as it is now. Rolled on demand, not
// saved: roll again after the world changes.

interface RumoursViewProps {
    world: World;
}

const SOURCE_LABEL: Record<Rumour["section"], string> = {
    factions: "⚔ faction",
    regions: "🗺 region",
    religions: "🕯 religion",
    holidays: "🎉 holiday",
    history: "📜 history",
    economy: "💰 trade",
};

export default function RumoursView({ world }: RumoursViewProps) {
    const nav = useWorldNav();
    const [regionId, setRegionId] = useState("");
    const [secrets, setSecrets] = useState(false);
    const roll = (options: { regionId?: string; secrets?: boolean } = {}) =>
        pickRumours(world, { calendar: nav.calendar, count: 8, regionId: options.regionId ?? regionId, secrets: options.secrets ?? secrets });
    const [rumours, setRumours] = useState<Rumour[]>(() => roll());
    const total = rumourSeeds(world, nav.calendar).filter((s) => secrets || s.truth !== "secret").length;

    const open = (r: Rumour) => {
        if (r.section === "factions") nav.openFaction(r.targetId);
        else if (r.section === "regions") nav.openRegion(r.targetId);
        else if (r.section === "religions") nav.openReligion(r.targetId);
        else if (r.section === "history") nav.openEvent(r.targetId);
    };

    return (
        <div className="dms-rumours">
            <div className="dms-rumour-controls">
                <label className="dms-field">
                    <span>Heard in</span>
                    <select
                        value={regionId}
                        onChange={(e) => {
                            setRegionId(e.target.value);
                            setRumours(roll({ regionId: e.target.value }));
                        }}
                    >
                        <option value="">Anywhere</option>
                        {regionTree(world).map(({ region, depth }) => (
                            <option key={region.id} value={region.id}>{"  ".repeat(depth)}{region.name || "Untitled region"}</option>
                        ))}
                    </select>
                </label>
                <label className="dms-check">
                    <input
                        type="checkbox"
                        checked={secrets}
                        onChange={(e) => {
                            setSecrets(e.target.checked);
                            setRumours(roll({ secrets: e.target.checked }));
                        }}
                    />
                    Let secrets slip
                </label>
                <button type="button" className="dms-button" onClick={() => setRumours(roll())}>🎲 New rumours</button>
            </div>
            {rumours.length === 0 ? (
                <p className="dms-empty">
                    Nothing to gossip about yet. Rumours come from what's going on in the world: faction plans at least half done, feuds and alliances,
                    who holds which region, notes on routes, holidays in the next 30 days, history, trade and (if you let them slip) secrets.
                </p>
            ) : (
                <>
                    <ul className="dms-rumour-list">
                        {rumours.map((r) => (
                            <li key={r.id} className={r.truth === "secret" ? "dms-rumour dms-rumour-secret" : "dms-rumour"}>
                                <p>“{r.text}”</p>
                                <small>
                                    {r.truth === "secret" && <strong>🔒 leaks a secret · </strong>}
                                    {r.section === "holidays" || r.section === "economy" ? (
                                        SOURCE_LABEL[r.section]
                                    ) : (
                                        <button type="button" className="dms-link-button" onClick={() => open(r)}>
                                            {SOURCE_LABEL[r.section]} →
                                        </button>
                                    )}
                                </small>
                            </li>
                        ))}
                    </ul>
                    <p className="dms-inspector-help">
                        {rumours.length} of {total} possible rumours{regionId ? ", the ones about this place first" : ""}. On the DM screen, the 🌍 button
                        next to a location's rumour picks one heard there.
                    </p>
                </>
            )}
        </div>
    );
}
