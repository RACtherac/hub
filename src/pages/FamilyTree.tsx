import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/styles/FamilyTree.css";

import type { FamilyMember, FamilyTreeData, GridPosition, RelationshipType } from "../types/FamilyTreeTypes";
import {
    GRID_STEP_X,
    GRID_STEP_Y,
    addPerson,
    addRelative,
    alignToNeighbours,
    clearRelationsBetween,
    connectParentChild,
    connectRelation,
    connectSpouses,
    createAutoLayoutPositions,
    createPerson,
    createSampleTree,
    deletePerson,
    exportJSON,
    fillMissingPositions,
    getFamilyBranches,
    getFullName,
    getStatistics,
    hasSavedTree,
    importJSON,
    loadTree,
    nearestFreeCell,
    saveTree,
    searchPeople,
    updatePerson,
} from "../utils/FamilyTreeUtils";
import { buildConnectionPaths, type CardBox, type ConnectionPath, type CousinLines, type LineStyle, type SiblingLines, type StepLines } from "../utils/familyTreeLines";
import Toolbar from "../components/FamilyTree/Toolbar";
import Sidebar from "../components/FamilyTree/Sidebar";
import PersonCard from "../components/FamilyTree/PersonCard";
import PersonEditor from "../components/FamilyTree/PersonEditor";
import ExportPictureDialog from "../components/FamilyTree/ExportPictureDialog";

const CARD_WIDTH = 180;
const CARD_HEIGHT = 150;
const MIN_ZOOM = 0.25;
const MAX_ZOOM = 2;
const ZOOM_STEP = 1.2;
// Spacing of the dotted background grid at 100% zoom.
const GRID_DOT_SPACING = 40;
// Space left around the tree by "Fit everyone on screen".
const FIT_PADDING = 48;

// How close (on screen) a dragged card has to come to another card's row or
// column before it lines up with it.
const ALIGN_THRESHOLD = 10;
// Arrow keys move the selected cards this far; with Shift, further.
const NUDGE = 4;
const NUDGE_FAR = 24;

// The line style and snapping are per-browser preferences, kept apart from the tree data.
const LINE_STYLE_KEY = "family-tree-line-style";
const SIBLING_LINES_KEY = "family-tree-sibling-lines";
const COUSIN_LINES_KEY = "family-tree-cousin-lines";
const STEP_LINES_KEY = "family-tree-step-lines";

function loadStepLines(): StepLines {
    try {
        return localStorage.getItem(STEP_LINES_KEY) === "hide" ? "hide" : "show";
    }
    catch {
        return "show";
    }
}
const SNAP_KEY = "family-tree-snap";

type Point = { x: number; y: number };

// What the pointer is doing on the canvas, like the DM Screen story board.
type Drag =
    | { kind: "pan"; startX: number; startY: number; offsetX: number; offsetY: number; moved: boolean }
    // Cards move with the pointer; origins are where they started, in grid units.
    // collapseTo: a click (no drag) on a card of a multi-selection picks just that card.
    | { kind: "cards"; startX: number; startY: number; primaryId: string; origins: Record<string, GridPosition>; moved: boolean; collapseTo: string | null }
    // Shift-drag on the background: a box that selects every card it touches.
    | { kind: "marquee"; start: Point; additive: string[] };

function loadSnapToGrid(): boolean {
    try {
        return localStorage.getItem(SNAP_KEY) === "on";
    }
    catch {
        return false;
    }
}

function loadLineStyle(): LineStyle {
    try {
        return localStorage.getItem(LINE_STYLE_KEY) === "classic" ? "classic" : "curved";
    }
    catch {
        return "curved";
    }
}

// "always" or "unlinked" from storage, for the sibling and cousin line settings.
function loadLineMode(key: string): SiblingLines {
    try {
        return localStorage.getItem(key) === "always" ? "always" : "unlinked";
    }
    catch {
        return "unlinked";
    }
}

const clampZoom = (zoom: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));

// The sample family is only for a first visit. Someone who has deleted
// everybody gets an empty tree back, not the Smiths again.
function loadInitialTree(): { tree: FamilyTreeData; positions: Record<string, GridPosition> } {
    if (!hasSavedTree()) {
        const sample = createSampleTree();
        return {
            tree: { members: sample.members, folders: [] },
            positions: createAutoLayoutPositions(sample.members),
        };
    }

    const loaded = loadTree();
    return {
        tree: { members: loaded.members, folders: loaded.folders ?? [] },
        positions: fillMissingPositions(loaded.members, loaded.positions ?? {}),
    };
}

const isTyping = (target: EventTarget | null) =>
    target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

