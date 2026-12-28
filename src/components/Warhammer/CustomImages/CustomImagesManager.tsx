import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  findMatchingMini, resolveImage, shrinkImage,
  type CustomImages, type PaintedMini,
} from "../../../utils/customImages";
import { modelMismatch, recordModels } from "../../../utils/paintProgress";

/** "10 models, 4 painted", from the Paint Tracker's counts. */
function miniModels(mini: PaintedMini): string {
  const { models, painted } = recordModels(mini);
  return `${models} model${models !== 1 ? "s" : ""}, ${painted} painted`;
}

/** A unit or character as the manager lists it. */
export interface ImageEntry {
  id: string;
  name: string;
  faction: string;
  image?: string;
  kind: "unit" | "character";
}

interface Props {
  factionLabel: string;
  entries: ImageEntry[];
  /** Models each unit or character fields in the current army: for the "only my army" filter and the model-count warning. */
  armyModels: Map<string, number>;
  custom: CustomImages;
  /** Returns false when the change could not be saved. */
  onChange: (next: CustomImages) => boolean;
  minis: PaintedMini[];
  loadError?: string;
  autoMatch: boolean;
  /** Every army's id, so a mini labelled with another army isn't matched. */
  knownFactions: string[];
  enabled: boolean;
  onClose: () => void;
}

const mono = { fontFamily: "var(--font-mono)" } as const;
const smallButton = {
  ...mono,
  background: "none", border: "1px solid var(--border-2)", color: "var(--text-dim)",
  fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase" as const,
  padding: "5px 10px", cursor: "pointer", whiteSpace: "nowrap" as const,
};

