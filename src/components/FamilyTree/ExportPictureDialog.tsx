import { useEffect, useMemo, useRef, useState } from "react";
import type { FamilyTreeData, GridPosition } from "../../types/FamilyTreeTypes";
import type { CousinLines, LineStyle, SiblingLines, StepLines } from "../../utils/familyTreeLines";
import { buildTreeSvg, exportMemberIds, pictureFileName, type ExportScope } from "../../utils/familyTreeExport";
import { getFamilyBranches, getFullName, sortPeople } from "../../utils/FamilyTreeUtils";

// =====================================
// Family Tree: picture / PDF export window
// =====================================
//
// Pick what to include (the whole tree, one family, a group, someone's
// descendants, or the people picked on the canvas), see a preview, then
// download a PNG or print it (the print dialog's "Save as PDF" makes a PDF).

type ScopeKind = ExportScope["kind"];

interface ExportPictureDialogProps {
    tree: FamilyTreeData;
    positions: Record<string, GridPosition>;
    lineStyle: LineStyle;
    siblingLines: SiblingLines;
    cousinLines: CousinLines;
    stepLines: StepLines;
    // People picked on the canvas, for "Only the selected people".
    pickedIds: string[];
    onClose: () => void;
    onError: (text: string) => void;
}

const svgUrl = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

// The longest side of a PNG, in pixels. Browsers refuse canvases much bigger than this.
const MAX_PNG_SIDE = 8000;

function downloadPng(svg: string, width: number, height: number, fileName: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            const scale = Math.min(2, MAX_PNG_SIDE / Math.max(width, height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(width * scale);
            canvas.height = Math.round(height * scale);
            const ctx = canvas.getContext("2d");
            if (!ctx) return reject(new Error("no canvas"));
            ctx.fillStyle = "#fff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            canvas.toBlob((blob) => {
                if (!blob) return reject(new Error("no png"));
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = fileName;
                link.click();
                URL.revokeObjectURL(url);
                resolve();
            }, "image/png");
        };
        img.onerror = () => reject(new Error("bad svg"));
        img.src = svgUrl(svg);
    });
}

// Prints the picture from a hidden frame, one page, turned to fit its shape.
function printSvg(svg: string, width: number, height: number, title: string) {
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
    document.body.appendChild(frame);
    const doc = frame.contentDocument;
    if (!doc) return frame.remove();
    const landscape = width > height;
    doc.open();
    doc.write(`<!doctype html><html><head><meta charset="utf-8"><title>${title.replace(/</g, "&lt;") || "Family tree"}</title><style>
        @page { size: A4 ${landscape ? "landscape" : "portrait"}; margin: 10mm; }
        html, body { margin: 0; height: 100%; }
        body { display: flex; align-items: center; justify-content: center; }
        svg { width: 100%; height: 100%; max-height: 100vh; }
    </style></head><body>${svg.replace(/ width="\d+" height="\d+"/, "")}</body></html>`);
    doc.close();
    const cleanUp = () => setTimeout(() => frame.remove(), 1000);
    frame.contentWindow?.addEventListener("afterprint", cleanUp);
    // Wait for photos inside the picture to load before printing.
    setTimeout(() => {
        frame.contentWindow?.focus();
        frame.contentWindow?.print();
    }, 300);
}

