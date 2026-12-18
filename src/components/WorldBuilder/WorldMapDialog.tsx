import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import ConfirmButton from "../DmScreen/ConfirmButton";
import type { World } from "../../utils/dmWorld";
import type { Faction } from "../../utils/dmFactions";
import {
    addRegionPoint,
    borderCentre,
    clearRegion,
    DEFAULT_MAP_STYLE,
    MAP_MAX_SIDE,
    fitMapSize,
    moveRegionPoint,
    placeFaction,
    removeFaction,
    removeRegionPoint,
    setMapImage,
    setRegionBorder,
    simplifyStroke,
    undoRegionPoint,
    type HeldStyle,
    type MapPoint,
    type WorldMap,
} from "../../utils/dmWorldMap";

// =====================================
// World Builder: the map window
// =====================================
//
// Opened from the world's Overview. Import a picture of the world, then:
// - Borders: pick a region and draw its outline freehand (or click corner by
//   corner); the outline turns into dots that can be dragged, and a dot is
//   removed with a double-click.
// - Factions: a faction that holds regions shows on them (its colour, crest or
//   both, set in Settings), so it has no marker of its own. Factions without
//   land get a marker that is placed and dragged.
// - Settings: how held regions look, and whether region names show.

type Mode = "regions" | "factions" | "settings";

const MODES: { id: Mode; label: string }[] = [
    { id: "regions", label: "Borders" },
    { id: "factions", label: "Factions" },
    { id: "settings", label: "Settings" },
];

const HELD_STYLES: { id: HeldStyle; label: string }[] = [
    { id: "colour", label: "The faction's colour" },
    { id: "crest", label: "The faction's crest" },
    { id: "both", label: "Colour and crest" },
];

// A neutral colour for regions no faction holds.
const UNHELD = "#c9b27a";

// Shrinks the picked picture so it fits in the browser's storage, as a JPEG data URL.
function readImage(file: File): Promise<{ image: string; width: number; height: number }> {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const { width, height } = fitMapSize(img.naturalWidth, img.naturalHeight);
            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            URL.revokeObjectURL(url);
            if (!ctx) return reject(new Error("no canvas"));
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, width, height);
            ctx.drawImage(img, 0, 0, width, height);
            resolve({ image: canvas.toDataURL("image/jpeg", 0.85), width, height });
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error("not a picture"));
        };
        img.src = url;
    });
}

// A faction's crest on the map: its picture, or a dot in its colour when it has none.
function Crest({ faction, x, y, r, stroke }: { faction: Faction; x: number; y: number; r: number; stroke: number }) {
    return (
        <g pointerEvents="none">
            <circle cx={x} cy={y} r={r} fill={faction.color || "#888"} stroke="#fff" strokeWidth={stroke} />
            {faction.symbolImage && <image href={faction.symbolImage} x={x - r * 0.75} y={y - r * 0.75} width={r * 1.5} height={r * 1.5} preserveAspectRatio="xMidYMid meet" />}
        </g>
    );
}

interface WorldMapDialogProps {
    world: World;
    onChangeWorld: (change: (world: World) => World) => void;
    // The page's save error, if the last save failed (e.g. the picture is too big for storage).
    saveError: string;
    onClose: () => void;
}

