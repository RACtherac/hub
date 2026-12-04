import { useEffect, useRef, useState } from "react";

import {
    loadShoppingList,
    missingPaints,
    saveShoppingList,
    shoppingListText,
    type InventoryPaint,
    type PaintedMiniature,
    type ShoppingItem,
} from "../../utils/paintInventory";

interface Props {
    inventory: InventoryPaint[];
    miniatures: PaintedMiniature[];
    onChangeInventory: (update: (prev: InventoryPaint[]) => InventoryPaint[]) => void;
}

// Three sources: inventory paints marked as running low, paints added by
// hand, and recipe paints that aren't in the inventory.
export default function ShoppingList({ inventory, miniatures, onChangeInventory }: Props) {
    const [manual, setManual] = useState<ShoppingItem[]>(loadShoppingList);
    const [copied, setCopied] = useState(false);
    const colorRef = useRef<HTMLInputElement>(null);
    const brandRef = useRef<HTMLInputElement>(null);

    useEffect(() => saveShoppingList(manual), [manual]);

    const low = inventory.filter((it) => it.low);
    const missing = missingPaints(inventory, miniatures);
    const total = low.length + manual.length + missing.length;

    const addManual = () => {
        const color = colorRef.current?.value.trim() ?? "";
        if (!color) return;
        setManual((prev) => [...prev, { id: crypto.randomUUID(), color, brand: brandRef.current?.value.trim() ?? "" }]);
        if (colorRef.current) colorRef.current.value = "";
        if (brandRef.current) brandRef.current.value = "";
    };

    const restocked = (id: string) => onChangeInventory((prev) => prev.map((it) => (it.id === id ? { ...it, low: false } : it)));

    const boughtNew = (paint: { color: string; brand: string }) =>
        onChangeInventory((prev) => [{ id: crypto.randomUUID(), color: paint.color, brand: paint.brand, category: "" }, ...prev]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(shoppingListText(low, manual, missing));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
        catch {
            setCopied(false);
        }
    };

    return (
        <section className="pt-shop">
            <div className="pt-shop-add">
                <input ref={colorRef} className="pt-input" placeholder="Add a paint to buy" onKeyDown={(e) => e.key === "Enter" && addManual()} />
                <input ref={brandRef} className="pt-input" placeholder="Brand (optional)" onKeyDown={(e) => e.key === "Enter" && addManual()} />
                <button type="button" className="pt-new-btn" onClick={addManual}>+ Add</button>
                <button type="button" className="pt-io-btn" onClick={copy} disabled={total === 0}>
                    {copied ? "Copied ✓" : "Copy list"}
                </button>
            </div>

            {total === 0 && (
                <div className="pt-empty">
                    <p className="pt-empty-title">Nothing to buy</p>
                    <p className="pt-empty-sub">Mark paints as running low in the inventory, or add one above.</p>
                </div>
            )}

            {low.length > 0 && (
                <ShopGroup title="Running low">
                    {low.map((it) => (
                        <ShopRow key={it.id} color={it.color} brand={it.brand} actionLabel="Restocked" onAction={() => restocked(it.id)} />
                    ))}
                </ShopGroup>
            )}

            {manual.length > 0 && (
                <ShopGroup title="Added by you">
                    {manual.map((it) => (
                        <ShopRow
                            key={it.id}
                            color={it.color}
                            brand={it.brand}
                            actionLabel="Bought → inventory"
                            onAction={() => { boughtNew(it); setManual((prev) => prev.filter((m) => m.id !== it.id)); }}
                            onRemove={() => setManual((prev) => prev.filter((m) => m.id !== it.id))}
                        />
                    ))}
                </ShopGroup>
            )}

            {missing.length > 0 && (
                <ShopGroup title="In your recipes, not in your inventory">
                    {missing.map((it) => (
                        <ShopRow
                            key={`${it.color}::${it.brand}`}
                            color={it.color}
                            brand={it.brand}
                            note={`for ${it.usedOn.slice(0, 3).join(", ")}${it.usedOn.length > 3 ? ` +${it.usedOn.length - 3} more` : ""}`}
                            actionLabel="Bought → inventory"
                            onAction={() => boughtNew(it)}
                        />
                    ))}
                </ShopGroup>
            )}
        </section>
    );
}

function ShopGroup({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="pt-shop-group">
            <h3 className="pt-shop-title">{title}</h3>
            <ul className="pt-shop-list">{children}</ul>
        </div>
    );
}

function ShopRow({ color, brand, note, actionLabel, onAction, onRemove }: {
    color: string;
    brand: string;
    note?: string;
    actionLabel: string;
    onAction: () => void;
    onRemove?: () => void;
}) {
    return (
        <li className="pt-shop-row">
            <div className="pt-shop-name">
                <strong>{color}</strong>{brand ? ` — ${brand}` : ""}
                {note && <div className="pt-used-in">{note}</div>}
            </div>
            <button type="button" className="pt-io-btn" onClick={onAction}>{actionLabel}</button>
            {onRemove && <button type="button" className="pt-remove-collection-btn" aria-label={`Remove ${color}`} onClick={onRemove}>×</button>}
        </li>
    );
}
