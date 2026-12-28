import { useRef, useState } from "react";
import { resizeImageToDataUrl } from "../../utils/imageResize";
import type { FamilyMember, Job, RelationshipType } from "../../types/FamilyTreeTypes";
import {
    RELATIONSHIP_TYPES,
    createJob,
    jobSpan,
    sortedJobs,
    formatLifespan,
    getDerivedCousinIds,
    getFullName,
    getStepFamily,
    hasImpossibleDates,
    relationBetween,
    sortPeople,
} from "../../utils/FamilyTreeUtils";
import ConfirmButton from "../DmScreen/ConfirmButton";
import Menu from "./Menu";

const LINE_COLOR_PRESETS = ["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#38d9a9", "#da77f2", "#f783ac"];

interface PersonEditorProps {
    person: FamilyMember | null;
    members: FamilyMember[];
    onChange: <K extends keyof FamilyMember>(field: K, value: FamilyMember[K]) => void;
    // A resized JPEG data URL, or undefined to remove the photo.
    onPhoto: (image: string | undefined) => void;
    // Returns an error to show, or null when it worked.
    onConnect: (
        targetId: string,
        type: RelationshipType,
        options?: { linkParentsAsSpouses?: boolean; alsoAddAsParent?: boolean }
    ) => string | null;
    onDisconnect: (targetId: string) => void;
    onAddRelative: (
        type: RelationshipType,
        options?: { linkParentsAsSpouses?: boolean; alsoAddAsParent?: boolean }
    ) => void;
    onSelect: (id: string) => void;
    onCenter: () => void;
    onDelete: () => void;
    onClose: () => void;
}

const relationLabel = (type: RelationshipType) => RELATIONSHIP_TYPES.find(t => t.value === type)?.label ?? type;

type PendingRelationshipChoice =
    | { kind: "new-parent" }
    | { kind: "new-spouse" }
    | { kind: "new-child" }
    | { kind: "connect-spouse"; targetId: string }
    | { kind: "second-parent"; targetId: string; type: "parent" | "child" };

// Everything someone worked as, oldest first, with how long each lasted.
// Pinned jobs show on their card.
function JobList({ person, onChange }: { person: FamilyMember; onChange: (jobs: Job[]) => void }) {
    const jobs = person.jobs ?? [];
    const update = (id: string, fields: Partial<Job>) => onChange(jobs.map(job => (job.id === id ? { ...job, ...fields } : job)));
    const remove = (job: Job) => {
        if (!window.confirm(`Remove ${job.title.trim() || "this job"} from ${getFullName(person) || "this person"}'s occupations?`)) return;
        onChange(jobs.filter(j => j.id !== job.id));
    };

    return (
        <>
            {jobs.length === 0 && <p className="ft-muted">No jobs yet. Add each thing they worked as, and pin the ones to show on their card.</p>}
            <ul className="ft-job-list">
                {sortedJobs(jobs).map(job => {
                    const span = jobSpan(job, person);
                    return (
                        <li key={job.id} className={job.pinned ? "ft-job pinned" : "ft-job"}>
                            <div className="ft-job-head">
                                <input
                                    className="ft-input ft-job-title"
                                    value={job.title}
                                    placeholder="Job title"
                                    aria-label="Job title"
                                    onChange={e => update(job.id, { title: e.target.value })}
                                />
                                <button
                                    type="button"
                                    className={job.pinned ? "ft-small-button ft-pin active" : "ft-small-button ft-pin"}
                                    aria-pressed={job.pinned}
                                    title={job.pinned ? "Shown on the card: click to unpin" : "Show on the card"}
                                    onClick={() => update(job.id, { pinned: !job.pinned })}
                                >
                                    {job.pinned ? "Pinned" : "Pin"}
                                </button>
                                <button
                                    type="button"
                                    className="ft-icon-button ft-icon-button--danger"
                                    aria-label={`Remove ${job.title || "job"}`}
                                    title="Remove this job"
                                    onClick={() => remove(job)}
                                >
                                    ×
                                </button>
                            </div>
                            <input
                                className="ft-input"
                                value={job.place}
                                placeholder="Where (optional)"
                                aria-label="Where"
                                onChange={e => update(job.id, { place: e.target.value })}
                            />
                            <div className="ft-job-years">
                                <input
                                    className="ft-input"
                                    inputMode="numeric"
                                    value={job.from}
                                    placeholder="From (year)"
                                    aria-label="From year"
                                    onChange={e => update(job.id, { from: e.target.value.replace(/[^\d]/g, "").slice(0, 4) })}
                                />
                                <span aria-hidden="true">–</span>
                                <input
                                    className="ft-input"
                                    inputMode="numeric"
                                    value={job.to}
                                    placeholder="To (year)"
                                    aria-label="To year"
                                    onChange={e => update(job.id, { to: e.target.value.replace(/[^\d]/g, "").slice(0, 4) })}
                                />
                            </div>
                            {span && <span className="ft-muted ft-job-span">{span}</span>}
                        </li>
                    );
                })}
            </ul>
            <button type="button" className="ft-small-button" onClick={() => onChange([...jobs, createJob({ pinned: jobs.length === 0 })])}>
                + Add job
            </button>
        </>
    );
}

