import type { LineStyle } from "../../utils/familyTreeLines";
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
    onImport: () => void;
    onAutoArrange: () => void;
    onZoomIn: () => void;
    onZoomOut: () => void;
    onZoomReset: () => void;
    onFit: () => void;
    onCenter: () => void;
    onLineStyle: (style: LineStyle) => void;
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
                    { label: "Export as JSON", icon: "⬇", onSelect: props.onExport },
                    { label: "Import JSON…", icon: "⬆", hint: "Replaces this tree", onSelect: props.onImport },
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
