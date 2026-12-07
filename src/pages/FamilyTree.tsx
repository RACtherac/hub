import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/styles/FamilyTree.css";

import type {
    FamilyFolder,
    FamilyMember,
    FamilyTreeData,
    GridPosition,
} from "../types/FamilyTreeTypes";

import {
    GRID_STEP_X,
    GRID_STEP_Y,
    addPerson,
    connectCousins,
    connectExSpouses,
    connectParentChild,
    connectSiblings,
    connectSpouses,
    createAutoLayoutPositions,
    createPerson,
    createSampleTree,
    deletePerson,
    disconnectRelationship,
    exportJSON,
    fillMissingPositions,
    getBranchMembers,
    getDerivedCousinIds,
    getFullName,
    importJSON,
    loadTree,
    saveTree,
    searchPeople,
    sortPeople,
    updatePerson,
} from "../utils/FamilyTreeUtils";
import {
    buildConnectionPaths,
    type CardBox,
    type ConnectionPath,
    type LineStyle,
} from "../utils/familyTreeLines";

const LINE_COLOR_PRESETS = ["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#38d9a9", "#da77f2", "#f783ac"];

// Spacing of the dotted background grid at 100% zoom.
const GRID_DOT_SPACING = 40;

// The line style is a per-browser preference, kept apart from the tree data.
const LINE_STYLE_KEY = "family-tree-line-style";

function loadLineStyle(): LineStyle {
    try {
        return localStorage.getItem(LINE_STYLE_KEY) === "classic" ? "classic" : "curved";
    }
    catch {
        return "curved";
    }
}

type RelationItem = {
    relation: string;
    member: FamilyMember;
    className: string;
    derived?: boolean;
};

function loadInitialTree(): { tree: FamilyTreeData; positions: Record<string, GridPosition> } {
    const loaded = loadTree();

    if (loaded.members.length === 0) {
        const sample = createSampleTree();
        return {
            tree: { members: sample.members, folders: [] },
            positions: createAutoLayoutPositions(sample.members),
        };
    }

    return {
        tree: { members: loaded.members, folders: loaded.folders ?? [] },
        positions: fillMissingPositions(loaded.members, loaded.positions ?? {}),
    };
}

