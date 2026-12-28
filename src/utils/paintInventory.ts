// Shared between the Paint Inventory and the Paint Tracker.

import { getPaintRecords } from "./paintTrackerStorage";

export interface InventoryPaint {
    id: string;
    brand: string;
    color: string;
    category?: string;
    // Marked as running low: shows on the shopping list.
    low?: boolean;
}

export const INVENTORY_KEY = "paint-inventory";

export function loadInventory(): InventoryPaint[] {
    try {
        const parsed = JSON.parse(localStorage.getItem(INVENTORY_KEY) || "[]");
        return Array.isArray(parsed) ? parsed : [];
    }
    catch {
        return [];
    }
}

const norm = (text: string | undefined) => (text ?? "").trim().toLowerCase();

// Inventory paints whose colour, brand or category contains the query.
export function searchInventory(items: InventoryPaint[], query: string): InventoryPaint[] {
    const q = norm(query);
    const hits = q ? items.filter((it) => `${it.color} ${it.brand} ${it.category ?? ""}`.toLowerCase().includes(q)) : items;
    // Paints whose name starts with the query first, then alphabetical.
    return [...hits].sort((a, b) => {
        const aStarts = norm(a.color).startsWith(q) ? 0 : 1;
        const bStarts = norm(b.color).startsWith(q) ? 0 : 1;
        return aStarts - bStarts || a.color.localeCompare(b.color);
    });
}

// A recipe paint is the inventory paint when the colours match and, if both
// have a brand, the brands match too.
export function isSamePaint(inventory: { color: string; brand: string }, used: { color: string; brand: string }): boolean {
    if (norm(inventory.color) !== norm(used.color) || !norm(used.color)) return false;
    return !norm(inventory.brand) || !norm(used.brand) || norm(inventory.brand) === norm(used.brand);
}

export interface PaintedMiniature {
    pinned?: boolean;
    id: string;
    name: string;
    collections: { paints: { color: string; brand: string }[] }[];
}

export async function loadMiniatures(): Promise<PaintedMiniature[]> {
    const parsed = await getPaintRecords<Record<string, unknown>>();
    return parsed.map((record) => {
        const collectionValues = Array.isArray(record.collections)
            ? record.collections
            : Array.isArray(record.paints) ? [{ paints: record.paints }] : [];
        const collections = collectionValues
            .filter((value): value is Record<string, unknown> => !!value && typeof value === "object")
            .map((collection) => ({
                paints: (Array.isArray(collection.paints) ? collection.paints : [])
                    .filter((paint): paint is Record<string, unknown> => !!paint && typeof paint === "object")
                    .map((paint) => ({ color: String(paint.color ?? ""), brand: String(paint.brand ?? "") })),
            }));
        return {
            id: String(record.id ?? ""),
            name: String(record.name ?? ""),
            pinned: record.pinned === true,
            collections,
        };
    });
}

// The miniatures each inventory paint is used on, by inventory id.
export interface PaintUse { id: string; name: string; pinned: boolean }

export function paintUsage(items: InventoryPaint[], miniatures: PaintedMiniature[]): Map<string, PaintUse[]> {
    const usage = new Map<string, PaintUse[]>();
    for (const item of items) {
        const usedOn = miniatures.filter((m) => m.collections.some((c) => c.paints.some((p) => isSamePaint(item, p))));
        usage.set(item.id, usedOn.map((m) => ({ id: m.id, name: m.name || "Unnamed miniature", pinned: !!m.pinned })));
    }
    return usage;
}

// =====================================
// Shopping list
// =====================================

export const SHOPPING_KEY = "paint-shopping-list";

// Paints added to the shopping list by hand.
export interface ShoppingItem {
    id: string;
    color: string;
    brand: string;
}

export function loadShoppingList(): ShoppingItem[] {
    try {
        const parsed = JSON.parse(localStorage.getItem(SHOPPING_KEY) || "[]");
        return Array.isArray(parsed) ? parsed : [];
    }
    catch {
        return [];
    }
}

export function saveShoppingList(items: ShoppingItem[]) {
    localStorage.setItem(SHOPPING_KEY, JSON.stringify(items));
}

export interface MissingPaint {
    color: string;
    brand: string;
    usedOn: string[];
}

// Paints used in recipes that aren't in the inventory, one entry per paint.
export function missingPaints(items: InventoryPaint[], miniatures: PaintedMiniature[]): MissingPaint[] {
    const missing = new Map<string, MissingPaint>();
    for (const mini of miniatures) {
        for (const paint of mini.collections.flatMap((c) => c.paints)) {
            if (!norm(paint.color) || items.some((it) => isSamePaint(it, paint))) continue;
            const key = `${norm(paint.color)}::${norm(paint.brand)}`;
            const entry = missing.get(key) ?? { color: paint.color.trim(), brand: (paint.brand ?? "").trim(), usedOn: [] };
            const name = mini.name || "Unnamed miniature";
            if (!entry.usedOn.includes(name)) entry.usedOn.push(name);
            missing.set(key, entry);
        }
    }
    return [...missing.values()].sort((a, b) => a.color.localeCompare(b.color));
}

// The whole list as plain text, for pasting into a note or a message.
export function shoppingListText(low: InventoryPaint[], manual: ShoppingItem[], missing: MissingPaint[]): string {
    const line = (p: { color: string; brand: string }) => `- ${p.color}${p.brand ? ` (${p.brand})` : ""}`;
    return [...low, ...manual, ...missing].map(line).join("\n");
}
