export const PAINT_RECORDS_KEY = "miniature-paint-records";
export const PAINT_RECORDS_CHANGED_EVENT = "paint-tracker-records-changed";

const DATABASE_NAME = "hub-paint-tracker";
const DATABASE_VERSION = 1;
const STORE_NAME = "data";
const RECORDS_ID = "records";
const imageBlobCache = new Map<string, { dataUrl: string; blob: Blob }>();

interface StoredValue<T> {
    key: string;
    value: T;
}

function openDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
        request.onupgradeneeded = () => {
            request.result.createObjectStore(STORE_NAME, { keyPath: "key" });
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error ?? new Error("Could not open Paint Tracker storage."));
        request.onblocked = () => reject(new Error("Paint Tracker storage is blocked by another open tab. Close other tabs and try again."));
    });
}

function readRecords<T>(value: unknown): T[] {
    if (!Array.isArray(value)) throw new Error("Paint Tracker storage contains invalid records.");
    return value as T[];
}

async function storeImagesAsBlobs<T>(records: T[]): Promise<T[]> {
    return Promise.all(records.map(async (record) => {
        const value = record as Record<string, unknown>;
        if (typeof value.imageBase64 !== "string") return record;
        const { imageBase64, ...metadata } = value;
        const id = typeof value.id === "string" ? value.id : null;
        const cached = id ? imageBlobCache.get(id) : undefined;
        const imageBlob = !imageBase64 ? null
            : cached?.dataUrl === imageBase64 ? cached.blob
                : await (await fetch(imageBase64)).blob();
        if (id && imageBlob) imageBlobCache.set(id, { dataUrl: imageBase64, blob: imageBlob });
        else if (id) imageBlobCache.delete(id);
        return { ...metadata, imageBlob } as T;
    }));
}

function blobToDataUrl(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error ?? new Error("Could not read a stored Paint Tracker image."));
        reader.readAsDataURL(blob);
    });
}

async function restoreImagesFromBlobs<T>(records: T[]): Promise<T[]> {
    return Promise.all(records.map(async (record) => {
        const value = record as Record<string, unknown>;
        if (value.imageBlob === null) {
            const metadata = { ...value };
            delete metadata.imageBlob;
            return { ...metadata, imageBase64: "" } as T;
        }
        if (!(value.imageBlob instanceof Blob)) return record;
        const { imageBlob, ...metadata } = value;
        const imageBase64 = await blobToDataUrl(imageBlob);
        if (typeof value.id === "string") imageBlobCache.set(value.id, { dataUrl: imageBase64, blob: imageBlob });
        return { ...metadata, imageBase64 } as T;
    }));
}

export async function getPaintRecords<T>(): Promise<T[]> {
    const database = await openDatabase();
    let migrated = false;
    try {
        const records = await new Promise<T[]>((resolve, reject) => {
            const transaction = database.transaction(STORE_NAME, "readwrite");
            const store = transaction.objectStore(STORE_NAME);
            let result: T[] = [];
            let failure: Error | null = null;
            const request = store.get(RECORDS_ID);

            request.onsuccess = () => {
                if (request.result) {
                    try {
                        result = readRecords<T>((request.result as StoredValue<unknown>).value);
                    } catch (error) {
                        failure = error instanceof Error ? error : new Error("Could not read Paint Tracker storage.");
                        transaction.abort();
                    }
                    return;
                }

                try {
                    const legacy = localStorage.getItem(PAINT_RECORDS_KEY);
                    result = legacy === null ? [] : readRecords<T>(JSON.parse(legacy));
                    store.put({ key: RECORDS_ID, value: result } satisfies StoredValue<T[]>);
                    migrated = legacy !== null;
                } catch (error) {
                    failure = error instanceof Error ? error : new Error("Could not migrate Paint Tracker records.");
                    transaction.abort();
                }
            };
            request.onerror = () => {
                failure = request.error ?? new Error("Could not read Paint Tracker storage.");
            };
            transaction.oncomplete = () => resolve(result);
            transaction.onerror = () => reject(failure ?? transaction.error ?? new Error("Could not read Paint Tracker storage."));
            transaction.onabort = () => reject(failure ?? transaction.error ?? new Error("Could not read Paint Tracker storage."));
        });

        if (migrated) {
            try { localStorage.removeItem(PAINT_RECORDS_KEY); } catch { /* IndexedDB already has the migrated copy. */ }
        }
        return restoreImagesFromBlobs(records);
    } finally {
        database.close();
    }
}

export async function savePaintRecords<T extends { id: string }>(records: T[]): Promise<void> {
    const storedRecords = await storeImagesAsBlobs(records);
    const database = await openDatabase();
    try {
        await new Promise<void>((resolve, reject) => {
            const transaction = database.transaction(STORE_NAME, "readwrite");
            transaction.objectStore(STORE_NAME).put({ key: RECORDS_ID, value: storedRecords } satisfies StoredValue<T[]>);
            transaction.oncomplete = () => resolve();
            transaction.onerror = () => reject(transaction.error ?? new Error("Could not save Paint Tracker records."));
            transaction.onabort = () => reject(transaction.error ?? new Error("Could not save Paint Tracker records."));
        });
        const savedIds = new Set(records.map((record) => record.id));
        for (const id of imageBlobCache.keys()) {
            if (!savedIds.has(id)) imageBlobCache.delete(id);
        }
        window.dispatchEvent(new Event(PAINT_RECORDS_CHANGED_EVENT));
        if (typeof BroadcastChannel !== "undefined") {
            const channel = new BroadcastChannel(PAINT_RECORDS_CHANGED_EVENT);
            channel.postMessage("changed");
            channel.close();
        }
    } finally {
        database.close();
    }
}

export function subscribeToPaintRecords(callback: () => void): () => void {
    window.addEventListener(PAINT_RECORDS_CHANGED_EVENT, callback);
    const channel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(PAINT_RECORDS_CHANGED_EVENT) : null;
    channel?.addEventListener("message", callback);
    return () => {
        window.removeEventListener(PAINT_RECORDS_CHANGED_EVENT, callback);
        channel?.close();
    };
}

export function paintStorageError(error: unknown): string {
    if (error instanceof DOMException && (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED")) {
        return "Browser storage is full. Export your records and free some device storage.";
    }
    return error instanceof Error ? error.message : "This change couldn't be saved in browser storage.";
}