/** Pick a Paint Tracker photo or upload a picture for each unit and character of a faction. */
export default function CustomImagesManager({ factionLabel, entries, armyModels, custom, onChange, minis, loadError, autoMatch, knownFactions, enabled, onClose }: Props) {
  const [search, setSearch] = useState("");
  const [onlyArmy, setOnlyArmy] = useState(armyModels.size > 0);
  const [error, setError] = useState<string | null>(null);
  const [uploadFor, setUploadFor] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries
      .filter((e) => !onlyArmy || armyModels.has(e.id))
      .filter((e) => !q || e.name.toLowerCase().includes(q))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [entries, onlyArmy, armyModels, search]);

  const customCount = entries.filter((e) => resolveImage(e.id, e.name, e.faction, custom, minis, autoMatch, knownFactions).kind !== "default").length;

  const save = (next: CustomImages) => {
    if (onChange(next)) setError(null);
    else setError("The browser's storage is full. Try a smaller picture, or remove some uploaded ones.");
  };

  const setFor = (id: string, value: CustomImages[string] | null) => {
    const next = { ...custom };
    if (value) next[id] = value;
    else delete next[id];
    save(next);
  };

  const startUpload = (id: string) => {
    setUploadFor(id);
    fileInput.current?.click();
  };

  const onFile = async (file: File | undefined) => {
    const id = uploadFor;
    setUploadFor(null);
    if (fileInput.current) fileInput.current.value = "";
    if (!file || !id) return;
    try {
      setFor(id, { source: "upload", image: await shrinkImage(file) });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not use that picture");
    }
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 600, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}
      onClick={onClose}
    >
      <div
        style={{
          background: "var(--surface)", border: "1px solid var(--border-2)", borderTop: "2px solid var(--accent)",
          maxWidth: "760px", width: "100%", maxHeight: "88vh", display: "flex", flexDirection: "column",
          boxShadow: "0 16px 64px rgba(0,0,0,0.8)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px 12px", borderBottom: "1px solid var(--border)" }}>
          <div>
            <div style={{ ...mono, fontSize: "15px", color: "var(--text)", letterSpacing: "0.12em", textTransform: "uppercase" }}>Your images · {factionLabel}</div>
            <div style={{ ...mono, fontSize: "11px", color: "var(--text-dim)", marginTop: "4px" }}>
              {customCount} of {entries.length} using your own picture
            </div>
          </div>
          <button
            style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: "18px", lineHeight: 1, padding: "4px 8px" }}
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: "12px 24px", borderBottom: "1px solid var(--border)", display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search units and characters"
            style={{ ...mono, flex: "1 1 220px", background: "none", border: "1px solid var(--border-2)", color: "var(--text)", fontSize: "12px", padding: "6px 10px", outline: "none" }}
          />
          <label style={{ ...mono, fontSize: "11px", color: "var(--text-dim)", display: "flex", gap: "8px", alignItems: "center", cursor: "pointer" }}>
            <input type="checkbox" checked={onlyArmy} onChange={(e) => setOnlyArmy(e.target.checked)} style={{ accentColor: "var(--accent)" }} />
            Only units in my army ({armyModels.size})
          </label>
        </div>

        {!enabled && (
          <div style={{ ...mono, fontSize: "11px", color: "var(--accent)", padding: "10px 24px 0" }}>
            "Use my own images" is off in Settings, so the cards still show the default art.
          </div>
        )}
        {minis.length === 0 && (
          <div style={{ ...mono, fontSize: "11px", color: "var(--text-dim)", padding: "10px 24px 0", lineHeight: 1.6 }}>
            No painted minis with photos yet. Add a photo to a mini in the <Link to="/paint-tracker" style={{ color: "var(--accent)" }}>Paint Tracker</Link> and
            it can be picked here. Name it after the unit and it's used automatically. You can also upload a picture straight away.
          </div>
        )}
        {(loadError || error) && <div style={{ ...mono, fontSize: "11px", color: "#e57373", padding: "10px 24px 0" }}>{loadError || error}</div>}

        <div style={{ overflowY: "auto", padding: "8px 24px 20px" }}>
          {shown.length === 0 && (
            <div style={{ ...mono, fontSize: "12px", color: "var(--text-dim)", padding: "20px 0" }}>
              {onlyArmy && armyModels.size === 0 ? "Your army is empty. Untick the filter to see every unit." : "Nothing matches."}
            </div>
          )}
          {shown.map((entry) => {
            const resolved = resolveImage(entry.id, entry.name, entry.faction, custom, minis, autoMatch, knownFactions);
            const thumb = resolved.kind === "default" ? entry.image : resolved.image;
            const suggestion = findMatchingMini(entry.name, entry.faction, minis, knownFactions);
            const chosen = custom[entry.id];
            const selectValue = chosen?.source === "upload" ? "upload" : chosen?.source === "paint" && minis.some((m) => m.id === chosen.recordId) ? `paint:${chosen.recordId}` : "";
            const orderedMinis = suggestion ? [suggestion, ...minis.filter((m) => m.id !== suggestion.id)] : minis;
            const status =
              resolved.kind === "upload" ? "Your uploaded picture"
              : resolved.kind === "paint" ? `Paint Tracker: ${resolved.mini.name || "unnamed mini"}${resolved.automatic ? " (matched by name)" : ""} · ${miniModels(resolved.mini)}`
              : "Default art";
            // Characters are always one model; a unit's count is only known once it's in the army.
            const unitModels = armyModels.get(entry.id) ?? (entry.kind === "character" ? 1 : undefined);
            const mismatch = resolved.kind === "paint" && unitModels !== undefined ? modelMismatch(resolved.mini, unitModels) : undefined;

            return (
              <div key={entry.id} style={{ display: "flex", gap: "14px", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                <div style={{ width: 64, height: 64, flexShrink: 0, background: "var(--surface-2)", border: "1px solid var(--border-2)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                  {thumb
                    ? <img src={thumb} alt="" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                    : <span style={{ ...mono, fontSize: "8px", color: "var(--text-dim)", opacity: 0.5 }}>NO IMAGE</span>}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ ...mono, fontSize: "12px", color: "var(--text)", letterSpacing: "0.04em" }}>
                    {entry.name}
                    {entry.kind === "character" && <span style={{ color: "var(--text-dim)", fontSize: "10px" }}>  · character</span>}
                  </div>
                  <div style={{ ...mono, fontSize: "10px", color: resolved.kind === "default" ? "var(--text-dim)" : "var(--accent)", marginTop: "3px" }}>{status}</div>
                  {mismatch && (
                    <div style={{ ...mono, fontSize: "10px", color: "#e0a052", marginTop: "3px", lineHeight: 1.5 }}>
                      {mismatch}
                    </div>
                  )}
                </div>
                <select
                  value={selectValue}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "upload") return;
                    setFor(entry.id, v.startsWith("paint:") ? { source: "paint", recordId: v.slice(6) } : null);
                  }}
                  style={{ ...mono, maxWidth: "240px", background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", fontSize: "11px", padding: "4px 6px" }}
                  title="Use a photo from the Paint Tracker"
                >
                  <option value="">{autoMatch ? "Automatic" : "Default art"}</option>
                  {chosen?.source === "upload" && <option value="upload">Uploaded picture</option>}
                  {orderedMinis.map((mini) => (
                    <option key={mini.id} value={`paint:${mini.id}`}>
                      {mini.id === suggestion?.id ? "★ " : ""}{mini.name || "Unnamed mini"}{mini.faction ? ` (${mini.faction})` : ""} · {miniModels(mini)}
                    </option>
                  ))}
                </select>
                <button style={smallButton} onClick={() => startUpload(entry.id)}>Upload</button>
                <button
                  style={{ ...smallButton, visibility: chosen ? "visible" : "hidden" }}
                  onClick={() => setFor(entry.id, null)}
                  title="Go back to the automatic match or the default art"
                >
                  Reset
                </button>
              </div>
            );
          })}
        </div>

        <input ref={fileInput} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => onFile(e.target.files?.[0])} />
      </div>
    </div>
  );
}
