import type { FamilyMember, FamilyTreeData, GridPosition } from "../types/FamilyTreeTypes";
import { buildConnectionPaths, type CardBox, type ConnectionType, type CousinLines, type LineStyle, type SiblingLines, type StepLines } from "./familyTreeLines";
import { GRID_STEP_X, GRID_STEP_Y, formatLifespan, getDescendantIds, getFamilyBranches, getFullName, pinnedJobTitles } from "./FamilyTreeUtils";

// =====================================
// Family Tree: picture and PDF export
// =====================================
//
// Draws part or all of the tree as one stand-alone SVG on a white background,
// for printing (to paper or "Save as PDF") or turning into a PNG. Cards sit
// where they are on the canvas, and the lines are routed the same way as on
// screen, between the exported people only.

export type ExportScope =
    | { kind: "all" }
    // A founding couple and everyone descended from them, with spouses (the sidebar's families).
    | { kind: "branch"; id: string }
    // One of the user's groups.
    | { kind: "group"; id: string }
    // One person, everyone descended from them, and their spouses.
    | { kind: "descendants"; id: string }
    // The people picked on the canvas.
    | { kind: "selected"; ids: string[] };

/** Who is in the picture for a scope. */
export function exportMemberIds(tree: FamilyTreeData, scope: ExportScope): Set<string> {
    const members = tree.members;
    const known = new Set(members.map((m) => m.id));
    let ids: string[];
    if (scope.kind === "all") ids = members.map((m) => m.id);
    else if (scope.kind === "branch") ids = getFamilyBranches(members).find((b) => b.id === scope.id)?.memberIds ?? [];
    else if (scope.kind === "group") ids = (tree.folders ?? []).find((f) => f.id === scope.id)?.memberIds ?? [];
    else if (scope.kind === "selected") ids = scope.ids;
    else {
        const line = new Set([scope.id, ...getDescendantIds(members, scope.id)]);
        // Husbands and wives of the line come along, so each couple's children have both parents.
        const byId = new Map(members.map((m) => [m.id, m]));
        [...line].forEach((id) => byId.get(id)?.spouses.forEach((s) => line.add(s)));
        ids = [...line];
    }
    return new Set(ids.filter((id) => known.has(id)));
}

// Sizes in the picture's own pixels.
export const EXPORT_CARD = { width: 180, height: 150, photo: 64 };
const PADDING = 48;
const TITLE_SPACE = 56;

// Lines on white paper: the screen colours, a bit darker so they print.
const LINE_COLOURS: Record<ConnectionType, string> = { parent: "#2f7fd1", spouse: "#8e44c7", "ex-spouse": "#8e44c7", sibling: "#c79a12", cousin: "#1d9c8c", "step-parent": "#e07b1a", "step-sibling": "#e07b1a", "family-friend": "#287f82" };
const LINE_DASH: Partial<Record<ConnectionType, string>> = { "ex-spouse": "4 6", sibling: "5 6", cousin: "8 8", "step-parent": "3 5", "step-sibling": "3 5", "family-friend": "2 5" };
const GENDER_COLOUR: Record<FamilyMember["gender"], string> = { male: "#4faaff", female: "#f783ac", other: "#e8c547" };

const escapeXml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Cards are a fixed width, so long text is cut with an ellipsis (about 7 px a letter at 13 px).
export function fitText(text: string, maxChars: number): string {
    return text.length <= maxChars ? text : `${text.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

function cardSvg(person: FamilyMember, box: CardBox, index: number): string {
    const { left: x, top: y, width: w, height: h } = box;
    const name = escapeXml(fitText(getFullName(person) || "Unnamed", 24));
    const deceased = !!person.deathDate;
    const lifespan = escapeXml(`${formatLifespan(person)}${deceased ? " †" : ""}`.trim());
    // Pinned jobs on one line, as on the card.
    const pinned = pinnedJobTitles(person).join(" · ");
    const job = pinned ? escapeXml(fitText(pinned, 28)) : "";
    const top = person.lineColor || GENDER_COLOUR[person.gender];
    const clip = `ft-card-clip-${index}`;
    const initials = escapeXml(((person.firstName[0] ?? "") + (person.lastName[0] ?? "") || "?").toUpperCase());
    const photo = person.image
        ? `<image href="${escapeXml(person.image)}" x="${x}" y="${y}" width="${w}" height="${EXPORT_CARD.photo}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clip})"${deceased ? ' filter="url(#ft-grey)"' : ""}/>`
        : `<circle cx="${x + w / 2}" cy="${y + EXPORT_CARD.photo / 2}" r="21" fill="${GENDER_COLOUR[person.gender]}"/>` +
          `<text x="${x + w / 2}" y="${y + EXPORT_CARD.photo / 2}" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="700" fill="#fff">${initials}</text>`;
    return [
        `<g>`,
        `<clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></clipPath>`,
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff" stroke="#c9ccd6"/>`,
        `<rect x="${x}" y="${y}" width="${w}" height="${EXPORT_CARD.photo}" fill="#eef0f5" clip-path="url(#${clip})"/>`,
        photo,
        `<rect x="${x}" y="${y}" width="${w}" height="3" fill="${escapeXml(top)}" clip-path="url(#${clip})"/>`,
        `<text x="${x + w / 2}" y="${y + EXPORT_CARD.photo + 24}" text-anchor="middle" font-size="14" font-weight="700" fill="#1d2030">${name}</text>`,
        lifespan ? `<text x="${x + w / 2}" y="${y + EXPORT_CARD.photo + 44}" text-anchor="middle" font-size="12" fill="#5b6070">${lifespan}</text>` : "",
        job ? `<text x="${x + w / 2}" y="${y + EXPORT_CARD.photo + 62}" text-anchor="middle" font-size="12" font-style="italic" fill="#5b6070">${job}</text>` : "",
        `</g>`,
    ].join("");
}

