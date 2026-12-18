// =====================================
// World Builder: the world map
// =====================================
//
// A picture of the world (imported by the DM), with faction markers dragged
// onto it and region borders drawn on it as outlines. Positions are fractions
// of the picture's width and height (0 to 1), so they stay put whatever size
// the map is shown at. The map is saved with the world.

export interface MapPoint {
    x: number;
    y: number;
}

// How regions held by a faction show that faction: its colour as the fill, its crest in the middle, or both.
export type HeldStyle = "colour" | "crest" | "both";

export interface MapStyle {
    held: HeldStyle;
    // Region names in the middle of their borders.
    names: boolean;
}

export const DEFAULT_MAP_STYLE: MapStyle = { held: "colour", names: true };

export interface WorldMap {
    // The picture as a data URL, shrunk on import so it fits in the browser's storage.
    image: string;
    width: number;
    height: number;
    // Where each placed faction's marker is.
    factions: { factionId: string; at: MapPoint }[];
    // Each drawn region's border, as the corners of an outline, in drawing order.
    regions: { regionId: string; points: MapPoint[] }[];
    style: MapStyle;
}

// Imported pictures are shrunk to at most this many pixels on their long side.
export const MAP_MAX_SIDE = 1600;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const num = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? value : NaN);

function point(value: unknown): MapPoint | null {
    if (!value || typeof value !== "object") return null;
    const p = value as Record<string, unknown>;
    const x = num(p.x);
    const y = num(p.y);
    return Number.isNaN(x) || Number.isNaN(y) ? null : { x: clamp01(x), y: clamp01(y) };
}

/** A saved map, keeping only markers and borders for factions and regions that still exist. Null when there's no picture. */
export function normalizeWorldMap(value: unknown, factionIds: Set<string>, regionIds: Set<string>): WorldMap | null {
    if (!value || typeof value !== "object") return null;
    const m = value as Record<string, unknown>;
    const image = typeof m.image === "string" && m.image.startsWith("data:image/") ? m.image : "";
    if (!image) return null;
    const width = Math.max(1, Math.round(num(m.width) || 1));
    const height = Math.max(1, Math.round(num(m.height) || 1));
    const factions: WorldMap["factions"] = [];
    for (const item of Array.isArray(m.factions) ? m.factions : []) {
        const f = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
        const at = point(f.at);
        const factionId = typeof f.factionId === "string" ? f.factionId : "";
        if (at && factionIds.has(factionId) && !factions.some((x) => x.factionId === factionId)) factions.push({ factionId, at });
    }
    const regions: WorldMap["regions"] = [];
    for (const item of Array.isArray(m.regions) ? m.regions : []) {
        const r = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
        const regionId = typeof r.regionId === "string" ? r.regionId : "";
        const points = (Array.isArray(r.points) ? r.points : []).map(point).filter((p): p is MapPoint => !!p);
        if (regionIds.has(regionId) && points.length && !regions.some((x) => x.regionId === regionId)) regions.push({ regionId, points });
    }
    const s = (m.style && typeof m.style === "object" ? m.style : {}) as Record<string, unknown>;
    const style: MapStyle = {
        held: s.held === "crest" || s.held === "both" ? s.held : "colour",
        names: typeof s.names === "boolean" ? s.names : DEFAULT_MAP_STYLE.names,
    };
    return { image, width, height, factions, regions, style };
}

/** A new map for a picture. Markers and borders from an old picture are kept, so a redrawn map can replace a sketch. */
export function setMapImage(map: WorldMap | null, image: string, width: number, height: number): WorldMap {
    return { factions: [], regions: [], style: DEFAULT_MAP_STYLE, ...map, image, width, height };
}

/** Puts a faction's marker at a spot, or moves it there. */
export function placeFaction(map: WorldMap, factionId: string, at: MapPoint): WorldMap {
    const spot = { x: clamp01(at.x), y: clamp01(at.y) };
    const others = map.factions.filter((f) => f.factionId !== factionId);
    return { ...map, factions: [...others, { factionId, at: spot }] };
}

export function removeFaction(map: WorldMap, factionId: string): WorldMap {
    return { ...map, factions: map.factions.filter((f) => f.factionId !== factionId) };
}

/** Adds a corner to the end of a region's border. */
export function addRegionPoint(map: WorldMap, regionId: string, at: MapPoint): WorldMap {
    const spot = { x: clamp01(at.x), y: clamp01(at.y) };
    const existing = map.regions.find((r) => r.regionId === regionId);
    const regions = existing
        ? map.regions.map((r) => (r.regionId === regionId ? { ...r, points: [...r.points, spot] } : r))
        : [...map.regions, { regionId, points: [spot] }];
    return { ...map, regions };
}

