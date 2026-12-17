import { useState } from "react";

import ConfirmButton from "../DmScreen/ConfirmButton";
import { createCrest } from "../../utils/dmCrest";
import {
    DYNASTY_COLORS,
    addDynasty,
    addMember,
    childrenOf,
    createDynasty,
    createMember,
    findDynasty,
    memberAndDescendants,
    memberTree,
    removeDynasty,
    removeMember,
    sortedDynasties,
    updateDynasty,
    updateMember,
    type Dynasty,
    type DynastyMember,
} from "../../utils/dmDynasties";
import { findFaction, sortedFactions } from "../../utils/dmFactions";
import { findRegion, regionTree } from "../../utils/dmRegions";
import type { World } from "../../utils/dmWorld";
import CrestMaker from "./CrestMaker";
import SymbolPicker from "./SymbolPicker";
import { useWorldNav } from "./worldNav";

// =====================================
// World Builder: Dynasties section
// =====================================
//
// Royal and noble houses with a coat of arms and a family tree. Click a
// member to edit them; "+ Child" adds the next generation under them.

interface DynastiesViewProps {
    world: World;
    onChangeWorld: (change: (world: World) => World) => void;
    activeDynastyId: string | null;
}

export default function DynastiesView({ world, onChangeWorld, activeDynastyId }: DynastiesViewProps) {
    const { openDynasty } = useWorldNav();
    const dynasties = sortedDynasties(world.dynasties);
    const dynasty = findDynasty(world, activeDynastyId) ?? dynasties[0];

    const newDynasty = () => {
        const founder = createMember({ name: "Founder", title: "First of the line" });
        const created = createDynasty({
            name: `House ${world.dynasties.length + 1}`,
            color: DYNASTY_COLORS.find((c) => !world.dynasties.some((d) => d.color === c)) ?? DYNASTY_COLORS[world.dynasties.length % DYNASTY_COLORS.length],
            members: [founder],
        });
        onChangeWorld((w) => addDynasty(w, created));
        openDynasty(created.id);
    };

    return (
        <div className="dms-faction-layout">
            <aside className="dms-faction-list" aria-label="Houses">
                {dynasties.length > 0 && (
                    <ul>
                        {dynasties.map((d) => (
                            <li key={d.id}>
                                <button
                                    type="button"
                                    className={d.id === dynasty?.id ? "dms-encounter-item active" : "dms-encounter-item"}
                                    aria-current={d.id === dynasty?.id}
                                    onClick={() => openDynasty(d.id)}
                                >
                                    <span>
                                        {d.symbolImage ? (
                                            <img className="dms-faction-crest" src={d.symbolImage} alt="" />
                                        ) : (
                                            <span className="dms-faction-dot" style={{ background: d.color }} aria-hidden="true" />
                                        )}
                                        {d.name || "Untitled house"}
                                    </span>
                                    <small>{[findRegion(world, d.seatId)?.name, `${d.members.length} ${d.members.length === 1 ? "member" : "members"}`].filter(Boolean).join(" · ")}</small>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                <button type="button" className="dms-button dms-button--ghost" onClick={newDynasty}>+ New house</button>
            </aside>
            <div className="dms-faction-main">
                {dynasty ? (
                    <DynastySheet key={dynasty.id} dynasty={dynasty} world={world} onChangeWorld={onChangeWorld} />
                ) : (
                    <p className="dms-empty">
                        No houses yet. Add the royal and noble families of this world: where they rule from, which faction they belong to, and their family
                        tree from the founder down.
                    </p>
                )}
            </div>
        </div>
    );
}

function DynastySheet({ dynasty, world, onChangeWorld }: { dynasty: Dynasty; world: World; onChangeWorld: (change: (world: World) => World) => void }) {
    const { openDynasty, openFaction, openRegion } = useWorldNav();
    const [memberId, setMemberId] = useState(dynasty.members[0]?.id ?? "");
    const member = dynasty.members.find((m) => m.id === memberId);
    const set = (fields: Partial<Omit<Dynasty, "id" | "members">>) => onChangeWorld((w) => updateDynasty(w, dynasty.id, fields));
    const changeHouse = (change: (d: Dynasty) => Dynasty) =>
        onChangeWorld((w) => ({ ...w, dynasties: w.dynasties.map((d) => (d.id === dynasty.id ? change(d) : d)) }));
    const tree = memberTree(dynasty);
    const seat = findRegion(world, dynasty.seatId);
    const faction = findFaction(world, dynasty.factionId);
    const [makingCrest, setMakingCrest] = useState(false);

    const add = (parentId: string) => {
        const created = createMember({ name: parentId ? "New heir" : "New founder", parentId });
        changeHouse((d) => addMember(d, created));
        setMemberId(created.id);
    };

    return (
        <>
            <div className="dms-encounter-header">
                <label className="dms-field dms-encounter-name">
                    <span>House</span>
                    <input value={dynasty.name} onChange={(e) => set({ name: e.target.value })} />
                </label>
                <SymbolPicker
                    label="Crest"
                    symbol=""
                    image={dynasty.symbolImage}
                    placeholder=""
                    alt={`Crest of ${dynasty.name || "this house"}`}
                    allowText={false}
                    // An uploaded picture or a removed one no longer matches the crest maker's settings.
                    onChange={({ symbolImage = "" }) => set({ symbolImage, crest: null })}
                >
                    <button type="button" className="dms-link-button" aria-expanded={makingCrest} onClick={() => setMakingCrest((open) => !open)}>
                        {dynasty.crest ? "Edit crest" : "Crest maker"}
                    </button>
                </SymbolPicker>
                <div className="dms-faction-colors" role="group" aria-label="Colour">
                    {DYNASTY_COLORS.map((color) => (
                        <button
                            key={color}
                            type="button"
                            className={color === dynasty.color ? "dms-faction-swatch active" : "dms-faction-swatch"}
                            style={{ background: color }}
                            aria-label={`Colour ${color}`}
                            aria-pressed={color === dynasty.color}
                            onClick={() => set({ color })}
                        />
                    ))}
                </div>
                <ConfirmButton label="Delete house" onConfirm={() => { onChangeWorld((w) => removeDynasty(w, dynasty.id)); openDynasty(""); }} />
            </div>
            {makingCrest && (
                <CrestMaker
                    // A new crest starts with the house's words on its motto ribbon.
                    initial={dynasty.crest ?? { ...createCrest(), motto: dynasty.motto.slice(0, 40) }}
                    name={dynasty.name}
                    onCancel={() => setMakingCrest(false)}
                    onSave={(crest, symbolImage) => {
                        set({ crest, symbolImage });
                        setMakingCrest(false);
                    }}
                />
            )}
            <div className="dms-npc-sheet">
                <div className="dms-recap-main dms-faction-fields">
                    <div className="dms-world-row">
                        <label className="dms-field">
                            <span>Seat</span>
                            <select value={dynasty.seatId} onChange={(e) => set({ seatId: e.target.value })}>
                                <option value="">None / unknown</option>
                                {regionTree(world).map(({ region, depth }) => (
                                    <option key={region.id} value={region.id}>{"  ".repeat(depth)}{region.name || "Untitled region"}</option>
                                ))}
                            </select>
                        </label>
                        <label className="dms-field">
                            <span>Faction</span>
                            <select value={dynasty.factionId} onChange={(e) => set({ factionId: e.target.value })}>
                                <option value="">None</option>
                                {sortedFactions(world.factions).map((f) => <option key={f.id} value={f.id}>{f.name || "Untitled faction"}</option>)}
                            </select>
                        </label>
                    </div>
                    <label className="dms-field">
                        <span>Motto / words</span>
                        <input value={dynasty.motto} placeholder="Ours is the fury" onChange={(e) => set({ motto: e.target.value })} />
                    </label>

                    <div className="dms-field">
                        <span>Family tree</span>
                        {tree.length > 0 ? (
                            <ul className="dms-dynasty-tree" style={{ borderColor: dynasty.color }}>
                                {tree.map(({ member: m, depth }) => (
                                    <li key={m.id} style={{ marginLeft: `${Math.min(depth, 8) * 1.4}rem` }} className={depth > 0 ? "dms-dynasty-child" : undefined}>
                                        <button
                                            type="button"
                                            className={m.id === member?.id ? "dms-dynasty-member active" : "dms-dynasty-member"}
                                            aria-current={m.id === member?.id}
                                            onClick={() => setMemberId(m.id)}
                                        >
                                            <strong>{m.name || "Unnamed"}</strong>
                                            {m.title && <small> · {m.title}</small>}
                                            {(m.born || m.died) && <small className="dms-dynasty-dates"> ({m.born || "?"}–{m.died})</small>}
                                            {m.spouse && <small className="dms-dynasty-spouse"> ⚭ {m.spouse}</small>}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="dms-inspector-help">No one yet.</p>
                        )}
                        <div className="dms-inspector-buttons">
                            <button type="button" className="dms-button dms-button--ghost" onClick={() => add("")}>+ Founder</button>
                            {member && (
                                <button type="button" className="dms-button dms-button--ghost" onClick={() => add(member.id)}>
                                    + Child of {member.name || "this member"}
                                </button>
                            )}
                        </div>
                    </div>

                    {member && (
                        <MemberEditor
                            key={member.id}
                            dynasty={dynasty}
                            member={member}
                            onChange={(fields) => changeHouse((d) => updateMember(d, member.id, fields))}
                            onRemove={() => {
                                changeHouse((d) => removeMember(d, member.id));
                                setMemberId(member.parentId || "");
                            }}
                        />
                    )}

                    <label className="dms-field">
                        <span>Notes</span>
                        <textarea rows={4} value={dynasty.notes} placeholder="Feuds, claims, scandals" onChange={(e) => set({ notes: e.target.value })} />
                    </label>
                </div>
                <div className="dms-npc-side">
                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Ties</span>
                        {seat || faction ? (
                            <ul className="dms-connection-list">
                                {seat && (
                                    <li>
                                        Rules from{" "}
                                        <button type="button" className="dms-link-button" onClick={() => openRegion(seat.id)}>{seat.name || "Untitled region"} →</button>
                                    </li>
                                )}
                                {faction && (
                                    <li>
                                        <span className="dms-faction-dot" style={{ background: faction.color }} aria-hidden="true" />
                                        Part of{" "}
                                        <button type="button" className="dms-link-button" onClick={() => openFaction(faction.id)}>{faction.name || "Untitled faction"} →</button>
                                    </li>
                                )}
                            </ul>
                        ) : (
                            <p className="dms-inspector-help">Pick a seat and a faction to link the house to them.</p>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

interface MemberEditorProps {
    dynasty: Dynasty;
    member: DynastyMember;
    onChange: (fields: Partial<Omit<DynastyMember, "id">>) => void;
    onRemove: () => void;
}

function MemberEditor({ dynasty, member, onChange, onRemove }: MemberEditorProps) {
    // A member can't descend from themselves or their own descendants.
    const own = memberAndDescendants(dynasty, member.id);
    const parents = memberTree(dynasty).filter((e) => !own.has(e.member.id));
    const children = childrenOf(dynasty, member.id).length;

    return (
        <fieldset className="dms-dynasty-editor">
            <legend>{member.name || "Unnamed"}</legend>
            <div className="dms-world-row">
                <label className="dms-field">
                    <span>Name</span>
                    <input value={member.name} onChange={(e) => onChange({ name: e.target.value })} />
                </label>
                <label className="dms-field">
                    <span>Title</span>
                    <input value={member.title} placeholder="Queen, Lord of the Marches, heir" onChange={(e) => onChange({ title: e.target.value })} />
                </label>
            </div>
            <div className="dms-world-row">
                <label className="dms-field">
                    <span>Child of</span>
                    <select value={member.parentId} onChange={(e) => onChange({ parentId: e.target.value })}>
                        <option value="">No one, a founder</option>
                        {parents.map(({ member: p, depth }) => (
                            <option key={p.id} value={p.id}>{"  ".repeat(depth)}{p.name || "Unnamed"}</option>
                        ))}
                    </select>
                </label>
                <label className="dms-field">
                    <span>Married to</span>
                    <input value={member.spouse} placeholder="Name, and their house" onChange={(e) => onChange({ spouse: e.target.value })} />
                </label>
            </div>
            <div className="dms-world-row">
                <label className="dms-field">
                    <span>Born</span>
                    <input value={member.born} placeholder="Year 1043" onChange={(e) => onChange({ born: e.target.value })} />
                </label>
                <label className="dms-field">
                    <span>Died</span>
                    <input value={member.died} placeholder="Leave empty if alive" onChange={(e) => onChange({ died: e.target.value })} />
                </label>
            </div>
            <label className="dms-field">
                <span>About them</span>
                <textarea rows={3} value={member.notes} onChange={(e) => onChange({ notes: e.target.value })} />
            </label>
            <ConfirmButton
                label="Remove from tree"
                confirmLabel={children ? `Click again (${children} ${children === 1 ? "child moves" : "children move"} up)` : "Click again to remove"}
                onConfirm={onRemove}
            />
        </fieldset>
    );
}
