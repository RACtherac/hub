import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../components/styles/paint-tracker.css";
import PaintPicker from "../components/PaintPicker/PaintPicker";
import { loadInventory, type InventoryPaint } from "../utils/paintInventory";
import { UNIT_TYPES, collectionProgress, recordModels, recordStages, stageProgressRatio, type StageCounts, type StageId } from "../utils/paintProgress";
import { loadGoal, loadHistory, saveGoal, saveHistory, withChange, type PaintGoal } from "../utils/paintHistory";
import { GoalPanel, StageBar, StageEditor } from "../components/PaintProgress/PaintProgress";
import ConfirmButton from "../components/DmScreen/ConfirmButton";
import { resizeImageToDataUrl } from "../utils/imageResize";
import { getPaintRecords, paintStorageError, savePaintRecords } from "../utils/paintTrackerStorage";


/** One paint used by a miniature and the part or technique it is applied to. */
interface PaintEntry {
  id: string;
  brand: string;
  color: string;
  area: string;
  technique: string;
}

/** A named group of paints, such as armor, cloth, or weapons. */
interface PaintCollection {
  id: string;
  name: string;
  paints: PaintEntry[];
  copiedFrom?: { id: string; name: string };
}

/** Stored record for a miniature, including its recipe and painting progress. */
interface MiniatureRecord {
  id: string;
  name: string;
  faction: string;
  group?: string;
  imageBase64: string;
  collections: PaintCollection[];
  notes: string;
  createdAt: string;
  startedAt?: string;
  finishedAt?: string;
  recipeOnly?: boolean;
  // Pinned minis are listed first, and by name in the inventory's "Used in".
  pinned?: boolean;
  /** Character, Battleline, Vehicle… (UNIT_TYPES). */
  unitType?: string;
  /** Models in the unit; missing means one. */
  modelCount?: number;
  /** Kept equal to stages.painted, which the army builder and older backups read. */
  modelsPainted?: number;
  /** Models that have reached each stage (Built → Based). */
  stages?: StageCounts;
}

/** "3 / 5 painted", or "✓ painted" when every model is done. */
function progressLabel(record: MiniatureRecord): string {
  if (record.recipeOnly) return "Recipe only";
  const { models, painted } = recordModels(record);
  return painted >= models ? "✓ painted" : `${painted} / ${models} painted`;
}

/** The record with new stage counts, keeping modelsPainted in step. */
function withStages(record: MiniatureRecord, stages: StageCounts): MiniatureRecord {
  return { ...record, modelCount: recordModels(record).models, stages, modelsPainted: stages.painted };
}

function newPaint(): PaintEntry {
  return { id: crypto.randomUUID(), brand: "", color: "", area: "", technique: "" };
}

function newCollection(): PaintCollection {
  return { id: crypto.randomUUID(), name: "", paints: [newPaint()] };
}


function totalPaints(record: MiniatureRecord): number {
  return record.collections.reduce(
    (sum, c) => sum + c.paints.filter((p) => p.color).length,
    0
  );
}

// ── Gallery View ──────────────────────────────────────────────────────────────

