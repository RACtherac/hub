import { useEffect, useRef, useState, type ReactNode } from "react";

export type MenuEntry =
    | {
        label: string;
        onSelect: () => void;
        icon?: string;
        hint?: string;
        disabled?: boolean;
        danger?: boolean;
        // Shows a tick, for options like the line style.
        checked?: boolean;
    }
    | { divider: true }
    | { heading: string };

interface MenuProps {
    label: ReactNode;
    entries: MenuEntry[];
    // Extra class for the trigger button, e.g. for an icon-only "⋯" button.
    buttonClassName?: string;
    align?: "left" | "right";
    title?: string;
}

// A button that opens a list of actions. Closes on a pick, a click outside or Escape.
export default function Menu({ label, entries, buttonClassName = "", align = "left", title }: MenuProps) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!open) return;

        const handlePointer = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const handleKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };

        document.addEventListener("pointerdown", handlePointer);
        document.addEventListener("keydown", handleKey);
        return () => {
            document.removeEventListener("pointerdown", handlePointer);
            document.removeEventListener("keydown", handleKey);
        };
    }, [open]);

    return (
        <div className="ft-menu" ref={rootRef}>
            <button
                type="button"
                className={`ft-menu-button ${open ? "open" : ""} ${buttonClassName}`.trim()}
                onClick={() => setOpen(value => !value)}
                aria-haspopup="menu"
                aria-expanded={open}
                title={title}
            >
                {label}
            </button>

            {open && (
                <div className={`ft-menu-list ft-menu-list--${align}`} role="menu">
                    {entries.map((entry, index) => {
                        if ("divider" in entry) return <div key={`d${index}`} className="ft-menu-divider" />;
                        if ("heading" in entry) return <div key={`h${index}`} className="ft-menu-heading">{entry.heading}</div>;

                        return (
                            <button
                                key={`${index}-${entry.label}`}
                                type="button"
                                role="menuitem"
                                className={`ft-menu-item ${entry.danger ? "danger" : ""}`.trim()}
                                disabled={entry.disabled}
                                onClick={() => {
                                    setOpen(false);
                                    entry.onSelect();
                                }}
                            >
                                <span className="ft-menu-icon">{entry.checked ? "✓" : entry.icon ?? ""}</span>
                                <span className="ft-menu-label">{entry.label}</span>
                                {entry.hint && <span className="ft-menu-hint">{entry.hint}</span>}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
