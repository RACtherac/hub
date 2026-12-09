import { useRef, useState } from "react";
import { resizeImageToDataUrl } from "../../utils/imageResize";
import type { FamilyMember, RelationshipType } from "../../types/FamilyTreeTypes";
import {
    RELATIONSHIP_TYPES,
    formatLifespan,
    getDerivedCousinIds,
    getFullName,
    hasImpossibleDates,
    relationBetween,
    sortPeople,
} from "../../utils/FamilyTreeUtils";
import Menu from "./Menu";

const LINE_COLOR_PRESETS = ["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#38d9a9", "#da77f2", "#f783ac"];

interface PersonEditorProps {
    person: FamilyMember | null;
    members: FamilyMember[];
    onChange: <K extends keyof FamilyMember>(field: K, value: FamilyMember[K]) => void;
    // A resized JPEG data URL, or undefined to remove the photo.
    onPhoto: (image: string | undefined) => void;
    // Returns an error to show, or null when it worked.
    onConnect: (targetId: string, type: RelationshipType) => string | null;
    onDisconnect: (targetId: string) => void;
    onAddRelative: (type: RelationshipType) => void;
    onSelect: (id: string) => void;
    onCenter: () => void;
    onDelete: () => void;
    onClose: () => void;
}

const relationLabel = (type: RelationshipType) => RELATIONSHIP_TYPES.find(t => t.value === type)?.label ?? type;