const FamilyTree: React.FC = () => {
    const navigate = useNavigate();

    //==========================================================
    // STATE
    //==========================================================

    const [initial] = useState(loadInitialTree);
    const [tree, setTree] = useState<FamilyTreeData>(initial.tree);
    const [memberPositions, setMemberPositions] = useState<Record<string, GridPosition>>(initial.positions);
    // The selected person is looked up from the tree, so it's never out of date.
    const [selectedId, setSelectedId] = useState<string | null>(null);
    // More cards picked with Ctrl/Shift-click or a selection box; they move with the selected one.
    const [extraIds, setExtraIds] = useState<string[]>([]);
    const [search, setSearch] = useState("");
    // A family (from the sidebar) or group whose people are highlighted.
    const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
    const [zoom, setZoom] = useState(1);
    const [viewOffset, setViewOffset] = useState({ x: 24, y: 24 });
    const [snapToGrid, setSnapToGrid] = useState(loadSnapToGrid);
    // The cards being dragged right now, the alignment guides and the selection box.
    const [movingIds, setMovingIds] = useState<string[]>([]);
    const [guides, setGuides] = useState<{ x?: number; y?: number }>({});
    const [marquee, setMarquee] = useState<{ a: Point; b: Point } | null>(null);
    // The sidebar group under a dragged card.
    const [dragOverFolderId, setDragOverFolderId] = useState<string | null>(null);
    const [lineStyle, setLineStyle] = useState<LineStyle>(loadLineStyle);
    const [siblingLines, setSiblingLines] = useState<SiblingLines>(() => loadLineMode(SIBLING_LINES_KEY));
    const [cousinLines, setCousinLines] = useState<CousinLines>(() => loadLineMode(COUSIN_LINES_KEY));
    const [stepLines, setStepLines] = useState<StepLines>(loadStepLines);
    const [connections, setConnections] = useState<ConnectionPath[]>([]);
    // Bumped when a rendered card changes size, so the lines are re-routed.
    const [cardSizeVersion, setCardSizeVersion] = useState(0);
    const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(null);
    const [panning, setPanning] = useState(false);

    const viewportRef = useRef<HTMLDivElement | null>(null);
    const treeRef = useRef<HTMLDivElement | null>(null);
    const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const importRef = useRef<HTMLInputElement | null>(null);
    const dragRef = useRef<Drag | null>(null);

    const folders = useMemo(() => tree.folders ?? [], [tree.folders]);
    const selected = tree.members.find(member => member.id === selectedId) ?? null;
    const pickedIds = useMemo(() => (selectedId ? [selectedId, ...extraIds] : extraIds), [selectedId, extraIds]);
    const pickedSet = useMemo(() => new Set(pickedIds), [pickedIds]);
    const [pictureOpen, setPictureOpen] = useState(false);
    const stats = useMemo(() => getStatistics(tree.members), [tree.members]);
    const branches = useMemo(() => getFamilyBranches(tree.members), [tree.members]);
    const displayedMembers = useMemo(() => searchPeople(tree.members, search), [tree.members, search]);

    const highlightedIds = useMemo(() => {
        if (!activeGroupId) return null;
        const group = branches.find(b => b.id === activeGroupId) ?? folders.find(f => f.id === activeGroupId);
        return group ? new Set(group.memberIds) : null;
    }, [activeGroupId, branches, folders]);

    const treeDimensions = useMemo(() => {
        const maxX = Math.max(1, ...Object.values(memberPositions).map(position => position.x));
        const maxY = Math.max(1, ...Object.values(memberPositions).map(position => position.y));
        return {
            width: Math.max(1200, (maxX + 2) * GRID_STEP_X),
            height: Math.max(800, (maxY + 2) * GRID_STEP_Y),
        };
    }, [memberPositions]);

    //==========================================================
    // SAVE
    //==========================================================

    useEffect(() => {
        saveTree({ ...tree, positions: memberPositions });
    }, [tree, memberPositions]);

    useEffect(() => {
        try {
            localStorage.setItem(LINE_STYLE_KEY, lineStyle);
        }
        catch {
            // Storage can be unavailable (private mode); the choice just isn't remembered.
        }
    }, [lineStyle]);

    useEffect(() => {
        try {
            localStorage.setItem(SIBLING_LINES_KEY, siblingLines);
            localStorage.setItem(COUSIN_LINES_KEY, cousinLines);
            localStorage.setItem(STEP_LINES_KEY, stepLines);
        }
        catch {
            // Storage can be unavailable (private mode); the choice just isn't remembered.
        }
    }, [siblingLines, cousinLines, stepLines]);

    useEffect(() => {
        try {
            localStorage.setItem(SNAP_KEY, snapToGrid ? "on" : "off");
        }
        catch {
            // Not remembered, like the line style.
        }
    }, [snapToGrid]);

    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(null), 3500);
        return () => window.clearTimeout(timer);
    }, [toast]);

    //==========================================================
    // LINES
    //==========================================================

    useLayoutEffect(() => {
        // Lines are routed from each card's real size, which depends on what
        // is filled in, so measure the rendered cards. Only visible people
        // get a box (search hides some).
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
        setConnections(buildConnectionPaths(tree.members, boxes, lineStyle, siblingLines, cousinLines, stepLines));
    }, [tree, memberPositions, displayedMembers, lineStyle, siblingLines, cousinLines, stepLines, cardSizeVersion]);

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
    // VIEW: zoom, pan, fit, center
    //==========================================================

    // Zooms keeping the point (x, y) of the viewport still; the middle by default.
    const zoomTo = (nextZoom: number, x?: number, y?: number) => {
        const viewport = viewportRef.current;
        const clamped = clampZoom(nextZoom);
        const px = x ?? (viewport ? viewport.clientWidth / 2 : 0);
        const py = y ?? (viewport ? viewport.clientHeight / 2 : 0);
        setViewOffset(offset => ({
            x: px - (px - offset.x) * (clamped / zoom),
            y: py - (py - offset.y) * (clamped / zoom),
        }));
        setZoom(clamped);
    };

    const fitToView = (members: FamilyMember[] = displayedMembers) => {
        const viewport = viewportRef.current;
        const cells = members.map(m => memberPositions[m.id]).filter((p): p is GridPosition => !!p);
        if (!viewport || cells.length === 0) return;

        const left = Math.min(...cells.map(p => p.x)) * GRID_STEP_X;
        const top = Math.min(...cells.map(p => p.y)) * GRID_STEP_Y;
        const right = Math.max(...cells.map(p => p.x)) * GRID_STEP_X + CARD_WIDTH;
        const bottom = Math.max(...cells.map(p => p.y)) * GRID_STEP_Y + CARD_HEIGHT;

        const nextZoom = clampZoom(Math.min(
            (viewport.clientWidth - FIT_PADDING * 2) / (right - left),
            (viewport.clientHeight - FIT_PADDING * 2) / (bottom - top),
            1.25,
        ));

        setZoom(nextZoom);
        setViewOffset({
            x: viewport.clientWidth / 2 - ((left + right) / 2) * nextZoom,
            y: viewport.clientHeight / 2 - ((top + bottom) / 2) * nextZoom,
        });
    };

    const centerOn = (id: string | null) => {
        const viewport = viewportRef.current;
        const position = id ? memberPositions[id] : undefined;
        if (!viewport || !position) return;

        setViewOffset({
            x: viewport.clientWidth / 2 - (position.x * GRID_STEP_X + CARD_WIDTH / 2) * zoom,
            y: viewport.clientHeight / 2 - (position.y * GRID_STEP_Y + CARD_HEIGHT / 2) * zoom,
        });
    };

    // Ctrl/⌘ + wheel zooms at the cursor; a plain wheel or trackpad pans.
    // Added by hand because React's wheel listener is passive and can't stop the page scrolling.
    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;

        const handleWheel = (event: WheelEvent) => {
            event.preventDefault();
            if (event.ctrlKey || event.metaKey) {
                const rect = viewport.getBoundingClientRect();
                const factor = Math.exp(-event.deltaY * 0.0015);
                const px = event.clientX - rect.left;
                const py = event.clientY - rect.top;
                setZoom(current => {
                    const next = clampZoom(current * factor);
                    setViewOffset(offset => ({
                        x: px - (px - offset.x) * (next / current),
                        y: py - (py - offset.y) * (next / current),
                    }));
                    return next;
                });
            }
            else {
                setViewOffset(offset => ({ x: offset.x - event.deltaX, y: offset.y - event.deltaY }));
            }
        };

        viewport.addEventListener("wheel", handleWheel, { passive: false });
        return () => viewport.removeEventListener("wheel", handleWheel);
    }, []);

    //==========================================================
    // DRAGGING: pan, move cards, box-select (like the story board)
    //==========================================================

    const selectOnly = (id: string | null) => {
        setSelectedId(id);
        setExtraIds([]);
    };

    // A point on screen, in tree px at 100% zoom.
    const toWorld = (clientX: number, clientY: number): Point => {
        const rect = viewportRef.current?.getBoundingClientRect();
        return {
            x: (clientX - (rect?.left ?? 0) - viewOffset.x) / zoom,
            y: (clientY - (rect?.top ?? 0) - viewOffset.y) / zoom,
        };
    };

    const cardHeight = (id: string) =>
        (cardRefs.current[id]?.firstElementChild as HTMLElement | null | undefined)?.offsetHeight || CARD_HEIGHT;

    // Positions are kept in grid units; freely placed cards just aren't whole numbers.
    const toGrid = (point: Point): GridPosition => ({
        x: Math.round((point.x / GRID_STEP_X) * 1000) / 1000,
        y: Math.round((point.y / GRID_STEP_Y) * 1000) / 1000,
    });

    const folderUnder = (clientX: number, clientY: number) =>
        (document.elementFromPoint(clientX, clientY)?.closest("[data-folder-id]") as HTMLElement | null)?.dataset.folderId ?? null;

    // The canvas captures the pointer for every drag, so moves keep arriving
    // when the pointer leaves a card or the canvas (to drop on a group).
    const beginDrag = (event: React.PointerEvent, drag: Drag) => {
        dragRef.current = drag;
        viewportRef.current?.setPointerCapture(event.pointerId);
    };

    const handleBackgroundPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if (event.button !== 0 || (event.target as HTMLElement).closest(".ft-card-wrap, .ft-overlay")) return;
        if (event.shiftKey) {
            const point = toWorld(event.clientX, event.clientY);
            setMarquee({ a: point, b: point });
            beginDrag(event, { kind: "marquee", start: point, additive: pickedIds });
        }
        else {
            beginDrag(event, { kind: "pan", startX: event.clientX, startY: event.clientY, offsetX: viewOffset.x, offsetY: viewOffset.y, moved: false });
        }
    };

    const handleCardPointerDown = (event: React.PointerEvent<HTMLDivElement>, id: string) => {
        if (event.button !== 0) return;
        event.stopPropagation();

        let moving: string[];
        let collapseTo: string | null = null;
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
            if (pickedSet.has(id)) {
                // Ctrl/Shift-click on a picked card takes it out of the selection.
                const rest = pickedIds.filter(other => other !== id);
                setSelectedId(rest[0] ?? null);
                setExtraIds(rest.slice(1));
                return;
            }
            setSelectedId(id);
            setExtraIds(pickedIds);
            moving = [...pickedIds, id];
        }
        else if (pickedSet.has(id) && pickedIds.length > 1) {
            // Grabbing one card of a selection drags them all; it becomes the one shown in the editor.
            setSelectedId(id);
            setExtraIds(pickedIds.filter(other => other !== id));
            moving = pickedIds;
            collapseTo = id;
        }
        else {
            selectOnly(id);
            moving = [id];
        }

        const origins: Record<string, GridPosition> = {};
        moving.forEach(movingId => {
            origins[movingId] = memberPositions[movingId] ?? { x: 0, y: 0 };
        });
        beginDrag(event, { kind: "cards", startX: event.clientX, startY: event.clientY, primaryId: id, origins, moved: false, collapseTo });
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!drag) return;

        if (drag.kind === "pan") {
            const dx = event.clientX - drag.startX;
            const dy = event.clientY - drag.startY;
            if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 3) {
                drag.moved = true;
                setPanning(true);
            }
            setViewOffset({ x: drag.offsetX + dx, y: drag.offsetY + dy });
            return;
        }

        if (drag.kind === "marquee") {
            setMarquee({ a: drag.start, b: toWorld(event.clientX, event.clientY) });
            return;
        }

        let dx = (event.clientX - drag.startX) / zoom;
        let dy = (event.clientY - drag.startY) / zoom;
        if (!drag.moved) {
            if (Math.abs(event.clientX - drag.startX) + Math.abs(event.clientY - drag.startY) <= 3) return;
            drag.moved = true;
            setMovingIds(Object.keys(drag.origins));
        }

        // The grabbed card decides the snapping; the others keep their distance to it.
        const origin = drag.origins[drag.primaryId];
        const from = { x: origin.x * GRID_STEP_X, y: origin.y * GRID_STEP_Y };
        if (snapToGrid) {
            dx = Math.round((from.x + dx) / GRID_STEP_X) * GRID_STEP_X - from.x;
            dy = Math.round((from.y + dy) / GRID_STEP_Y) * GRID_STEP_Y - from.y;
            setGuides({});
        }
        else if (!event.altKey) {
            const others = displayedMembers
                .filter(member => !(member.id in drag.origins) && memberPositions[member.id])
                .map(member => ({ x: memberPositions[member.id].x * GRID_STEP_X, y: memberPositions[member.id].y * GRID_STEP_Y }));
            const aligned = alignToNeighbours({ x: from.x + dx, y: from.y + dy }, others, ALIGN_THRESHOLD / zoom);
            dx = aligned.x - from.x;
            dy = aligned.y - from.y;
            setGuides({ x: aligned.guideX, y: aligned.guideY });
        }
        else {
            setGuides({});
        }

        setMemberPositions(prev => {
            const next = { ...prev };
            Object.entries(drag.origins).forEach(([id, cell]) => {
                next[id] = toGrid({ x: cell.x * GRID_STEP_X + dx, y: cell.y * GRID_STEP_Y + dy });
            });
            return next;
        });
        setDragOverFolderId(folderUnder(event.clientX, event.clientY));
    };

    const addToFolder = (folderId: string, ids: string[]) => {
        const folder = folders.find(f => f.id === folderId);
        if (!folder) return;
        const added = ids.filter(id => !folder.memberIds.includes(id));
        if (added.length === 0) {
            setToast({ text: `${ids.length === 1 ? "Already" : "They're all already"} in “${folder.name}”.` });
            return;
        }
        setTree(current => ({
            ...current,
            folders: (current.folders ?? []).map(f => (f.id === folderId ? { ...f, memberIds: [...f.memberIds, ...added] } : f)),
        }));
        const first = tree.members.find(m => m.id === added[0]);
        setToast({
            text: added.length === 1
                ? `${first ? getFullName(first) || "Unnamed" : "Added"} added to “${folder.name}”.`
                : `${added.length} people added to “${folder.name}”.`,
        });
    };

    const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        dragRef.current = null;
        if (viewportRef.current?.hasPointerCapture(event.pointerId)) viewportRef.current.releasePointerCapture(event.pointerId);
        setPanning(false);
        setGuides({});
        setMovingIds([]);
        setDragOverFolderId(null);
        if (!drag) return;

        if (drag.kind === "pan") {
            // A click on the empty background (no drag) clears the selection.
            if (!drag.moved) selectOnly(null);
            return;
        }

        if (drag.kind === "marquee") {
            setMarquee(null);
            const end = toWorld(event.clientX, event.clientY);
            const left = Math.min(drag.start.x, end.x);
            const right = Math.max(drag.start.x, end.x);
            const top = Math.min(drag.start.y, end.y);
            const bottom = Math.max(drag.start.y, end.y);
            const hits = displayedMembers
                .filter(member => {
                    const cell = memberPositions[member.id];
                    if (!cell) return false;
                    const x = cell.x * GRID_STEP_X;
                    const y = cell.y * GRID_STEP_Y;
                    return x < right && x + CARD_WIDTH > left && y < bottom && y + cardHeight(member.id) > top;
                })
                .map(member => member.id);
            const all = [...drag.additive, ...hits.filter(id => !drag.additive.includes(id))];
            const primary = selectedId && all.includes(selectedId) ? selectedId : all[0] ?? null;
            setSelectedId(primary);
            setExtraIds(all.filter(id => id !== primary));
            return;
        }

        if (!drag.moved) {
            if (drag.collapseTo) selectOnly(drag.collapseTo);
            return;
        }

        const folderId = folderUnder(event.clientX, event.clientY);
        if (folderId) {
            // Dropped on a sidebar group: they join it, and the cards go back where they were.
            setMemberPositions(prev => ({ ...prev, ...drag.origins }));
            addToFolder(folderId, Object.keys(drag.origins));
            return;
        }

        if (snapToGrid) {
            // Snapped cards never share a cell.
            setMemberPositions(prev => {
                const next = { ...prev };
                Object.keys(drag.origins).forEach(id => {
                    next[id] = nearestFreeCell(next, { x: Math.round(next[id].x), y: Math.round(next[id].y) }, id);
                });
                return next;
            });
        }
    };

    const nudgePicked = (dx: number, dy: number) => {
        setMemberPositions(prev => {
            const next = { ...prev };
            pickedIds.forEach(id => {
                const cell = prev[id];
                if (cell) next[id] = toGrid({ x: cell.x * GRID_STEP_X + dx, y: cell.y * GRID_STEP_Y + dy });
            });
            return next;
        });
    };

    //==========================================================
    // PEOPLE
    //==========================================================

    // Adds people and gives only them a spot; everyone else stays where they are.
    const commitTree = (next: FamilyTreeData) => {
        setTree(next);
        setMemberPositions(prev => fillMissingPositions(next.members, prev));
    };

    // The grid cell in the middle of what's on screen right now.
    const viewCenterCell = (): GridPosition => {
        const viewport = viewportRef.current;
        const width = viewport?.clientWidth ?? 800;
        const height = viewport?.clientHeight ?? 600;
        return {
            x: Math.max(0, Math.round(((width / 2 - viewOffset.x) / zoom - CARD_WIDTH / 2) / GRID_STEP_X)),
            y: Math.max(0, Math.round(((height / 2 - viewOffset.y) / zoom - CARD_HEIGHT / 2) / GRID_STEP_Y)),
        };
    };

    // Puts a new card on the nearest free cell to `wanted` instead of after everyone else.
    const commitTreeWithNewCard = (next: FamilyTreeData, id: string, wanted: GridPosition) => {
        setTree(next);
        setMemberPositions(current => {
            // No room above the top row: move everyone down one row to make some.
            const shift = wanted.y < 0;
            const prev = shift
                ? Object.fromEntries(Object.entries(current).map(([key, p]) => [key, { x: p.x, y: p.y + 1 }]))
                : current;
            const spot = shift ? { x: wanted.x, y: 0 } : wanted;
            const placed = { ...prev, [id]: nearestFreeCell(prev, spot, id) };
            return fillMissingPositions(next.members, placed);
        });
    };

    const handleAddPerson = () => {
        const person = createPerson();
        person.firstName = "New";
        person.lastName = "Person";
        commitTreeWithNewCard(addPerson(tree, person), person.id, viewCenterCell());
        selectOnly(person.id);
        setSearch("");
    };

    const handleAddRelative = (
        type: RelationshipType,
        options?: { linkParentsAsSpouses?: boolean; alsoAddAsParent?: boolean }
    ) => {
        if (!selected) return;
        const added = addRelative(tree, selected.id, type);
        const person = added.person;
        let next = added.tree;
        if (type === "parent" && options?.linkParentsAsSpouses && selected.parents.length === 1) {
            next = connectSpouses(next, person.id, selected.parents[0]);
        }
        if (type === "spouse" && options?.alsoAddAsParent) {
            selected.children.forEach(childId => {
                next = connectParentChild(next, person.id, childId);
            });
        }
        if (type === "child" && options?.alsoAddAsParent && selected.spouses.length === 1) {
            next = connectParentChild(next, selected.spouses[0], person.id);
        }
        const from = memberPositions[selected.id];
        if (from) {
            // Parents go above, children below, everyone else beside.
            const dy = type === "parent" ? -1 : type === "child" ? 1 : 0;
            const dx = dy === 0 ? 1 : 0;
            commitTreeWithNewCard(next, person.id, {
                x: Math.max(0, Math.round(from.x) + dx),
                y: Math.round(from.y) + dy,
            });
        } else {
            commitTree(next);
        }
        selectOnly(person.id);
        setSearch("");
        setToast({ text: `New ${type === "ex-spouse" ? "ex-spouse" : type} added. Fill in their name on the right.` });
    };

    const handleDelete = () => {
        if (!selected) return;
        const name = getFullName(selected) || "this person";
        const next = deletePerson(tree, selected.id);
        setTree(next);
        setMemberPositions(prev => fillMissingPositions(next.members, prev));
        selectOnly(null);
        setToast({ text: `${name} deleted.` });
    };

    const updateSelected = <K extends keyof FamilyMember>(field: K, value: FamilyMember[K]) => {
        if (!selected) return;
        setTree(current => updatePerson(current, { ...selected, [field]: value }));
    };

    // Tries saving with the new photo first: if the browser's storage is full the
    // photo is refused with a message, instead of the whole tree silently not saving.
    const handlePhoto = (image: string | undefined) => {
        if (!selected) return;
        if (!image && selected.image && !window.confirm(`Remove ${getFullName(selected) || "this person"}'s photo? It can't be undone, so keep a copy if you want it.`)) return;
        const next = updatePerson(tree, { ...selected, image });
        if (image && !saveTree({ ...next, positions: memberPositions })) {
            setToast({ text: "There's no room left in this browser's storage for that photo. Try a smaller one, or remove other photos.", error: true });
            return;
        }
        setTree(next);
        setToast({ text: image ? "Photo added." : "Photo removed." });
    };

    const handleConnect = (
        targetId: string,
        type: RelationshipType,
        options?: { linkParentsAsSpouses?: boolean; alsoAddAsParent?: boolean }
    ) => {
        if (!selected) return "Pick someone first.";
        const result = connectRelation(tree, selected.id, targetId, type);
        if (result.error) return result.error;
        let next = result.tree;
        if (options?.linkParentsAsSpouses && (type === "parent" || type === "child")) {
            const childId = type === "parent" ? selected.id : targetId;
            const child = next.members.find(member => member.id === childId);
            if (child?.parents.length === 2) {
                next = connectSpouses(next, child.parents[0], child.parents[1]);
            }
        }
        if (type === "spouse" && options?.alsoAddAsParent) {
            selected.children.forEach(childId => {
                next = connectParentChild(next, targetId, childId);
            });
        }
        setTree(next);
        return null;
    };

    const handleDisconnect = (targetId: string) => {
        if (!selected) return;
        const other = tree.members.find(m => m.id === targetId);
        if (!window.confirm(`Remove the link between ${getFullName(selected) || "this person"} and ${(other && getFullName(other)) || "this person"}? Both people stay in the tree.`)) return;
        setTree(clearRelationsBetween(tree, selected.id, targetId));
    };

    const selectAndCenter = (id: string) => {
        selectOnly(id);
        centerOn(id);
    };

    //==========================================================
    // GROUPS
    //==========================================================

    const handleSaveFolder = (draft: { id: string | null; name: string; memberIds: string[] }) => {
        const name = draft.name.trim();
        if (!name) return "Give the group a name.";

        const folder = { id: draft.id ?? crypto.randomUUID(), name, memberIds: [...new Set(draft.memberIds)] };
        setTree(current => ({
            ...current,
            folders: (current.folders ?? []).some(f => f.id === folder.id)
                ? (current.folders ?? []).map(f => (f.id === folder.id ? folder : f))
                : [...(current.folders ?? []), folder],
        }));
        setActiveGroupId(folder.id);
        return null;
    };

    const handleDeleteFolder = (folderId: string) => {
        setTree(current => ({ ...current, folders: (current.folders ?? []).filter(f => f.id !== folderId) }));
        if (activeGroupId === folderId) setActiveGroupId(null);
    };

    //==========================================================
    // FILE
    //==========================================================

    const handleExport = () => {
        const blob = new Blob([exportJSON({ ...tree, positions: memberPositions })], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `family-tree-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
        const input = event.target;
        const file = input.files?.[0];
        // Cleared so picking the same file again still triggers a change.
        input.value = "";
        if (!file) return;

        file.text().then(text => {
            let imported: FamilyTreeData;
            try {
                imported = importJSON(text);
            }
            catch {
                setToast({ text: "That file isn't a family tree export.", error: true });
                return;
            }

            if (tree.members.length > 0
                && !window.confirm(`Replace your ${tree.members.length} people with the ${imported.members.length} in “${file.name}”? Export first if you want to keep them.`)) {
                return;
            }

            const positions = fillMissingPositions(imported.members, imported.positions ?? {});
            setTree({ members: imported.members, folders: imported.folders ?? [] });
            setMemberPositions(positions);
            selectOnly(null);
            setActiveGroupId(null);
            setSearch("");
            setToast({ text: `Imported ${imported.members.length} people.` });
            // Fit once the new cards are on screen.
            window.requestAnimationFrame(() => fitToView(imported.members));
        });
    };

    const handleAutoArrange = () => {
        if (!window.confirm("Auto-arrange moves every card to a fresh layout, including ones you placed by hand. Continue?")) return;
        setMemberPositions(createAutoLayoutPositions(tree.members));
        window.requestAnimationFrame(() => fitToView(tree.members));
    };

    //==========================================================
    // KEYBOARD
    //==========================================================

    useEffect(() => {
        const handleKey = (event: KeyboardEvent) => {
            if (isTyping(event.target) || event.ctrlKey || event.metaKey || event.altKey) return;
            const step = event.shiftKey ? NUDGE_FAR : NUDGE;
            if (event.key === "Escape") selectOnly(null);
            else if (event.key === "ArrowLeft" && pickedIds.length > 0) nudgePicked(-step, 0);
            else if (event.key === "ArrowRight" && pickedIds.length > 0) nudgePicked(step, 0);
            else if (event.key === "ArrowUp" && pickedIds.length > 0) nudgePicked(0, -step);
            else if (event.key === "ArrowDown" && pickedIds.length > 0) nudgePicked(0, step);
            else if (event.key === "f" || event.key === "F") fitToView();
            else if ((event.key === "c" || event.key === "C") && selectedId) centerOn(selectedId);
            else if (event.key === "+" || event.key === "=") zoomTo(zoom * ZOOM_STEP);
            else if (event.key === "-") zoomTo(zoom / ZOOM_STEP);
            else return;
            event.preventDefault();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    });

    //==========================================================
    // RENDER
    //==========================================================

    const gridSize = GRID_DOT_SPACING * zoom;

    // Line ids are built from the ids of the people they join (familyTreeLines),
    // so a line stays bright when everyone it touches is highlighted.
    const isLineDimmed = (lineId: string) =>
        !!highlightedIds && tree.members.some(member => lineId.includes(member.id) && !highlightedIds.has(member.id));

    return (
        <div className="family-tree-page">
            <header className="ft-topbar">
                <button className="ft-topbar-back" onClick={() => navigate("/")}>
                    ← OH<span>/</span>Hub
                </button>
                <span className="ft-topbar-title">Family Tree</span>
            </header>

            <Toolbar
                stats={stats}
                zoom={zoom}
                lineStyle={lineStyle}
                canCenter={!!selected}
                snapToGrid={snapToGrid}
                onSnapToGrid={setSnapToGrid}
                onAddPerson={handleAddPerson}
                onExport={handleExport}
                onExportPicture={() => setPictureOpen(true)}
                onImport={() => importRef.current?.click()}
                onAutoArrange={handleAutoArrange}
                onZoomIn={() => zoomTo(zoom * ZOOM_STEP)}
                onZoomOut={() => zoomTo(zoom / ZOOM_STEP)}
                onZoomReset={() => zoomTo(1)}
                onFit={() => fitToView()}
                onCenter={() => centerOn(selectedId)}
                onLineStyle={setLineStyle}
                siblingLines={siblingLines}
                onSiblingLines={setSiblingLines}
                cousinLines={cousinLines}
                onCousinLines={setCousinLines}
                stepLines={stepLines}
                onStepLines={setStepLines}
            />
            <input ref={importRef} hidden type="file" accept=".json,application/json" onChange={handleImportFile} />
            {pictureOpen && (
                <ExportPictureDialog
                    tree={tree}
                    positions={memberPositions}
                    lineStyle={lineStyle}
                    siblingLines={siblingLines}
                    cousinLines={cousinLines}
                    stepLines={stepLines}
                    pickedIds={pickedIds}
                    onClose={() => setPictureOpen(false)}
                    onError={text => setToast({ text, error: true })}
                />
            )}

            <div className="ft-layout">
                <Sidebar
                    members={tree.members}
                    displayedMembers={displayedMembers}
                    search={search}
                    onSearch={setSearch}
                    branches={branches}
                    folders={folders}
                    activeGroupId={highlightedIds ? activeGroupId : null}
                    onActiveGroup={setActiveGroupId}
                    selectedId={selectedId}
                    onSelect={selectAndCenter}
                    onSaveFolder={handleSaveFolder}
                    onDeleteFolder={handleDeleteFolder}
                    dragOverFolderId={dragOverFolderId}
                />

                <div
                    className={panning ? "ft-tree-container panning" : "ft-tree-container"}
                    ref={viewportRef}
                    style={{
                        backgroundSize: `${gridSize}px ${gridSize}px, auto`,
                        backgroundPosition: `${viewOffset.x}px ${viewOffset.y}px, 0 0`,
                    }}
                    onPointerDown={handleBackgroundPointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                >
                    <div
                        className="ft-tree"
                        ref={treeRef}
                        style={{
                            width: treeDimensions.width,
                            height: treeDimensions.height,
                            transform: `translate(${viewOffset.x}px, ${viewOffset.y}px) scale(${zoom})`,
                        }}
                    >
                        <svg
                            className="ft-relations-svg"
                            viewBox={`0 0 ${treeDimensions.width} ${treeDimensions.height}`}
                            width={treeDimensions.width}
                            height={treeDimensions.height}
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
                                    className={`ft-connection ft-connection--${connection.type}${isLineDimmed(connection.id) ? " dimmed" : ""}`}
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
                                    className={movingIds.includes(person.id) ? "ft-card-wrap dragging" : "ft-card-wrap"}
                                    style={{ left: position.x * GRID_STEP_X, top: position.y * GRID_STEP_Y }}
                                    ref={node => {
                                        cardRefs.current[person.id] = node;
                                    }}
                                    onPointerDown={event => handleCardPointerDown(event, person.id)}
                                >
                                    <PersonCard
                                        person={person}
                                        selected={pickedSet.has(person.id)}
                                        dimmed={!!highlightedIds && !highlightedIds.has(person.id)}
                                    />
                                </div>
                            );
                        })}

                        {guides.y !== undefined && <div className="ft-guide ft-guide--row" style={{ top: guides.y }} />}
                        {guides.x !== undefined && <div className="ft-guide ft-guide--column" style={{ left: guides.x }} />}
                        {marquee && (
                            <div
                                className="ft-marquee"
                                style={{
                                    left: Math.min(marquee.a.x, marquee.b.x),
                                    top: Math.min(marquee.a.y, marquee.b.y),
                                    width: Math.abs(marquee.b.x - marquee.a.x),
                                    height: Math.abs(marquee.b.y - marquee.a.y),
                                }}
                            />
                        )}
                    </div>

                    {pickedIds.length > 1 && (
                        <div className="ft-overlay ft-selection-bar">
                            <span>{pickedIds.length} selected. Drag any of them to move them together, or use the arrow keys.</span>
                            <button type="button" className="ft-small-button" onClick={() => selectOnly(null)}>Clear</button>
                        </div>
                    )}

                    {tree.members.length === 0 && (
                        <div className="ft-overlay ft-canvas-empty">
                            <h2>Your tree is empty</h2>
                            <p>Start with yourself, then add parents, children and partners from the panel on the right.</p>
                            <button type="button" className="ft-primary-button" onClick={handleAddPerson}>＋ Add the first person</button>
                        </div>
                    )}
                    {tree.members.length > 0 && displayedMembers.length === 0 && (
                        <div className="ft-overlay ft-canvas-empty">
                            <p>Nobody matches “{search.trim()}”.</p>
                            <button type="button" className="ft-small-button" onClick={() => setSearch("")}>Clear search</button>
                        </div>
                    )}

                    {toast && (
                        <div className={toast.error ? "ft-toast error" : "ft-toast"} role="status">{toast.text}</div>
                    )}
                </div>

                <PersonEditor
                    person={selected}
                    members={tree.members}
                    onChange={updateSelected}
                    onPhoto={handlePhoto}
                    onConnect={handleConnect}
                    onDisconnect={handleDisconnect}
                    onAddRelative={handleAddRelative}
                    onSelect={selectAndCenter}
                    onCenter={() => centerOn(selectedId)}
                    onDelete={handleDelete}
                    onClose={() => selectOnly(null)}
                />
            </div>
        </div>
    );
};

export default FamilyTree;
