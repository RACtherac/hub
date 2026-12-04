// Lets a player swap the army builder's unit and character images for their own:
// a photo of a painted mini from the Paint Tracker, or an uploaded picture.

/** Where a unit's or character's own image comes from. */
export type CustomImage =
    | { source: "paint"; recordId: string }
    | { source: "upload"; image: string };

/** Keyed by unit or character id. */
export type CustomImages = Record<string, CustomImage>;

/** The bits of a Paint Tracker record the army builder needs. */
export interface PaintedMini {
    id: string;
    name: string;
    faction: string;
    imageBase64: string;
    /** From the Paint Tracker; missing means one model. */
    modelCount?: number;
    modelsPainted?: number;
}

export const CUSTOM_IMAGES_KEY = "army-builder-custom-images";
export const PAINT_RECORDS_KEY = "miniature-paint-records";

export function loadCustomImages(): CustomImages {
    try {
        const parsed = JSON.parse(localStorage.getItem(CUSTOM_IMAGES_KEY) || "{}");
        return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
        return {};
    }
}

/** Returns false when the browser refuses (usually because storage is full). */
export function saveCustomImages(images: CustomImages): boolean {
    try {
        localStorage.setItem(CUSTOM_IMAGES_KEY, JSON.stringify(images));
        return true;
    } catch {
        return false;
    }
}

/** Painted minis that have a photo, read from the Paint Tracker's storage. */
export function loadPaintedMinis(): PaintedMini[] {
    try {
        const raw: unknown = JSON.parse(localStorage.getItem(PAINT_RECORDS_KEY) || "[]");
        if (!Array.isArray(raw)) return [];
        return raw
            .filter((r) => r && typeof r.id === "string" && typeof r.imageBase64 === "string" && r.imageBase64)
            .map((r) => ({
                id: r.id, name: String(r.name ?? ""), faction: String(r.faction ?? ""), imageBase64: r.imageBase64,
                modelCount: typeof r.modelCount === "number" ? r.modelCount : undefined,
                modelsPainted: typeof r.modelsPainted === "number" ? r.modelsPainted : undefined,
            }));
    } catch {
        return [];
    }
}

/** Lower case, letters and digits only: "Space Marines" and "space-marines" both become "spacemarines". */
export function normalizeName(text: string): string {
    return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
}

/**
 * A painted mini whose name is the unit's name, ignoring case, spaces, a plural "s" and a trailing "Squad":
 * "termagant" and "Intercessors" match "Termagants" and "Intercessor Squad".
 * A mini whose faction field names a different army from `knownFactions` (e.g. "Death Guard" for a Space Marine
 * unit) is skipped. Anything else written there, such as a chapter or hive fleet ("Ultramarines"), still matches.
 */
export function findMatchingMini<M extends { name: string; faction: string }>(unitName: string, unitFaction: string, minis: M[], knownFactions: string[] = []): M | undefined {
    const name = normalizeName(unitName);
    if (!name) return undefined;
    const faction = normalizeName(unitFaction);
    const known = [...new Set([faction, ...knownFactions.map(normalizeName)])].filter(Boolean);
    const sameFaction = (mini: M) => {
        const f = normalizeName(mini.faction);
        if (!f || !faction) return true;
        // The longest army name in the text wins, so "Chaos Space Marines" is not read as "Space Marines".
        const named = known.filter((k) => f.includes(k)).sort((a, b) => b.length - a.length)[0];
        return named === undefined || named === faction;
    };
    const singular = (text: string) => text.replace(/squad$/, "").replace(/s$/, "");
    return minis.find((mini) => {
        if (!sameFaction(mini)) return false;
        const n = normalizeName(mini.name);
        return n === name || singular(n) === singular(name);
    });
}

export type ResolvedImage =
    | { kind: "paint"; image: string; mini: PaintedMini; automatic: boolean }
    | { kind: "upload"; image: string }
    | { kind: "default" };

/** Which picture to show for a unit or character: a chosen one, then an automatic match, then the default. */
export function resolveImage(
    id: string,
    name: string,
    faction: string,
    custom: CustomImages,
    minis: PaintedMini[],
    autoMatch: boolean,
    knownFactions: string[] = [],
): ResolvedImage {
    const chosen = custom[id];
    if (chosen?.source === "upload" && chosen.image) return { kind: "upload", image: chosen.image };
    if (chosen?.source === "paint") {
        const mini = minis.find((m) => m.id === chosen.recordId);
        if (mini) return { kind: "paint", image: mini.imageBase64, mini, automatic: false };
    }
    if (autoMatch) {
        const mini = findMatchingMini(name, faction, minis, knownFactions);
        if (mini) return { kind: "paint", image: mini.imageBase64, mini, automatic: true };
    }
    return { kind: "default" };
}

const MODEL_COUNT_IMAGES = ["image1", "image2", "image3", "image5", "image6", "image10", "image20"] as const;

/**
 * A copy of the unit or character showing the player's own picture, or the same object when there is none.
 * The per-model-count pictures and the image credit are dropped, since they belong to the default art.
 */
export function withCustomImage<T extends { id: string; name: string; faction: string; image?: string; imageCredit?: string }>(
    item: T,
    custom: CustomImages,
    minis: PaintedMini[],
    autoMatch: boolean,
    knownFactions: string[] = [],
): T {
    const resolved = resolveImage(item.id, item.name, item.faction, custom, minis, autoMatch, knownFactions);
    if (resolved.kind === "default") return item;
    const copy: Record<string, unknown> = { ...item, image: resolved.image, imageCredit: undefined, customImage: true };
    for (const key of MODEL_COUNT_IMAGES) delete copy[key];
    return copy as T;
}

/**
 * Shrinks an uploaded picture so it fits in localStorage. Keeps transparency (WebP),
 * and never makes a picture bigger.
 */
export function shrinkImage(file: File, maxSize = 640, quality = 0.85): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Could not read the file"));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error("That file isn't an image"));
            img.onload = () => {
                const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
                const canvas = document.createElement("canvas");
                canvas.width = Math.max(1, Math.round(img.width * scale));
                canvas.height = Math.max(1, Math.round(img.height * scale));
                const ctx = canvas.getContext("2d");
                if (!ctx) return resolve(String(reader.result));
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL("image/webp", quality));
            };
            img.src = String(reader.result);
        };
        reader.readAsDataURL(file);
    });
}
