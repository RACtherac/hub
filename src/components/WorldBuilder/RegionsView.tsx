import { useState } from "react";

import ConfirmButton from "../DmScreen/ConfirmButton";
import { findFaction, sortedFactions } from "../../utils/dmFactions";
import {
    REGION_KINDS,
    ROUTE_KINDS,
    addRegion,
    addRoute,
    childRegions,
    createRegion,
    createRoute,
    findRegion,
    formatDays,
    quickestRoute,
    regionAndInside,
    regionPath,
    regionTree,
    removeRegion,
    removeRoute,
    routesOf,
    updateRegion,
    updateRoute,
    type Region,
    type RouteKind,
} from "../../utils/dmRegions";
import { sortedReligions } from "../../utils/dmReligions";
import type { World } from "../../utils/dmWorld";
import { culturesOfRegion, sortedCultures } from "../../utils/dmCultures";
import { dynastiesSeatedIn } from "../../utils/dmDynasties";
import { currenciesIn, formatPrice, priceAt, usedEverywhere } from "../../utils/dmEconomy";
import AutoTextarea from "./AutoTextarea";
import { ReligionSymbol } from "./ReligionsView";
import { InlineSymbol } from "./SymbolPicker";
import { HistorySection, ToggleChips } from "./WorldLinks";
import { useWorldNav } from "./worldNav";

// =====================================
// World Builder: Regions section
// =====================================

interface RegionsViewProps {
    world: World;
    onChangeWorld: (change: (world: World) => World) => void;
    activeRegionId: string | null;
    onOpenRegion: (regionId: string | null) => void;
    onOpenFaction: (factionId: string) => void;
    onOpenReligion: (religionId: string) => void;
}

