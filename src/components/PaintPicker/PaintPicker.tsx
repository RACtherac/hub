import { useId, useMemo, useState } from "react";

import { searchInventory, type InventoryPaint } from "../../utils/paintInventory";

interface Props {
    value: string;
    inventory: InventoryPaint[];
    // Typing: free text is allowed for paints that aren't in the inventory.
    onType: (color: string) => void;
    onPick: (paint: InventoryPaint) => void;
}

const MAX_SHOWN = 50;

// A colour field that opens a searchable list of the inventory paints.
export default function PaintPicker({ value, inventory, onType, onPick }: Props) {
    const listId = useId();
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);

    const matches = useMemo(() => searchInventory(inventory, value).slice(0, MAX_SHOWN), [inventory, value]);
    const showList = open && inventory.length > 0;

    const pick = (paint: InventoryPaint) => {
        onPick(paint);
        setOpen(false);
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            setActive((i) => Math.min(i + 1, matches.length - 1));
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
        }
        else if (e.key === "Enter" && showList && matches[active]) {
            e.preventDefault();
            pick(matches[active]);
        }
        else if (e.key === "Escape") {
            setOpen(false);
        }
    };

    return (
        <div className="pt-picker">
            <input
                className="pt-input pt-input-sm"
                placeholder={inventory.length ? "Color name (pick or type)" : "Color name"}
                value={value}
                role="combobox"
                aria-expanded={showList}
                aria-controls={listId}
                aria-autocomplete="list"
                onFocus={() => { setOpen(true); setActive(0); }}
                onBlur={() => setOpen(false)}
                onChange={(e) => { onType(e.target.value); setOpen(true); setActive(0); }}
                onKeyDown={onKeyDown}
            />
            {showList && (
                <ul className="pt-picker-list" id={listId} role="listbox">
                    {matches.length === 0 ? (
                        <li className="pt-picker-empty">Not in your inventory. It will be saved as typed.</li>
                    ) : matches.map((paint, i) => (
                        <li
                            key={paint.id}
                            role="option"
                            aria-selected={i === active}
                            className={i === active ? "pt-picker-option active" : "pt-picker-option"}
                            // mousedown so the pick happens before the input loses focus
                            onMouseDown={(e) => { e.preventDefault(); pick(paint); }}
                            onMouseEnter={() => setActive(i)}
                        >
                            <span className="pt-picker-color">{paint.color}</span>
                            {paint.brand && <span className="pt-picker-brand">{paint.brand}</span>}
                            {paint.category && <span className="pt-picker-category">{paint.category}</span>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