const FamilyTree: React.FC = () => {
    const navigate = useNavigate();

    //==========================================================
    // STATE
    //==========================================================

    const [initial] = useState(loadInitialTree);

    const [tree, setTree] = useState<FamilyTreeData>(initial.tree);

    const [selected, setSelected] =
        useState<FamilyMember | null>(null);

    const [search, setSearch] =
        useState("");

    const [activeBranchId, setActiveBranchId] =
        useState<string | null>(null);

    const [folderDraft, setFolderDraft] =
        useState<{ id: string | null; name: string; memberIds: string[] }>({
            id: null,
            name: "",
            memberIds: [],
        });

    const [expandedFolders, setExpandedFolders] =
        useState<Record<string, boolean>>({});

    const customFolders = useMemo(() => tree.folders ?? [], [tree.folders]);

    const [zoom, setZoom] =
        useState(1);

    const [viewOffset, setViewOffset] =
        useState({ x: 0, y: 0 });

    const [memberPositions, setMemberPositions] =
        useState<Record<string, GridPosition>>(initial.positions);

    const [draggedMemberId, setDraggedMemberId] =
        useState<string | null>(null);
    const [dragOverFolderId, setDragOverFolderId] =
        useState<string | null>(null);

    const [relationTarget, setRelationTarget] =
        useState("");

    const CARD_WIDTH = 180;
    const CARD_HEIGHT = 200;


    const [relationType, setRelationType] =
        useState<"parent" | "child" | "spouse" | "sibling" | "cousin" | "ex-spouse">(
            "parent"
        );

    const [relationEditor, setRelationEditor] =
        useState<{ memberId: string; relation: string } | null>(null);

    const [relationReplacementTarget, setRelationReplacementTarget] =
        useState("");

    const [connections, setConnections] =
        useState<ConnectionPath[]>([]);

    const [lineStyle, setLineStyle] =
        useState<LineStyle>(loadLineStyle);

    // Bumped when a rendered card changes size, so the lines are re-routed.
    const [cardSizeVersion, setCardSizeVersion] =
        useState(0);

    useEffect(() => {
        try {
            localStorage.setItem(LINE_STYLE_KEY, lineStyle);
        }
        catch {
            // Storage can be unavailable (private mode); the choice just isn't remembered.
        }
    }, [lineStyle]);

    const treeDimensions = useMemo(() => {
        const maxX = Math.max(1, ...Object.values(memberPositions).map(position => position.x));
        const maxY = Math.max(1, ...Object.values(memberPositions).map(position => position.y));
        return {
            width: Math.max(1200, (maxX + 2) * GRID_STEP_X),
            height: Math.max(800, (maxY + 2) * GRID_STEP_Y),
        };
    }, [memberPositions]);

    const treeRef = useRef<HTMLDivElement | null>(null);
    const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

    //==========================================================
    // LOAD TREE
    //==========================================================

    // Loaded while creating state (see loadInitialTree) rather than in an
    // effect, so the save effect can never write an empty tree over the
    // saved one before it has been read.

    //==========================================================
    // SAVE
    //==========================================================

    useEffect(() => {

        saveTree({ ...tree, positions: memberPositions });

    }, [tree, memberPositions]);

    //==========================================================
    // SEARCH
    //==========================================================

    const branchRoots = useMemo(() => {
        return tree.members.filter(member => member.parents.length === 0);
    }, [tree.members]);

    const displayedMembers = useMemo(() => {
        const sourceMembers = tree.members;

        if (search.trim() === "") return sourceMembers;
        return searchPeople(sourceMembers, search);
    }, [tree.members, search]);

    const selectedRelations = useMemo<RelationItem[]>(() => {
        if (!selected) return [];

        const parents = tree.members
            .filter(member => selected.parents.includes(member.id))
            .map(member => ({ relation: "Parent", member, className: "relation--parent" }));

        const children = tree.members
            .filter(child => child.parents.includes(selected.id))
            .map(member => ({ relation: "Child", member, className: "relation--parent" }));

        const spouses = tree.members
            .filter(member => selected.spouses.includes(member.id))
            .map(member => ({ relation: "Spouse", member, className: "relation--spouse" }));

        const exSpouses = tree.members
            .filter(member => selected.exSpouses.includes(member.id))
            .map(member => ({ relation: "Ex-Spouse", member, className: "relation--ex-spouse" }));

        const siblings = tree.members
            .filter(member => selected.siblings.includes(member.id))
            .map(member => ({ relation: "Sibling", member, className: "relation--sibling" }));

        // Cousins through linked parents can't be removed here, only by
        // changing the parent or sibling links they come from.
        const derivedCousinIds = getDerivedCousinIds(tree.members, selected);
        const cousins = tree.members
            .filter(member => selected.cousins.includes(member.id) || derivedCousinIds.includes(member.id))
            .map(member => ({
                relation: "Cousin",
                member,
                className: "relation--cousin",
                derived: !selected.cousins.includes(member.id),
            }));

        return [...parents, ...children, ...spouses, ...exSpouses, ...siblings, ...cousins];
    }, [selected, tree]);

    // Deselect a person once the search hides them.
    if (selected && !displayedMembers.some(member => member.id === selected.id)) {
        setSelected(null);
    }

    const handleDropOnTree = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        if (!draggedMemberId || !treeRef.current) return;

        const rect = treeRef.current.getBoundingClientRect();
        const scaledX = (event.clientX - rect.left) / zoom;
        const scaledY = (event.clientY - rect.top) / zoom;
        const x = Math.round(scaledX / GRID_STEP_X);
        const y = Math.round(scaledY / GRID_STEP_Y);

        setMemberPositions(prev => {
            const hasPrev = Object.keys(prev).length > 0;
            const base = hasPrev ? prev : createAutoLayoutPositions(tree.members);
            return {
                ...base,
                [draggedMemberId]: { x, y },
            };
        });
        setDraggedMemberId(null);
    };

    const handleDropOnFolder = (folderId: string, event: React.DragEvent<HTMLDivElement | HTMLButtonElement>) => {
        event.preventDefault();
        if (!draggedMemberId) return;

        setTree(current => {
            const targetFolder = (current.folders ?? []).find(folder => folder.id === folderId);
            if (!targetFolder) return current;

            const memberIds = targetFolder.memberIds.includes(draggedMemberId)
                ? targetFolder.memberIds
                : [...targetFolder.memberIds, draggedMemberId];

            return {
                ...current,
                folders: (current.folders ?? []).map(folder => {
                    if (folder.id !== folderId) return folder;
                    return {
                        ...folder,
                        memberIds,
                    };
                }),
            };
        });

        setDraggedMemberId(null);
        setDragOverFolderId(null);
    };

    useLayoutEffect(() => {
        // Lines are routed from each card's real size, which depends on what
        // is filled in, so measure the rendered cards.
        // Only visible people get a box (search hides some).
        const boxes: Record<string, CardBox> = {};

        displayedMembers.forEach(member => {
            const position = memberPositions[member.id];
            if (!position) return;

            const card = cardRefs.current[member.id]?.firstElementChild as HTMLElement | null | undefined;
            boxes[member.id] = {
                left: position.x * GRID_STEP_X,
                top: position.y * GRID_STEP_Y,
                width: card?.offsetWidth || CARD_WIDTH,
                height: card?.offsetHeight || CARD_HEIGHT,
            };
        });

        // Set from the measured card sizes, which only exist after layout.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setConnections(buildConnectionPaths(tree.members, boxes, lineStyle));
    }, [tree, memberPositions, displayedMembers, lineStyle, cardSizeVersion]);

    // Cards change size without the tree changing (photos and fonts loading,
    // style changes), so re-route the lines whenever a card is resized.
    useEffect(() => {
        if (typeof ResizeObserver === "undefined") return;

        const observer = new ResizeObserver(() => setCardSizeVersion(version => version + 1));
        displayedMembers.forEach(member => {
            const card = cardRefs.current[member.id]?.firstElementChild;
            if (card) observer.observe(card);
        });
        return () => observer.disconnect();
    }, [displayedMembers]);

    //==========================================================
    // ADD PERSON
    //==========================================================

    const handleAddPerson = () => {

        const person = createPerson();

        person.firstName = "New";
        person.lastName = "Person";

        // Only the new person gets a spot; everyone else stays where they are.
        // A full re-layout only happens on Reset View.
        const updated = addPerson(tree, person);
        setTree(updated);
        setMemberPositions(prev => fillMissingPositions(updated.members, prev));
        setSelected(person);

    };

    //==========================================================
    // DELETE PERSON
    //==========================================================

    const handleDelete = (
        id: string
    ) => {

        if (
            !window.confirm(
                "Delete this person?"
            )
        )
            return;

        const updated =
            deletePerson(
                tree,
                id
            );

        setTree(updated);
        setMemberPositions(prev => fillMissingPositions(updated.members, prev));

        if (
            selected?.id === id
        ) {

            setSelected(null);

        }

    };

    //==========================================================
    // UPDATE PERSON
    //==========================================================

    const updateSelected = <K extends keyof FamilyMember>(
        field: K,
        value: FamilyMember[K]
    ) => {

        if (!selected)
            return;

        const updated = {

            ...selected,

            [field]: value,

        };

        setSelected(updated);

        setTree(
            updatePerson(
                tree,
                updated
            )
        );

    };

    const handleConnect = () => {
        if (!selected || !relationTarget) return;
        if (relationTarget === selected.id) return;

        let updatedTree = tree;

        if (relationType === "parent") {
            updatedTree = connectParentChild(
                tree,
                relationTarget,
                selected.id
            );
        }

        if (relationType === "child") {
            updatedTree = connectParentChild(
                tree,
                selected.id,
                relationTarget
            );
        }

        if (relationType === "spouse") {
            updatedTree = connectSpouses(
                tree,
                selected.id,
                relationTarget
            );
        }

        if (relationType === "ex-spouse") {
            updatedTree = connectExSpouses(
                tree,
                selected.id,
                relationTarget
            );
        }

        if (relationType === "sibling") {
            updatedTree = connectSiblings(
                tree,
                selected.id,
                relationTarget
            );
        }

        if (relationType === "cousin") {
            updatedTree = connectCousins(
                tree,
                selected.id,
                relationTarget
            );
        }

        setTree(updatedTree);
        setSelected(
            updatedTree.members.find(
                member => member.id === selected.id
            ) || selected
        );
    };

    const handleRemoveConnection = (item: RelationItem) => {
        if (!selected) return;

        const relationTypeMap: Record<string, "parent" | "child" | "spouse" | "ex-spouse" | "sibling" | "cousin"> = {
            Parent: "parent",
            Child: "child",
            Spouse: "spouse",
            "Ex-Spouse": "ex-spouse",
            Sibling: "sibling",
            Cousin: "cousin",
        };

        const normalizedType = relationTypeMap[item.relation];
        if (!normalizedType) return;

        const updatedTree = disconnectRelationship(
            tree,
            selected.id,
            item.member.id,
            normalizedType
        );

        setTree(updatedTree);
        setSelected(updatedTree.members.find(member => member.id === selected.id) || selected);
        setRelationEditor(null);
        setRelationReplacementTarget("");
    };

    const handleStartConnectionChange = (item: RelationItem) => {
        setRelationEditor({ memberId: item.member.id, relation: item.relation });
        setRelationReplacementTarget("");
    };

    const handleSaveConnectionChange = (item: RelationItem) => {
        if (!selected || !relationReplacementTarget || relationReplacementTarget === item.member.id) return;

        const relationTypeMap: Record<string, "parent" | "child" | "spouse" | "ex-spouse" | "sibling" | "cousin"> = {
            Parent: "parent",
            Child: "child",
            Spouse: "spouse",
            "Ex-Spouse": "ex-spouse",
            Sibling: "sibling",
            Cousin: "cousin",
        };

        const normalizedType = relationTypeMap[item.relation];
        if (!normalizedType) return;

        let updatedTree = disconnectRelationship(tree, selected.id, item.member.id, normalizedType);

        if (normalizedType === "parent") {
            updatedTree = connectParentChild(updatedTree, relationReplacementTarget, selected.id);
        }
        else if (normalizedType === "child") {
            updatedTree = connectParentChild(updatedTree, selected.id, relationReplacementTarget);
        }
        else if (normalizedType === "spouse") {
            updatedTree = connectSpouses(updatedTree, selected.id, relationReplacementTarget);
        }
        else if (normalizedType === "ex-spouse") {
            updatedTree = connectExSpouses(updatedTree, selected.id, relationReplacementTarget);
        }
        else if (normalizedType === "sibling") {
            updatedTree = connectSiblings(updatedTree, selected.id, relationReplacementTarget);
        }
        else if (normalizedType === "cousin") {
            updatedTree = connectCousins(updatedTree, selected.id, relationReplacementTarget);
        }

        setTree(updatedTree);
        setSelected(updatedTree.members.find(member => member.id === selected.id) || selected);
        setRelationEditor(null);
        setRelationReplacementTarget("");
    };

    //==========================================================
    // EXPORT
    //==========================================================

    const handleExport = () => {

        const json =
            exportJSON({ ...tree, positions: memberPositions });

        const blob =
            new Blob(
                [json],
                {
                    type:
                        "application/json",
                }
            );

        const url =
            URL.createObjectURL(
                blob
            );

        const a =
            document.createElement(
                "a"
            );

        a.href = url;
        a.download =
            "family-tree.json";

        a.click();

        URL.revokeObjectURL(
            url
        );

    };

    //==========================================================
    // IMPORT
    //==========================================================

    const handleImport = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {

        const file =
            e.target.files?.[0];

        if (!file)
            return;

        const reader =
            new FileReader();

        reader.onload = () => {

            try {

                const imported =
                    importJSON(
                        reader.result as string
                    );

                setTree({ members: imported.members, folders: imported.folders ?? [] });
                setMemberPositions(fillMissingPositions(imported.members, imported.positions ?? {}));
                setZoom(1);
                setViewOffset({ x: 0, y: 0 });
                setSelected(null);

            }
            catch {

                alert(
                    "That file isn't a valid family tree export."
                );

            }

        };

        reader.readAsText(file);

    };

    //==========================================================
    // TOOLBAR
    //==========================================================

    const handleResetView = () => {
        setZoom(1);
        setViewOffset({ x: 0, y: 0 });
        setMemberPositions(createAutoLayoutPositions(tree.members));
        setSearch("");
        setActiveBranchId(null);
        setSelected(null);
        setRelationTarget("");
        setRelationEditor(null);
        setRelationReplacementTarget("");
    };

    const handleFitToView = () => {
        if (!treeRef.current) return;

        const containerWidth = treeRef.current.clientWidth;
        const containerHeight = treeRef.current.clientHeight;
        const neededWidth = Math.max(1200, (Math.max(1, ...Object.values(memberPositions).map(position => position.x)) + 2) * GRID_STEP_X);
        const neededHeight = Math.max(800, (Math.max(1, ...Object.values(memberPositions).map(position => position.y)) + 2) * GRID_STEP_Y);
        const widthRatio = containerWidth / neededWidth;
        const heightRatio = containerHeight / neededHeight;
        const nextZoom = Math.min(1, Math.max(0.3, Math.min(widthRatio, heightRatio)));

        setZoom(nextZoom);
        setViewOffset({ x: 0, y: 0 });
    };

    const handleCenterSelected = () => {
        if (!selected || !treeRef.current) return;

        const selectedPosition = memberPositions[selected.id] ?? { x: 0, y: 0 };
        const containerWidth = treeRef.current.clientWidth;
        const containerHeight = treeRef.current.clientHeight;
        const scaledCenterX = (selectedPosition.x * GRID_STEP_X + CARD_WIDTH / 2) * zoom;
        const scaledCenterY = (selectedPosition.y * GRID_STEP_Y + CARD_HEIGHT / 2) * zoom;

        setViewOffset({
            x: containerWidth / 2 - scaledCenterX,
            y: containerHeight / 2 - scaledCenterY,
        });
    };

    const handleCreateFolder = () => {
        const trimmedName = folderDraft.name.trim();
        if (!trimmedName || folderDraft.memberIds.length === 0) {
            alert("Give the folder a name and choose at least one member.");
            return;
        }

        const nextFolder: FamilyFolder = {
            id: folderDraft.id ?? crypto.randomUUID(),
            name: trimmedName,
            memberIds: [...new Set(folderDraft.memberIds)],
        };

        setTree(current => ({
            ...current,
            folders: current.folders?.some(folder => folder.id === nextFolder.id)
                ? (current.folders ?? []).map(folder => folder.id === nextFolder.id ? nextFolder : folder)
                : [...(current.folders ?? []), nextFolder],
        }));

        setExpandedFolders(current => ({
            ...current,
            [nextFolder.id]: true,
        }));

        setFolderDraft({ id: null, name: "", memberIds: [] });
        setActiveBranchId(nextFolder.id);
    };

    const handleEditFolder = (folder: FamilyFolder) => {
        setFolderDraft({
            id: folder.id,
            name: folder.name,
            memberIds: [...folder.memberIds],
        });
        setExpandedFolders(current => ({
            ...current,
            [folder.id]: true,
        }));
        setActiveBranchId(folder.id);
    };

    const handleDeleteFolder = (folderId: string) => {
        setTree(current => ({
            ...current,
            folders: (current.folders ?? []).filter(folder => folder.id !== folderId),
        }));

        setExpandedFolders(current => {
            const next = { ...current };
            delete next[folderId];
            return next;
        });

        if (activeBranchId === folderId) {
            setActiveBranchId(null);
        }

        if (folderDraft.id === folderId) {
            setFolderDraft({ id: null, name: "", memberIds: [] });
        }
    };

    const renderToolbar = () => (
        <div className="ft-toolbar">
            <button onClick={handleAddPerson}>➕ Add Person</button>
            <button onClick={handleExport}>📤 Export</button>
            <label className="ft-import">
                📥 Import
                <input hidden type="file" accept=".json" onChange={handleImport} />
            </label>
            <button onClick={() => setZoom(z => z + 0.1)}>＋</button>
            <button onClick={() => setZoom(z => Math.max(0.3, z - 0.1))}>－</button>
            <button onClick={handleFitToView}>🧭 Fit</button>
            <button onClick={handleCenterSelected}>🎯 Center</button>
            <button
                onClick={() => setLineStyle(style => (style === "curved" ? "classic" : "curved"))}
                title="Switch between curved lines and classic straight lines"
            >
                {lineStyle === "curved" ? "〰️ Curved lines" : "📐 Classic lines"}
            </button>
            <button onClick={() => setActiveBranchId(null)}>🗂️ All Branches</button>
            <button className="ft-toolbar-reset" onClick={handleResetView}>↺ Reset View</button>
        </div>
    );

    //==========================================================
    // SIDEBAR
    //==========================================================

    const renderSidebar = () => (
        <div className="ft-sidebar">
            <input
                className="ft-search"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="ft-branch-panel">
                <div className="ft-family-mode-row">
                    <button
                        type="button"
                        className={activeBranchId === null ? "ft-family-mode-button active" : "ft-family-mode-button"}
                        onClick={() => setActiveBranchId(null)}
                    >
                        All People
                    </button>
                    <div className="ft-family-mode-divider">/</div>
                    <span className="ft-family-mode-label">Family Groups</span>
                </div>
                <p className="ft-family-mode-help">Groups are just buckets for organizing families — everyone still stays in the main tree.</p>

                <div className="ft-folder-editor">
                    <input
                        className="ft-folder-name"
                        value={folderDraft.name}
                        onChange={event => setFolderDraft(current => ({ ...current, name: event.target.value }))}
                        placeholder="Folder name"
                    />

                    <select
                        className="ft-folder-member-select"
                        value=""
                        onChange={event => {
                            const selectedId = event.target.value;
                            if (!selectedId) return;
                            setFolderDraft(current => ({
                                ...current,
                                memberIds: current.memberIds.includes(selectedId)
                                    ? current.memberIds
                                    : [...current.memberIds, selectedId],
                            }));
                            event.target.value = "";
                        }}
                    >
                        <option value="">Add member</option>
                        {tree.members.map(member => (
                            <option key={member.id} value={member.id}>
                                {getFullName(member)}
                            </option>
                        ))}
                    </select>

                    <div className="ft-folder-member-pills">
                        {folderDraft.memberIds.length === 0 ? (
                            <span className="ft-folder-empty">No members selected</span>
                        ) : (
                            tree.members
                                .filter(member => folderDraft.memberIds.includes(member.id))
                                .map(member => (
                                    <button
                                        type="button"
                                        key={member.id}
                                        className="ft-folder-pill"
                                        onClick={() => setFolderDraft(current => ({
                                            ...current,
                                            memberIds: current.memberIds.filter(id => id !== member.id),
                                        }))}
                                    >
                                        {getFullName(member)} ×
                                    </button>
                                ))
                        )}
                    </div>

                    <div className="ft-folder-actions">
                        <button type="button" className="ft-folder-save" onClick={handleCreateFolder}>
                            {folderDraft.id ? "Save Folder" : "Create Folder"}
                        </button>
                        {folderDraft.id && (
                            <button type="button" className="ft-folder-cancel" onClick={() => setFolderDraft({ id: null, name: "", memberIds: [] })}>
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                {branchRoots.length === 0 && customFolders.length === 0 ? (
                    <p className="ft-empty-branches">No family roots yet.</p>
                ) : (
                    [...branchRoots.map(root => ({
                        id: root.id,
                        label: getFullName(root),
                        count: getBranchMembers(tree.members, root.id).length,
                        type: "root" as const,
                    })), ...customFolders.map(folder => ({
                        id: folder.id,
                        label: folder.name,
                        count: folder.memberIds.length,
                        type: "folder" as const,
                        folder,
                    }))].map(item => {
                        const isActive = activeBranchId === item.id;
                        const isExpanded = item.type === "folder" ? expandedFolders[item.id] ?? true : true;

                        return (
                            <div
                                key={item.id}
                                className={isActive ? "ft-branch-wrap active" : "ft-branch-wrap"}
                                onDragOver={item.type === "folder" ? event => {
                                    event.preventDefault();
                                    setDragOverFolderId(item.id);
                                } : undefined}
                                onDragLeave={item.type === "folder" ? () => setDragOverFolderId(current => current === item.id ? null : current) : undefined}
                                onDrop={item.type === "folder" ? event => handleDropOnFolder(item.id, event) : undefined}
                            >
                                <div className="ft-branch-main-row">
                                    <button
                                        type="button"
                                        className={isActive ? "ft-branch active" : "ft-branch"}
                                        onClick={() => setActiveBranchId(isActive ? null : item.id)}
                                        title={item.type === "folder" ? "Select this folder to manage it; the main tree still shows all people." : "Select this branch to manage it; the main tree still shows all people."}
                                        onDragOver={item.type === "folder" ? event => { event.preventDefault(); } : undefined}
                                        onDrop={item.type === "folder" ? event => handleDropOnFolder(item.id, event) : undefined}
                                    >
                                        <span className="ft-branch-icon">{item.type === "folder" ? "📁" : "🌳"}</span>
                                        <span className="ft-branch-label">{item.label}</span>
                                        <span className="ft-branch-count">{item.count}</span>
                                    </button>

                                    {item.type === "folder" && (
                                        <button
                                            type="button"
                                            className="ft-folder-toggle"
                                            onClick={() => setExpandedFolders(current => ({
                                                ...current,
                                                [item.id]: !(current[item.id] ?? true),
                                            }))}
                                            aria-label={isExpanded ? "Collapse folder" : "Expand folder"}
                                        >
                                            {isExpanded ? "▾" : "▸"}
                                        </button>
                                    )}
                                </div>

                                {item.type === "folder" && isExpanded && (
                                    <div
                                        className={dragOverFolderId === item.id ? "ft-folder-member-list drag-over" : "ft-folder-member-list"}
                                        onDragOver={event => {
                                            event.preventDefault();
                                            setDragOverFolderId(item.id);
                                        }}
                                        onDragLeave={() => setDragOverFolderId(current => current === item.id ? null : current)}
                                        onDrop={event => handleDropOnFolder(item.id, event)}
                                    >
                                        {item.folder.memberIds.length === 0 ? (
                                            <span className="ft-folder-empty">No members</span>
                                        ) : (
                                            item.folder.memberIds.map(memberId => {
                                                const member = tree.members.find(entry => entry.id === memberId);
                                                if (!member) return null;

                                                return (
                                                    <button
                                                        key={member.id}
                                                        type="button"
                                                        className="ft-folder-member-item"
                                                        onClick={() => setSelected(member)}
                                                    >
                                                        {getFullName(member)}
                                                    </button>
                                                );
                                            })
                                        )}
                                    </div>
                                )}

                                {item.type === "folder" && (
                                    <div className="ft-branch-row-actions">
                                        <button type="button" onClick={() => {
                                            const folder = customFolders.find(entry => entry.id === item.id);
                                            if (folder) handleEditFolder(folder);
                                        }}>Edit</button>
                                        <button type="button" onClick={() => setSelected(null)}>View All</button>
                                        <button type="button" className="danger" onClick={() => handleDeleteFolder(item.id)}>Delete</button>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>

            <h3>Members ({displayedMembers.length})</h3>
            <div className="ft-member-list">
                {sortPeople(displayedMembers).map(member => (
                    <div
                        key={member.id}
                        className={selected?.id === member.id ? "ft-member active" : "ft-member"}
                        onClick={() => setSelected(member)}
                        title={`${getFullName(member)}${member.deathDate ? " (Deceased)" : ""}`}
                    >
                        {getFullName(member)}
                    </div>
                ))}
            </div>
        </div>
    );

    //==========================================================
    // PERSON CARD
    //==========================================================

    const renderPersonCard = (person: FamilyMember) => {
        const isDeceased = person.deathDate && person.deathDate !== "";
        return (
            <div
                className={`ft-card ${isDeceased ? "deceased" : ""}`}
                key={person.id}
                onClick={() => setSelected(person)}
                style={{
                    opacity: isDeceased ? 0.7 : 1,
                    borderTop: person.lineColor ? `4px solid ${person.lineColor}` : undefined,
                }}
            >
                <div className="ft-photo">
                    {person.image ? <img src={person.image} alt={getFullName(person)} /> : "👤"}
                </div>
                <div className="ft-info">
                    <strong>{getFullName(person)}</strong>
                    {person.birthDate && <span>{person.birthDate}</span>}
                    {person.occupation && <span style={{ fontSize: "0.75rem", color: "#666" }}>{person.occupation}</span>}
                </div>
            </div>
        );
    };

    //==========================================================
    // TREE VIEW
    //==========================================================

    const gridSize = GRID_DOT_SPACING * zoom;

    const renderTree = () => (
        <div
            className="ft-tree-container"
            style={{
                backgroundSize: `${gridSize}px ${gridSize}px, auto`,
                backgroundPosition: `${viewOffset.x}px ${viewOffset.y}px, 0 0`,
            }}
        >
            <div
                className="ft-tree"
                ref={treeRef}
                style={{ transform: `translate(${viewOffset.x}px, ${viewOffset.y}px) scale(${zoom})` }}
                onDragOver={event => event.preventDefault()}
                onDrop={handleDropOnTree}
            >
                <svg
                    className="ft-relations-svg"
                    viewBox={`0 0 ${treeDimensions.width} ${treeDimensions.height}`}
                    width={treeDimensions.width}
                    height={treeDimensions.height}
                    preserveAspectRatio="xMinYMin meet"
                >
                    <defs>
                        {/* Takes the colour of the line it ends. */}
                        <marker id="ft-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="context-stroke" />
                        </marker>
                    </defs>
                    {connections.map(connection => (
                        <path
                            key={connection.id}
                            d={connection.d}
                            className={`ft-connection ft-connection--${connection.type}`}
                            style={connection.color ? { stroke: connection.color } : undefined}
                            markerEnd={connection.arrow ? "url(#ft-arrow)" : undefined}
                        />
                    ))}
                </svg>
                {displayedMembers.map(person => {
                    const position = memberPositions[person.id] ?? { x: 0, y: 0 };

                    return (
                        <div
                            key={person.id}
                            className="ft-card-wrap"
                            style={{
                                position: "absolute",
                                left: `${position.x * GRID_STEP_X}px`,
                                top: `${position.y * GRID_STEP_Y}px`,
                                cursor: "grab",
                                zIndex: 2,
                            }}
                            ref={node => {
                                cardRefs.current[person.id] = node;
                            }}
                            draggable
                            onDragStart={event => {
                                event.dataTransfer.effectAllowed = "move";
                                event.dataTransfer.setData("text/plain", person.id);
                                setDraggedMemberId(person.id);
                            }}
                            onDragEnd={() => setDraggedMemberId(null)}
                            onClick={() => setSelected(person)}
                        >
                            {renderPersonCard(person)}
                        </div>
                    );
                })}
            </div>
        </div>
    );

    //==========================================================
    // EDITOR
    //==========================================================

    const renderEditor = () => {
        if (!selected) {
            return (
                <div className="ft-editor">
                    <h2>No Selection</h2>
                    <p>Select someone from the tree.</p>
                </div>
            );
        }

        return (
            <div className="ft-editor">
                <h2>Edit Person</h2>
                <label>
                    First Name
                    <input
                        value={selected.firstName}
                        onChange={e => updateSelected("firstName", e.target.value)}
                    />
                </label>
                <label>
                    Last Name
                    <input
                        value={selected.lastName}
                        onChange={e => updateSelected("lastName", e.target.value)}
                    />
                </label>
                <label>
                    Gender
                    <select
                        value={selected.gender}
                        onChange={e => updateSelected("gender", e.target.value as "male" | "female" | "other")}
                        style={{ padding: "0.6rem", border: "1px solid #ddd", borderRadius: "6px" }}
                    >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </label>
                <label>
                    Birth Date
                    <input
                        type="date"
                        value={selected.birthDate || ""}
                        onChange={e => updateSelected("birthDate", e.target.value)}
                    />
                </label>
                <label>
                    Death Date
                    <input
                        type="date"
                        value={selected.deathDate || ""}
                        onChange={e => updateSelected("deathDate", e.target.value)}
                    />
                </label>
                <label>
                    Occupation
                    <input
                        value={selected.occupation || ""}
                        onChange={e => updateSelected("occupation", e.target.value)}
                    />
                </label>
                <label>
                    Email
                    <input
                        type="email"
                        value={selected.email || ""}
                        onChange={e => updateSelected("email", e.target.value)}
                    />
                </label>
                <label>
                    Phone
                    <input
                        type="tel"
                        value={selected.phone || ""}
                        onChange={e => updateSelected("phone", e.target.value)}
                    />
                </label>
                <label>
                    Notes
                    <textarea
                        rows={4}
                        value={selected.notes || ""}
                        onChange={e => updateSelected("notes", e.target.value)}
                    />
                </label>
                {selected.parents.length > 0 && (
                    <div className="ft-line-color">
                        <p className="ft-connection-label">Line from parents</p>
                        <div className="ft-line-color-swatches">
                            {LINE_COLOR_PRESETS.map(color => (
                                <button
                                    key={color}
                                    type="button"
                                    className={selected.lineColor === color ? "ft-line-color-swatch active" : "ft-line-color-swatch"}
                                    style={{ background: color }}
                                    onClick={() => updateSelected("lineColor", color)}
                                    aria-label={`Use ${color}`}
                                    title={color}
                                />
                            ))}
                            <input
                                type="color"
                                className="ft-line-color-custom"
                                value={selected.lineColor ?? "#4faaff"}
                                onChange={e => updateSelected("lineColor", e.target.value)}
                                title="Pick any colour"
                            />
                        </div>
                        <div className="ft-line-color-footer">
                            <span>{selected.lineColor ? selected.lineColor : "Default (shared blue line)"}</span>
                            {selected.lineColor && (
                                <button
                                    type="button"
                                    className="ft-relation-action-button"
                                    onClick={() => updateSelected("lineColor", undefined)}
                                >
                                    Reset
                                </button>
                            )}
                        </div>
                    </div>
                )}
                <div className="ft-connection-panel">
                    <p className="ft-connection-label">Connect selected member</p>
                    <div className="ft-connection-controls">
                        <select
                            value={relationType}
                            onChange={e => setRelationType(e.target.value as "parent" | "child" | "spouse" | "sibling" | "cousin" | "ex-spouse")}
                        >
                            <option value="parent">Add Parent</option>
                            <option value="child">Add Child</option>
                            <option value="spouse">Add Spouse</option>
                            <option value="ex-spouse">Add Ex-Spouse</option>
                            <option value="sibling">Add Sibling</option>
                            <option value="cousin">Add Cousin</option>
                        </select>
                        <select
                            value={relationTarget}
                            onChange={e => setRelationTarget(e.target.value)}
                        >
                            <option value="">Choose member</option>
                            {tree.members
                                .filter(member => member.id !== selected.id)
                                .map(member => (
                                    <option key={member.id} value={member.id}>
                                        {getFullName(member)}
                                    </option>
                                ))}
                        </select>
                        <button type="button" className="ft-connect-button" onClick={handleConnect}>
                            Connect
                        </button>
                    </div>
                </div>
                <div className="ft-relation-list">
                    <h3>Connections</h3>
                    {selectedRelations.length === 0 ? (
                        <p className="ft-no-relations">No connections yet.</p>
                    ) : (
                        <ul>
                            {selectedRelations.map(item => {
                                const isEditing = relationEditor?.memberId === item.member.id && relationEditor?.relation === item.relation;

                                return (
                                    <li key={`${item.member.id}-${item.relation}`} className={item.className}>
                                        <div className="ft-relation-main">
                                            <span className="ft-relation-label">{item.relation}</span>
                                            <span>{getFullName(item.member)}</span>
                                        </div>
                                        {item.derived ? (
                                            <div className="ft-relation-actions" title="Comes from the parent and sibling links">
                                                <span className="ft-no-relations">via parents</span>
                                            </div>
                                        ) : (
                                            <div className="ft-relation-actions">
                                                <button
                                                    type="button"
                                                    className="ft-relation-action-button"
                                                    onClick={() => handleStartConnectionChange(item)}
                                                >
                                                    Change
                                                </button>
                                                <button
                                                    type="button"
                                                    className="ft-relation-action-button ft-relation-action-button--danger"
                                                    onClick={() => handleRemoveConnection(item)}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        )}
                                        {isEditing && selected && (
                                            <div className="ft-relation-edit">
                                                <select
                                                    value={relationReplacementTarget}
                                                    onChange={e => setRelationReplacementTarget(e.target.value)}
                                                >
                                                    <option value="">Choose replacement</option>
                                                    {tree.members
                                                        .filter(member => member.id !== selected.id && member.id !== item.member.id)
                                                        .map(member => (
                                                            <option key={member.id} value={member.id}>
                                                                {getFullName(member)}
                                                            </option>
                                                        ))}
                                                </select>
                                                <div className="ft-relation-edit-actions">
                                                    <button
                                                        type="button"
                                                        className="ft-relation-action-button"
                                                        onClick={() => handleSaveConnectionChange(item)}
                                                    >
                                                        Save
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="ft-relation-action-button"
                                                        onClick={() => { setRelationEditor(null); setRelationReplacementTarget(""); }}
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
                <button className="delete-button" onClick={() => handleDelete(selected.id)}>
                    Delete Person
                </button>
            </div>
        );
    };

    //==========================================================
    // RETURN
    //==========================================================

    return (
        <div className="family-tree-page">
            <header className="ft-topbar">
                <button
                    className="ft-topbar-back"
                    onClick={() => navigate("/")}
                >
                    ← OH<span>/</span>Hub
                </button>

                <span className="ft-topbar-title">Family Tree</span>
            </header>
            {renderToolbar()}
            <div className="ft-layout">
                {renderSidebar()}
                {renderTree()}
                {renderEditor()}
            </div>
        </div>
    );
};

export default FamilyTree;
