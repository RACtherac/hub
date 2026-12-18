import type { Loadout } from "../../utils/mekfarmers";

// =====================================
// Mekfarmers: the mek as a 3D wireframe
// =====================================
//
// Every part adds line segments in 3D (y is up, the floor is y = 0, the mek
// faces +z). Shapes are lofts: cross-sections joined edge to edge, so armour
// tapers and bevels like a real walker instead of being boxes. Limbs are
// built joint to joint with hinge rings and pistons. projectSegments() turns
// the model, tips it towards the viewer and draws it in perspective as one
// SVG path. No hidden-line removal: seeing through it is the look.

export type Vec = [number, number, number];
export type Segment = [Vec, Vec];
type Flat = [number, number];

export interface MekModel {
    // The grid the mek stands on.
    floor: Segment[];
    // Ghostly extras, like a shield bubble.
    faint: Segment[];
    main: Segment[];
    // Glowing bits: the power core, visors, lenses, flames.
    bright: Segment[];
}

// ---- Vector helpers

const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const scale = (a: Vec, s: number): Vec => [a[0] * s, a[1] * s, a[2] * s];
const lerp = (a: Vec, b: Vec, t: number): Vec => add(a, scale(sub(b, a), t));
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: Vec): Vec => scale(a, 1 / (Math.hypot(...a) || 1));

type Axis = "x" | "y" | "z";