export interface TreePicture {
    svg: string;
    width: number;
    height: number;
    count: number;
}

/** The chosen people as a stand-alone SVG, cropped to them, with an optional title. */
export function buildTreeSvg(
    members: FamilyMember[],
    positions: Record<string, GridPosition>,
    ids: Set<string>,
    lineStyle: LineStyle,
    title = "",
    siblingLines: SiblingLines = "unlinked",
    cousinLines: CousinLines = "unlinked",
    stepLines: StepLines = "show",
): TreePicture {
    const chosen = members.filter((m) => ids.has(m.id) && positions[m.id]);
    const boxes: Record<string, CardBox> = {};
    chosen.forEach((m) => {
        const p = positions[m.id];
        boxes[m.id] = { left: p.x * GRID_STEP_X, top: p.y * GRID_STEP_Y, width: EXPORT_CARD.width, height: EXPORT_CARD.height };
    });
    const all = Object.values(boxes);
    const minX = all.length ? Math.min(...all.map((b) => b.left)) : 0;
    const minY = all.length ? Math.min(...all.map((b) => b.top)) : 0;
    const maxX = all.length ? Math.max(...all.map((b) => b.left + b.width)) : EXPORT_CARD.width;
    const maxY = all.length ? Math.max(...all.map((b) => b.top + b.height)) : EXPORT_CARD.height;
    const head = title.trim() ? TITLE_SPACE : 0;
    // Lines can run a little outside the cards (brackets above, buses below), so keep a margin.
    const width = Math.ceil(maxX - minX + PADDING * 2);
    const height = Math.ceil(maxY - minY + PADDING * 2 + head);
    const shiftX = PADDING - minX;
    const shiftY = PADDING + head - minY;

    // Only lines between exported people: buildConnectionPaths skips anyone without a box.
    const lines = buildConnectionPaths(chosen, boxes, lineStyle, siblingLines, cousinLines, stepLines)
        .map((line) => {
            const colour = line.color ?? LINE_COLOURS[line.type];
            const dash = LINE_DASH[line.type] ? ` stroke-dasharray="${LINE_DASH[line.type]}"` : "";
            const arrow = line.arrow ? ' marker-end="url(#ft-arrow)"' : "";
            return `<path d="${escapeXml(line.d)}" fill="none" stroke="${escapeXml(colour)}" stroke-width="${line.type === "spouse" ? 3 : 2.5}" stroke-linecap="round" stroke-linejoin="round"${dash}${arrow}/>`;
        })
        .join("");
    const cards = chosen.map((m, i) => cardSvg(m, boxes[m.id], i)).join("");

    const svg = [
        `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Segoe UI, Helvetica, Arial, sans-serif">`,
        `<defs>`,
        `<marker id="ft-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2f7fd1"/></marker>`,
        `<filter id="ft-grey"><feColorMatrix type="saturate" values="0.15"/></filter>`,
        `</defs>`,
        `<rect width="${width}" height="${height}" fill="#fff"/>`,
        head ? `<text x="${width / 2}" y="${PADDING - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#1d2030">${escapeXml(title.trim())}</text>` : "",
        `<g transform="translate(${shiftX} ${shiftY})">${lines}${cards}</g>`,
        `</svg>`,
    ].join("");
    return { svg, width, height, count: chosen.length };
}

/** A file name like family-tree-smith-family-2026-12-18.png. */
export function pictureFileName(title: string, extension: string, now = new Date()): string {
    const slug = title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return `family-tree-${slug ? `${slug}-` : ""}${now.toISOString().slice(0, 10)}.${extension}`;
}