export default function PersonEditor(props: PersonEditorProps) {
    const { person, members } = props;
    const [newType, setNewType] = useState<RelationshipType>("parent");
    const [newTarget, setNewTarget] = useState("");
    const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
    const [photoError, setPhotoError] = useState<string | null>(null);
    const [photoBusy, setPhotoBusy] = useState(false);
    const [photoDragOver, setPhotoDragOver] = useState(false);
    const photoInputRef = useRef<HTMLInputElement | null>(null);
    // Reset the "add relationship" row when another person is opened.
    const [shownId, setShownId] = useState(person?.id ?? null);
    if ((person?.id ?? null) !== shownId) {
        setShownId(person?.id ?? null);
        setNewTarget("");
        setMessage(null);
        setPhotoError(null);
    }

    const handlePhotoFile = async (file: File | undefined) => {
        if (!file) return;
        setPhotoError(null);
        setPhotoBusy(true);
        try {
            props.onPhoto(await resizeImageToDataUrl(file));
        } catch (error) {
            setPhotoError(error instanceof Error ? error.message : "That image couldn't be used.");
        } finally {
            setPhotoBusy(false);
        }
    };

    if (!person) {
        return (
            <aside className="ft-editor ft-editor--empty">
                <div className="ft-empty-state">
                    <span className="ft-empty-icon">🌳</span>
                    <h2>No one selected</h2>
                    <p>Click a card on the tree or a name in the list to see and edit their details.</p>
                </div>
            </aside>
        );
    }

    const name = getFullName(person) || "Unnamed";
    const byId = new Map(members.map(m => [m.id, m]));
    const others = sortPeople(members.filter(m => m.id !== person.id));

    // Direct links, grouped in the order of RELATIONSHIP_TYPES.
    const linked = others
        .map(other => ({ other, type: relationBetween(person, other.id) }))
        .filter((entry): entry is { other: FamilyMember; type: RelationshipType } => entry.type !== null)
        .sort((a, b) => RELATIONSHIP_TYPES.findIndex(t => t.value === a.type) - RELATIONSHIP_TYPES.findIndex(t => t.value === b.type));
    const derivedCousins = getDerivedCousinIds(members, person)
        .filter(id => !person.cousins.includes(id))
        .map(id => byId.get(id))
        .filter((m): m is FamilyMember => !!m);

    const connect = () => {
        if (!newTarget) return;
        const error = props.onConnect(newTarget, newType);
        const target = byId.get(newTarget);
        setMessage(error
            ? { text: error, error: true }
            : { text: `${getFullName(target!) || "They"} added as ${relationLabel(newType).toLowerCase()}.`, error: false });
        if (!error) setNewTarget("");
    };

    const changeType = (targetId: string, type: RelationshipType) => {
        const error = props.onConnect(targetId, type);
        setMessage(error ? { text: error, error: true } : null);
    };

    return (
        <aside className="ft-editor">
            <header className="ft-editor-head">
                <div className="ft-editor-title">
                    <h2>{name}</h2>
                    <span className="ft-muted">{formatLifespan(person) || "No dates yet"}</span>
                </div>
                <Menu
                    label="Add relative ▾"
                    buttonClassName="ft-small-button"
                    align="right"
                    entries={[
                        { heading: `New person linked to ${person.firstName || "them"}` },
                        ...RELATIONSHIP_TYPES.map(type => ({
                            label: `New ${type.label.toLowerCase()}`,
                            onSelect: () => props.onAddRelative(type.value),
                        })),
                    ]}
                />
                <Menu
                    label="⋯"
                    buttonClassName="ft-icon-button"
                    align="right"
                    title="More actions"
                    entries={[
                        { label: "Center on tree", icon: "◎", onSelect: props.onCenter },
                        { label: "Close", icon: "✕", onSelect: props.onClose },
                        { divider: true },
                        { label: "Delete person", icon: "🗑", danger: true, onSelect: props.onDelete },
                    ]}
                />
            </header>

            <div className="ft-editor-scroll">
                <details className="ft-section" open>
                    <summary>Details</summary>
                    <div className="ft-photo-field">
                        <button
                            type="button"
                            className={photoDragOver ? "ft-photo-preview drag-over" : "ft-photo-preview"}
                            onClick={() => photoInputRef.current?.click()}
                            onDragOver={e => { e.preventDefault(); setPhotoDragOver(true); }}
                            onDragLeave={() => setPhotoDragOver(false)}
                            onDrop={e => { e.preventDefault(); setPhotoDragOver(false); handlePhotoFile(e.dataTransfer.files[0]); }}
                            title="Click or drop an image here"
                            aria-label={person.image ? "Change photo" : "Upload photo"}
                        >
                            {person.image
                                ? <img src={person.image} alt="" />
                                : <span className="ft-photo-placeholder">{photoBusy ? "…" : "📷"}</span>}
                        </button>
                        <div className="ft-photo-actions">
                            <span className="ft-field-label">Photo</span>
                            <div className="ft-photo-buttons">
                                <button type="button" className="ft-small-button" onClick={() => photoInputRef.current?.click()} disabled={photoBusy}>
                                    {photoBusy ? "Processing…" : person.image ? "Change" : "Upload photo"}
                                </button>
                                {person.image && (
                                    <button type="button" className="ft-small-button" onClick={() => props.onPhoto(undefined)} disabled={photoBusy}>
                                        Remove
                                    </button>
                                )}
                            </div>
                            <span className="ft-muted">Or drop an image on the box. It's shrunk to save space.</span>
                        </div>
                        <input
                            ref={photoInputRef}
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={e => { handlePhotoFile(e.target.files?.[0]); e.target.value = ""; }}
                        />
                    </div>
                    {photoError && <p className="ft-error">{photoError}</p>}
                    <div className="ft-field-row">
                        <label className="ft-field">
                            <span>First name</span>
                            <input className="ft-input" value={person.firstName} onChange={e => props.onChange("firstName", e.target.value)} />
                        </label>
                        <label className="ft-field">
                            <span>Last name</span>
                            <input className="ft-input" value={person.lastName} onChange={e => props.onChange("lastName", e.target.value)} />
                        </label>
                    </div>
                    <label className="ft-field">
                        <span>Gender</span>
                        <select
                            className="ft-input"
                            value={person.gender}
                            onChange={e => props.onChange("gender", e.target.value as FamilyMember["gender"])}
                        >
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other / unknown</option>
                        </select>
                    </label>
                    <div className="ft-field-row">
                        <label className="ft-field">
                            <span>Born</span>
                            <input className="ft-input" type="date" value={person.birthDate || ""} onChange={e => props.onChange("birthDate", e.target.value)} />
                        </label>
                        <label className="ft-field">
                            <span>Died</span>
                            <input className="ft-input" type="date" value={person.deathDate || ""} onChange={e => props.onChange("deathDate", e.target.value)} />
                        </label>
                    </div>
                    {hasImpossibleDates(person) && <p className="ft-error">The death date is before the birth date.</p>}
                    <label className="ft-field">
                        <span>Occupation</span>
                        <input className="ft-input" value={person.occupation || ""} onChange={e => props.onChange("occupation", e.target.value)} />
                    </label>
                </details>

                <details className="ft-section" open>
                    <summary>
                        Relationships <span className="ft-count">{linked.length + derivedCousins.length}</span>
                    </summary>

                    {linked.length === 0 && derivedCousins.length === 0 && (
                        <p className="ft-muted">No relationships yet. Link someone below, or use “Add relative”.</p>
                    )}

                    <ul className="ft-relation-list">
                        {linked.map(({ other, type }) => (
                            <li key={other.id} className={`ft-relation ft-relation--${type}`}>
                                <button type="button" className="ft-link-button" onClick={() => props.onSelect(other.id)} title="Open their details">
                                    {getFullName(other) || "Unnamed"}
                                </button>
                                <select
                                    className="ft-input ft-relation-type"
                                    value={type}
                                    onChange={e => changeType(other.id, e.target.value as RelationshipType)}
                                    aria-label={`How ${getFullName(other)} is related`}
                                >
                                    {RELATIONSHIP_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                                </select>
                                <button
                                    type="button"
                                    className="ft-icon-button ft-icon-button--danger"
                                    onClick={() => props.onDisconnect(other.id)}
                                    aria-label={`Remove link to ${getFullName(other)}`}
                                    title="Remove this link"
                                >
                                    ×
                                </button>
                            </li>
                        ))}
                        {derivedCousins.map(other => (
                            <li key={other.id} className="ft-relation ft-relation--cousin ft-relation--derived">
                                <button type="button" className="ft-link-button" onClick={() => props.onSelect(other.id)}>
                                    {getFullName(other) || "Unnamed"}
                                </button>
                                <span className="ft-muted" title="Worked out from the parent and sibling links">Cousin (via parents)</span>
                            </li>
                        ))}
                    </ul>

                    <div className="ft-connect">
                        <span className="ft-field-label">Link to someone already in the tree</span>
                        <div className="ft-connect-row">
                            <select className="ft-input" value={newType} onChange={e => setNewType(e.target.value as RelationshipType)} aria-label="Relationship">
                                {RELATIONSHIP_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                            </select>
                            <select className="ft-input" value={newTarget} onChange={e => setNewTarget(e.target.value)} aria-label="Person">
                                <option value="">Choose person…</option>
                                {others.map(other => {
                                    const current = relationBetween(person, other.id);
                                    return (
                                        <option key={other.id} value={other.id}>
                                            {getFullName(other) || "Unnamed"}{current ? ` (${relationLabel(current).toLowerCase()})` : ""}
                                        </option>
                                    );
                                })}
                            </select>
                        </div>
                        <button type="button" className="ft-small-button ft-small-button--primary" onClick={connect} disabled={!newTarget}>
                            Link as {relationLabel(newType).toLowerCase()}
                        </button>
                        {message && <p className={message.error ? "ft-error" : "ft-success"}>{message.text}</p>}
                    </div>
                </details>

                {person.parents.length > 0 && (
                    <details className="ft-section">
                        <summary>Line from parents</summary>
                        <div className="ft-line-color-swatches">
                            {LINE_COLOR_PRESETS.map(color => (
                                <button
                                    key={color}
                                    type="button"
                                    className={person.lineColor === color ? "ft-line-color-swatch active" : "ft-line-color-swatch"}
                                    style={{ background: color }}
                                    onClick={() => props.onChange("lineColor", color)}
                                    aria-label={`Use ${color}`}
                                    title={color}
                                />
                            ))}
                            <input
                                type="color"
                                className="ft-line-color-custom"
                                value={person.lineColor ?? "#4faaff"}
                                onChange={e => props.onChange("lineColor", e.target.value)}
                                title="Pick any colour"
                            />
                        </div>
                        <div className="ft-line-color-footer">
                            <span className="ft-muted">{person.lineColor ?? "Default (shared blue line)"}</span>
                            {person.lineColor && (
                                <button type="button" className="ft-small-button" onClick={() => props.onChange("lineColor", undefined)}>Reset</button>
                            )}
                        </div>
                    </details>
                )}

                <details className="ft-section">
                    <summary>Contact & notes</summary>
                    <label className="ft-field">
                        <span>Email</span>
                        <input className="ft-input" type="email" value={person.email || ""} onChange={e => props.onChange("email", e.target.value)} />
                    </label>
                    <label className="ft-field">
                        <span>Phone</span>
                        <input className="ft-input" type="tel" value={person.phone || ""} onChange={e => props.onChange("phone", e.target.value)} />
                    </label>
                    <label className="ft-field">
                        <span>Notes</span>
                        <textarea className="ft-input" rows={5} value={person.notes || ""} onChange={e => props.onChange("notes", e.target.value)} />
                    </label>
                </details>
            </div>
        </aside>
    );
}