export default function RegionsView({ world, onChangeWorld, activeRegionId, onOpenRegion, onOpenFaction, onOpenReligion }: RegionsViewProps) {
    const tree = regionTree(world);
    const region = findRegion(world, activeRegionId) ?? tree[0]?.region;
    const [closed, setClosed] = useState<Set<string>>(new Set());

    const newRegion = (parentId = "") => {
        const created = createRegion({ name: parentId ? `Place in ${findRegion(world, parentId)?.name || "region"}` : `Region ${world.regions.length + 1}`, parentId });
        onChangeWorld((w) => addRegion(w, created));
        onOpenRegion(created.id);
    };

    // A region is hidden when any region it lies in is folded shut.
    const hidden = (r: Region) => regionPath(world, r.id).some((p) => closed.has(p.id));
    const toggle = (id: string) =>
        setClosed((current) => {
            const next = new Set(current);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

    return (
        <div className="dms-faction-layout">
            <aside className="dms-faction-list" aria-label="Regions">
                {tree.length > 0 && (
                    <ul className="dms-region-tree">
                        {tree
                            .filter((e) => !hidden(e.region))
                            .map(({ region: r, depth }) => {
                                const inside = childRegions(world, r.id).length;
                                const holder = findFaction(world, r.factionId);
                                return (
                                    <li key={r.id} style={{ paddingLeft: `${Math.min(depth, 6) * 0.9}rem` }}>
                                        {inside > 0 ? (
                                            <button
                                                type="button"
                                                className="dms-region-fold"
                                                aria-label={closed.has(r.id) ? `Show what is in ${r.name}` : `Hide what is in ${r.name}`}
                                                aria-expanded={!closed.has(r.id)}
                                                onClick={() => toggle(r.id)}
                                            >
                                                {closed.has(r.id) ? "▸" : "▾"}
                                            </button>
                                        ) : (
                                            <span className="dms-region-fold" aria-hidden="true" />
                                        )}
                                        <button
                                            type="button"
                                            className={r.id === region?.id ? "dms-encounter-item active" : "dms-encounter-item"}
                                            aria-current={r.id === region?.id}
                                            onClick={() => onOpenRegion(r.id)}
                                        >
                                            <span>
                                                {holder && <span className="dms-faction-dot" style={{ background: holder.color }} title={`Held by ${holder.name}`} aria-hidden="true" />}
                                                {r.name || "Untitled region"}
                                            </span>
                                            <small>{[r.kind, inside ? `${inside} inside` : ""].filter(Boolean).join(" · ")}</small>
                                        </button>
                                    </li>
                                );
                            })}
                    </ul>
                )}
                <button type="button" className="dms-button dms-button--ghost" onClick={() => newRegion()}>
                    + New region
                </button>
            </aside>

            <div className="dms-faction-main">
                {region ? (
                    <RegionSheet
                        key={region.id}
                        region={region}
                        world={world}
                        onChangeWorld={onChangeWorld}
                        onDelete={() => {
                            onChangeWorld((w) => removeRegion(w, region.id));
                            onOpenRegion(region.parentId || null);
                        }}
                        onNewInside={() => newRegion(region.id)}
                        onOpenRegion={onOpenRegion}
                        onOpenFaction={onOpenFaction}
                        onOpenReligion={onOpenReligion}
                    />
                ) : (
                    <p className="dms-empty">
                        No regions yet. Start big, a continent or a kingdom, then add the places inside it: provinces, cities, forests and dungeons. Join
                        them with routes to see how many days the journey takes.
                    </p>
                )}
            </div>
        </div>
    );
}

interface RegionSheetProps {
    region: Region;
    world: World;
    onChangeWorld: (change: (world: World) => World) => void;
    onDelete: () => void;
    onNewInside: () => void;
    onOpenRegion: (regionId: string) => void;
    onOpenFaction: (factionId: string) => void;
    onOpenReligion: (religionId: string) => void;
}

function RegionSheet({ region, world, onChangeWorld, onDelete, onNewInside, onOpenRegion, onOpenFaction, onOpenReligion }: RegionSheetProps) {
    const set = (fields: Partial<Omit<Region, "id">>) => onChangeWorld((w) => updateRegion(w, region.id, fields));
    const name = (id: string) => findRegion(world, id)?.name || "Untitled region";
    const path = regionPath(world, region.id);
    const inside = childRegions(world, region.id);
    // It can't lie in itself or in anything inside it.
    const ownParts = regionAndInside(world, region.id);
    const parents = regionTree(world).filter((e) => !ownParts.has(e.region.id));
    const routes = routesOf(world, region.id).sort((a, b) => name(a.otherId).localeCompare(name(b.otherId)));
    const holder = findFaction(world, region.factionId);
    const religions = sortedReligions(world.religions);
    const { openCulture, openDynasty } = useWorldNav();
    // Peoples from a region it lies in, when it has none of its own.
    const inherited = region.cultureIds.length ? [] : culturesOfRegion(world, region.id);
    const houses = dynastiesSeatedIn(world, region.id);
    const makes = world.goods.filter((g) => region.produces.includes(g.id));
    const wants = world.goods.filter((g) => region.needs.includes(g.id));
    // Only worth listing once some coin is tied to a place or faction.
    const coins = world.currencies.some((c) => !usedEverywhere(c)) ? currenciesIn(world, region.id) : [];

    const others = regionTree(world).filter((e) => e.region.id !== region.id);
    const [routeTo, setRouteTo] = useState("");
    const pickedRouteTo = others.some((e) => e.region.id === routeTo) ? routeTo : others[0]?.region.id ?? "";
    const [travelTo, setTravelTo] = useState("");
    const pickedTravelTo = others.some((e) => e.region.id === travelTo) ? travelTo : "";
    const plan = pickedTravelTo ? quickestRoute(world, region.id, pickedTravelTo) : null;

    const indent = (depth: number) => "  ".repeat(depth);

    return (
        <>
            {path.length > 0 && (
                <nav className="dms-region-path" aria-label="Lies in">
                    {path.map((p) => (
                        <span key={p.id}>
                            <button type="button" className="dms-link-button" onClick={() => onOpenRegion(p.id)}>
                                {p.name || "Untitled region"}
                            </button>{" "}
                            ›{" "}
                        </span>
                    ))}
                    <span>{region.name || "Untitled region"}</span>
                </nav>
            )}
            <div className="dms-encounter-header">
                <label className="dms-field dms-encounter-name">
                    <span>Region</span>
                    <input value={region.name} onChange={(e) => set({ name: e.target.value })} />
                </label>
                <ConfirmButton
                    label="Delete region"
                    confirmLabel={inside.length ? `Click again (${inside.length} inside move up)` : "Click again to delete"}
                    onConfirm={onDelete}
                />
            </div>

            <div className="dms-npc-sheet">
                <div className="dms-recap-main dms-faction-fields">
                    <div className="dms-world-row">
                        <label className="dms-field">
                            <span>Kind</span>
                            <input list="dms-region-kinds" value={region.kind} placeholder="Kingdom, city, forest…" onChange={(e) => set({ kind: e.target.value })} />
                            <datalist id="dms-region-kinds">
                                {REGION_KINDS.map((kind) => <option key={kind} value={kind} />)}
                            </datalist>
                        </label>
                        <label className="dms-field">
                            <span>Lies in</span>
                            <select value={region.parentId} onChange={(e) => set({ parentId: e.target.value })}>
                                <option value="">Nothing, it's top level</option>
                                {parents.map((e) => (
                                    <option key={e.region.id} value={e.region.id}>
                                        {indent(e.depth)}{e.region.name || "Untitled region"}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>
                    <div className="dms-world-row">
                        <label className="dms-field">
                            <span>Held by</span>
                            <select value={region.factionId} onChange={(e) => set({ factionId: e.target.value })}>
                                <option value="">No one / unclaimed</option>
                                {sortedFactions(world.factions).map((f) => <option key={f.id} value={f.id}>{f.name || "Untitled faction"}</option>)}
                            </select>
                        </label>
                        <label className="dms-field">
                            <span>Population</span>
                            <input value={region.population} placeholder="About 12,000, mostly humans and halflings" onChange={(e) => set({ population: e.target.value })} />
                        </label>
                    </div>
                    <label className="dms-field">
                        <span>Climate and land</span>
                        <input value={region.climate} placeholder="Cold, rainy coast; pine forest and cliffs" onChange={(e) => set({ climate: e.target.value })} />
                    </label>
                    <div className="dms-field">
                        <span>Faiths here</span>
                        {religions.length ? (
                            <div className="dms-region-faiths" role="group" aria-label="Faiths here">
                                {religions.map((r) => {
                                    const on = region.religionIds.includes(r.id);
                                    return (
                                        <button
                                            key={r.id}
                                            type="button"
                                            className={on ? "dms-chip active" : "dms-chip"}
                                            aria-pressed={on}
                                            onClick={() => set({ religionIds: on ? region.religionIds.filter((id) => id !== r.id) : [...region.religionIds, r.id] })}
                                        >
                                            <ReligionSymbol religion={r} />
                                            {r.name || "Untitled religion"}
                                        </button>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="dms-inspector-help">Add religions in the Religions section to mark which are worshipped here.</p>
                        )}
                    </div>
                    <div className="dms-field">
                        <span>Peoples</span>
                        <ToggleChips
                            label="Peoples"
                            items={sortedCultures(world.cultures).map((c) => ({ id: c.id, label: c.name || "Untitled people", color: c.color }))}
                            selected={region.cultureIds}
                            onChange={(cultureIds) => set({ cultureIds })}
                            empty="Add peoples in the Peoples section to mark who lives here."
                        />
                        {inherited.length > 0 && (
                            <small className="dms-inspector-help">
                                None of its own, so it shares {inherited.map((c) => c.name || "Untitled people").join(", ")} from where it lies.
                            </small>
                        )}
                    </div>
                    <label className="dms-field">
                        <span>Description</span>
                        <textarea rows={4} value={region.description} placeholder="What travellers see, hear and smell when they arrive" onChange={(e) => set({ description: e.target.value })} />
                    </label>
                    <label className="dms-field dms-faction-secret">
                        <span>Secret (DM only)</span>
                        <textarea rows={3} value={region.secret} placeholder="What the locals hide" onChange={(e) => set({ secret: e.target.value })} />
                    </label>
                    <label className="dms-field">
                        <span>Notes</span>
                        <textarea rows={4} value={region.notes} onChange={(e) => set({ notes: e.target.value })} />
                    </label>
                </div>

                <div className="dms-npc-side">
                    {(holder || region.religionIds.length > 0) && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Who's here</span>
                            <ul className="dms-connection-list">
                                {holder && (
                                    <li>
                                        <span className="dms-faction-dot" style={{ background: holder.color }} aria-hidden="true" />
                                        Held by{" "}
                                        <button type="button" className="dms-link-button" onClick={() => onOpenFaction(holder.id)}>
                                            {holder.name || "Untitled faction"} →
                                        </button>
                                    </li>
                                )}
                                {religions
                                    .filter((r) => region.religionIds.includes(r.id))
                                    .map((r) => (
                                        <li key={r.id}>
                                            <button type="button" className="dms-link-button" onClick={() => onOpenReligion(r.id)}>
                                                <ReligionSymbol religion={r} />
                                                {r.name || "Untitled religion"} →
                                            </button>
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    )}

                    {(houses.length > 0 || region.cultureIds.length > 0) && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Peoples and houses</span>
                            <ul className="dms-connection-list">
                                {world.cultures
                                    .filter((c) => region.cultureIds.includes(c.id))
                                    .map((c) => (
                                        <li key={c.id}>
                                            <span className="dms-faction-dot" style={{ background: c.color }} aria-hidden="true" />
                                            <button type="button" className="dms-link-button" onClick={() => openCulture(c.id)}>{c.name || "Untitled people"} →</button>
                                        </li>
                                    ))}
                                {houses.map((d) => (
                                    <li key={d.id}>
                                        <InlineSymbol symbol="" image={d.symbolImage} />
                                        Seat of{" "}
                                        <button type="button" className="dms-link-button" onClick={() => openDynasty(d.id)}>{d.name || "Untitled house"} →</button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {(makes.length > 0 || wants.length > 0) && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Trade</span>
                            <ul className="dms-connection-list">
                                {makes.map((g) => <li key={g.id}>Makes {g.name || "Untitled good"} <small>· {formatPrice(world, priceAt(world, g, region.id))}</small></li>)}
                                {wants.map((g) => <li key={g.id}>Wants {g.name || "Untitled good"} <small>· {formatPrice(world, priceAt(world, g, region.id))}</small></li>)}
                            </ul>
                            <p className="dms-inspector-help">Change these in the Economy section.</p>
                        </div>
                    )}

                    {coins.length > 0 && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Coins used here</span>
                            <ul className="dms-connection-list">
                                {coins.map((c) => (
                                    <li key={c.id}>
                                        <InlineSymbol symbol="" image={c.image} />
                                        {c.name || "Untitled coin"}{c.symbol && <small> · {c.symbol}</small>}
                                    </li>
                                ))}
                            </ul>
                            <p className="dms-inspector-help">Change these in the Economy section.</p>
                        </div>
                    )}

                    <HistorySection world={world} kind="region" id={region.id} />

                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Inside it</span>
                        {inside.length > 0 ? (
                            <ul className="dms-connection-list">
                                {inside.map((r) => (
                                    <li key={r.id}>
                                        <button type="button" className="dms-link-button" onClick={() => onOpenRegion(r.id)}>
                                            {r.name || "Untitled region"}
                                        </button>
                                        {r.kind && <small> · {r.kind}</small>}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="dms-inspector-help">Nothing yet: add the cities, forests or dungeons that lie in it.</p>
                        )}
                        <div className="dms-inspector-buttons">
                            <button type="button" className="dms-button dms-button--ghost" onClick={onNewInside}>
                                + Add a place inside
                            </button>
                        </div>
                    </div>

                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Routes</span>
                        {routes.length === 0 && <p className="dms-inspector-help">Join it to other regions with how long the journey takes. Routes work both ways.</p>}
                        <ul className="dms-relation-list">
                            {routes.map(({ route, otherId }) => {
                                const kind = ROUTE_KINDS.find((k) => k.value === route.kind) ?? ROUTE_KINDS[0];
                                return (
                                    <li key={route.id} className="dms-relation dms-route">
                                        <div className="dms-relation-head">
                                            <button type="button" className="dms-link-button" onClick={() => onOpenRegion(otherId)}>
                                                {kind.label}: {name(otherId)}
                                            </button>
                                            <button
                                                type="button"
                                                className="dms-icon-button"
                                                aria-label={`Remove the route to ${name(otherId)}`}
                                                title="Remove"
                                                onClick={() => onChangeWorld((w) => removeRoute(w, route.id))}
                                            >
                                                ×
                                            </button>
                                        </div>
                                        <div className="dms-route-row">
                                            <label className="dms-route-days">
                                                <input
                                                    type="number"
                                                    min={0}
                                                    max={365}
                                                    step={0.25}
                                                    value={route.days}
                                                    aria-label={`Days to ${name(otherId)}`}
                                                    onChange={(e) => onChangeWorld((w) => updateRoute(w, route.id, { days: Number(e.target.value) }))}
                                                />
                                                <span>{route.days === 1 ? "day" : "days"}</span>
                                            </label>
                                            <select
                                                value={route.kind}
                                                aria-label="Kind of route"
                                                onChange={(e) => onChangeWorld((w) => updateRoute(w, route.id, { kind: e.target.value as RouteKind }))}
                                            >
                                                {ROUTE_KINDS.map((k) => <option key={k.value} value={k.value}>{k.label}</option>)}
                                            </select>
                                        </div>
                                        <AutoTextarea
                                            className="dms-relation-note"
                                            aria-label="About this route"
                                            value={route.note}
                                            placeholder="Bandits, tolls, a ferry…"
                                            onChange={(e) => onChangeWorld((w) => updateRoute(w, route.id, { note: e.target.value }))}
                                        />
                                    </li>
                                );
                            })}
                        </ul>
                        {others.length > 0 ? (
                            <div className="dms-relation-add">
                                <select value={pickedRouteTo} aria-label="New route to" onChange={(e) => setRouteTo(e.target.value)}>
                                    {others.map((e) => <option key={e.region.id} value={e.region.id}>{indent(e.depth)}{e.region.name || "Untitled region"}</option>)}
                                </select>
                                <button type="button" className="dms-button dms-button--ghost" onClick={() => pickedRouteTo && onChangeWorld((w) => addRoute(w, createRoute(region.id, pickedRouteTo)))}>
                                    + Route
                                </button>
                            </div>
                        ) : (
                            <p className="dms-inspector-help">Add another region to make a route to it.</p>
                        )}
                    </div>

                    {others.length > 0 && (
                        <div className="dms-inspector-section">
                            <span className="dms-subtitle">Travel from here</span>
                            <label className="dms-field">
                                <span>To</span>
                                <select value={pickedTravelTo} onChange={(e) => setTravelTo(e.target.value)}>
                                    <option value="">Pick a place…</option>
                                    {others.map((e) => <option key={e.region.id} value={e.region.id}>{indent(e.depth)}{e.region.name || "Untitled region"}</option>)}
                                </select>
                            </label>
                            {pickedTravelTo &&
                                (plan ? (
                                    <div className="dms-travel-plan" role="status">
                                        <strong>
                                            {formatDays(plan.days)} to {name(pickedTravelTo)}
                                        </strong>
                                        <ol>
                                            {plan.steps.map((step) => {
                                                const kind = ROUTE_KINDS.find((k) => k.value === step.route.kind) ?? ROUTE_KINDS[0];
                                                return (
                                                    <li key={step.route.id}>
                                                        {kind.label} to {name(step.to)}, {formatDays(step.route.days)}
                                                        {step.route.note && <small> ({step.route.note})</small>}
                                                    </li>
                                                );
                                            })}
                                        </ol>
                                    </div>
                                ) : (
                                    <p className="dms-inspector-help">No routes join these two yet.</p>
                                ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
