import { Fragment, useMemo } from "react";

import { buildLoreIndex, nameKey, splitLinks, type LoreRef } from "../../utils/dmLore";
import type { DmScreenData } from "../../utils/dmScreen";

interface LinkedBodyProps {
    text: string;
    data: DmScreenData;
    onOpenLore: (ref: LoreRef) => void;
    emptyText: string;
}

// Read view of a note or recap: [[links]] become buttons that open the page in the Lore tab.
export default function LinkedBody({ text, data, onOpenLore, emptyText }: LinkedBodyProps) {
    const index = useMemo(() => buildLoreIndex(data), [data]);
    if (!text.trim()) return <p className="dms-empty">{emptyText}</p>;
    return (
        <div className="dms-recap-reader">
            <p className="dms-lore-text">
                {splitLinks(text).map((chunk, i) => {
                    if (chunk.type === "text") return <Fragment key={i}>{chunk.text}</Fragment>;
                    const target = index.byName.get(nameKey(chunk.name));
                    return target ? (
                        <button key={i} type="button" className="dms-lore-link" title={`Open ${target.title} in Lore`} onClick={() => onOpenLore(target.ref)}>
                            {chunk.label}
                        </button>
                    ) : (
                        <span key={i} className="dms-lore-link missing" title={`No page called "${chunk.name}" yet`}>
                            {chunk.label}
                        </span>
                    );
                })}
            </p>
        </div>
    );
}

// A row of the [[links]] in a notes field, each opening its page in the Lore tab. Shown under the textarea.
export function NoteLinks({ text, data, onOpenLore }: { text: string; data: DmScreenData; onOpenLore: (ref: LoreRef) => void }) {
    const index = useMemo(() => buildLoreIndex(data), [data]);
    const seen = new Set<string>();
    const links = splitLinks(text).flatMap((chunk) => {
        if (chunk.type !== "link") return [];
        const key = nameKey(chunk.name);
        if (seen.has(key)) return [];
        seen.add(key);
        return [{ key, name: chunk.name, target: index.byName.get(key) }];
    });
    if (links.length === 0) return null;
    return (
        <div className="dms-note-links">
            <span>Links:</span>
            {links.map(({ key, name, target }) =>
                target ? (
                    <button key={key} type="button" className="dms-lore-link" title={`Open ${target.title} in Lore`} onClick={() => onOpenLore(target.ref)}>
                        {target.title}
                    </button>
                ) : (
                    <span key={key} className="dms-lore-link missing" title={`No page called "${name}" yet`}>
                        {name}
                    </span>
                ),
            )}
        </div>
    );
}