// Two directions across u, for drawing cross-sections of a limb.
function across(u: Vec): [Vec, Vec] {
    const helper: Vec = Math.abs(u[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const v = norm(cross(u, helper));
    return [v, norm(cross(u, v))];
}

// A rectangle with its corners cut off (8 points), centred on 0.
function chamfer(a: number, b: number, cut = 0.28): Flat[] {
    const [x, y] = [a / 2, b / 2];
    const [cx, cy] = [Math.min(x, a * cut), Math.min(y, b * cut)];
    return [[x - cx, y], [x, y - cy], [x, -y + cy], [x - cx, -y], [-x + cx, -y], [-x, -y + cy], [-x, y - cy], [-x + cx, y]];
}

const polygon = (r: number, sides: number): Flat[] => Array.from({ length: sides }, (_, i) => [Math.cos((i / sides) * Math.PI * 2) * r, Math.sin((i / sides) * Math.PI * 2) * r]);

// A flat shape laid in the plane across an axis, at a point.
function laid(centre: Vec, shape: Flat[], axis: Axis): Vec[] {
    return shape.map(([a, b]) => add(centre, axis === "x" ? [0, b, a] : axis === "y" ? [a, 0, b] : [a, b, 0]));
}

// Collects segments; side = -1 mirrors everything to the left.
class Pen {
    segments: Segment[] = [];
    private side: number;

    constructor(side = 1) {
        this.side = side;
    }

    private p(v: Vec): Vec {
        return [v[0] * this.side, v[1], v[2]];
    }

    line(a: Vec, b: Vec) {
        this.segments.push([this.p(a), this.p(b)]);
    }

    loop(points: Vec[]) {
        points.forEach((point, i) => this.line(point, points[(i + 1) % points.length]));
    }

    polyline(points: Vec[]) {
        for (let i = 1; i < points.length; i++) this.line(points[i - 1], points[i]);
    }

    // Join cross-sections (same number of points each) into a solid.
    loft(sections: Vec[][], every = 1) {
        sections.forEach((s) => this.loop(s));
        for (let i = 1; i < sections.length; i++) sections[i].forEach((point, j) => j % every === 0 && this.line(sections[i - 1][j], point));
    }

    // Open lofts, for curved armour plates.
    shell(sections: Vec[][]) {
        sections.forEach((s) => this.polyline(s));
        for (let i = 1; i < sections.length; i++) sections[i].forEach((point, j) => this.line(sections[i - 1][j], point));
    }

    // A limb section from a to b, its shape (depth × width) changing from one end to the other.
    segment(a: Vec, b: Vec, from: Flat[], to: Flat[] = from) {
        const [v, w] = across(norm(sub(b, a)));
        const at = (p: Vec, shape: Flat[]) => shape.map(([x, y]) => add(p, add(scale(v, x), scale(w, y))));
        this.loft([at(a, from), at(b, to)]);
    }

    // A limb through several joints, tapering from the first size to the last.
    limb(points: Vec[], from: [number, number], to: [number, number]) {
        const size = (t: number) => chamfer(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t);
        for (let i = 1; i < points.length; i++) this.segment(points[i - 1], points[i], size((i - 1) / (points.length - 1)), size(i / (points.length - 1)));
    }

    tube(a: Vec, b: Vec, r1: number, r2 = r1, sides = 8) {
        this.segment(a, b, polygon(r1, sides), polygon(r2, sides));
    }

    // A hinge: a short drum across an axis.
    joint(centre: Vec, r: number, axis: Axis = "x", width = 0.4) {
        const half: Vec = axis === "x" ? [width / 2, 0, 0] : axis === "y" ? [0, width / 2, 0] : [0, 0, width / 2];
        this.tube(sub(centre, half), add(centre, half), r, r, 10);
    }

    ring(centre: Vec, r: number, axis: Axis, sides = 16) {
        this.loop(laid(centre, polygon(r, sides), axis));
    }

    // A piston: a fat cylinder sliding into a thin rod.
    piston(a: Vec, b: Vec) {
        const mid = lerp(a, b, 0.55);
        this.tube(a, mid, 0.09, 0.09, 6);
        this.line(mid, b);
        this.line(add(mid, [0.03, 0, 0]), add(b, [0.03, 0, 0]));
    }

    // A coil spring from a to b.
    spring(a: Vec, b: Vec, r: number, turns: number) {
        const u = norm(sub(b, a));
        const [v, w] = across(u);
        const steps = turns * 10;
        this.polyline(Array.from({ length: steps + 1 }, (_, i) => {
            const t = (i / steps) * turns * Math.PI * 2;
            return add(lerp(a, b, i / steps), add(scale(v, Math.cos(t) * r), scale(w, Math.sin(t) * r)));
        }));
    }

    sphere(centre: Vec, r: number, rings = 3, meridians = 6) {
        for (let i = 1; i <= rings; i++) {
            const lat = -Math.PI / 2 + (i / (rings + 1)) * Math.PI;
            this.ring(add(centre, [0, Math.sin(lat) * r, 0]), Math.cos(lat) * r, "y", 18);
        }
        for (let m = 0; m < meridians; m++) {
            const a = (m / meridians) * Math.PI;
            this.loop(Array.from({ length: 18 }, (_, i) => {
                const t = (i / 18) * Math.PI * 2;
                return add(centre, [Math.cos(a) * Math.sin(t) * r, Math.cos(t) * r, Math.sin(a) * Math.sin(t) * r]);
            }));
        }
    }

    // The top half of a sphere, sitting on its rim.
    dome(centre: Vec, r: number) {
        for (const lat of [0, 0.5, 0.95]) this.ring(add(centre, [0, Math.sin(lat) * r, 0]), Math.cos(lat) * r, "y", 18);
        for (let m = 0; m < 4; m++) {
            const a = (m / 4) * Math.PI;
            this.polyline(Array.from({ length: 13 }, (_, i) => {
                const t = (i / 12) * Math.PI;
                return add(centre, [Math.cos(a) * Math.cos(t) * r, Math.sin(t) * r, Math.sin(a) * Math.cos(t) * r]);
            }));
        }
    }
}

// Cross-sections stacked up the y axis: [y, width, depth, forward shift].
function stack(pen: Pen, layers: [number, number, number, number][], cut = 0.28, every = 1) {
    pen.loft(layers.map(([y, w, d, z]) => laid([0, y, z], chamfer(w, d, cut), "y")), every);
}

// ---- The body

const HIP: Vec = [1, 3.1, 0];
const CHEST_FRONT = 1.45;
const SHOULDER: Vec = [2.05, 5.45, 0.1];
const WRIST: Vec = [2.45, 4.15, 1.45];
const NECK_Y = 6;

function torso(pen: Pen, bright: Pen) {
    // Pelvis and waist.
    stack(pen, [
        [2.8, 1.3, 1, 0],
        [3.4, 1.8, 1.3, 0],
    ]);
    // The chest: wide and pushed forward, narrowing to the neck.
    stack(pen, [
        [3.4, 1.7, 1.3, 0],
        [3.9, 2.9, 2, 0.1],
        [4.9, 3.5, 2.4, 0.25],
        [5.7, 3.3, 2.2, 0.2],
        [6, 2.4, 1.7, 0.1],
    ]);
    // Panel lines: a keel down the front and vents on the flanks.
    pen.polyline([[0, 3.9, 1.1], [0, 4.25, 1.3]]);
    pen.polyline([[0, 5.3, 1.38], [0, 5.7, 1.3]]);
    for (const y of [4.3, 4.6, 4.9]) for (const s of [-1, 1]) pen.line([s * 1.76, y, -0.3], [s * 1.76, y, 0.5]);
    // The power core, glowing through the chest.
    const core: Vec = [0, 4.78, CHEST_FRONT];
    bright.ring(core, 0.42, "z", 16);
    bright.ring(core, 0.2, "z", 10);
    pen.ring(core, 0.6, "z", 8);
}

function coreDetails(id: string, pen: Pen, bright: Pen) {
    switch (id) {
        case "engine": // Twin exhausts out of the back.
            for (const x of [-0.6, 0.6]) {
                pen.polyline([[x, 4.4, -1.1], [x, 4.4, -1.5], [x, 6.4, -1.5]]);
                pen.tube([x, 6.2, -1.5], [x, 6.6, -1.5], 0.16, 0.2, 6);
            }
            break;
        case "furnace": // A grate on the belly and a big stack.
            for (let i = 0; i < 4; i++) pen.line([-0.7 + i * 0.45, 3.95, 1.12], [-0.7 + i * 0.45, 4.3, 1.3]);
            pen.tube([0.8, 5.2, -1.2], [0.8, 7.4, -1.3], 0.32, 0.24, 8);
            bright.ring([0.8, 7.4, -1.3], 0.18, "y", 8);
            break;
        case "fusion": // Containment rings around the core.
            bright.ring([0, 4.78, CHEST_FRONT + 0.05], 0.7, "z", 20);
            pen.ring([0, 4.78, CHEST_FRONT + 0.1], 0.85, "z", 6);
            break;
        default: // Steam boiler: a chimney with a cap.
            pen.tube([-0.8, 5.4, -1], [-0.8, 6.9, -1], 0.22, 0.22, 8);
            pen.ring([-0.8, 7.05, -1], 0.34, "y", 10);
    }
}

// ---- Legs (the right one; the left is mirrored)

function foot(pen: Pen, heel: Vec, length: number, width: number) {
    // A splayed three-toed foot with a heel spur.
    const [x, y, z] = heel;
    pen.segment([x, y, z], [x, y, z + length * 0.45], chamfer(width, 0.3), chamfer(width * 0.9, 0.26));
    for (const dx of [-width * 0.35, 0, width * 0.35]) pen.segment([x + dx * 0.6, y - 0.04, z + length * 0.4], [x + dx, 0.05, z + length], chamfer(0.18, 0.2), chamfer(0.08, 0.08));
    pen.segment([x, y, z], [x, 0.05, z - length * 0.35], chamfer(0.2, 0.2), chamfer(0.06, 0.06));
}

function legs(id: string, pen: Pen) {
    pen.joint(HIP, 0.36, "x", 0.5);
    const [hx, hy, hz] = HIP;
    switch (id) {
        case "treads": {
            // A track unit: a bevelled side profile pushed out sideways, with wheels.
            const profile: Flat[] = [[-2.3, 0.75], [-1.85, 0.12], [1.85, 0.12], [2.3, 0.75], [1.9, 1.45], [-1.9, 1.45]];
            const side = (x: number) => profile.map(([z, y]) => [x, y, z] as Vec);
            pen.loft([side(1.1), side(2.05)]);
            for (const z of [-1.35, -0.45, 0.45, 1.35]) pen.ring([2.08, 0.62, z], 0.38, "x", 12);
            for (const z of [-1.95, 1.95]) pen.ring([2.08, 0.78, z], 0.48, "x", 10);
            for (let z = -1.6; z <= 1.6; z += 0.4) pen.line([1.1, 1.45, z], [2.05, 1.45, z]);
            pen.limb([[hx, hy, hz], [1.5, 2.2, 0], [1.55, 1.45, 0]], [0.7, 0.6], [0.8, 0.8]);
            break;
        }
        case "striders": {
            // A long reverse-jointed walker leg.
            const knee: Vec = [1.25, 2.25, 0.9];
            const ankle: Vec = [1.25, 1, -0.6];
            const heel: Vec = [1.2, 0.3, 0.05];
            pen.limb([HIP, knee], [0.7, 0.6], [0.5, 0.45]);
            pen.joint(knee, 0.24, "x", 0.45);
            pen.limb([knee, ankle], [0.4, 0.38], [0.32, 0.3]);
            pen.joint(ankle, 0.2, "x", 0.4);
            pen.limb([ankle, heel], [0.28, 0.26], [0.22, 0.22]);
            pen.piston([hx + 0.25, hy - 0.2, -0.2], [1.5, 1.5, -0.25]);
            foot(pen, heel, 1.1, 0.7);
            break;
        }
        case "hoppers": {
            // A grasshopper leg: a heavy thigh kicked back, a spring to the shin.
            const knee: Vec = [1.45, 2.7, -1];
            const heel: Vec = [1.35, 0.35, 0.3];
            pen.limb([HIP, knee], [0.9, 0.8], [0.6, 0.55]);
            pen.joint(knee, 0.3, "x", 0.55);
            pen.limb([knee, heel], [0.45, 0.42], [0.3, 0.3]);
            pen.spring([1.7, 3.1, -0.3], [1.7, 1.3, -0.2], 0.16, 7);
            foot(pen, heel, 1, 0.8);
            break;
        }
        case "spider":
            // Three legs a side: up to a high knee, then down to a point.
            for (const z of [-0.85, 0, 0.85]) {
                const root: Vec = [0.95, 3.2, z];
                const knee: Vec = [2.7, 4.1, z * 1.55];
                pen.joint(root, 0.2, "x", 0.35);
                pen.limb([root, knee], [0.34, 0.3], [0.26, 0.24]);
                pen.joint(knee, 0.17, "z", 0.3);
                pen.limb([knee, [3.4, 1.6, z * 2], [3.6, 0.02, z * 2.25]], [0.24, 0.22], [0.05, 0.05]);
            }
            break;
        default: {
            // Rusty stompers: a heavy humanoid leg with a knee guard and a piston.
            const knee: Vec = [1.1, 1.75, 0.35];
            const heel: Vec = [1.05, 0.45, -0.25];
            pen.limb([HIP, knee], [0.85, 0.75], [0.65, 0.6]);
            pen.joint(knee, 0.3, "x", 0.55);
            pen.segment([1.1, 2.15, 0.7], [1.1, 1.4, 0.75], chamfer(0.15, 0.75), chamfer(0.15, 0.6));
            pen.limb([knee, heel], [0.7, 0.62], [0.5, 0.45]);
            pen.piston([1.1, 2.6, -0.4], [1.05, 1.1, -0.35]);
            foot(pen, heel, 1.3, 0.85);
        }
    }
}

// ---- Arms and weapons (the right one; the left is mirrored)

function arm(pen: Pen) {
    const elbow: Vec = [2.45, 4.3, 0.25];
    pen.joint(SHOULDER, 0.42, "x", 0.45);
    // A curved pauldron over the shoulder.
    const arc = (z: number, grow: number) =>
        Array.from({ length: 7 }, (_, i) => {
            const a = Math.PI * (0.95 - (i / 6) * 1.05);
            return [SHOULDER[0] + 0.15 + Math.cos(a) * 0.85 * grow, SHOULDER[1] + 0.05 + Math.sin(a) * 0.75 * grow, z] as Vec;
        });
    pen.shell([arc(-0.75, 0.85), arc(0.1, 1), arc(0.85, 0.85)]);
    pen.limb([[2.35, 5.2, 0.1], elbow], [0.55, 0.55], [0.45, 0.45]);
    pen.joint(elbow, 0.26, "x", 0.45);
    pen.limb([elbow, WRIST], [0.6, 0.55], [0.5, 0.48]);
}

function weapon(id: string, pen: Pen, bright: Pen) {
    const [x, y, z] = WRIST;
    switch (id) {
        case "claw":
            pen.segment([x, y, z], [x, y, z + 0.45], chamfer(0.55, 0.55), chamfer(0.65, 0.65));
            for (const a of [Math.PI / 2, Math.PI * 1.17, Math.PI * 1.83]) {
                const [dx, dy] = [Math.cos(a) * 0.26, Math.sin(a) * 0.26];
                pen.limb([[x + dx, y + dy, z + 0.45], [x + dx * 2.2, y + dy * 2.2, z + 1.1], [x + dx * 0.6, y + dy * 0.6, z + 1.65]], [0.16, 0.14], [0.05, 0.05]);
            }
            break;
        case "cannon":
            pen.segment([x, y, z - 0.3], [x, y, z + 0.8], chamfer(0.8, 0.85), chamfer(0.7, 0.75));
            pen.tube([x, y, z + 0.8], [x, y, z + 2.9], 0.22, 0.2, 8);
            pen.segment([x, y, z + 2.8], [x, y, z + 3.3], chamfer(0.5, 0.5), chamfer(0.5, 0.5));
            for (const dz of [2.95, 3.15]) pen.line([x - 0.25, y, z + dz], [x + 0.25, y, z + dz]);
            bright.ring([x, y, z + 3.31], 0.14, "z", 8);
            break;
        case "seedgun":
            pen.joint([x, y - 0.45, z + 0.4], 0.45, "x", 0.45);
            pen.tube([x, y, z], [x, y, z + 1.7], 0.2, 0.2, 8);
            pen.tube([x, y, z + 1.7], [x, y, z + 2.5], 0.2, 0.6, 10);
            break;
        case "saw": {
            pen.segment([x, y, z], [x, y, z + 1.1], chamfer(0.45, 0.55), chamfer(0.35, 0.4));
            const blade = Array.from({ length: 28 }, (_, i) => {
                const a = (i / 28) * Math.PI * 2;
                const r = i % 2 ? 1 : 1.22;
                return [x, y + Math.cos(a) * r, z + 2 + Math.sin(a) * r] as Vec;
            });
            pen.loop(blade);
            pen.ring([x, y, z + 2], 0.75, "x", 16);
            bright.ring([x, y, z + 2], 0.2, "x", 8);
            break;
        }
        case "flamer":
            pen.tube([x, y, z], [x, y, z + 2], 0.17, 0.14, 8);
            pen.tube([x, y - 0.5, z - 0.3], [x, y - 0.5, z + 0.9], 0.3, 0.3, 10);
            pen.line([x, y - 0.2, z + 0.4], [x, y - 0.1, z + 1.2]);
            bright.polyline([[x, y, z + 2.1], [x + 0.35, y + 0.3, z + 2.6], [x - 0.15, y + 0.15, z + 3], [x + 0.2, y + 0.6, z + 3.5], [x, y + 0.25, z + 3.9]]);
            break;
        case "railgun":
            pen.segment([x, y, z - 0.5], [x, y, z + 0.5], chamfer(0.75, 0.6), chamfer(0.6, 0.5));
            for (const dx of [-0.22, 0.22]) pen.segment([x + dx, y, z + 0.4], [x + dx, y, z + 3.8], chamfer(0.14, 0.3));
            for (let dz = 0.9; dz <= 3.4; dz += 0.8) bright.ring([x, y, z + dz], 0.42, "z", 12);
            break;
        default: // Pitchfork, held like a spear.
            pen.segment([x, y, z], [x, y, z + 0.35], chamfer(0.55, 0.6));
            pen.tube([x, y, z - 1.3], [x, y, z + 2.6], 0.07, 0.07, 4);
            pen.line([x - 0.5, y, z + 2.6], [x + 0.5, y, z + 2.6]);
            for (const dx of [-0.5, 0, 0.5]) pen.polyline([[x + dx, y, z + 2.6], [x + dx, y, z + 3.35], [x + dx * 0.9, y + 0.1, z + 3.5]]);
    }
}

// ---- Head

function cockpit(id: string, pen: Pen, bright: Pen) {
    const y = NECK_Y;
    switch (id) {
        case "cab":
            stack(pen, [
                [y, 1.6, 1.6, 0.35],
                [y + 0.9, 1.45, 1.4, 0.35],
                [y + 1.1, 1, 1, 0.3],
            ]);
            bright.loop([[-0.6, y + 0.4, 1.15], [0.6, y + 0.4, 1.15], [0.55, y + 0.75, 1.07], [-0.55, y + 0.75, 1.07]]);
            break;
        case "canopy":
            // An armoured wedge with a visor slit.
            stack(pen, [
                [y, 1.8, 1.9, 0.3],
                [y + 0.55, 1.6, 1.5, 0.15],
                [y + 0.9, 1, 0.8, -0.1],
            ]);
            bright.line([-0.5, y + 0.45, 1.02], [0.5, y + 0.45, 1.02]);
            break;
        case "targeting":
            stack(pen, [
                [y, 1.5, 1.5, 0.3],
                [y + 0.85, 1.4, 1.3, 0.3],
                [y + 1, 0.9, 0.9, 0.25],
            ]);
            pen.tube([0, y + 0.5, 1.05], [0, y + 0.5, 1.6], 0.36, 0.3, 12);
            bright.ring([0, y + 0.5, 1.61], 0.2, "z", 12);
            bright.line([-0.12, y + 0.5, 1.62], [0.12, y + 0.5, 1.62]);
            pen.polyline([[0.75, y + 0.6, 0], [1, y + 1.7, -0.2]]);
            pen.ring([1, y + 1.75, -0.2], 0.22, "z", 10);
            break;
        case "dome":
            stack(pen, [
                [y, 1.9, 1.9, 0.25],
                [y + 0.3, 2, 2, 0.25],
            ], 0.3);
            pen.dome([0, y + 0.3, 0.25], 0.95);
            bright.ring([0, y + 0.75, 0.25], 0.25, "y", 10);
            break;
        default: {
            // Open seat: a roll cage with the pilot in it.
            const hoop = (z: number) => Array.from({ length: 9 }, (_, i) => [Math.cos((i / 8) * Math.PI) * 0.8, y + Math.sin((i / 8) * Math.PI) * 1.1, z] as Vec);
            pen.polyline(hoop(0.9));
            pen.polyline(hoop(-0.4));
            pen.line([0, y + 1.1, 0.9], [0, y + 1.1, -0.4]);
            pen.segment([0, y, -0.25], [0, y + 0.9, -0.35], chamfer(0.15, 0.9));
            pen.sphere([0, y + 0.75, 0.2], 0.28, 2, 3);
            pen.line([-0.35, y + 0.4, 0.2], [0.35, y + 0.4, 0.2]);
        }
    }
}

// ---- Specialties

function specialty(id: string, pen: Pen, bright: Pen, faint: Pen) {
    switch (id) {
        case "sprayer":
            pen.polyline([[1, 4.6, -1.05], [1.1, 6.6, -0.6], [1.15, 6.7, 1]]);
            pen.tube([1.15, 6.7, 1], [1.15, 6.7, 1.4], 0.1, 0.25, 8);
            pen.tube([0.6, 4.2, -1.1], [0.6, 5.4, -1.1], 0.3, 0.3, 10);
            break;
        case "siren":
            pen.tube([-1.6, 6.55, 0], [-1.6, 6.55, 1.3], 0.15, 0.55, 12);
            pen.polyline([[-1.6, 6, -0.2], [-1.6, 6.4, 0]]);
            break;
        case "smoke":
            pen.segment([-1.5, 5.75, -0.9], [-1.5, 6.35, -0.5], chamfer(0.9, 0.7));
            for (const x of [-1.75, -1.5, -1.25]) bright.ring([x, 6.36, -0.5], 0.1, "y", 6);
            break;
        case "drones":
            for (const [cx, cy, cz] of [[-3.1, 7.2, 1.2], [3.3, 7.8, -0.6], [0.3, 8.7, -1.8]] as Vec[]) {
                pen.line([cx - 0.45, cy, cz - 0.45], [cx + 0.45, cy, cz + 0.45]);
                pen.line([cx - 0.45, cy, cz + 0.45], [cx + 0.45, cy, cz - 0.45]);
                for (const [dx, dz] of [[-0.45, -0.45], [0.45, 0.45], [-0.45, 0.45], [0.45, -0.45]]) bright.ring([cx + dx, cy + 0.05, cz + dz], 0.22, "y", 8);
                pen.segment([cx, cy - 0.15, cz], [cx, cy - 0.35, cz], chamfer(0.3, 0.3));
            }
            break;
        case "jets":
            pen.segment([0, 4.2, -1.2], [0, 5.9, -1.2], chamfer(0.8, 2), chamfer(0.7, 1.8));
            for (const x of [-0.6, 0.6]) {
                pen.tube([x, 4.2, -1.4], [x, 3.5, -1.6], 0.22, 0.38, 10);
                bright.polyline([[x - 0.2, 3.45, -1.6], [x, 2.5, -1.75], [x + 0.2, 3.45, -1.6]]);
            }
            break;
        case "backpack":
            // A pack on the back: a crate, two fuel cells on its sides, and an ammo belt drum on top.
            pen.segment([0, 4.3, -1.6], [0, 6.1, -1.6], chamfer(1.5, 1.1));
            for (const x of [-0.95, 0.95]) {
                pen.tube([x, 4.4, -1.6], [x, 5.8, -1.6], 0.22, 0.22, 8);
                bright.ring([x, 5.1, -1.6], 0.23, "y", 8);
            }
            pen.tube([-0.5, 6.35, -1.6], [0.5, 6.35, -1.6], 0.28, 0.28, 10);
            bright.polyline([[0.5, 6.2, -1.45], [0.8, 5.6, -1.1], [0.75, 5, -1]]);
            break;
        case "shield":
            pen.tube([0, 5.6, -1.1], [0, 6.6, -1.1], 0.12, 0.12, 6);
            bright.ring([0, 6.7, -1.1], 0.3, "y", 10);
            faint.sphere([0, 4.2, 0], 5.2, 4, 8);
            break;
    }
}

export function buildMekModel(loadout: Loadout): MekModel {
    const main = new Pen();
    const bright = new Pen();
    const faint = new Pen();
    const sides = [1, -1].map((s) => ({ s, pen: new Pen(s), bright: new Pen(s) }));

    for (const side of sides) {
        legs(loadout.legs, side.pen);
        arm(side.pen);
        weapon(side.s === 1 ? loadout.rightArm : loadout.leftArm, side.pen, side.bright);
    }
    torso(main, bright);
    coreDetails(loadout.core, main, bright);
    cockpit(loadout.cockpit, main, bright);
    specialty(loadout.specialty, main, bright, faint);

    const floor = new Pen();
    for (let i = -6; i <= 6; i += 1.5) {
        floor.line([i, 0, -6], [i, 0, 6]);
        floor.line([-6, 0, i], [6, 0, i]);
    }

    return {
        floor: floor.segments,
        faint: faint.segments,
        main: [...main.segments, ...sides.flatMap((s) => s.pen.segments)],
        bright: [...bright.segments, ...sides.flatMap((s) => s.bright.segments)],
    };
}

// ---- Drawing

const CENTRE_Y = 4.3;
const TILT = 0.3;
const DISTANCE = 26;
const FOCAL = 340;

export function projectPoint([x, y, z]: Vec, angle: number): [number, number] {
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    const x1 = x * c + z * s;
    const z1 = -x * s + z * c;
    const y1 = y - CENTRE_Y;
    const y2 = y1 * Math.cos(TILT) - z1 * Math.sin(TILT);
    const z2 = y1 * Math.sin(TILT) + z1 * Math.cos(TILT);
    const k = FOCAL / (DISTANCE - z2);
    return [100 + x1 * k, 104 - y2 * k];
}

export function projectSegments(segments: Segment[], angle: number): string {
    return segments
        .map(([a, b]) => {
            const [ax, ay] = projectPoint(a, angle);
            const [bx, by] = projectPoint(b, angle);
            return `M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}`;
        })
        .join("");
}
