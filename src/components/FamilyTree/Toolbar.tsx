import type { CousinLines, LineStyle, SiblingLines, StepLines } from "../../utils/familyTreeLines";
import type { FamilyStatistics } from "../../types/FamilyTreeTypes";
import Menu from "./Menu";

interface ToolbarProps {
    stats: FamilyStatistics;
    zoom: number;
    lineStyle: LineStyle;
    canCenter: boolean;
    snapToGrid: boolean;
    onSnapToGrid: (on: boolean) => void;
    onAddPerson: () => void;
    onExport: () => void;
    onExportPicture: () => void;
    onImport: () => void;
    onAutoArrange: () => void;
    onZoomIn: () => void;
    onZoomOut: () => void;
    onZoomReset: () => void;
    onFit: () => void;
    onCenter: () => void;
    onLineStyle: (style: LineStyle) => void;
    siblingLines: SiblingLines;
    onSiblingLines: (mode: SiblingLines) => void;
    cousinLines: CousinLines;
    onCousinLines: (mode: CousinLines) => void;
    stepLines: StepLines;
    onStepLines: (mode: StepLines) => void;
}

export default function Toolbar(props: ToolbarProps) {
    const { stats, zoom, lineStyle, canCenter, snapToGrid } = props;

    return (
        <div className="ft-toolbar">
            <button type="button" className="ft-primary-button" onClick={props.onAddPerson}>
                ＋ Add person
            </button>

            <Menu
                label="File ▾"
                entries={[
                    { label: "Print or save as picture…", icon: "⎙", hint: "PNG or PDF", onSelect: props.onExportPicture },
                    { label: "Export as JSON", icon: "↓", onSelect: props.onExport },
                    { label: "Import JSON…", icon: "↑", hint: "Replaces this tree", onSelect: props.onImport },
                ]}
            />

            <Menu
                label="View ▾"
                entries={[
                    { label: "Fit everyone on screen", icon: "⤢", hint: "F", onSelect: props.onFit },
                    { label: "Center on selected", icon: "◎", hint: "C", onSelect: props.onCenter, disabled: !canCenter },
                    { label: "Actual size (100%)", icon: "1:1", onSelect: props.onZoomReset },
                    { divider: true },
                    { heading: "Lines" },
                    { label: "Curved", onSelect: () => props.onLineStyle("curved"), checked: lineStyle === "curved" },
                    { label: "Classic (straight)", onSelect: () => props.onLineStyle("classic"), checked: lineStyle === "classic" },
                    { divider: true },
                    { heading: "Sibling lines (yellow)" },
                    { label: "Only when parents don't connect them", onSelect: () => props.onSiblingLines("unlinked"), checked: props.siblingLines === "unlinked" },
                    { label: "Always", hint: "Every brother and sister", onSelect: () => props.onSiblingLines("always"), checked: props.siblingLines === "always" },
                    { divider: true },
                    { heading: "Cousin lines" },
                    { label: "Only when parents don't connect them", onSelect: () => props.onCousinLines("unlinked"), checked: props.cousinLines === "unlinked" },
                    { label: "Always", hint: "One line per pair of cousin families", onSelect: () => props.onCousinLines("always"), checked: props.cousinLines === "always" },
                    { divider: true },
                    { heading: "Step-family lines (orange)" },
                    { label: "Show", hint: "Step-parents, -children and -siblings", onSelect: () => props.onStepLines("show"), checked: props.stepLines === "show" },
                    { label: "Hide", onSelect: () => props.onStepLines("hide"), checked: props.stepLines === "hide" },
                    { divider: true },
                    { heading: "Moving cards" },
                    { label: "Free placement", hint: "Lines up with nearby cards", onSelect: () => props.onSnapToGrid(false), checked: !snapToGrid },
                    { label: "Snap to grid", onSelect: () => props.onSnapToGrid(true), checked: snapToGrid },
                    { divider: true },
                    { label: "Auto-arrange everyone", icon: "↺", hint: "Moves all cards", onSelect: props.onAutoArrange },
                ]}
            />

            <div className="ft-zoom" role="group" aria-label="Zoom">
                <button type="button" onClick={props.onZoomOut} aria-label="Zoom out" title="Zoom out (−)">−</button>
                <button type="button" className="ft-zoom-value" onClick={props.onZoomReset} title="Back to 100%">
                    {Math.round(zoom * 100)}%
                </button>
                <button type="button" onClick={props.onZoomIn} aria-label="Zoom in" title="Zoom in (+)">＋</button>
            </div>

            <span className="ft-toolbar-stats">
                {stats.totalMembers} {stats.totalMembers === 1 ? "person" : "people"}
                {stats.generations > 0 && ` · ${stats.generations} ${stats.generations === 1 ? "generation" : "generations"}`}
                {stats.deceasedMembers > 0 && ` · ${stats.deceasedMembers} deceased`}
            </span>

            <span
                className="ft-toolbar-help"
                title="Drag a card to move it (hold Alt to stop it lining up with others). Ctrl/Shift-click to pick several, Shift-drag the background to box-select, arrow keys nudge. Drag the background to pan, Ctrl + scroll to zoom."
            >
                Drag cards freely · Shift-drag to select · Ctrl+scroll to zoom
            </span>
        </div>
    );
}