export default function PersonEditor(props: PersonEditorProps) {
    const { person, members } = props;
    const [newType, setNewType] = useState<RelationshipType>("parent");
    const [newTarget, setNewTarget] = useState("");
    const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
    const [pendingRelationshipChoice, setPendingRelationshipChoice] = useState<PendingRelationshipChoice | null>(null);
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
        setPendingRelationshipChoice(null);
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

    // Step family, worked out from marriages: a parent's spouse, a spouse's children, and their children.
    const step = getStepFamily(members, person);
    const stepFamily = [
        ...step.stepParents.map(id => ({ id, label: "Step-parent" })),
        ...step.stepChildren.map(id => ({ id, label: "Step-child" })),
        ...step.stepSiblings.map(id => ({ id, label: "Step-sibling" })),
    ].flatMap(({ id, label }) => {
        const other = byId.get(id);
        // Ones linked by hand are already in the list above, with their own type picker.
        return other && !relationBetween(person, id) ? [{ other, label }] : [];
    });

    const finishConnect = (
        targetId: string,
        type: RelationshipType,
        options?: { linkParentsAsSpouses?: boolean; alsoAddAsParent?: boolean }
    ) => {
        const error = props.onConnect(targetId, type, options);
        const target = byId.get(targetId);
        setMessage(error
            ? { text: error, error: true }
            : { text: `${getFullName(target!) || "They"} added as ${relationLabel(type).toLowerCase()}.`, error: false });
        if (!error) setNewTarget("");
    };

    const requestConnect = (targetId: string, type: RelationshipType) => {
        if (type === "spouse" && person.children.length > 0 && !person.spouses.includes(targetId)) {
            setPendingRelationshipChoice({ kind: "connect-spouse", targetId });
            return;
        }
        if (type === "parent" || type === "child") {
            const child = type === "parent" ? person : byId.get(targetId);
            const newParentId = type === "parent" ? targetId : person.id;
            if (child && child.parents.length === 1 && !child.parents.includes(newParentId)) {
                setPendingRelationshipChoice({ kind: "second-parent", targetId, type });
                return;
            }
        }
        finishConnect(targetId, type);
    };

    const requestAddRelative = (type: RelationshipType) => {
        if (type === "parent" && person.parents.length === 1) {
            setPendingRelationshipChoice({ kind: "new-parent" });
        } else if (type === "spouse" && person.children.length > 0) {
            setPendingRelationshipChoice({ kind: "new-spouse" });
        } else if (type === "child" && person.spouses.length === 1) {
            setPendingRelationshipChoice({ kind: "new-child" });
        } else {
            props.onAddRelative(type);
        }
    };

    const connect = () => {
        if (newTarget) requestConnect(newTarget, newType);
    };

    const changeType = (targetId: string, type: RelationshipType) => {
        requestConnect(targetId, type);
    };

    const resolveRelationshipChoice = (connectRelatedAsParents: boolean) => {
        const pending = pendingRelationshipChoice;
        if (!pending) return;
        setPendingRelationshipChoice(null);

        if (pending.kind === "second-parent") {
            finishConnect(pending.targetId, pending.type, { linkParentsAsSpouses: connectRelatedAsParents });
        } else if (pending.kind === "connect-spouse") {
            finishConnect(pending.targetId, "spouse", { alsoAddAsParent: connectRelatedAsParents });
        } else if (pending.kind === "new-parent") {
            props.onAddRelative("parent", { linkParentsAsSpouses: connectRelatedAsParents });
        } else if (pending.kind === "new-spouse") {
            props.onAddRelative("spouse", { alsoAddAsParent: connectRelatedAsParents });
        } else {
            props.onAddRelative("child", { alsoAddAsParent: connectRelatedAsParents });
        }
    };

    const relationshipQuestion = pendingRelationshipChoice?.kind === "new-parent"
        ? {
            prompt: `Should the new parent and ${getFullName(byId.get(person.parents[0])!) || "the existing parent"} also be linked as spouses?`,
            yes: "Link as spouses",
            no: "Keep separate",
        }
        : pendingRelationshipChoice?.kind === "new-spouse"
            ? {
                prompt: `Should the new spouse also be added as a parent to ${person.children.length} existing child${person.children.length === 1 ? "" : "ren"}? Otherwise, they will be a step-parent.`,
                yes: "Also add as parent",
                no: "Step-parent only",
            }
            : pendingRelationshipChoice?.kind === "connect-spouse"
                ? {
                    prompt: `Should ${getFullName(byId.get(pendingRelationshipChoice.targetId)!) || "the spouse"} also be added as a parent to ${person.children.length} existing child${person.children.length === 1 ? "" : "ren"}? Otherwise, they will be a step-parent.`,
                    yes: "Also add as parent",
                    no: "Step-parent only",
                }
            : pendingRelationshipChoice?.kind === "new-child"
                ? {
                    prompt: `Should ${getFullName(byId.get(person.spouses[0])!) || "the spouse"} also be added as a parent of the new child?`,
                    yes: "Add both parents",
                    no: "Only add selected parent",
                }
                : pendingRelationshipChoice?.kind === "second-parent"
                    ? (() => {
                        const child = pendingRelationshipChoice.type === "parent"
                            ? person
                            : byId.get(pendingRelationshipChoice.targetId);
                        const existingParent = child?.parents.find(id =>
                            id !== (pendingRelationshipChoice.type === "parent" ? pendingRelationshipChoice.targetId : person.id)
                        );
                        const existingParentName = existingParent ? getFullName(byId.get(existingParent)!) : "the existing parent";
                        const newParentName = getFullName(byId.get(pendingRelationshipChoice.targetId)!) || "the new parent";
                        return {
                            prompt: `Link ${existingParentName} and ${newParentName} as spouses too?`,
                            yes: "Link as spouses",
                            no: "Keep separate",
                        };
                    })()
                    : null;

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
                            onSelect: () => requestAddRelative(type.value),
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
                    ]}
                />
                <ConfirmButton
                    className="ft-small-button ft-delete-confirm"
                    label="Delete"
                    confirmLabel="Confirm?"
                    confirmAriaLabel={`Confirm deleting ${name}; their relationship links will also be removed`}
                    title={`Deleting ${name} also removes their relationship links.`}
                    onConfirm={props.onDelete}
                />
            </header>

            {pendingRelationshipChoice && relationshipQuestion && (
                <div className="ft-relationship-choice" role="group" aria-label="Confirm family relationships">
                    <p>{relationshipQuestion.prompt}</p>
                    <div className="ft-relationship-choice-actions">
                        <button
                            type="button"
                            className="ft-small-button ft-small-button--primary"
                            onClick={() => resolveRelationshipChoice(true)}
                        >
                            {relationshipQuestion.yes}
                        </button>
                        <button
                            type="button"
                            className="ft-small-button"
                            onClick={() => resolveRelationshipChoice(false)}
                        >
                            {relationshipQuestion.no}
                        </button>
                        <button
                            type="button"
                            className="ft-link-button"
                            onClick={() => setPendingRelationshipChoice(null)}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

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
                                : <span className="ft-photo-placeholder">{photoBusy ? "…" : ""}</span>}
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
                </details>

                <details className="ft-section" open>
                    <summary>Birth & death</summary>
                    <div className="ft-field-row">
                        <label className="ft-field">
                            <span>Born</span>
                            <input className="ft-input" type="date" value={person.birthDate || ""} onChange={e => props.onChange("birthDate", e.target.value)} />
                        </label>
                        <label className="ft-field">
                            <span>Where born</span>
                            <input className="ft-input" value={person.birthPlace || ""} placeholder="Town, country" onChange={e => props.onChange("birthPlace", e.target.value)} />
                        </label>
                    </div>
                    <div className="ft-field-row">
                        <label className="ft-field">
                            <span>Died</span>
                            <input className="ft-input" type="date" value={person.deathDate || ""} onChange={e => props.onChange("deathDate", e.target.value)} />
                        </label>
                        <label className="ft-field">
                            <span>Cause of death</span>
                            <input className="ft-input" value={person.causeOfDeath || ""} onChange={e => props.onChange("causeOfDeath", e.target.value)} />
                        </label>
                    </div>
                    <label className="ft-field">
                        <span>Where buried</span>
                        <input className="ft-input" value={person.burialPlace || ""} placeholder="Churchyard, town" onChange={e => props.onChange("burialPlace", e.target.value)} />
                    </label>
                    {hasImpossibleDates(person) && <p className="ft-error">The death date is before the birth date.</p>}
                </details>

                <details className="ft-section" open>
                    <summary>
                        Occupations <span className="ft-count">{(person.jobs ?? []).length}</span>
                    </summary>
                    <JobList person={person} onChange={jobs => props.onChange("jobs", jobs)} />
                </details>

                <details className="ft-section" open>
                    <summary>
                        Relationships <span className="ft-count">{linked.length + derivedCousins.length + stepFamily.length}</span>
                    </summary>

                    {linked.length === 0 && derivedCousins.length === 0 && stepFamily.length === 0 && (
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
                        {stepFamily.map(({ other, label }) => (
                            <li key={`step-${other.id}`} className="ft-relation ft-relation--step ft-relation--derived">
                                <button type="button" className="ft-link-button" onClick={() => props.onSelect(other.id)}>
                                    {getFullName(other) || "Unnamed"}
                                </button>
                                <span className="ft-muted" title="Worked out from marriages: change the parent or spouse links to change it">{label} (via marriage)</span>
                            </li>
                        ))}
                    </ul>

                    <div className="ft-connect">
                        <span className="ft-field-label">Link to someone already in the tree</span>
                        <div className="ft-connect-row">
                            <select className="ft-input" value={newType} onChange={e => setNewType(e.target.value as RelationshipType)} aria-label="Relationship" disabled={!!pendingRelationshipChoice}>
                                {RELATIONSHIP_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                            </select>
                            <select className="ft-input" value={newTarget} onChange={e => setNewTarget(e.target.value)} aria-label="Person" disabled={!!pendingRelationshipChoice}>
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
                        <button type="button" className="ft-small-button ft-small-button--primary" onClick={connect} disabled={!newTarget || !!pendingRelationshipChoice}>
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