export default function ExportPictureDialog({ tree, positions, lineStyle, siblingLines, cousinLines, stepLines, pickedIds, onClose, onError }: ExportPictureDialogProps) {
    const dialog = useRef<HTMLDialogElement>(null);
    const branches = useMemo(() => getFamilyBranches(tree.members), [tree.members]);
    const groups = tree.folders ?? [];
    const people = useMemo(() => sortPeople(tree.members), [tree.members]);
    const [kind, setKind] = useState<ScopeKind>(pickedIds.length > 1 ? "selected" : "all");
    const [branchId, setBranchId] = useState(branches[0]?.id ?? "");
    const [groupId, setGroupId] = useState(groups[0]?.id ?? "");
    const [personId, setPersonId] = useState(pickedIds[0] ?? people[0]?.id ?? "");
    const [title, setTitle] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        dialog.current?.showModal();
    }, []);

    const scope: ExportScope =
        kind === "branch" ? { kind, id: branchId }
        : kind === "group" ? { kind, id: groupId }
        : kind === "descendants" ? { kind, id: personId }
        : kind === "selected" ? { kind, ids: pickedIds }
        : { kind: "all" };
    const picture = useMemo(
        () => buildTreeSvg(tree.members, positions, exportMemberIds(tree, scope), lineStyle, title, siblingLines, cousinLines, stepLines),
        // eslint-disable-next-line react-hooks/exhaustive-deps -- scope is rebuilt from these each render
        [tree, positions, lineStyle, siblingLines, cousinLines, stepLines, title, kind, branchId, groupId, personId, pickedIds],
    );

    const options: { id: ScopeKind; label: string; disabled?: boolean }[] = [
        { id: "all", label: "The whole tree" },
        { id: "branch", label: "One family", disabled: branches.length === 0 },
        { id: "group", label: "One of your groups", disabled: groups.length === 0 },
        { id: "descendants", label: "Someone and their descendants", disabled: people.length === 0 },
        { id: "selected", label: `Only the selected people (${pickedIds.length})`, disabled: pickedIds.length === 0 },
    ];

    const savePng = async () => {
        setBusy(true);
        try {
            await downloadPng(picture.svg, picture.width, picture.height, pictureFileName(title, "png"));
        } catch {
            onError("Couldn't make the picture. Try fewer people, or print to PDF instead.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <dialog
            ref={dialog}
            className="ft-dialog"
            aria-labelledby="ft-export-title"
            onClose={onClose}
            onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        >
            <div className="ft-dialog-head">
                <h2 id="ft-export-title">Print or save as a picture</h2>
                <button type="button" className="ft-icon-button" aria-label="Close" onClick={() => dialog.current?.close()}>
                    ×
                </button>
            </div>

            <div className="ft-export-layout">
                <div className="ft-export-options">
                    <fieldset className="ft-export-scope">
                        <legend className="ft-field-label">What to include</legend>
                        {options.map((o) => (
                            <label key={o.id} className={o.disabled ? "disabled" : undefined}>
                                <input type="radio" name="ft-export-scope" checked={kind === o.id} disabled={o.disabled} onChange={() => setKind(o.id)} />
                                {o.label}
                            </label>
                        ))}
                    </fieldset>

                    {kind === "branch" && (
                        <label className="ft-field">
                            <span className="ft-field-label">Family</span>
                            <select className="ft-input" value={branchId} onChange={(e) => setBranchId(e.target.value)}>
                                {branches.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
                            </select>
                        </label>
                    )}
                    {kind === "group" && (
                        <label className="ft-field">
                            <span className="ft-field-label">Group</span>
                            <select className="ft-input" value={groupId} onChange={(e) => setGroupId(e.target.value)}>
                                {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                            </select>
                        </label>
                    )}
                    {kind === "descendants" && (
                        <label className="ft-field">
                            <span className="ft-field-label">Starting from</span>
                            <select className="ft-input" value={personId} onChange={(e) => setPersonId(e.target.value)}>
                                {people.map((p) => <option key={p.id} value={p.id}>{getFullName(p) || "Unnamed"}</option>)}
                            </select>
                        </label>
                    )}

                    <label className="ft-field">
                        <span className="ft-field-label">Title (optional)</span>
                        <input className="ft-input" value={title} placeholder="The Smith family" onChange={(e) => setTitle(e.target.value)} />
                    </label>

                    <p className="ft-muted">
                        {picture.count} {picture.count === 1 ? "person" : "people"}. Cards keep their places from the canvas, on a white background for printing.
                    </p>

                    <div className="ft-export-actions">
                        <button type="button" className="ft-primary-button" disabled={!picture.count || busy} onClick={() => void savePng()}>
                            {busy ? "Making picture…" : "Download PNG"}
                        </button>
                        <button type="button" className="ft-small-button" disabled={!picture.count} onClick={() => printSvg(picture.svg, picture.width, picture.height, title)}>
                            Print or save as PDF
                        </button>
                    </div>
                    <p className="ft-muted">For a PDF, pick "Save as PDF" as the printer in the print window.</p>
                </div>

                <div className="ft-export-preview">
                    {picture.count ? <img src={svgUrl(picture.svg)} alt="Preview of the picture" /> : <p className="ft-muted">Nobody to show for this choice.</p>}
                </div>
            </div>
        </dialog>
    );
}