export default function WorldMapDialog({ world, onChangeWorld, saveError, onClose }: WorldMapDialogProps) {
    const dialog = useRef<HTMLDialogElement>(null);
    const svg = useRef<SVGSVGElement>(null);
    const fileInput = useRef<HTMLInputElement>(null);
    const [mode, setMode] = useState<Mode>("regions");
    // A landless faction waiting to be placed with the next click on the map.
    const [placing, setPlacing] = useState<string | null>(null);
    const [regionId, setRegionId] = useState(world.regions[0]?.id ?? "");
    const [importError, setImportError] = useState("");
    // What is being dragged, and where it is now (saved when the drag ends).
    const [drag, setDrag] = useState<{ kind: "faction"; id: string; at: MapPoint } | { kind: "corner"; index: number; at: MapPoint } | null>(null);
    // A freehand outline being drawn, point by point. Kept in a ref so a burst of
    // pointer events between renders doesn't lose points; the state is for drawing it.
    const strokeRef = useRef<MapPoint[] | null>(null);
    const [stroke, setStroke] = useState<MapPoint[] | null>(null);

    useEffect(() => {
        dialog.current?.showModal();
    }, []);

    const map = world.map;
    const style = map?.style ?? DEFAULT_MAP_STYLE;
    const changeMap = (change: (map: WorldMap) => WorldMap) => onChangeWorld((w) => (w.map ? { ...w, map: change(w.map) } : w));
    const region = world.regions.find((r) => r.id === regionId);
    const factionById = new Map(world.factions.map((f) => [f.id, f]));
    const regionById = new Map(world.regions.map((r) => [r.id, r]));
    // Regions each faction holds; a faction with land shows on its regions instead of a marker.
    const heldBy = (factionId: string) => world.regions.filter((r) => r.factionId === factionId);
    const hasLand = (factionId: string) => world.regions.some((r) => r.factionId === factionId);

    const importFile = async (file: File | undefined) => {
        if (!file) return;
        try {
            const picture = await readImage(file);
            setImportError("");
            onChangeWorld((w) => ({ ...w, map: setMapImage(w.map, picture.image, picture.width, picture.height) }));
        } catch {
            setImportError("That file couldn't be read as a picture.");
        }
    };

    // Where a pointer is on the map, as fractions of its width and height.
    const toMap = (clientX: number, clientY: number): MapPoint => {
        const box = svg.current?.getBoundingClientRect();
        if (!box || !box.width || !box.height) return { x: 0.5, y: 0.5 };
        return { x: Math.min(1, Math.max(0, (clientX - box.left) / box.width)), y: Math.min(1, Math.max(0, (clientY - box.top) / box.height)) };
    };

    // Factions: a click places the faction waiting to be placed.
    const clickMap = (e: MouseEvent<SVGRectElement>) => {
        if (mode !== "factions" || !placing) return;
        changeMap((m) => placeFaction(m, placing, toMap(e.clientX, e.clientY)));
        setPlacing(null);
    };

    // Borders: pressing on the map starts an outline.
    const startStroke = (e: PointerEvent<SVGRectElement>) => {
        if (mode !== "regions" || !regionId || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        strokeRef.current = [toMap(e.clientX, e.clientY)];
        setStroke(strokeRef.current);
    };

    const startDrag = (e: PointerEvent<SVGElement>, start: NonNullable<typeof drag>) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        setDrag(start);
    };

    const movePointer = (e: PointerEvent<SVGElement>) => {
        const at = toMap(e.clientX, e.clientY);
        if (drag) setDrag({ ...drag, at });
        else if (strokeRef.current) {
            const points = strokeRef.current;
            const last = points[points.length - 1];
            if (Math.hypot(at.x - last.x, at.y - last.y) > 0.002) {
                strokeRef.current = [...points, at];
                setStroke(strokeRef.current);
            }
        }
    };

    const endPointer = () => {
        if (drag) {
            if (drag.kind === "faction") changeMap((m) => placeFaction(m, drag.id, drag.at));
            else changeMap((m) => moveRegionPoint(m, regionId, drag.index, drag.at));
            setDrag(null);
        }
        const drawnStroke = strokeRef.current;
        if (drawnStroke) {
            const travel = drawnStroke.slice(1).reduce((sum, p, i) => sum + Math.hypot(p.x - drawnStroke[i].x, p.y - drawnStroke[i].y), 0);
            // A short press is a click: one more corner. A drawn line replaces the outline.
            if (drawnStroke.length < 4 || travel < 0.02) changeMap((m) => addRegionPoint(m, regionId, drawnStroke[0]));
            else changeMap((m) => setRegionBorder(m, regionId, simplifyStroke(drawnStroke)));
            strokeRef.current = null;
            setStroke(null);
        }
    };

    // Sizes in the map's own pixels, so markers and names look the same on any picture.
    const side = map ? Math.max(map.width, map.height) : 1000;
    const markerR = side * 0.016;
    const font = side * 0.015;
    const toPx = (p: MapPoint) => ({ x: p.x * (map?.width ?? 1), y: p.y * (map?.height ?? 1) });

    const drawn = new Set(map?.regions.filter((r) => r.points.length).map((r) => r.regionId));
    // Only landless factions keep a marker of their own.
    const markers = map?.factions.filter((f) => factionById.has(f.factionId) && !hasLand(f.factionId)) ?? [];
    const placed = new Set(markers.map((f) => f.factionId));

    return (
        <dialog
            ref={dialog}
            className="dms-dialog dms-map-dialog"
            aria-labelledby="dms-map-title"
            onClose={onClose}
            onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        >
            <div className="dms-dialog-body dms-map-body">
                <div className="dms-dialog-header">
                    <h2 id="dms-map-title" className="dms-panel-title">
                        Map of {world.name || "this world"}
                    </h2>
                    <button type="button" className="dms-icon-button" aria-label="Close" onClick={() => dialog.current?.close()}>
                        ×
                    </button>
                </div>

                <input
                    ref={fileInput}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                        void importFile(e.target.files?.[0]);
                        e.target.value = "";
                    }}
                />

                {(saveError || importError) && (
                    <p className="dms-error-text" role="alert">
                        {importError || saveError}
                    </p>
                )}

                {!map ? (
                    <div className="dms-map-empty">
                        <p>No map yet. Import a picture of the world (a drawn map, a scan, or one made in a map maker), then draw the regions on it.</p>
                        <button type="button" className="dms-button" onClick={() => fileInput.current?.click()}>
                            Import map image
                        </button>
                        <p className="dms-inspector-help">Big pictures are shrunk to {MAP_MAX_SIDE} pixels on the long side so they fit in the browser's storage.</p>
                    </div>
                ) : (
                    <div className="dms-map-layout">
                        <div className={`dms-map-stage${(mode === "factions" && placing) || (mode === "regions" && regionId) ? " is-drawing" : ""}`}>
                            <div className="dms-map-frame">
                                <img src={map.image} alt={`Map of ${world.name || "the world"}`} draggable={false} />
                                <svg
                                    ref={svg}
                                    viewBox={`0 0 ${map.width} ${map.height}`}
                                    preserveAspectRatio="none"
                                    onPointerMove={movePointer}
                                    onPointerUp={endPointer}
                                    onPointerCancel={() => {
                                        setDrag(null);
                                        strokeRef.current = null;
                                        setStroke(null);
                                    }}
                                >
                                    <rect x={0} y={0} width={map.width} height={map.height} fill="transparent" onClick={clickMap} onPointerDown={startStroke} />

                                    {map.regions.map((r) => {
                                        const info = regionById.get(r.regionId);
                                        if (!info || !r.points.length) return null;
                                        const holder = factionById.get(info.factionId);
                                        const colour = holder?.color || UNHELD;
                                        const showColour = !holder || style.held !== "crest";
                                        const showCrest = !!holder && style.held !== "colour";
                                        const editing = mode === "regions" && r.regionId === regionId;
                                        const points = r.points.map((p, i) => (editing && drag?.kind === "corner" && drag.index === i ? drag.at : p)).map(toPx);
                                        const centre = toPx(borderCentre(r.points));
                                        const outline = points.map((p) => `${p.x},${p.y}`).join(" ");
                                        return (
                                            <g key={r.regionId} className={editing ? "dms-map-region is-editing" : "dms-map-region"}>
                                                {points.length > 2 ? (
                                                    <polygon
                                                        points={outline}
                                                        fill={colour}
                                                        fillOpacity={showColour ? 0.28 : 0.06}
                                                        stroke={colour}
                                                        strokeWidth={side * 0.003}
                                                        strokeLinejoin="round"
                                                        pointerEvents="none"
                                                    />
                                                ) : (
                                                    <polyline points={outline} fill="none" stroke={colour} strokeWidth={side * 0.003} strokeDasharray={`${side * 0.008} ${side * 0.005}`} pointerEvents="none" />
                                                )}
                                                {showCrest && holder && <Crest faction={holder} x={centre.x} y={centre.y} r={markerR} stroke={side * 0.002} />}
                                                {style.names && (
                                                    <text
                                                        x={centre.x}
                                                        y={showCrest ? centre.y + markerR + font : centre.y}
                                                        fontSize={font}
                                                        textAnchor="middle"
                                                        dominantBaseline="middle"
                                                        className="dms-map-label"
                                                        pointerEvents="none"
                                                    >
                                                        {info.name || "Unnamed region"}
                                                    </text>
                                                )}
                                                {editing &&
                                                    points.map((p, i) => (
                                                        <circle
                                                            key={i}
                                                            cx={p.x}
                                                            cy={p.y}
                                                            r={markerR * 0.45}
                                                            className="dms-map-corner"
                                                            onPointerDown={(e) => startDrag(e, { kind: "corner", index: i, at: r.points[i] })}
                                                            onDoubleClick={() => changeMap((m) => removeRegionPoint(m, regionId, i))}
                                                        >
                                                            <title>Drag to move · double-click to remove</title>
                                                        </circle>
                                                    ))}
                                            </g>
                                        );
                                    })}

                                    {stroke && stroke.length > 1 && (
                                        <polyline
                                            points={stroke.map(toPx).map((p) => `${p.x},${p.y}`).join(" ")}
                                            fill="none"
                                            stroke="#fff"
                                            strokeWidth={side * 0.003}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            pointerEvents="none"
                                        />
                                    )}

                                    {markers.map((placedFaction) => {
                                        const f = factionById.get(placedFaction.factionId)!;
                                        const at = toPx(drag?.kind === "faction" && drag.id === f.id ? drag.at : placedFaction.at);
                                        return (
                                            <g
                                                key={f.id}
                                                className={mode === "factions" ? "dms-map-faction is-movable" : "dms-map-faction"}
                                                // Outside the Factions tab, clicks go through markers to the map.
                                                pointerEvents={mode === "factions" ? undefined : "none"}
                                                onPointerDown={mode === "factions" ? (e) => startDrag(e, { kind: "faction", id: f.id, at: placedFaction.at }) : undefined}
                                            >
                                                <Crest faction={f} x={at.x} y={at.y} r={markerR} stroke={side * 0.002} />
                                                <text x={at.x} y={at.y + markerR + font} fontSize={font} textAnchor="middle" className="dms-map-label" pointerEvents="none">
                                                    {f.name || "Unnamed faction"}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>
                        </div>

                        <aside className="dms-map-side">
                            <div className="dms-tabs" role="tablist" aria-label="What to do on the map">
                                {MODES.map((m) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={mode === m.id}
                                        className={mode === m.id ? "dms-tab active" : "dms-tab"}
                                        onClick={() => {
                                            setMode(m.id);
                                            setPlacing(null);
                                        }}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>

                            {mode === "regions" &&
                                (world.regions.length === 0 ? (
                                    <p className="dms-inspector-help">No regions yet: add some in the Regions section.</p>
                                ) : (
                                    <>
                                        <label className="dms-field">
                                            <span>Region to draw</span>
                                            <select value={regionId} onChange={(e) => setRegionId(e.target.value)}>
                                                {world.regions.map((r) => (
                                                    <option key={r.id} value={r.id}>
                                                        {r.name || "Unnamed region"}
                                                        {drawn.has(r.id) ? " ✓" : ""}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>
                                        <p className="dms-inspector-help">
                                            Draw round {region?.name || "the region"} on the map: press and drag, then let go. The outline turns into dots: drag a dot to move it,
                                            double-click one to remove it, or click the map to add a corner at the end. Drawing again replaces the outline.
                                        </p>
                                        <div className="dms-map-actions">
                                            <button type="button" className="dms-button dms-button--ghost" disabled={!drawn.has(regionId)} onClick={() => changeMap((m) => undoRegionPoint(m, regionId))}>
                                                Undo last corner
                                            </button>
                                            {drawn.has(regionId) && <ConfirmButton label="Clear border" confirmLabel="Click again" onConfirm={() => changeMap((m) => clearRegion(m, regionId))} />}
                                        </div>
                                        <ul className="dms-map-list">
                                            {world.regions
                                                .filter((r) => drawn.has(r.id))
                                                .map((r) => (
                                                    <li key={r.id} className={r.id === regionId ? "is-active" : undefined}>
                                                        <span className="dms-faction-dot" style={{ background: factionById.get(r.factionId)?.color || UNHELD }} aria-hidden="true" />
                                                        <button type="button" className="dms-link-button dms-map-list-name" onClick={() => setRegionId(r.id)}>
                                                            {r.name || "Unnamed region"}
                                                        </button>
                                                    </li>
                                                ))}
                                        </ul>
                                    </>
                                ))}

                            {mode === "factions" && (
                                <>
                                    <p className="dms-inspector-help">
                                        {placing
                                            ? `Click the map to place ${factionById.get(placing)?.name || "the faction"}.`
                                            : "A faction that holds regions shows on them, set in Settings. Factions without land get a marker: press Place, then click the map, and drag it to move it."}
                                    </p>
                                    {world.factions.length === 0 ? (
                                        <p className="dms-inspector-help">No factions yet: add some in the Factions section.</p>
                                    ) : (
                                        <ul className="dms-map-list">
                                            {world.factions.map((f) => {
                                                const land = heldBy(f.id);
                                                const landDrawn = land.filter((r) => drawn.has(r.id));
                                                return (
                                                    <li key={f.id} className={placing === f.id ? "is-active" : undefined}>
                                                        <span className="dms-faction-dot" style={{ background: f.color }} aria-hidden="true" />
                                                        <span className="dms-map-list-name">
                                                            {f.name || "Unnamed faction"}
                                                            {land.length > 0 && (
                                                                <small className="dms-map-list-note">
                                                                    {landDrawn.length
                                                                        ? `On ${landDrawn.map((r) => r.name || "a region").join(", ")}`
                                                                        : `Holds ${land.map((r) => r.name || "a region").join(", ")}: draw it to show it`}
                                                                </small>
                                                            )}
                                                        </span>
                                                        {land.length === 0 && (
                                                            <>
                                                                <button type="button" className="dms-link-button" onClick={() => setPlacing(placing === f.id ? null : f.id)}>
                                                                    {placing === f.id ? "Cancel" : placed.has(f.id) ? "Move" : "Place"}
                                                                </button>
                                                                {placed.has(f.id) && (
                                                                    <button type="button" className="dms-link-button" onClick={() => changeMap((m) => removeFaction(m, f.id))}>
                                                                        Remove
                                                                    </button>
                                                                )}
                                                            </>
                                                        )}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    )}
                                </>
                            )}

                            {mode === "settings" && (
                                <>
                                    <fieldset className="dms-map-setting">
                                        <legend>Regions held by a faction show</legend>
                                        {HELD_STYLES.map((s) => (
                                            <label key={s.id}>
                                                <input
                                                    type="radio"
                                                    name="dms-map-held"
                                                    checked={style.held === s.id}
                                                    onChange={() => changeMap((m) => ({ ...m, style: { ...m.style, held: s.id } }))}
                                                />
                                                {s.label}
                                            </label>
                                        ))}
                                    </fieldset>
                                    <label className="dms-map-setting-check">
                                        <input type="checkbox" checked={style.names} onChange={(e) => changeMap((m) => ({ ...m, style: { ...m.style, names: e.target.checked } }))} />
                                        Show region names
                                    </label>
                                    <p className="dms-inspector-help">Factions without a crest picture show a dot in their colour. Regions no faction holds are a plain sand colour.</p>
                                </>
                            )}

                            <div className="dms-map-actions dms-map-picture">
                                <button type="button" className="dms-button dms-button--ghost" onClick={() => fileInput.current?.click()}>
                                    Replace image
                                </button>
                                <ConfirmButton label="Remove map" confirmLabel="Click again to remove" onConfirm={() => onChangeWorld((w) => ({ ...w, map: null }))} />
                            </div>
                            <p className="dms-inspector-help">Replacing the image keeps the borders and markers where they are.</p>
                        </aside>
                    </div>
                )}
            </div>
        </dialog>
    );
}