/** Moves one corner of a region's border. */
export function moveRegionPoint(map: WorldMap, regionId: string, index: number, at: MapPoint): WorldMap {
    const spot = { x: clamp01(at.x), y: clamp01(at.y) };
    return { ...map, regions: map.regions.map((r) => (r.regionId === regionId ? { ...r, points: r.points.map((p, i) => (i === index ? spot : p)) } : r)) };
}

/** Takes the last corner off a region's border; a border with no corners left is removed. */
export function undoRegionPoint(map: WorldMap, regionId: string): WorldMap {
    const regions = map.regions
        .map((r) => (r.regionId === regionId ? { ...r, points: r.points.slice(0, -1) } : r))
        .filter((r) => r.points.length > 0);
    return { ...map, regions };
}

/** Takes one corner off a region's border; a border with no corners left is removed. */
export function removeRegionPoint(map: WorldMap, regionId: string, index: number): WorldMap {
    const regions = map.regions
        .map((r) => (r.regionId === regionId ? { ...r, points: r.points.filter((_, i) => i !== index) } : r))
        .filter((r) => r.points.length > 0);
    return { ...map, regions };
}

/** Replaces a region's whole border, e.g. with a freehand outline. */
export function setRegionBorder(map: WorldMap, regionId: string, points: MapPoint[]): WorldMap {
    const clean = points.map((p) => ({ x: clamp01(p.x), y: clamp01(p.y) }));
    const others = map.regions.filter((r) => r.regionId !== regionId);
    return { ...map, regions: clean.length ? [...others, { regionId, points: clean }] : others };
}

// How far a point is from the line through a and b, for simplifyStroke().
function offLine(p: MapPoint, a: MapPoint, b: MapPoint): number {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy);
    // A loop drawn back to its start has (almost) no line: measure from the start instead.
    if (length < 1e-9) return Math.hypot(p.x - a.x, p.y - a.y);
    return Math.abs(dy * p.x - dx * p.y + b.x * a.y - b.y * a.x) / length;
}

/**
 * Turns a freehand stroke into a few corners (Ramer-Douglas-Peucker): bends
 * sharper than the tolerance are kept, straight-ish runs become one edge.
 * At most maxCorners corners, so the dots stay easy to drag.
 */
export function simplifyStroke(stroke: MapPoint[], tolerance = 0.006, maxCorners = 60): MapPoint[] {
    if (stroke.length <= 2) return [...stroke];
    let tol = tolerance;
    for (;;) {
        const keep = new Array(stroke.length).fill(false);
        keep[0] = keep[stroke.length - 1] = true;
        const stack: [number, number][] = [[0, stroke.length - 1]];
        while (stack.length) {
            const [from, to] = stack.pop()!;
            let worst = -1;
            let worstAt = -1;
            for (let i = from + 1; i < to; i++) {
                const d = offLine(stroke[i], stroke[from], stroke[to]);
                if (d > worst) {
                    worst = d;
                    worstAt = i;
                }
            }
            if (worst > tol) {
                keep[worstAt] = true;
                stack.push([from, worstAt], [worstAt, to]);
            }
        }
        const corners = stroke.filter((_, i) => keep[i]);
        // A closed loop ends where it starts: drop the repeated last corner.
        const last = corners[corners.length - 1];
        if (corners.length > 3 && Math.hypot(last.x - corners[0].x, last.y - corners[0].y) < tol * 3) corners.pop();
        if (corners.length <= maxCorners) return corners;
        tol *= 1.5;
    }
}

export function clearRegion(map: WorldMap, regionId: string): WorldMap {
    return { ...map, regions: map.regions.filter((r) => r.regionId !== regionId) };
}

/** Where to put a region's name: the middle of its border's corners. */
export function borderCentre(points: MapPoint[]): MapPoint {
    if (!points.length) return { x: 0.5, y: 0.5 };
    const sum = points.reduce((s, p) => ({ x: s.x + p.x, y: s.y + p.y }), { x: 0, y: 0 });
    return { x: sum.x / points.length, y: sum.y / points.length };
}

/** The size to shrink a picture to so its long side is at most MAP_MAX_SIDE. */
export function fitMapSize(width: number, height: number, maxSide = MAP_MAX_SIDE): { width: number; height: number } {
    const scale = Math.min(1, maxSide / Math.max(width, height, 1));
    return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}
