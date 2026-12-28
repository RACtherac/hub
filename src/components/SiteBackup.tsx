import { useEffect, useRef, useState } from "react";
import { backupReminder, buildBackup, hasSavedData, LAST_BACKUP_KEY, parseBackup, restoreBackup, summarizeBackup, type KeyValueStore } from "../utils/siteBackup";
import { getPaintRecords, PAINT_RECORDS_KEY, paintStorageError, savePaintRecords } from "../utils/paintTrackerStorage";

function describe(summary: Record<string, number>) {
    return Object.keys(summary).sort().join(", ");
}

function backupStorage(storage: Storage, records?: unknown[]): KeyValueStore {
    const keys: string[] = [];
    for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (key !== null && key !== PAINT_RECORDS_KEY) keys.push(key);
    }
    if (records?.length) keys.push(PAINT_RECORDS_KEY);
    keys.sort();
    return {
        length: keys.length,
        key: (index) => keys[index] ?? null,
        getItem: (key) => key === PAINT_RECORDS_KEY && records ? JSON.stringify(records) : storage.getItem(key),
        setItem: (key, value) => {
            if (key !== PAINT_RECORDS_KEY) storage.setItem(key, value);
        },
    };
}

function isPaintRecord(value: unknown): value is { id: string } {
    return !!value && typeof value === "object" && "id" in value && typeof value.id === "string";
}

function recordsFromBackup(value: unknown): Array<{ id: string }> {
    if (!Array.isArray(value) || !value.every(isPaintRecord)) {
        throw new Error("The Paint Tracker entry in this backup is invalid.");
    }
    return value;
}

/** Export / import of everything every project has saved in this browser. */
export default function SiteBackup() {
    const fileInput = useRef<HTMLInputElement>(null);
    const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null);
    const [lastBackup, setLastBackup] = useState(() => localStorage.getItem(LAST_BACKUP_KEY));
    const [hasData, setHasData] = useState(() => hasSavedData(localStorage));
    const reminder = backupReminder(lastBackup, hasData);

    useEffect(() => {
        let active = true;
        void getPaintRecords<unknown>().then((records) => {
            if (active) setHasData(hasSavedData(localStorage) || records.length > 0);
        }).catch((error: unknown) => {
            if (active) setMessage({ text: paintStorageError(error), error: true });
        });
        return () => { active = false; };
    }, []);

    async function exportAll() {
        try {
            const records = await getPaintRecords<unknown>();
            setHasData(hasSavedData(localStorage) || records.length > 0);
            const backup = buildBackup(backupStorage(localStorage, records));
            const summary = summarizeBackup(backup);
            if (Object.keys(summary).length === 0) {
                setMessage({ text: "Nothing saved yet — use a project first.", error: true });
                return;
            }
            const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `hub-backup-${backup.exportedAt.slice(0, 10)}.json`;
            link.click();
            URL.revokeObjectURL(url);
            const now = new Date().toISOString();
            try { localStorage.setItem(LAST_BACKUP_KEY, now); } catch { /* the reminder just stays */ }
            setLastBackup(now);
            setMessage({ text: `Exported: ${describe(summary)}.` });
        } catch (error) {
            setMessage({ text: paintStorageError(error), error: true });
        }
    }

    async function importAll(file: File) {
        try {
            const backup = parseBackup(await file.text());
            const summary = summarizeBackup(backup);
            const ok = window.confirm(
                `Import ${file.name}?\n\nThis replaces the saved data for: ${describe(summary)}.\nProjects not in the file are left as they are.`,
            );
            if (!ok) return;
            const paintEntry = backup.items[PAINT_RECORDS_KEY];
            const paintRecords = paintEntry
                ? recordsFromBackup("text" in paintEntry ? JSON.parse(paintEntry.text) : paintEntry.json)
                : null;
            restoreBackup(backup, backupStorage(localStorage));
            if (paintRecords) await savePaintRecords(paintRecords);
            setMessage({ text: `Imported: ${describe(summary)}.` });
            const savedRecords = await getPaintRecords<unknown>();
            setHasData(hasSavedData(localStorage) || savedRecords.length > 0);
        } catch (error) {
            setMessage({ text: paintStorageError(error), error: true });
        }
    }

    return (
        <div className="site-backup">
            {reminder && (
                <span
                    className={`site-backup-reminder${reminder.overdue ? " is-overdue" : ""}`}
                    title="Everything is saved only in this browser. Export all data now and then so it can't be lost."
                >
                    {reminder.overdue ? "" : ""}{reminder.text}
                </span>
            )}
            <button
                type="button"
                className={`site-backup-btn${reminder?.overdue ? " is-due" : ""}`}
                onClick={exportAll}
            >
                Export all data ↓
            </button>
            <button type="button" className="site-backup-btn" onClick={() => fileInput.current?.click()}>
                Import all data ↑
            </button>
            <input
                ref={fileInput}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = "";
                    if (file) void importAll(file);
                }}
            />
            {message && (
                <span className={`site-backup-msg${message.error ? " is-error" : ""}`} role="status">
                    {message.text}
                </span>
            )}
        </div>
    );
}
