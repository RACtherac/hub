import { useState, type Dispatch, type SetStateAction } from "react";

import { ROUTE_KINDS, findRegion, formatDays, regionTree } from "../../utils/dmRegions";
import type { DmScreenData } from "../../utils/dmScreen";
import { partyTravelPlan, placeParty, travelParty } from "../../utils/dmTravel";
import type { World } from "../../utils/dmWorld";

// =====================================
// DM screen: travel between world regions
// =====================================
//
// Where the party is, and a "Travel" button that takes the quickest route and
// moves the calendar on by the trip, so faction clocks and holidays move too.
// With `destinationId` (a location's region) it only offers going there.

interface TravelPanelProps {
    data: DmScreenData;
    setData: Dispatch<SetStateAction<DmScreenData>>;
    world: World;
    destinationId?: string;
    onOpenRegion: (regionId: string) => void;
}

export default function TravelPanel({ data, setData, world, destinationId, onOpenRegion }: TravelPanelProps) {
    const regions = regionTree(world);
    const [picked, setPicked] = useState("");
    const party = findRegion(world, data.partyRegionId);
    const toId = destinationId ?? (regions.some((e) => e.region.id === picked) ? picked : "");
    const to = findRegion(world, toId);
    const plan = to ? partyTravelPlan(data, world, to.id) : null;
    const name = (id: string) => findRegion(world, id)?.name || "Untitled region";

    if (!regions.length) {
        return (
            <div className="dms-inspector-section dms-travel">
                <span className="dms-subtitle">🧭 Travel</span>
                <p className="dms-inspector-help">Add regions and routes in the World Builder to travel between them here.</p>
            </div>
        );
    }

    return (
        <div className="dms-inspector-section dms-travel">
            <span className="dms-subtitle">🧭 Travel</span>
            {destinationId === undefined ? (
                <>
                    <label className="dms-field">
                        <span>Party is in</span>
                        <select value={party?.id ?? ""} onChange={(e) => setData((current) => placeParty(current, e.target.value))}>
                            <option value="">Not set</option>
                            {regions.map(({ region, depth }) => (
                                <option key={region.id} value={region.id}>{"  ".repeat(depth)}{region.name || "Untitled region"}</option>
                            ))}
                        </select>
                    </label>
                    <label className="dms-field">
                        <span>Travel to</span>
                        <select value={toId} onChange={(e) => setPicked(e.target.value)}>
                            <option value="">Pick a place…</option>
                            {regions.filter((e) => e.region.id !== party?.id).map(({ region, depth }) => (
                                <option key={region.id} value={region.id}>{"  ".repeat(depth)}{region.name || "Untitled region"}</option>
                            ))}
                        </select>
                    </label>
                </>
            ) : (
                <p className="dms-inspector-help">
                    The party is {party ? <>in <button type="button" className="dms-link-button" onClick={() => onOpenRegion(party.id)}>{party.name || "Untitled region"}</button></> : "nowhere yet"}.
                </p>
            )}

            {to && party?.id === to.id ? (
                <p className="dms-inspector-help">The party is here.</p>
            ) : to && !party ? (
                <button type="button" className="dms-button dms-button--ghost" onClick={() => setData((current) => placeParty(current, to.id))}>
                    📍 The party starts here
                </button>
            ) : to && plan ? (
                <div className="dms-travel-plan" role="status">
                    <strong>{formatDays(plan.days)} to {to.name || "Untitled region"}</strong>
                    <ol>
                        {plan.steps.map((step) => {
                            const kind = ROUTE_KINDS.find((k) => k.value === step.route.kind) ?? ROUTE_KINDS[0];
                            return (
                                <li key={step.route.id}>
                                    {kind.icon} {kind.label} to {name(step.to)}, {formatDays(step.route.days)}
                                    {step.route.note && <small> ({step.route.note})</small>}
                                </li>
                            );
                        })}
                    </ol>
                    <button
                        type="button"
                        className="dms-button"
                        onClick={() => {
                            setData((current) => travelParty(current, world, to.id));
                            setPicked("");
                        }}
                    >
                        🧭 Travel ({formatDays(plan.days)} pass)
                    </button>
                </div>
            ) : to ? (
                <p className="dms-inspector-help">
                    No routes join {party?.name || "where the party is"} and {to.name || "there"} yet. Add them on the regions in the World Builder.
                </p>
            ) : null}
        </div>
    );
}