function GalleryCard({
  record,
  onClick,
  onTogglePin,
  selectionMode,
  selected,
  onToggleSelection,
}: {
  record: MiniatureRecord;
  onClick: () => void;
  onTogglePin: () => void;
  selectionMode: boolean;
  selected: boolean;
  onToggleSelection: () => void;
}) {
  const { models, painted } = recordModels(record);
  return (
    <article
      className={`pt-card${record.pinned ? " pinned" : ""}${selected ? " selected" : ""}`}
      onClick={selectionMode ? onToggleSelection : onClick}
    >
      <button
        type="button"
        className={record.pinned ? "pt-pin-btn active" : "pt-pin-btn"}
        aria-pressed={!!record.pinned}
        title={record.pinned ? "Unpin" : "Pin: listed first, and by name in the inventory's Used in"}
        onClick={(e) => { e.stopPropagation(); onTogglePin(); }}
      >
        {record.pinned ? "★ pinned" : "☆ pin"}
      </button>
      {selectionMode && (
        <button
          type="button"
          className={selected ? "pt-card-select-btn active" : "pt-card-select-btn"}
          aria-pressed={selected}
          onClick={(event) => { event.stopPropagation(); onToggleSelection(); }}
        >
          {selected ? "✓ selected" : "select"}
        </button>
      )}
      <div className="pt-card-img-wrap">
        {record.imageBase64 ? (
          <img src={record.imageBase64} alt={record.name} className="pt-card-img" />
        ) : (
          <div className="pt-card-img-placeholder">
            <span>no image</span>
          </div>
        )}
        <div className="pt-card-paint-count">
          {totalPaints(record)}
          <span>paints</span>
        </div>
      </div>
      <div className="pt-card-body">
        <p className="pt-card-faction">
          {record.faction || "No faction"}
          {record.group && <span className="pt-card-type"> · {record.group}</span>}
          {record.unitType && <span className="pt-card-type"> · {record.unitType}</span>}
        </p>
        <h3 className="pt-card-name">{record.name || "Untitled Miniature"}</h3>
        {record.recipeOnly ? (
          <div className="pt-card-progress done"><span>Recipe only</span></div>
        ) : (
          <>
            <div className={painted >= models ? "pt-card-progress done" : "pt-card-progress"}>
              <span>{progressLabel(record)}</span>
            </div>
            <StageBar counts={recordStages(record)} models={models} />
          </>
        )}
        <p className="pt-card-date">
          {new Date(record.createdAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>
      </div>
      {!selectionMode && <span className="pt-card-arrow">→</span>}
    </article>
  );
}

// ── Detail View ───────────────────────────────────────────────────────────────

function DetailView({
  record,
  onBack,
  onEdit,
  onDelete,
  onDuplicate,
  onTogglePin,
  onStagesChange,
}: {
  record: MiniatureRecord;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onTogglePin: () => void;
  onStagesChange: (stages: StageCounts) => void;
}) {
  // Export the complete record, including its paint recipe and progress metadata.
  function exportRecord() {
    const data = { version: 1, exportedAt: new Date().toISOString(), records: [record] };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${(record.name || "miniature").replace(/\s+/g, "-").toLowerCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  // Build a printable HTML document so the browser can generate a PDF without a server.
  function exportPDF() {
    const cols = record.collections
      .map((c) => ({ ...c, paints: c.paints.filter((p) => p.color || p.brand) }))
      .filter((c) => c.paints.length > 0);

    const collectionsHTML = cols.map((col) => `
      ${col.name ? `<h3 class="col-name">${col.name}</h3>` : ""}
      <table>
        <thead>
          <tr><th>#</th><th>Color</th><th>Brand</th><th>Area</th><th>Technique</th></tr>
        </thead>
        <tbody>
          ${col.paints.map((p, i) => `
            <tr>
              <td class="num">${String(i + 1).padStart(2, "0")}</td>
              <td><strong>${p.color || "—"}</strong></td>
              <td>${p.brand || "—"}</td>
              <td>${p.area || "—"}</td>
              <td>${p.technique || "—"}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `).join("");

    const imageHTML = record.imageBase64
      ? `<img src="${record.imageBase64}" class="mini-img" alt="${record.name}" />`
      : "";

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${record.name || "Paint Recipe"}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: "Helvetica Neue", Arial, sans-serif; font-size: 12px; color: #1a1a1a; padding: 32px; }
    .header { display: flex; gap: 24px; align-items: flex-start; margin-bottom: 28px; border-bottom: 2px solid #1a1a1a; padding-bottom: 20px; }
    .mini-img { width: 120px; height: 120px; object-fit: cover; border: 1px solid #ccc; flex-shrink: 0; }
    .meta { flex: 1; }
    .faction { font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #666; margin-bottom: 4px; }
    .mini-name { font-size: 22px; font-weight: 700; margin-bottom: 8px; }
    .date { font-size: 10px; color: #999; margin-bottom: 10px; }
    .notes { font-size: 11px; color: #444; line-height: 1.6; border-left: 3px solid #e8c547; padding-left: 10px; }
    .recipe-label { font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase; color: #999; margin-bottom: 14px; }
    .col-name { font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin: 16px 0 8px; color: #333; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    th { font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; text-align: left; padding: 6px 8px; background: #f4f4f4; border-bottom: 1px solid #ddd; color: #666; }
    td { padding: 7px 8px; border-bottom: 1px solid #eee; vertical-align: top; }
    td.num { color: #aaa; font-size: 10px; width: 28px; }
    tr:last-child td { border-bottom: none; }
    .footer { margin-top: 32px; font-size: 9px; color: #bbb; letter-spacing: 0.08em; }
  </style>
</head>
<body>
  <div class="header">
    ${imageHTML}
    <div class="meta">
      <p class="faction">${record.faction || "No faction"}</p>
      <h1 class="mini-name">${record.name || "Untitled Miniature"}</h1>
      <p class="date">Recorded ${new Date(record.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
      ${record.notes ? `<p class="notes">${record.notes}</p>` : ""}
    </div>
  </div>
  <p class="recipe-label">// paint recipe</p>
  ${cols.length === 0 ? "<p>No paints recorded.</p>" : collectionsHTML}
  <p class="footer">Exported from Paint Tracker · ${new Date().toLocaleDateString()}</p>
  <script>window.onload = () => { window.print(); }</script>
</body>
</html>`;

    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(html);
    win.document.close();
  }
  const collections = record.collections
    .map((c) => ({
      ...c,
      paints: c.paints.filter((p) => p.color || p.brand || p.area || p.technique),
    }))
    .filter((c) => c.paints.length > 0);

  return (
    <div className="pt-detail">
      <div className="pt-detail-header">
        <button className="pt-back-btn" onClick={onBack}>
          ← back
        </button>
        <div className="pt-detail-actions">
          <button className={record.pinned ? "pt-io-btn pt-pin-active" : "pt-io-btn"} aria-pressed={!!record.pinned} onClick={onTogglePin}>
            {record.pinned ? "★ pinned" : "☆ pin"}
          </button>
          <button className="pt-edit-btn" onClick={onEdit}>
            edit
          </button>
          <button className="pt-io-btn" onClick={onDuplicate}>
            duplicate
          </button>
          <button className="pt-io-btn" onClick={exportRecord}>
            JSON ↓
          </button>
          <button className="pt-io-btn" onClick={exportPDF}>
            PDF ↓
          </button>
          <button className="pt-delete-btn" onClick={onDelete}>
            delete
          </button>
        </div>
      </div>

      <div className="pt-detail-layout">
        <div className="pt-detail-image-col">
          {record.imageBase64 ? (
            <img src={record.imageBase64} alt={record.name} className="pt-detail-img" />
          ) : (
            <div className="pt-detail-img-placeholder">no image</div>
          )}
          <p className="pt-detail-date">
            Recorded{" "}
            {new Date(record.createdAt).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
            {record.startedAt && ` · Started ${new Date(`${record.startedAt}T00:00:00`).toLocaleDateString("en-GB")}`}
            {record.finishedAt && ` · Finished ${new Date(`${record.finishedAt}T00:00:00`).toLocaleDateString("en-GB")}`}
          </p>
        </div>

        <div className="pt-detail-info-col">
          <p className="pt-detail-faction">
            {record.faction || "No faction"}
            {record.group && ` · ${record.group}`}
          </p>
          <h2 className="pt-detail-name">{record.name || "Untitled Miniature"}</h2>
          {record.recipeOnly ? (
            <p className="pt-detail-progress-label">Recipe only · no model progress</p>
          ) : (
            <div className="pt-detail-progress">
              <span>
                {record.unitType ? `${record.unitType} · ` : ""}
                {recordModels(record).models} model{recordModels(record).models !== 1 ? "s" : ""} · {progressLabel(record)}
              </span>
              <StageBar counts={recordStages(record)} models={recordModels(record).models} />
              <StageEditor counts={recordStages(record)} models={recordModels(record).models} onChange={onStagesChange} />
            </div>
          )}

          {record.notes && (
            <p className="pt-detail-notes">{record.notes}</p>
          )}

          <div className="pt-recipe-header">
            <span className="pt-recipe-label">// paint recipe</span>
            <div className="pt-recipe-line" />
          </div>

          {collections.length === 0 ? (
            <p className="pt-no-paints">No paints recorded.</p>
          ) : (
            <div className="pt-collections">
              {collections.map((col) => (
                <div key={col.id} className="pt-collection-section">
                  {col.name && (
                    <p className="pt-collection-name">{col.name}</p>
                  )}
                  <ol className="pt-paint-list">
                    {col.paints.map((p, i) => (
                      <li key={p.id} className="pt-paint-row">
                        <span className="pt-paint-num">{String(i + 1).padStart(2, "0")}</span>
                        <div className="pt-paint-info">
                          <span className="pt-paint-color">{p.color}</span>
                          {p.brand && <span className="pt-paint-brand">{p.brand}</span>}
                          {p.area && <span className="pt-paint-area">{p.area}</span>}
                          {p.technique && <span className="pt-paint-technique">{p.technique}</span>}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Editor Form ───────────────────────────────────────────────────────────────

function SuggestionInput({
  id,
  value,
  suggestions,
  placeholder,
  onChange,
}: {
  id: string;
  value: string;
  suggestions: string[];
  placeholder: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const listId = `${id}-suggestions`;
  const query = value.trim().toLocaleLowerCase();
  const matches = suggestions.filter((suggestion) =>
    suggestion.toLocaleLowerCase().includes(query) &&
    suggestion.toLocaleLowerCase() !== query
  );

  function choose(suggestion: string) {
    onChange(suggestion);
    setOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && matches.length > 0) {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index + 1) % matches.length);
    } else if (event.key === "ArrowUp" && matches.length > 0) {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => index <= 0 ? matches.length - 1 : index - 1);
    } else if (event.key === "Enter" && open && activeIndex >= 0 && matches[activeIndex]) {
      event.preventDefault();
      choose(matches[activeIndex]);
    } else if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <div className="pt-suggestion-wrap">
      <input
        id={id}
        className="pt-input"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open && matches.length > 0}
        aria-controls={listId}
        aria-activedescendant={open && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        placeholder={placeholder}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onFocus={() => { setOpen(true); setActiveIndex(-1); }}
        onBlur={() => { setOpen(false); setActiveIndex(-1); }}
        onKeyDown={handleKeyDown}
      />
      {open && matches.length > 0 && (
        <div className="pt-suggestion-list" id={listId} role="listbox">
          {matches.map((suggestion, index) => (
            <div
              key={suggestion}
              id={`${listId}-${index}`}
              className={activeIndex === index ? "pt-suggestion-option active" : "pt-suggestion-option"}
              role="option"
              aria-selected={activeIndex === index}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => choose(suggestion)}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EditorForm({
  initial,
  factionSuggestions,
  groupSuggestions,
  reusableRecipes,
  onSave,
  onCancel,
}: {
  initial?: MiniatureRecord;
  factionSuggestions: string[];
  groupSuggestions: string[];
  reusableRecipes: MiniatureRecord[];
  onSave: (record: MiniatureRecord) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [faction, setFaction] = useState(initial?.faction ?? "");
  const [noFaction, setNoFaction] = useState(initial ? !initial.faction : false);
  const [group, setGroup] = useState(initial?.group ?? "");
  const [imageBase64, setImageBase64] = useState(initial?.imageBase64 ?? "");
  const [collections, setCollections] = useState<PaintCollection[]>(
    initial?.collections?.length ? initial.collections : [newCollection()]
  );
  const [recipeToAddId, setRecipeToAddId] = useState("");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [startedAt, setStartedAt] = useState(initial?.startedAt ?? "");
  const [finishedAt, setFinishedAt] = useState(initial?.finishedAt ?? "");
  const [recipeOnly, setRecipeOnly] = useState(initial?.recipeOnly ?? false);
  const [unitType, setUnitType] = useState(initial?.unitType ?? "");
  const [modelCount, setModelCount] = useState(initial?.modelCount ?? 1);
  const [modelCountInput, setModelCountInput] = useState(String(initial?.modelCount ?? 1));
  const [stages, setStages] = useState<StageCounts>(() => recordStages(initial ?? {}));
  const [inventory] = useState<InventoryPaint[]>(loadInventory);
  const fileRef = useRef<HTMLInputElement>(null);
  const dragPaint = useRef<{ collectionId: string; paintId: string } | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);
  const [dropTargetPaint, setDropTargetPaint] = useState<{ collectionId: string; paintId: string } | null>(null);
  const [imageError, setImageError] = useState("");
  const [imageBusy, setImageBusy] = useState(false);

  // Store the selected image as a data URL so it can be kept in local storage.
  async function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageError("");
    setImageBusy(true);
    try {
      setImageBase64(await resizeImageToDataUrl(file, 800, 0.72));
    } catch (error) {
      setImageError(error instanceof Error ? error.message : "That image couldn't be used.");
    } finally {
      setImageBusy(false);
      e.target.value = "";
    }
  }

  // ── Collection mutations ──
  function addCollection() {
    setCollections((prev) => [...prev, newCollection()]);
  }

  function removeCollection(id: string) {
    setCollections((prev) => prev.filter((c) => c.id !== id));
  }

  function addSavedRecipe() {
    const recipe = reusableRecipes.find((item) => item.id === recipeToAddId);
    if (!recipe) return;
    const copiedCollections = recipe.collections.map((collection) => ({
      ...collection,
      id: crypto.randomUUID(),
      copiedFrom: { id: recipe.id, name: recipe.name || "Untitled recipe" },
      paints: collection.paints.map((paint) => ({ ...paint, id: crypto.randomUUID() })),
    }));
    setCollections((prev) => [...prev, ...copiedCollections]);
  }

  function removeCopiedRecipe(recipeId: string) {
    setCollections((prev) => prev.filter((collection) => collection.copiedFrom?.id !== recipeId));
  }

  function renameCollection(id: string, value: string) {
    setCollections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, name: value } : c))
    );
  }

  // ── Paint mutations ──
  function addPaint(collectionId: string) {
    setCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId ? { ...c, paints: [...c.paints, newPaint()] } : c
      )
    );
  }

  function removePaint(collectionId: string, paintId: string) {
    setCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId
          ? { ...c, paints: c.paints.filter((p) => p.id !== paintId) }
          : c
      )
    );
  }

  function updatePaint(
    collectionId: string,
    paintId: string,
    field: keyof PaintEntry,
    value: string
  ) {
    setCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId
          ? {
              ...c,
              paints: c.paints.map((p) =>
                p.id === paintId ? { ...p, [field]: value } : p
              ),
            }
          : c
      )
    );
  }

  function handleColorChange(collectionId: string, paintId: string, raw: string) {
    // Typing a name that's in the inventory fills in its brand.
    updatePaint(collectionId, paintId, "color", raw);
    const found = inventory.find((it) => it.color.toLowerCase() === raw.trim().toLowerCase());
    if (found?.brand) updatePaint(collectionId, paintId, "brand", found.brand);
  }

  function handlePaintPick(collectionId: string, paintId: string, paint: InventoryPaint) {
    updatePaint(collectionId, paintId, "color", paint.color);
    updatePaint(collectionId, paintId, "brand", paint.brand);
  }

  function handleDragStart(collectionId: string, paintId: string) {
    dragPaint.current = { collectionId, paintId };
  }

  function handleDrop(targetCollectionId: string) {
    setDropTarget(null);
    setDropTargetPaint(null);
    const src = dragPaint.current;
    if (!src) return;
    dragPaint.current = null;

    // If same collection, reorder paints
    if (src.collectionId === targetCollectionId) {
      if (!dropTargetPaint) return;
      
      setCollections((prev) =>
        prev.map((c) => {
          if (c.id !== targetCollectionId) return c;
          
          const srcIndex = c.paints.findIndex((p) => p.id === src.paintId);
          const targetIndex = c.paints.findIndex((p) => p.id === dropTargetPaint.paintId);
          
          if (srcIndex === -1 || targetIndex === -1) return c;
          
          const newPaints = [...c.paints];
          const [draggedPaint] = newPaints.splice(srcIndex, 1);
          newPaints.splice(targetIndex, 0, draggedPaint);
          
          return { ...c, paints: newPaints };
        })
      );
      return;
    }

    // Moving between collections
    setCollections((prev) => {
      const paint = prev.find((c) => c.id === src.collectionId)?.paints.find((p) => p.id === src.paintId);
      if (!paint) return prev;
      return prev.map((c) => {
        if (c.id === src.collectionId) return { ...c, paints: c.paints.filter((p) => p.id !== src.paintId) };
        if (c.id === targetCollectionId) return { ...c, paints: [...c.paints, paint] };
        return c;
      });
    });
  }

  function handleSave() {
    const counts = recipeOnly ? recordStages({ modelCount: 1, stages: undefined }) : recordStages({ modelCount, stages });
    const record: MiniatureRecord = {
      id: initial?.id ?? crypto.randomUUID(),
      name,
      faction: noFaction ? "" : faction.trim(),
      group: group.trim() || undefined,
      imageBase64,
      collections,
      notes,
      createdAt: initial?.createdAt ?? new Date().toISOString(),
      startedAt: startedAt || undefined,
      finishedAt: finishedAt || undefined,
      recipeOnly,
      pinned: initial?.pinned,
      unitType: unitType || undefined,
      modelCount: Math.max(1, modelCount),
      stages: counts,
      modelsPainted: counts.painted,
    };
    onSave(record);
  }

  const importedRecipes = [...collections.reduce((sources, collection) => {
    const source = collection.copiedFrom;
    if (source) {
      const current = sources.get(source.id);
      sources.set(source.id, { ...source, collectionCount: (current?.collectionCount ?? 0) + 1 });
    }
    return sources;
  }, new Map<string, { id: string; name: string; collectionCount: number }>()).values()];

  return (
    <div className="pt-editor">
      <div className="pt-editor-header">
        <button className="pt-back-btn" onClick={onCancel}>
          ← cancel
        </button>
        <button className="pt-save-btn" onClick={handleSave}>
          save miniature
        </button>
      </div>

      <div className="pt-editor-layout">
        {/* Left: Image upload */}
        <div className="pt-editor-image-col">
          <div
            className="pt-image-drop"
            onClick={() => fileRef.current?.click()}
          >
            {imageBase64 ? (
              <img src={imageBase64} alt="preview" className="pt-image-preview" />
            ) : (
              <div className="pt-image-empty">
                <span className="pt-image-icon">+</span>
                <span>Upload image</span>
              </div>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleImage}
          />
          {imageBusy && <p className="pt-field-hint">Resizing image…</p>}
          {imageError && <p className="pt-image-error" role="alert">{imageError}</p>}
          {imageBase64 && (
            <button
              className="pt-clear-img"
              onClick={() => setImageBase64("")}
            >
              remove image
            </button>
          )}
        </div>

        {/* Right: Fields */}
        <div className="pt-editor-fields-col">
          <div className="pt-field-group">
            <label className="pt-label">Miniature Name</label>
            <input
              className="pt-input"
              placeholder="e.g. Space Marine Sergeant"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <p className="pt-field-hint">
              Name it after the unit (e.g. "Intercessors") and its photo shows on that unit in the army builder.
              Pick photos by hand under Army Builder → Settings → Your images.
            </p>
          </div>

          <div className="pt-field-group">
            <div className="pt-field-label-row">
              <label className="pt-label" htmlFor="pt-miniature-faction">Faction</label>
              <button
                type="button"
                className={noFaction ? "pt-io-btn active" : "pt-io-btn"}
                aria-pressed={noFaction}
                onClick={() => {
                  setNoFaction((current) => !current);
                  if (!noFaction) setFaction("");
                }}
              >
                {noFaction ? "Faction not required ✓" : "No faction"}
              </button>
            </div>
            {!noFaction && (
              <SuggestionInput
                id="pt-miniature-faction"
                value={faction}
                suggestions={factionSuggestions}
                placeholder="e.g. Ultramarines, Death Guard…"
                onChange={setFaction}
              />
            )}
            {noFaction && (
              <p className="pt-field-hint">This miniature will be saved without a faction.</p>
            )}
            {!noFaction && <p className="pt-field-hint">Choose an existing faction or type a new one.</p>}
          </div>

          <div className="pt-field-group">
            <label className="pt-label" htmlFor="pt-miniature-group">Group</label>
            <SuggestionInput
              id="pt-miniature-group"
              value={group}
              suggestions={groupSuggestions}
              placeholder="e.g. Project 2026, Army box, Commission…"
              onChange={setGroup}
            />
            <p className="pt-field-hint">Optional. Choose an existing group or type a new one for projects, commissions, army boxes or other collections.</p>
          </div>

          <label className="pt-checkbox-row">
            <input type="checkbox" checked={recipeOnly} onChange={(e) => setRecipeOnly(e.target.checked)} />
            <span>Recipe only — no model count or painting progress</span>
          </label>

          <div className="pt-field-row">
            <div className="pt-field-group">
              <label className="pt-label" htmlFor="pt-started-at">Started</label>
              <input id="pt-started-at" className="pt-input" type="date" value={startedAt} onChange={(e) => setStartedAt(e.target.value)} />
            </div>
            <div className="pt-field-group">
              <label className="pt-label" htmlFor="pt-finished-at">Finished</label>
              <input id="pt-finished-at" className="pt-input" type="date" value={finishedAt} onChange={(e) => setFinishedAt(e.target.value)} />
            </div>
          </div>

          <div className="pt-field-row">
            <div className="pt-field-group">
              <label className="pt-label" htmlFor="pt-unit-type">Unit Type</label>
              <select id="pt-unit-type" className="pt-input" value={unitType} onChange={(e) => setUnitType(e.target.value)}>
                <option value="">Not set</option>
                {UNIT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            {!recipeOnly && (
              <div className="pt-field-group">
                <label className="pt-label" htmlFor="pt-model-count">Models in Unit</label>
                <input
                  id="pt-model-count"
                  className="pt-input"
                  type="number"
                  min={1}
                  value={modelCountInput}
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) => {
                    const value = e.target.value;
                    setModelCountInput(value);
                    if (value !== "" && Number.isFinite(Number(value))) {
                      const next = Math.max(1, Math.floor(Number(value)));
                      setModelCount(next);
                      setStages((current) => recordStages({ modelCount: next, stages: current }));
                    }
                  }}
                  onBlur={() => setModelCountInput(String(modelCount))}
                />
              </div>
            )}
          </div>
          {!recipeOnly && (
            <div className="pt-field-group">
              <span className="pt-label">Progress</span>
              <StageEditor counts={stages} models={modelCount} onChange={setStages} />
              <p className="pt-field-hint">
                Each stage is tracked independently. Battle Ready is the count used by the progress tracker,
                your goal and the army builder.
              </p>
            </div>
          )}

          <div className="pt-field-group">
            <label className="pt-label">Notes</label>
            <textarea
              className="pt-textarea"
              placeholder="Technique notes, tips, reminders…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="pt-recipe-header">
            <span className="pt-recipe-label">// paint recipe</span>
            <div className="pt-recipe-line" />
          </div>

          <div className="pt-recipe-import">
            {reusableRecipes.length > 0 ? (
              <>
                <select
                  className="pt-input"
                  aria-label="Choose a saved recipe to add"
                  value={recipeToAddId}
                  onChange={(e) => setRecipeToAddId(e.target.value)}
                >
                  <option value="">Add collections from a saved recipe…</option>
                  {reusableRecipes.map((recipe) => (
                    <option key={recipe.id} value={recipe.id}>
                      {recipe.name || "Untitled recipe"}
                    </option>
                  ))}
                </select>
                <button type="button" className="pt-io-btn" disabled={!recipeToAddId} onClick={addSavedRecipe}>
                  Copy recipe
                </button>
                <p className="pt-field-hint">All collections and paints are copied here; later edits won't change the saved recipe.</p>
              </>
            ) : (
              <p className="pt-field-hint">Mark a saved record as “Recipe only” to reuse all its paint collections here.</p>
            )}
          </div>

          {importedRecipes.length > 0 && (
            <div className="pt-imported-recipes" aria-label="Copied recipes">
              {importedRecipes.map((recipe) => (
                <div className="pt-imported-recipe" key={recipe.id}>
                  <span>
                    From <strong>{recipe.name}</strong> · {recipe.collectionCount} collection{recipe.collectionCount === 1 ? "" : "s"}
                  </span>
                  <button type="button" className="pt-io-btn" onClick={() => removeCopiedRecipe(recipe.id)}>
                    Remove copied collections
                  </button>
                </div>
              ))}
            </div>
          )}

          {collections.map((col, colIndex) => (
            <div
              key={col.id}
              className={`pt-collection-block${dropTarget === col.id ? " pt-collection-block--drop-target" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDropTarget(col.id); }}
              onDragLeave={() => setDropTarget(null)}
              onDrop={() => handleDrop(col.id)}
            >
              <div className="pt-collection-block-header">
                <input
                  className="pt-input pt-collection-name-input"
                  placeholder={`Collection ${colIndex + 1} name (e.g. Armor, Skin…)`}
                  value={col.name}
                  onChange={(e) => renameCollection(col.id, e.target.value)}
                />
                {collections.length > 1 && (
                  <button
                    className="pt-remove-collection-btn"
                    onClick={() => removeCollection(col.id)}
                    title="Remove collection"
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="pt-paint-entries">
                {col.paints.map((paint, i) => (
                  <div
                    key={paint.id}
                    className={`pt-paint-entry${dropTargetPaint?.paintId === paint.id ? " pt-paint-entry--drop-target" : ""}`}
                    draggable
                    onDragStart={() => handleDragStart(col.id, paint.id)}
                    onDragEnd={() => { dragPaint.current = null; setDropTarget(null); setDropTargetPaint(null); }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      if (dragPaint.current?.collectionId === col.id) {
                        setDropTargetPaint({ collectionId: col.id, paintId: paint.id });
                      }
                    }}
                    onDragLeave={() => {
                      if (dropTargetPaint?.paintId === paint.id) {
                        setDropTargetPaint(null);
                      }
                    }}
                    onDrop={() => handleDrop(col.id)}
                  >
                    <span className="pt-entry-num">{String(i + 1).padStart(2, "0")}</span>
                    <PaintPicker
                      value={paint.color}
                      inventory={inventory}
                      onType={(color) => handleColorChange(col.id, paint.id, color)}
                      onPick={(picked) => handlePaintPick(col.id, paint.id, picked)}
                    />
                    <input
                      className="pt-input pt-input-sm"
                      placeholder="Brand"
                      value={paint.brand}
                      onChange={(e) =>
                        updatePaint(col.id, paint.id, "brand", e.target.value)
                      }
                    />
                    <input
                      className="pt-input pt-input-sm"
                      placeholder="Area used"
                      value={paint.area}
                      onChange={(e) =>
                        updatePaint(col.id, paint.id, "area", e.target.value)
                      }
                    />
                    <input
                      className="pt-input pt-input-sm"
                      placeholder="Technique"
                      value={paint.technique}
                      onChange={(e) =>
                        updatePaint(col.id, paint.id, "technique", e.target.value)
                      }
                    />
                    {col.paints.length > 1 && (
                      <button
                        className="pt-remove-btn"
                        onClick={() => removePaint(col.id, paint.id)}
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button className="pt-add-paint-btn" onClick={() => addPaint(col.id)}>
                + add paint
              </button>
            </div>
          ))}

          <button className="pt-add-collection-btn" onClick={addCollection}>
            + add collection
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

type View =
  | { type: "gallery" }
  | { type: "detail"; id: string }
  | { type: "editor"; id: string | null };

const STAGE_SORT_OPTIONS = [
  { value: "stage-built", stage: "built", label: "Built progress" },
  { value: "stage-primed", stage: "primed", label: "Primed progress" },
  { value: "stage-based", stage: "based", label: "Based progress" },
  { value: "stage-painted", stage: "painted", label: "Battle Ready progress" },
  { value: "stage-finished", stage: "finished", label: "Finished progress" },
] as const;

type SortOption = "name-asc" | "name-desc" | "faction" | "newest" | (typeof STAGE_SORT_OPTIONS)[number]["value"];

/** Match a paint row against the gallery search text. */
function matchesPaint(paint: PaintEntry, q: string): boolean {
  return (
    paint.color.toLowerCase().includes(q) ||
    paint.brand.toLowerCase().includes(q) ||
    paint.area.toLowerCase().includes(q)
  );
}

export default function PaintTracker() {
  const navigate = useNavigate();
  const [records, setRecords] = useState<MiniatureRecord[]>([]);
  const [recordsReady, setRecordsReady] = useState(false);
  const [view, setView] = useState<View>({ type: "gallery" });
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [factionFilter, setFactionFilter] = useState("");
  const [groupFilter, setGroupFilter] = useState("");
  const [stageFilter, setStageFilter] = useState<StageId | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>("name-asc");
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedRecordIds, setSelectedRecordIds] = useState<Set<string>>(() => new Set());
  const [bulkGroup, setBulkGroup] = useState("");
  const [storageError, setStorageError] = useState("");
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    void getPaintRecords<MiniatureRecord>().then((stored) => {
      const loaded = stored.map((record) => {
        const oldRecord = record as MiniatureRecord & { paints?: PaintCollection["paints"] };
        if (!oldRecord.collections && oldRecord.paints) {
          return {
            ...oldRecord,
            collections: [{ id: crypto.randomUUID(), name: "Paint Recipe", paints: oldRecord.paints }],
          };
        }
        return oldRecord;
      });
      if (!active) return;
      setRecords(loaded);
      const miniId = new URLSearchParams(window.location.search).get("mini");
      setView(miniId && loaded.some((record) => record.id === miniId) ? { type: "detail", id: miniId } : { type: "gallery" });
      setRecordsReady(true);
    }).catch((error: unknown) => {
      if (active) setStorageError(paintStorageError(error));
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!recordsReady) return;
    void savePaintRecords(records).then(() => setStorageError("")).catch((error: unknown) => {
      setStorageError(paintStorageError(error));
    });
  }, [records, recordsReady]);

  // Export a versioned JSON backup that can be restored by the import control.
  function exportAllRecords() {
    if (!recordsReady) return;
    const data = { version: 1, exportedAt: new Date().toISOString(), records };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `paint-tracker-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  // Import only records whose IDs are not already in the local library.
  function importRecords(file: File) {
    if (!recordsReady) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        const incoming: MiniatureRecord[] = data.records ?? data;
        if (!Array.isArray(incoming)) { alert("Invalid backup file."); return; }
        setRecords((prev) => {
          const existingIds = new Set(prev.map((r) => r.id));
          const newOnes = incoming.filter((r) => !existingIds.has(r.id));
          return [...prev, ...newOnes];
        });
      } catch {
        alert("Could not read backup file.");
      }
    };
    reader.readAsText(file);
  }

  // Every change to a mini's painted count is logged for the goal and the weekly chart.
  // A new mini isn't: it's often one painted long ago being added to the library.
  const [history, setHistory] = useState(loadHistory);
  const [goal, setGoal] = useState<PaintGoal | null>(loadGoal);

  function replaceRecord(next: MiniatureRecord) {
    const before = records.find((r) => r.id === next.id);
    if (before) {
      const updated = withChange(history, next.id, recordModels(before).painted, recordModels(next).painted);
      if (updated !== history) { setHistory(updated); saveHistory(updated); }
    }
    setRecords((prev) => (prev.some((r) => r.id === next.id) ? prev.map((r) => (r.id === next.id ? next : r)) : [next, ...prev]));
  }

  function changeGoal(next: PaintGoal | null) {
    setGoal(next);
    saveGoal(next);
  }

  function handleSave(record: MiniatureRecord) {
    replaceRecord(record);
    setView({ type: "detail", id: record.id });
  }

  function changeStages(id: string, stages: StageCounts) {
    const record = records.find((r) => r.id === id);
    if (record) replaceRecord(withStages(record, stages));
  }

  function togglePin(id: string) {
    setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, pinned: !r.pinned } : r)));
  }

  function handleDelete(id: string) {
    setRecords((prev) => prev.filter((r) => r.id !== id));
    setView({ type: "gallery" });
  }

  function toggleSelectionMode() {
    setSelectionMode((current) => !current);
    setSelectedRecordIds(new Set());
    setBulkGroup("");
  }

  function toggleRecordSelection(id: string) {
    setSelectedRecordIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleVisibleSelection() {
    const visibleIds = filteredRecords.map((record) => record.id);
    const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedRecordIds.has(id));
    setSelectedRecordIds((current) => {
      const next = new Set(current);
      visibleIds.forEach((id) => {
        if (allVisibleSelected) next.delete(id);
        else next.add(id);
      });
      return next;
    });
  }

  function assignSelectedToGroup() {
    const group = bulkGroup.trim();
    if (!group || selectedRecordIds.size === 0) return;
    setRecords((current) =>
      current.map((record) => selectedRecordIds.has(record.id) ? { ...record, group } : record)
    );
    setSelectedRecordIds(new Set());
    setBulkGroup("");
  }

  function deleteSelectedRecords() {
    const count = selectedRecordIds.size;
    if (count === 0) return;
    setRecords((current) => current.filter((record) => !selectedRecordIds.has(record.id)));
    setSelectedRecordIds(new Set());
  }

  function handleDuplicate(id: string) {
    const recordToDuplicate = records.find((r) => r.id === id);
    if (!recordToDuplicate) return;
    const duplicated: MiniatureRecord = {
      ...recordToDuplicate,
      id: crypto.randomUUID(),
      name: `${recordToDuplicate.name} (copy)`,
    };
    setRecords((prev) => [duplicated, ...prev]);
    setView({ type: "detail", id: duplicated.id });
  }

  const currentRecord =
    view.type !== "gallery"
      ? records.find((r) => r.id === (view.type === "detail" ? view.id : view.id))
      : undefined;

  const q = searchQuery.trim().toLowerCase();
  const progress = collectionProgress(records);
  const activeStage = stageFilter;
  const factionOptions = [...new Set(records.map((r) => r.faction?.trim()).filter((value): value is string => !!value))]
    .sort((a, b) => a.localeCompare(b));
  const hasFactionlessRecords = records.some((r) => !r.faction?.trim());
  const hasRecipeOnlyRecords = records.some((r) => r.recipeOnly);
  const groupOptions = [...new Set(records.map((r) => r.group?.trim()).filter((value): value is string => !!value))]
    .sort((a, b) => a.localeCompare(b));
  const filteredRecords = (q
    ? records.filter((r) =>
        r.name.toLowerCase().includes(q) ||
        r.faction.toLowerCase().includes(q) ||
        (r.group ?? "").toLowerCase().includes(q) ||
        r.collections.some((c) => c.paints.some((p) => matchesPaint(p, q)))
      )
    : records
  )
    .filter((r) => !typeFilter || (r.unitType || "Other") === typeFilter)
    .filter((r) => !stageFilter || stageProgressRatio(r, stageFilter) === 1)
    .filter((r) => {
      if (!factionFilter) return true;
      if (factionFilter === "__no_faction__") return !r.faction?.trim();
      return r.faction === factionFilter;
    })
    .filter((r) => {
      if (!groupFilter) return true;
      if (groupFilter === "__recipe_only__") return !!r.recipeOnly;
      return r.group === groupFilter;
    })
    .sort((a, b) => {
      const pinnedSort = Number(!!b.pinned) - Number(!!a.pinned);
      if (pinnedSort !== 0) return pinnedSort;

      const stageSort = STAGE_SORT_OPTIONS.find((option) => option.value === sortOption);
      if (stageSort) {
        return stageProgressRatio(b, stageSort.stage) - stageProgressRatio(a, stageSort.stage) ||
          (a.name || "").localeCompare(b.name || "", undefined, { sensitivity: "base" });
      }
      if (sortOption === "name-desc") {
        return (b.name || "").localeCompare(a.name || "", undefined, { sensitivity: "base" });
      }
      if (sortOption === "faction") {
        return (
          (a.faction || "No faction").localeCompare(b.faction || "No faction", undefined, { sensitivity: "base" }) ||
          (a.name || "").localeCompare(b.name || "", undefined, { sensitivity: "base" })
        );
      }
      if (sortOption === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return (a.name || "").localeCompare(b.name || "", undefined, { sensitivity: "base" });
    });
  const allVisibleSelected = filteredRecords.length > 0 &&
    filteredRecords.every((record) => selectedRecordIds.has(record.id));

  return (
    <div className="pt-page">
      {storageError && (
        <div className="pt-storage-error" role="alert">
          {storageError}
        </div>
      )}
      {/* Top bar */}
      <div className="pt-topbar">
        <button className="pt-topbar-back" onClick={() => navigate("/")}>
          ← OH<span>/</span>Hub
        </button>
        <span className="pt-topbar-title">Paint Tracker</span>
      </div>


      {view.type === "gallery" && (
        <div className="pt-gallery-view">
          <header className="pt-hero">
            <p className="pt-eyebrow">// miniature workshop</p>
            <h1 className="pt-title">
              Your <em>Paint</em> Library
            </h1>
            <p className="pt-subtitle">
              {records.length} miniature{records.length !== 1 ? "s" : ""} recorded
            </p>
          </header>

          <div className="pt-gallery-actions">
            <div className="pt-search-wrap">
              <input
                className="pt-search-input"
                type="text"
                placeholder="Search by name, faction, group, color, brand, or area…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button className="pt-search-clear" onClick={() => setSearchQuery("")}>×</button>
              )}
            </div>
            <div className="pt-library-filters" aria-label="Library filters">
              <select className="pt-input" value={factionFilter} onChange={(e) => setFactionFilter(e.target.value)} aria-label="Filter by faction">
                <option value="">All factions</option>
                {hasFactionlessRecords && <option value="__no_faction__">No faction</option>}
                {factionOptions.map((faction) => <option key={faction} value={faction}>{faction}</option>)}
              </select>
              <select className="pt-input" value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)} aria-label="Filter by group">
                <option value="">All groups</option>
                {hasRecipeOnlyRecords && <option value="__recipe_only__">Recipe only</option>}
                {groupOptions.map((group) => <option key={group} value={group}>{group}</option>)}
              </select>
              <select
                className="pt-input"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                aria-label="Sort miniatures"
                title="Stage sorts put the highest percentage of models first"
              >
                <option value="name-asc">Name A-Z</option>
                <option value="name-desc">Name Z-A</option>
                <option value="faction">Faction A-Z</option>
                <option value="newest">Recently added</option>
                {STAGE_SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
              {(factionFilter || groupFilter) && (
                <button
                  type="button"
                  className="pt-io-btn"
                  onClick={() => { setFactionFilter(""); setGroupFilter(""); }}
                >
                  Clear filters
                </button>
              )}
            </div>
            <div className="pt-actions-right">
              <button className="pt-io-btn" onClick={() => navigate("/paint-inventory")}>Manage Inventory</button>
              <button className="pt-io-btn" onClick={exportAllRecords}>Export ↓</button>
              <input
                ref={importRef}
                type="file"
                accept=".json"
                style={{ display: "none" }}
                onChange={(e) => { const f = e.target.files?.[0]; if (f) importRecords(f); e.target.value = ""; }}
              />
              <button className="pt-io-btn" onClick={() => importRef.current?.click()}>Import ↑</button>
              <button
                type="button"
                className={selectionMode ? "pt-io-btn pt-selection-toggle active" : "pt-io-btn pt-selection-toggle"}
                aria-pressed={selectionMode}
                onClick={toggleSelectionMode}
              >
                {selectionMode ? "Cancel selection" : "Select"}
              </button>
              <button
                className="pt-new-btn"
                onClick={() => setView({ type: "editor", id: null })}
              >
                + New Miniature
              </button>
            </div>
          </div>

          {selectionMode && (
            <div className="pt-bulk-actions">
              <div className="pt-bulk-selection">
                <span aria-live="polite">{selectedRecordIds.size} selected</span>
                <button
                  type="button"
                  className="pt-io-btn"
                  disabled={filteredRecords.length === 0}
                  onClick={toggleVisibleSelection}
                >
                  {allVisibleSelected ? "Deselect visible" : "Select visible"}
                </button>
              </div>
              <div className="pt-bulk-controls">
                <label className="pt-bulk-label" htmlFor="pt-bulk-group">Group selected</label>
                <input
                  id="pt-bulk-group"
                  className="pt-input"
                  list="pt-bulk-group-options"
                  value={bulkGroup}
                  placeholder="Choose or enter a group"
                  onChange={(event) => setBulkGroup(event.target.value)}
                />
                <datalist id="pt-bulk-group-options">
                  {groupOptions.map((group) => <option key={group} value={group} />)}
                </datalist>
                <span className="pt-bulk-help">Replaces the current group on selected entries.</span>
                <button
                  type="button"
                  className="pt-io-btn"
                  disabled={selectedRecordIds.size === 0 || !bulkGroup.trim()}
                  onClick={assignSelectedToGroup}
                >
                  Assign group
                </button>
                <ConfirmButton
                  className="pt-delete-btn"
                  label="Delete selected"
                  confirmLabel={`Confirm deleting ${selectedRecordIds.size} miniature${selectedRecordIds.size === 1 ? "" : "s"}`}
                  disabled={selectedRecordIds.size === 0}
                  onConfirm={deleteSelectedRecords}
                />
              </div>
            </div>
          )}

          {records.length > 0 && (
            <section className="pt-progress-panel" aria-label="Painting progress">
              <div className="pt-progress-total">
                <p className="pt-recipe-label">// painting progress</p>
                <p className="pt-progress-big">
                  {progress.total.painted}<span> / {progress.total.models} models painted</span>
                </p>
                <p className="pt-progress-sub">
                  {progress.total.unitsDone} of {progress.total.units} unit{progress.total.units !== 1 ? "s" : ""} finished
                </p>
                <StageBar
                  counts={progress.stages}
                  models={progress.total.models}
                  legend
                  activeStage={activeStage}
                  onStageSelect={(stage) => {
                    setStageFilter((current) => current === stage ? null : stage);
                  }}
                />
                <p className="pt-progress-sub">Click a stage total to show only miniatures where every model has reached that stage.</p>
              </div>
              <div className="pt-progress-types">
                {progress.byType.map((t) => (
                  <button
                    key={t.type}
                    type="button"
                    className={typeFilter === t.type ? "pt-progress-type active" : "pt-progress-type"}
                    aria-pressed={typeFilter === t.type}
                    title={typeFilter === t.type ? "Show every type" : `Show only ${t.type}`}
                    onClick={() => setTypeFilter(typeFilter === t.type ? null : t.type)}
                  >
                    <span className="pt-progress-type-name">{t.type}</span>
                    <span className="pt-progress-type-count">{t.painted} / {t.models}</span>
                    <div className="pt-progress-bar">
                      <div className="pt-progress-fill" style={{ width: `${(t.painted / t.models) * 100}%` }} />
                    </div>
                  </button>
                ))}
              </div>
              <GoalPanel history={history} goal={goal} onGoalChange={changeGoal} />
            </section>
          )}

          {records.length === 0 ? (
            <div className="pt-empty">
              <p className="pt-empty-title">No miniatures yet</p>
              <p className="pt-empty-sub">
                Add your first miniature to start tracking your paint recipes.
              </p>
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="pt-empty">
              <p className="pt-empty-title">No results</p>
              <p className="pt-empty-sub">
                {stageFilter
                  ? `No miniatures have every model at the ${STAGE_SORT_OPTIONS.find((option) => option.stage === stageFilter)?.label.replace(" progress", "")} stage.`
                  : q
                    ? `No ${typeFilter ? `${typeFilter} ` : ""}miniatures match "${searchQuery}".`
                    : `No ${typeFilter} miniatures yet.`}
              </p>
            </div>
          ) : (
            <section className="pt-grid">
              {filteredRecords.map((r) => (
                <GalleryCard
                  key={r.id}
                  record={r}
                  onClick={() => setView({ type: "detail", id: r.id })}
                  onTogglePin={() => togglePin(r.id)}
                  selectionMode={selectionMode}
                  selected={selectedRecordIds.has(r.id)}
                  onToggleSelection={() => toggleRecordSelection(r.id)}
                />
              ))}
            </section>
          )}
        </div>
      )}

      {view.type === "detail" && currentRecord && (
        <DetailView
          record={currentRecord}
          onBack={() => setView({ type: "gallery" })}
          onEdit={() => setView({ type: "editor", id: currentRecord.id })}
          onDuplicate={() => handleDuplicate(currentRecord.id)}
          onDelete={() => handleDelete(currentRecord.id)}
          onTogglePin={() => togglePin(currentRecord.id)}
          onStagesChange={(stages) => changeStages(currentRecord.id, stages)}
        />
      )}

      {view.type === "editor" && (
        <EditorForm
          initial={view.id ? currentRecord : undefined}
          factionSuggestions={factionOptions}
          groupSuggestions={groupOptions}
          reusableRecipes={records.filter((record) => record.recipeOnly && record.id !== view.id)}
          onSave={handleSave}
          onCancel={() =>
            view.id
              ? setView({ type: "detail", id: view.id })
              : setView({ type: "gallery" })
          }
        />
      )}
    </div>
  );
}
