import { useState } from "react";
import type { FamilyFolder, FamilyMember } from "../../types/FamilyTreeTypes";
import { formatLifespan, getFullName, sortPeople, type FamilyBranch } from "../../utils/FamilyTreeUtils";
import Menu from "./Menu";

interface SidebarProps {
    members: FamilyMember[];
    displayedMembers: FamilyMember[];
    search: string;
    onSearch: (value: string) => void;
    branches: FamilyBranch[];
    folders: FamilyFolder[];
    // The family or group whose people are highlighted on the tree.
    activeGroupId: string | null;
    onActiveGroup: (id: string | null) => void;
    selectedId: string | null;
    onSelect: (id: string) => void;
    onSaveFolder: (folder: { id: string | null; name: string; memberIds: string[] }) => string | null;
    onDeleteFolder: (id: string) => void;
    // The group under a card being dragged from the tree; dropping adds them to it.
    // Groups are found under the pointer through their data-folder-id.
    dragOverFolderId: string | null;
}

type Draft = { id: string | null; name: string; memberIds: string[] };
const EMPTY_DRAFT: Draft = { id: null, name: "", memberIds: [] };

export default function Sidebar(props: SidebarProps) {
    const { members, displayedMembers, branches, folders, activeGroupId, selectedId } = props;
    const [draft, setDraft] = useState<Draft | null>(null);
    const [draftError, setDraftError] = useState("");

    const nameOf = (id: string) => {
        const member = members.find(m => m.id === id);
        return member ? getFullName(member) || "Unnamed" : null;
    };

    const toggleGroup = (id: string) => props.onActiveGroup(activeGroupId === id ? null : id);

    const saveDraft = () => {
        if (!draft) return;
        const error = props.onSaveFolder(draft);
        if (error) {
            setDraftError(error);
            return;
        }
        setDraft(null);
        setDraftError("");
    };

    const renderDraft = () => draft && (
        <div className="ft-folder-editor">
            <input
                className="ft-input"
                value={draft.name}
                onChange={event => setDraft({ ...draft, name: event.target.value })}
                placeholder="Group name, e.g. Mum's side"
                autoFocus
            />
            <select
                className="ft-input"
                value=""
                onChange={event => {
                    const id = event.target.value;
                    if (id && !draft.memberIds.includes(id)) setDraft({ ...draft, memberIds: [...draft.memberIds, id] });
                }}
            >
                <option value="">＋ Add a person…</option>
                {sortPeople(members)
                    .filter(member => !draft.memberIds.includes(member.id))
                    .map(member => <option key={member.id} value={member.id}>{getFullName(member) || "Unnamed"}</option>)}
            </select>
            <div className="ft-folder-member-pills">
                {draft.memberIds.length === 0
                    ? <span className="ft-muted">Nobody yet. You can also drag cards here later.</span>
                    : draft.memberIds.map(id => (
                        <button
                            type="button"
                            key={id}
                            className="ft-pill"
                            onClick={() => setDraft({ ...draft, memberIds: draft.memberIds.filter(other => other !== id) })}
                            title="Remove from group"
                        >
                            {nameOf(id)} ×
                        </button>
                    ))}
            </div>
            {draftError && <p className="ft-error">{draftError}</p>}
            <div className="ft-folder-actions">
                <button type="button" className="ft-small-button" onClick={() => { setDraft(null); setDraftError(""); }}>Cancel</button>
                <button type="button" className="ft-small-button ft-small-button--primary" onClick={saveDraft}>
                    {draft.id ? "Save group" : "Create group"}
                </button>
            </div>
        </div>
    );

    return (
        <aside className="ft-sidebar">
            <div className="ft-search-wrap">
                <input
                    className="ft-input ft-search"
                    type="search"
                    placeholder="Search name, job or year…"
                    value={props.search}
                    onChange={event => props.onSearch(event.target.value)}
                />
            </div>

            <div className="ft-sidebar-scroll">
                <details className="ft-section" open>
                    <summary>Families <span className="ft-count">{branches.length}</span></summary>
                    {branches.length === 0
                        ? <p className="ft-muted">A family appears here once someone without parents in the tree has a child.</p>
                        : branches.map(branch => (
                            <button
                                key={branch.id}
                                type="button"
                                className={activeGroupId === branch.id ? "ft-group-row active" : "ft-group-row"}
                                onClick={() => toggleGroup(branch.id)}
                                title="Highlight this family on the tree"
                            >
                                <span className="ft-group-icon">🌳</span>
                                <span className="ft-group-label">{branch.label}</span>
                                <span className="ft-count">{branch.memberIds.length}</span>
                            </button>
                        ))}
                </details>

                <details className="ft-section" open>
                    <summary>
                        Groups <span className="ft-count">{folders.length}</span>
                    </summary>
                    {folders.length === 0 && !draft && (
                        <p className="ft-muted">Groups are your own lists, like "Dad's side" or "Wedding guests". People stay in the tree.</p>
                    )}
                    {folders.map(folder => (
                        <div
                            key={folder.id}
                            className={[
                                "ft-group",
                                activeGroupId === folder.id && "active",
                                props.dragOverFolderId === folder.id && "drag-over",
                            ].filter(Boolean).join(" ")}
                            data-folder-id={folder.id}
                        >
                            <div className="ft-group-head">
                                <button
                                    type="button"
                                    className="ft-group-row"
                                    onClick={() => toggleGroup(folder.id)}
                                    title="Highlight this group on the tree"
                                >
                                    <span className="ft-group-icon">📁</span>
                                    <span className="ft-group-label">{folder.name}</span>
                                    <span className="ft-count">{folder.memberIds.length}</span>
                                </button>
                                <Menu
                                    label="⋯"
                                    buttonClassName="ft-icon-button"
                                    align="right"
                                    title="Group actions"
                                    entries={[
                                        { label: "Edit group", icon: "✎", onSelect: () => setDraft({ id: folder.id, name: folder.name, memberIds: [...folder.memberIds] }) },
                                        { label: activeGroupId === folder.id ? "Stop highlighting" : "Highlight on tree", icon: "◎", onSelect: () => toggleGroup(folder.id) },
                                        { divider: true },
                                        {
                                            label: "Delete group",
                                            icon: "🗑",
                                            danger: true,
                                            onSelect: () => {
                                                if (window.confirm(`Delete the group "${folder.name}"? The people in it stay in the tree.`)) props.onDeleteFolder(folder.id);
                                            },
                                        },
                                    ]}
                                />
                            </div>
                            {activeGroupId === folder.id && (
                                <div className="ft-group-members">
                                    {folder.memberIds.length === 0
                                        ? <span className="ft-muted">Empty. Drag cards from the tree onto this group.</span>
                                        : folder.memberIds.map(id => (
                                            <button key={id} type="button" className="ft-link-button" onClick={() => props.onSelect(id)}>
                                                {nameOf(id)}
                                            </button>
                                        ))}
                                </div>
                            )}
                        </div>
                    ))}
                    {draft ? renderDraft() : (
                        <button type="button" className="ft-add-row" onClick={() => setDraft(EMPTY_DRAFT)}>＋ New group</button>
                    )}
                </details>

                <details className="ft-section" open>
                    <summary>
                        People <span className="ft-count">
                            {displayedMembers.length === members.length ? members.length : `${displayedMembers.length} / ${members.length}`}
                        </span>
                    </summary>
                    {displayedMembers.length === 0 && <p className="ft-muted">Nobody matches “{props.search.trim()}”.</p>}
                    <div className="ft-member-list">
                        {sortPeople(displayedMembers).map(member => (
                            <button
                                type="button"
                                key={member.id}
                                className={selectedId === member.id ? "ft-member active" : "ft-member"}
                                onClick={() => props.onSelect(member.id)}
                            >
                                <span className="ft-member-name">{getFullName(member) || "Unnamed"}</span>
                                <span className="ft-member-years">{formatLifespan(member)}</span>
                            </button>
                        ))}
                    </div>
                </details>
            </div>
        </aside>
    );
}
