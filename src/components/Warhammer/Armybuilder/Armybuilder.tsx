import { useState, useRef, useMemo, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useWarhammerData } from "../../../hooks/useWarhammerData";
import UnitCard from "../Unitcard/Unitcard";
import CharacterCard from "../CharacterCard/CharacterCard";
import { epicHeroKey } from "../../../data/warhammer/epicHeroes";
import { datasheetOrdinals, datasheetPoints } from "../../../utils/armyPoints";
import KeywordGlossary from "../KeywordGlossary/KeywordGlossary";
import CustomImagesManager from "../CustomImages/CustomImagesManager";
import { loadCustomImages, saveCustomImages, loadPaintedMinis, withCustomImage, type CustomImages, type PaintedMini } from "../../../utils/customImages";
import { armyProgress, loadProgressRecords, progressBreakdown, type ArmyEntry, type ProgressRecord } from "../../../utils/paintProgress";
import { paintStorageError, subscribeToPaintRecords } from "../../../utils/paintTrackerStorage";
import { readSettings, writeSettings, DisplaySettingsContext, type BuilderSettings, type ListSort } from "../builderSettings";
import type { UnitCategory, Faction, SuperFaction, Unit } from "../../../types/warhammer";
import { effectiveWarlord, warlordRule, type WarlordRule, type WarlordSlot } from "../../../utils/warlord";

interface ArmyUnit {
  id: number;
  unitId: string;
  modelCount: number;
  wargear: string[];
  wargearCounts: Record<string, number>;
  attachedCharacter?: string;
  characterWargear: string[];
  attachedCharacter2?: string;
  characterWargear2: string[];
  attachedUnit?: string;
  attachedUnitWargear: string[];
  checkedNotes: string[];
  noteWeaponSelections: Record<string, string>;
  noteSlotSelections: Record<string, string[]>;
  noteCounts: Record<string, number>;
  transportedUnits: string[];
  // Which model in this entry is the army's Warlord, if any.
  warlord?: "unit" | "character" | "character2";
  // Game tracking (only shown when the matching setting is on).
  used?: boolean;
  woundsLost?: number;
}

interface ArmyCharacter {
  id: number;
  characterId: string;
  wargear: string[];
  warlord?: boolean;
  used?: boolean;
  woundsLost?: number;
}

interface ArmySave {
  id: string;
  faction: Faction;
  name: string;
  armyUnits: ArmyUnit[];
  armyCharacters: ArmyCharacter[];
  savedAt: string;
  totalPoints: number;
}

// Ids for units and characters added to the army. Called from click handlers.
const newEntryId = () => Date.now();

const SAVES_KEY = "army-builder-saves";

function readAllSaves(): ArmySave[] {
  try { return JSON.parse(localStorage.getItem(SAVES_KEY) || "[]"); }
  catch { return []; }
}

function writeSaves(saves: ArmySave[]) {
  localStorage.setItem(SAVES_KEY, JSON.stringify(saves));
}

interface GameState {
  round: number;
  cp: number;
  vp: number;
  opponentVp: number;
  pain: number;
}

const GAME_KEY = "army-builder-game";
const NEW_GAME: GameState = { round: 1, cp: 0, vp: 0, opponentVp: 0, pain: 0 };

function readGame(): GameState {
  try { return { ...NEW_GAME, ...JSON.parse(localStorage.getItem(GAME_KEY) || "{}") }; }
  catch { return NEW_GAME; }
}

function writeGame(game: GameState) {
  try { localStorage.setItem(GAME_KEY, JSON.stringify(game)); } catch { /* storage unavailable */ }
}

/** Total wounds of a unit at a model count, or null if the datasheet has no usable Wounds value. */
function unitTotalWounds(unit: Unit, modelCount: number): number | null {
  if (unit.modelStats?.length) {
    const leader = Number(unit.modelStats[0].stats.wounds);
    const rest = Number(unit.modelStats[unit.modelStats.length - 1].stats.wounds);
    if (Number.isNaN(leader) || Number.isNaN(rest)) return null;
    return unit.modelStats.length > 1 ? leader + rest * Math.max(0, modelCount - 1) : leader * modelCount;
  }
  const w = Number(unit.stats?.wounds);
  return Number.isNaN(w) || w <= 0 ? null : w * modelCount;
}

const stripBtn = {
  background: "none", border: "1px solid var(--border-2)", color: "var(--text)",
  fontFamily: "var(--font-mono)", fontSize: "11px", lineHeight: 1,
  width: "20px", height: "20px", padding: 0, cursor: "pointer",
} as const;

/** Small "- value +" control used by the game trackers and wound counters. */
function Stepper({ label, value, onChange, min = 0, max }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  const clamp = (v: number) => Math.max(min, max === undefined ? v : Math.min(max, v));
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }} onClick={(e) => e.stopPropagation()}>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-dim)" }}>{label}</span>
      <button style={stripBtn} aria-label={`Decrease ${label}`} onClick={() => onChange(clamp(value - 1))}>−</button>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700, color: "var(--accent)", minWidth: "22px", textAlign: "center" }}>{value}</span>
      <button style={stripBtn} aria-label={`Increase ${label}`} onClick={() => onChange(clamp(value + 1))}>+</button>
    </span>
  );
}

/** A Warlord button for one character on a list card. */
interface WarlordToggle {
  key: string;
  label: string;
  rule: WarlordRule;
  active: boolean;
  // A "must be your Warlord" character in the army holds the title.
  locked: boolean;
}

/** Strip above a list card with the Warlord buttons and the in-game trackers (used box, wounds left). */
function CardStrip({ warlords = [], onWarlordToggle, showUsed, used, onUsedChange, woundsTotal, woundsLost, onWoundsLostChange }: {
  warlords?: WarlordToggle[];
  onWarlordToggle?: (key: string) => void;
  showUsed: boolean;
  used: boolean;
  onUsedChange: (used: boolean) => void;
  woundsTotal: number | null;
  woundsLost: number;
  onWoundsLostChange: (lost: number) => void;
}) {
  const showWounds = woundsTotal !== null;
  // Characters that cannot be Warlord get no button; others lose theirs while a must-be-Warlord holds the title.
  const shownWarlords = warlords.filter((w) => w.active || (w.rule === "can" && !w.locked));
  const anyActive = shownWarlords.some((w) => w.active);
  if (!showUsed && !showWounds && !shownWarlords.length) return null;
  const woundsLeft = showWounds ? Math.max(0, woundsTotal - woundsLost) : 0;
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap",
        padding: "4px 10px",
        border: `1px solid ${(showUsed && used) || anyActive ? "var(--accent)" : "var(--border-2)"}`,
        borderBottom: "none",
        background: showUsed && used ? "rgba(232,197,71,0.12)" : "var(--surface)",
        width: "fit-content",
      }}
    >
      {shownWarlords.map((w) => {
        const required = w.rule === "must";
        return (
          <button
            key={w.key}
            onClick={() => { if (!required) onWarlordToggle?.(w.key); }}
            aria-pressed={w.active}
            title={required ? "This character must be your Warlord" : w.active ? "Click to remove the Warlord title" : "Make this character your Warlord"}
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              background: w.active ? "var(--accent)" : "none",
              color: w.active ? "var(--bg)" : "var(--text-dim)",
              border: `1px solid ${w.active ? "var(--accent)" : "var(--border-2)"}`,
              fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase",
              padding: "3px 8px", cursor: required ? "default" : "pointer", fontWeight: w.active ? 700 : 400,
            }}
          >
            ♛ {w.active ? "Warlord" : "Make Warlord"}{w.label ? ` · ${w.label}` : ""}{required ? " (required)" : ""}
          </button>
        );
      })}
      {showUsed && (
        <label style={{
          display: "flex", alignItems: "center", gap: "8px",
          color: used ? "var(--accent)" : "var(--text-dim)",
          fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase",
          cursor: "pointer", userSelect: "none",
        }}>
          <input type="checkbox" checked={used} onChange={(e) => onUsedChange(e.target.checked)} style={{ accentColor: "var(--accent)", cursor: "pointer", margin: 0 }} />
          {used ? "Used" : "Not used"}
        </label>
      )}
      {showWounds && (
        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <Stepper label="Wounds left" value={woundsLeft} min={0} max={woundsTotal} onChange={(left) => onWoundsLostChange(woundsTotal - left)} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: woundsLeft === 0 ? "#e05252" : "var(--text-dim)" }}>
            / {woundsTotal}{woundsLeft === 0 ? " · destroyed" : ""}
          </span>
        </span>
      )}
    </div>
  );
}

function getSavesForFaction(faction: Faction): ArmySave[] {
  return readAllSaves().filter((s) => s.faction === faction);
}

const SUPERFACTIONS: Record<SuperFaction, Faction[]> = {
  imperium: ["space-marines", "astra-militarum", "adeptus-mechanicus", "adeptus-custodes", "adepta-sororitas", "grey-knights", "imperial-agents", "imperial-knights"],
  chaos:    ["chaos-space-marine", "death-guard", "thousand-sons", "world-eaters", "chaos-daemons", "chaos-knights", "emperors-children"],
  xenos:    ["tyranids", "necrons", "orks", "tau-empire", "aeldari", "drukhari", "genestealer-cults", "leagues-of-votann"],
};

const SUPERFACTION_LABELS: Record<SuperFaction, string> = {
  imperium: "Imperium",
  chaos: "Chaos",
  xenos: "Xenos",
};

const FACTION_LABELS: Record<Faction, string> = {
  "space-marines":      "Space Marines",
  "astra-militarum":    "Astra Militarum",
  "adeptus-mechanicus": "Adeptus Mechanicus",
  "adeptus-custodes":   "Adeptus Custodes",
  "adepta-sororitas":   "Adepta Sororitas",
  "grey-knights":       "Grey Knights",
  "imperial-agents":    "Imperial Agents",
  "imperial-knights":   "Imperial Knights",
  "chaos-space-marine": "Chaos Space Marines",
  "death-guard":        "Death Guard",
  "thousand-sons":      "Thousand Sons",
  "world-eaters":       "World Eaters",
  "chaos-daemons":      "Chaos Daemons",
  "chaos-knights":      "Chaos Knights",
  "emperors-children":  "Emperor's Children",
  "tyranids":           "Tyranids",
  "necrons":            "Necrons",
  "orks":               "Orks",
  "tau-empire":         "T'au Empire",
  "aeldari":            "Aeldari",
  "drukhari":           "Drukhari",
  "genestealer-cults":  "Genestealer Cults",
  "leagues-of-votann":  "Leagues of Votann",
};

const BASE_CATEGORIES: UnitCategory[] = ["battleline", "infantry", "mounted", "vehicle", "monster", "transport", "summoned"];

const CATEGORY_COLORS: Record<string, string> = {
  battleline: "#4a9eff",
  infantry:   "#7ec87e",
  mounted:    "#c8a84a",
  vehicle:    "#e87c4a",
  transport:  "#a47ce8",
  monster:    "#e84a4a",
  summoned:   "#9bbf3a",
};

const s = {
  page: {
    minHeight: "100vh",
    background: "var(--bg)",
    color: "var(--text)",
    fontFamily: "var(--font-display)",
  } as React.CSSProperties,

  header: {
    borderBottom: "1px solid var(--border-2)",
    padding: "12px 32px",
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px 24px",
    background: "var(--surface)",
    position: "sticky" as const,
    top: 0,
    zIndex: 100,
  } as React.CSSProperties,

  headerTitle: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  } as React.CSSProperties,

  sigil: {
    width: "28px",
    height: "28px",
    background: "var(--accent)",
    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    flexShrink: 0,
  } as React.CSSProperties,

  titleText: {
    fontSize: "11px",
    fontFamily: "var(--font-mono)",
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "var(--text-dim)",
  } as React.CSSProperties,

  titleMain: {
    fontSize: "15px",
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    color: "var(--text)",
  } as React.CSSProperties,

  factionBadge: (color: string): React.CSSProperties => ({
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color,
    fontFamily: "var(--font-mono)",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    padding: "6px 12px",
    border: `1px solid ${color}55`,
    background: `${color}10`,
  }),

  pointsDisplay: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px 16px",
  } as React.CSSProperties,

  // Header buttons; wrap onto a new row instead of running off screen.
  actions: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "6px",
    marginLeft: "auto",
  } as React.CSSProperties,

  actionBtn: {
    background: "none",
    border: "1px solid var(--border-2)",
    borderRadius: "3px",
    color: "var(--text-dim)",
    fontFamily: "var(--font-mono)",
    fontSize: "11px",
    letterSpacing: "0.1em",
    cursor: "pointer",
    padding: "6px 12px",
    whiteSpace: "nowrap",
    transition: "all 0.2s",
  } as React.CSSProperties,

  actionDivider: {
    width: "1px",
    height: "20px",
    background: "var(--border-2)",
    margin: "0 4px",
  } as React.CSSProperties,

  pointsLabel: {
    fontSize: "10px",
    fontFamily: "var(--font-mono)",
    letterSpacing: "0.15em",
    textTransform: "uppercase" as const,
    color: "var(--text-dim)",
  } as React.CSSProperties,

  pointsValue: {
    fontSize: "24px",
    fontFamily: "var(--font-mono)",
    color: "var(--accent)",
    fontWeight: 700,
    lineHeight: 1,
  } as React.CSSProperties,

  backBtn: {
    background: "none",
    border: "none",
    color: "var(--text-dim)",
    fontFamily: "var(--font-mono)",
    fontSize: "11px",
    letterSpacing: "0.1em",
    cursor: "pointer",
    padding: "8px 16px",
    marginLeft: "16px",
    transition: "color 0.15s",
  } as React.CSSProperties,

  body: {
    padding: "32px",
    maxWidth: "1100px",
    margin: "0 auto",
  } as React.CSSProperties,

  factionBar: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "32px",
    flexWrap: "wrap" as const,
  } as React.CSSProperties,


  toolbar: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "28px",
    paddingBottom: "20px",
    borderBottom: "1px solid var(--border)",
  } as React.CSSProperties,

  toolbarLabel: {
    fontSize: "10px",
    fontFamily: "var(--font-mono)",
    letterSpacing: "0.15em",
    color: "var(--text-dim)",
    textTransform: "uppercase" as const,
    marginRight: "4px",
  } as React.CSSProperties,

  categoryBtn: (active: boolean, disabled: boolean): React.CSSProperties => ({
    background: active ? "var(--accent-dim)" : "none",
    border: `1px solid ${active ? "var(--accent)" : "var(--border-2)"}`,
    color: active ? "var(--accent)" : disabled ? "var(--text-dim)" : "var(--text)",
    fontFamily: "var(--font-mono)",
    fontSize: "11px",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    padding: "8px 16px",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "all 0.15s",
    position: "relative",
  }),

  addBtn: (active: boolean): React.CSSProperties => ({
    background: active ? "var(--accent)" : "none",
    border: `1px solid ${active ? "var(--accent)" : "var(--border-2)"}`,
    color: active ? "#000" : "var(--text)",
    fontFamily: "var(--font-mono)",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    padding: "8px 20px",
    cursor: "pointer",
    transition: "all 0.15s",
    marginLeft: "auto",
  }),

  dropdown: {
    position: "absolute" as const,
    top: "calc(100% + 4px)",
    left: 0,
    background: "var(--surface)",
    border: "1px solid var(--border-2)",
    minWidth: "220px",
    zIndex: 50,
    boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
  } as React.CSSProperties,

  dropdownItem: {
    display: "block",
    width: "100%",
    padding: "10px 16px",
    background: "none",
    border: "none",
    borderBottom: "1px solid var(--border)",
    color: "var(--text)",
    fontFamily: "var(--font-mono)",
    fontSize: "11px",
    letterSpacing: "0.08em",
    textAlign: "left" as const,
    cursor: "pointer",
    transition: "background 0.1s, color 0.1s",
  } as React.CSSProperties,

  unitList: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "2px",
  } as React.CSSProperties,

  emptyState: {
    padding: "80px 40px",
    textAlign: "center" as const,
    color: "var(--text-dim)",
    fontFamily: "var(--font-mono)",
    fontSize: "12px",
    letterSpacing: "0.1em",
    border: "1px dashed var(--border)",
  } as React.CSSProperties,
};

export default function ArmyBuilder() {
  const navigate = useNavigate();
  const { units: baseUnits, characters: baseCharacters, loading, error } = useWarhammerData();

  const [armyUnits, setArmyUnits] = useState<ArmyUnit[]>([]);
  const [armyCharacters, setArmyCharacters] = useState<ArmyCharacter[]>([]);
  const [infoOpen, setInfoOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<BuilderSettings>(readSettings);

  // The player's own pictures: chosen per unit in Settings → Your images, or matched from the Paint Tracker.
  const [customImages, setCustomImages] = useState<CustomImages>(loadCustomImages);
  const [paintedMinis, setPaintedMinis] = useState<PaintedMini[]>([]);
  const [imagesOpen, setImagesOpen] = useState(false);
  const [progressRecords, setProgressRecords] = useState<ProgressRecord[]>([]);
  const [paintRecordsError, setPaintRecordsError] = useState("");
  const refreshPaintRecords = useCallback(() => {
    void Promise.all([loadPaintedMinis(), loadProgressRecords()]).then(([minis, records]) => {
      setPaintedMinis(minis);
      setProgressRecords(records);
      setPaintRecordsError("");
    }).catch((error: unknown) => setPaintRecordsError(paintStorageError(error)));
  }, []);
  useEffect(() => {
    // Pick up photos added in the Paint Tracker (another tab, or before coming back here).
    refreshPaintRecords();
    window.addEventListener("focus", refreshPaintRecords);
    window.addEventListener("storage", refreshPaintRecords);
    const unsubscribe = subscribeToPaintRecords(refreshPaintRecords);
    return () => {
      window.removeEventListener("focus", refreshPaintRecords);
      window.removeEventListener("storage", refreshPaintRecords);
      unsubscribe();
    };
  }, [refreshPaintRecords]);
  const updateCustomImages = (next: CustomImages) => {
    if (!saveCustomImages(next)) return false;
    setCustomImages(next);
    return true;
  };
  const knownFactions = useMemo(() => [...new Set(baseUnits.map((u) => u.faction))], [baseUnits]);
  const units = useMemo(
    () => settings.useCustomImages ? baseUnits.map((u) => withCustomImage(u, customImages, paintedMinis, settings.autoMatchPaintedMinis, knownFactions)) : baseUnits,
    [baseUnits, customImages, paintedMinis, settings.useCustomImages, settings.autoMatchPaintedMinis, knownFactions],
  );
  const characters = useMemo(
    () => settings.useCustomImages ? baseCharacters.map((c) => withCustomImage(c, customImages, paintedMinis, settings.autoMatchPaintedMinis, knownFactions)) : baseCharacters,
    [baseCharacters, customImages, paintedMinis, settings.useCustomImages, settings.autoMatchPaintedMinis, knownFactions],
  );
  const [game, setGame] = useState<GameState>(readGame);
  const updateGame = (changes: Partial<GameState>) => {
    const next = { ...game, ...changes };
    setGame(next);
    writeGame(next);
  };
  const updateSettings = (changes: Partial<BuilderSettings>) => {
    const next = { ...settings, ...changes };
    setSettings(next);
    writeSettings(next);
  };
  const [keywordsOpen, setKeywordsOpen] = useState(false);
  const closeKeywords = useCallback(() => setKeywordsOpen(false), []);
  const [addingUnit, setAddingUnit] = useState(false);
  const [openCategory, setOpenCategory] = useState<UnitCategory | null>(null);
  const [unitSearch, setUnitSearch] = useState("");
  const [characterSearch, setCharacterSearch] = useState("");
  const [pointsLimit, setPointsLimit] = useState<number>(0);
  const [characterMenuOpen, setCharacterMenuOpen] = useState(false);
  const [epicMenuOpen, setEpicMenuOpen] = useState(false);
  const [selectedFaction, setSelectedFaction] = useState<Faction>("space-marines");
  const [showStartScreen, setShowStartScreen] = useState(true);
  const importFileRef = useRef<HTMLInputElement>(null);
  const [saveFlash, setSaveFlash] = useState(false);
  const [saveTick, setSaveTick] = useState(0);
  const [armyName, setArmyName] = useState("Untitled Army");
  // saveTick is bumped after saving or deleting, so the saves are re-read from storage.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const factionSaves = useMemo(() => getSavesForFaction(selectedFaction), [selectedFaction, saveTick]);


  const categories = BASE_CATEGORIES
    .filter((c) => c !== "mounted" || units.some((u) => u.category === "mounted" && u.faction === selectedFaction))
    .filter((c) => c !== "monster" || units.some((u) => u.category === "monster" && u.faction === selectedFaction))
    .filter((c) => c !== "summoned"
      || units.some((u) => u.category === "summoned" && u.faction === selectedFaction)
      || characters.some((ch) => ch.summoned && ch.faction === selectedFaction))
    .filter((c) => selectedFaction !== "chaos-knights" || (c !== "battleline" && c !== "infantry"))
    .filter((c) => selectedFaction !== "tyranids" || c !== "vehicle");

  // Epic Heroes get their own menu, so they're left out of Deploy and Characters.
  const getUnitsByCategory = (category: UnitCategory) =>
    units.filter((u) => u.category === category && u.faction === selectedFaction && !epicHeroKey(u.id));

  // Summoned characters (e.g. Death Guard daemons) are listed in the Summoned tab instead.
  const factionCharacters = characters.filter((c) => c.faction === selectedFaction && !epicHeroKey(c.id) && !c.summoned);

  // A category tab's entries: its units, plus summoned characters in the Summoned tab.
  const getCategoryEntries = (category: UnitCategory) => [
    ...getUnitsByCategory(category).map((u) => ({
      id: u.id, name: u.name, kind: "unit" as const,
      points: datasheetPoints(u, (datasheetsInArmy.get(u.id) ?? 0) + 1, u.modelCountOptions?.[0]),
    })),
    ...(category === "summoned"
      ? characters.filter((c) => c.faction === selectedFaction && c.summoned).map((c) => ({
          id: c.id, name: c.name, kind: "character" as const,
          points: datasheetPoints(c, (datasheetsInArmy.get(c.id) ?? 0) + 1),
        }))
      : []),
  ].sort((a, b) => a.name.localeCompare(b.name));

  // Some Epic Heroes exist as both a character and a unit; prefer the character entry.
  const factionEpicHeroes = [
    ...characters.filter((c) => c.faction === selectedFaction && epicHeroKey(c.id) && !c.summoned).map((c) => ({ id: c.id, name: c.name, points: c.points, kind: "character" as const })),
    ...units.filter((u) => u.faction === selectedFaction && epicHeroKey(u.id)).map((u) => ({ id: u.id, name: u.name, points: u.points, kind: "unit" as const })),
  ]
    .filter((h, i, arr) => arr.findIndex((x) => x.id === h.id) === i)
    .sort((a, b) => a.name.localeCompare(b.name));

  // Epic Heroes: each can only be included once per army, whether deployed
  // as a unit, added as a character, or attached to another unit.
  const epicHeroCounts = (excludeUnitId?: number) => {
    const counts = new Map<string, number>();
    const bump = (id?: string) => {
      const key = epicHeroKey(id);
      if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
    };
    armyUnits.forEach((u) => {
      if (u.id === excludeUnitId) return;
      bump(u.unitId); bump(u.attachedCharacter); bump(u.attachedCharacter2); bump(u.attachedUnit);
    });
    armyCharacters.forEach((c) => bump(c.characterId));
    return counts;
  };
  const epicHeroesInArmy = epicHeroCounts();
  // With "Ignore list rules" on, limits only warn instead of blocking.
  const isEpicHeroTaken = (id: string) => {
    if (settings.ignoreListRules) return false;
    const key = epicHeroKey(id);
    return !!key && epicHeroesInArmy.has(key);
  };
  const duplicateEpicHeroes = [...epicHeroesInArmy.entries()]
    .filter(([, count]) => count > 1)
    .map(([key]) => [...units, ...characters].find((x) => epicHeroKey(x.id) === key)?.name ?? key);

  // Rule of Three: max 3 of any datasheet, or 6 for Battleline and Dedicated
  // Transports. (Epic Heroes are limited to 1 by the check above.)
  const datasheetLimit = (id: string) => {
    const character = characters.find((c) => c.id === id && c.faction === selectedFaction);
    if (character?.maxPerArmy) return character.maxPerArmy;
    const unit = units.find((u) => u.id === id && u.faction === selectedFaction);
    return unit && (unit.category === "battleline" || unit.category === "transport") ? 6 : 3;
  };
  const datasheetCounts = (excludeUnitId?: number) => {
    const counts = new Map<string, number>();
    const bump = (id?: string) => { if (id) counts.set(id, (counts.get(id) ?? 0) + 1); };
    armyUnits.forEach((u) => {
      if (u.id === excludeUnitId) return;
      bump(u.unitId); bump(u.attachedCharacter); bump(u.attachedCharacter2); bump(u.attachedUnit);
    });
    armyCharacters.forEach((c) => bump(c.characterId));
    return counts;
  };
  const datasheetsInArmy = datasheetCounts();
  const fullDatasheets = (excludeUnitId?: number) =>
    new Set([...datasheetCounts(excludeUnitId).entries()].filter(([id, n]) => n >= datasheetLimit(id)).map(([id]) => id));
  const isDatasheetFull = (id: string) => !settings.ignoreListRules && (datasheetsInArmy.get(id) ?? 0) >= datasheetLimit(id);
  const overLimitDatasheets = [...datasheetsInArmy.entries()]
    .filter(([id, n]) => !epicHeroKey(id) && n > datasheetLimit(id))
    .map(([id, n]) => `${[...units, ...characters].find((x) => x.id === id)?.name ?? id} (${n}/${datasheetLimit(id)})`);
  const datasheetBadge = (id: string) => {
    const n = datasheetsInArmy.get(id) ?? 0;
    return n > 0 ? `${n}/${datasheetLimit(id)}` : null;
  };

  const addUnit = (unitId: string) => {
    if (isEpicHeroTaken(unitId) || isDatasheetFull(unitId)) return;
    const unit = units.find((u) => u.id === unitId && u.faction === selectedFaction);
    const defaultModelCount = unit?.modelCountOptions?.[0] ?? 5;
    setArmyUnits([
      ...armyUnits,
      { id: newEntryId(), unitId, modelCount: defaultModelCount, wargear: unit?.defaultSelectedWargear ?? [], wargearCounts: {}, characterWargear: [], characterWargear2: [], attachedUnit: undefined, attachedUnitWargear: [], checkedNotes: [], noteWeaponSelections: {}, noteSlotSelections: {}, noteCounts: {}, transportedUnits: [] },
    ]);
    setAddingUnit(false);
    setOpenCategory(null);
  };

  const defaultCharacterWargear = (characterId?: string): string[] =>
    (characterId && characters.find((c) => c.id === characterId && c.faction === selectedFaction)?.defaultSelectedWargear) || [];

  const addCharacter = (characterId: string) => {
    if (isEpicHeroTaken(characterId) || isDatasheetFull(characterId)) return;
    setArmyCharacters([...armyCharacters, { id: newEntryId(), characterId, wargear: defaultCharacterWargear(characterId) }]);
    setCharacterMenuOpen(false);
    setCharacterSearch("");
  };

  const confirmRemoval = (name: string) => !settings.confirmRemove || window.confirm(`Remove ${name} from the army?`);
  const removeUnit = (id: number) => {
    const name = units.find((u) => u.id === armyUnits.find((a) => a.id === id)?.unitId)?.name ?? "this unit";
    if (!confirmRemoval(name)) return;
    setArmyUnits(armyUnits.filter((u) => u.id !== id));
  };
  const removeCharacter = (id: number) => {
    const name = characters.find((c) => c.id === armyCharacters.find((a) => a.id === id)?.characterId)?.name ?? "this character";
    if (!confirmRemoval(name)) return;
    setArmyCharacters(armyCharacters.filter((c) => c.id !== id));
  };

  const updateUnit = (id: number, updated: Partial<ArmyUnit>) =>
    setArmyUnits(armyUnits.map((u) => (u.id === id ? { ...u, ...updated } : u)));

  const updateCharacter = (id: number, updated: Partial<ArmyCharacter>) =>
    setArmyCharacters(armyCharacters.map((c) => (c.id === id ? { ...c, ...updated } : c)));

  // Which copy of its datasheet each entry is, for "3rd+ unit costs more" pricing.
  const ordinals = datasheetOrdinals({ armyUnits, armyCharacters });

  // ── Warlord ── Every character can be Warlord unless its datasheet says it cannot (no button)
  // or must (it takes the title from everyone else). Keys: c:<entry>, u:<entry>:unit|character|character2.
  const characterRule = (id?: string): WarlordRule | null => {
    const c = id ? characters.find((x) => x.id === id) : undefined;
    return c ? warlordRule(c) : null;
  };
  const warlordSlots: (WarlordSlot & { label: string })[] = [
    ...armyCharacters.flatMap((c) => {
      const rule = characterRule(c.characterId);
      return rule ? [{ key: `c:${c.id}`, rule, chosen: !!c.warlord, label: "" }] : [];
    }),
    ...armyUnits.flatMap((u) => {
      const slots: (WarlordSlot & { label: string })[] = [];
      const unit = units.find((x) => x.id === u.unitId);
      // Epic Hero units are characters too.
      if (unit && epicHeroKey(unit.id)) slots.push({ key: `u:${u.id}:unit`, rule: warlordRule(unit), chosen: u.warlord === "unit", label: unit.name });
      ([["character", u.attachedCharacter], ["character2", u.attachedCharacter2]] as const).forEach(([slot, id]) => {
        const rule = characterRule(id);
        if (rule) slots.push({ key: `u:${u.id}:${slot}`, rule, chosen: u.warlord === slot, label: characters.find((x) => x.id === id)?.name ?? "" });
      });
      return slots;
    }),
  ];
  const warlordKey = effectiveWarlord(warlordSlots);
  const warlordLocked = warlordSlots.some((s) => s.rule === "must");
  const warlordTogglesFor = (prefix: string): WarlordToggle[] =>
    warlordSlots
      .filter((s) => s.key === prefix || s.key.startsWith(`${prefix}:`))
      .map((s) => ({ key: s.key, label: s.label, rule: s.rule, active: s.key === warlordKey, locked: warlordLocked }));
  // Picking a Warlord takes the title from every other character; clicking the Warlord again clears it.
  const toggleWarlord = (key: string) => {
    const next = key === warlordKey ? null : key;
    setArmyCharacters(armyCharacters.map((c) => ({ ...c, warlord: next === `c:${c.id}` })));
    setArmyUnits(armyUnits.map((u) => {
      const prefix = `u:${u.id}:`;
      return { ...u, warlord: next?.startsWith(prefix) ? (next.slice(prefix.length) as ArmyUnit["warlord"]) : undefined };
    }));
  };

  const calculateUnitPoints = (armyUnit: ArmyUnit) => {
    const unit = units.find((u) => u.id === armyUnit.unitId && u.faction === selectedFaction);
    if (!unit) return 0;
    const nth = ordinals.units.get(armyUnit.id) ?? { unit: 1, character: 1, character2: 1, attachedUnit: 1 };
    let total = datasheetPoints(unit, nth.unit, armyUnit.modelCount);
    armyUnit.wargear.forEach((w) => {
      const pts = unit.wargear.find((g) => g.id === w)?.points;
      if (pts) total += pts;
    });
    Object.entries(armyUnit.wargearCounts ?? {}).forEach(([id, count]) => {
      const pts = unit.wargear.find((g) => g.id === id)?.points;
      if (pts && count > 0) total += pts * count;
    });
    // Wargear picked through a note checkbox (e.g. an Impulsor's Orbital Comms Array)
    (armyUnit.checkedNotes ?? []).forEach((noteId) => {
      const weaponId = unit.notes?.find((n) => n.id === noteId)?.weaponId;
      if (!weaponId || armyUnit.wargear.includes(weaponId)) return;
      const pts = unit.wargear.find((g) => g.id === weaponId)?.points;
      if (pts) total += pts;
    });
    if (armyUnit.attachedCharacter) {
      const char = characters.find((c) => c.id === armyUnit.attachedCharacter);
      if (char) {
        total += datasheetPoints(char, nth.character);
        armyUnit.characterWargear.forEach((w) => {
          const pts = char.wargear?.find((g) => g.id === w)?.points;
          if (pts) total += pts;
        });
      }
    }
    if (armyUnit.attachedCharacter2) {
      const char2 = characters.find((c) => c.id === armyUnit.attachedCharacter2);
      if (char2) {
        total += datasheetPoints(char2, nth.character2);
        armyUnit.characterWargear2.forEach((w) => {
          const pts = char2.wargear?.find((g) => g.id === w)?.points;
          if (pts) total += pts;
        });
      }
    }
    if (armyUnit.attachedUnit) {
      const attached = units.find((u) => u.id === armyUnit.attachedUnit);
      if (attached) {
        total += datasheetPoints({ points: attached.points, laterUnitsPoints: attached.laterUnitsPoints }, nth.attachedUnit);
        armyUnit.attachedUnitWargear.forEach((w) => {
          const pts = attached.wargear?.find((g) => g.id === w)?.points;
          if (pts) total += pts;
        });
      }
    }
    return total;
  };

  const calculateCharacterPoints = (armyChar: ArmyCharacter) => {
    const char = characters.find((c) => c.id === armyChar.characterId);
    if (!char) return 0;
    let total = datasheetPoints(char, ordinals.characters.get(armyChar.id) ?? 1);
    armyChar.wargear.forEach((w) => {
      const pts = char.wargear?.find((g) => g.id === w)?.points;
      if (pts) total += pts;
    });
    return total;
  };

  const unitCategoryOrder = (id: string) => {
    const category = units.find((u) => u.id === id && u.faction === selectedFaction)?.category;
    const i = category ? BASE_CATEGORIES.indexOf(category) : -1;
    return i < 0 ? BASE_CATEGORIES.length : i;
  };
  const sortedArmyUnits = settings.listSort === "added" ? armyUnits : [...armyUnits].sort((a, b) =>
    settings.listSort === "points"
      ? calculateUnitPoints(b) - calculateUnitPoints(a)
      : unitCategoryOrder(a.unitId) - unitCategoryOrder(b.unitId));
  const sortedArmyCharacters = settings.listSort === "points"
    ? [...armyCharacters].sort((a, b) => calculateCharacterPoints(b) - calculateCharacterPoints(a))
    : armyCharacters;

  const totalPoints =
    armyUnits.reduce((sum, u) => sum + calculateUnitPoints(u), 0) +
    armyCharacters.reduce((sum, c) => sum + calculateCharacterPoints(c), 0);

  // Painting progress: every unit, attached character and standalone character in the list.
  const paintProgress = useMemo(() => {
    const entries: ArmyEntry[] = [];
    const addEntry = (item: { id: string; name: string; faction: string } | undefined, models: number) => {
      if (item) entries.push({ id: item.id, name: item.name, faction: item.faction, models });
    };
    for (const u of armyUnits) {
      addEntry(baseUnits.find((b) => b.id === u.unitId), u.modelCount);
      addEntry(baseCharacters.find((c) => c.id === u.attachedCharacter), 1);
      addEntry(baseCharacters.find((c) => c.id === u.attachedCharacter2), 1);
    }
    for (const c of armyCharacters) addEntry(baseCharacters.find((b) => b.id === c.characterId), 1);
    return armyProgress(entries, progressRecords, customImages, knownFactions);
  }, [armyUnits, armyCharacters, baseUnits, baseCharacters, progressRecords, customImages, knownFactions]);

  function saveArmy() {
    const all = readAllSaves();
    const existingIdx = all.findIndex((s) => s.faction === selectedFaction && s.name === armyName);
    const save: ArmySave = {
      id: existingIdx >= 0 ? all[existingIdx].id : crypto.randomUUID(),
      faction: selectedFaction,
      name: armyName,
      armyUnits,
      armyCharacters,
      savedAt: new Date().toISOString(),
      totalPoints,
    };
    if (existingIdx >= 0) { all[existingIdx] = save; } else { all.push(save); }
    writeSaves(all);
    setSaveFlash(true);
    setSaveTick((t) => t + 1);
    setTimeout(() => setSaveFlash(false), 1500);
  }

  // The faction is fixed while building a list; to change it, go back to the
  // main menu. Warn first if the current list has unsaved changes.
  function backToMainMenu() {
    const hasContent = armyUnits.length > 0 || armyCharacters.length > 0;
    const saved = readAllSaves().find((save) => save.faction === selectedFaction && save.name === armyName);
    const isSaved = !!saved
      && JSON.stringify(saved.armyUnits) === JSON.stringify(armyUnits)
      && JSON.stringify(saved.armyCharacters) === JSON.stringify(armyCharacters);
    if (hasContent && !isSaved && !window.confirm("This list has unsaved changes. Leave without saving?")) return;
    setAddingUnit(false);
    setOpenCategory(null);
    setCharacterMenuOpen(false);
    setEpicMenuOpen(false);
    setShowStartScreen(true);
  }

  function startNewArmy() {
    setArmyUnits([]);
    setArmyCharacters([]);
    setPointsLimit(settings.defaultPointsLimit);
    setArmyName("Untitled Army");
    setShowStartScreen(false);
  }

  function deleteSave(id: string) {
    writeSaves(readAllSaves().filter((s) => s.id !== id));
    setSaveTick((t) => t + 1);
  }

  function exportArmy() {
    const data = {
      faction: selectedFaction,
      factionLabel: FACTION_LABELS[selectedFaction],
      name: armyName,
      totalPoints,
      exportedAt: new Date().toISOString(),
      armyUnits,
      armyCharacters,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${FACTION_LABELS[selectedFaction].replace(/[\s']+/g, "-").toLowerCase()}-army.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function importArmy(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (!data.armyUnits || !data.armyCharacters) { alert("Invalid army file."); return; }
        if (data.faction) setSelectedFaction(data.faction);
        setArmyUnits(data.armyUnits);
        setArmyCharacters(data.armyCharacters);
        setArmyName(data.name ?? data.factionLabel ?? "Imported Army");
        setShowStartScreen(false);
      } catch {
        alert("Could not read army file.");
      }
    };
    reader.readAsText(file);
  }

  if (loading) return (
    <div style={{ ...s.page, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "0.2em", color: "var(--text-dim)" }}>
        LOADING COGITATOR DATA...
      </span>
    </div>
  );

  if (error) return (
    <div style={{ ...s.page, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "#c0392b", maxWidth: 400, textAlign: "center" }}>
        <div style={{ marginBottom: 8 }}>// DATA RETRIEVAL FAILURE</div>
        <div style={{ color: "var(--text-dim)" }}>{error}</div>
      </div>
    </div>
  );

  const SF_COLORS: Record<SuperFaction, string> = {
    imperium: "#e8c547",
    chaos:    "#cc4444",
    xenos:    "#44aacc",
  };
  const selectedSuperFaction = (Object.keys(SUPERFACTIONS) as SuperFaction[]).find((sf) => SUPERFACTIONS[sf].includes(selectedFaction));
  const factionColor = selectedSuperFaction ? SF_COLORS[selectedSuperFaction] : "var(--accent)";

  if (showStartScreen) return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      color: "var(--text)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative background grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "linear-gradient(rgba(232,197,71,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(232,197,71,0.03) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      {/* Corner accents */}
      <div style={{ position:"absolute", top:32, left:32, width:60, height:60, pointerEvents:"none", zIndex:0, borderTop:"1px solid var(--border-2)", borderLeft:"1px solid var(--border-2)" }} />
      <div style={{ position:"absolute", top:32, right:32, width:60, height:60, pointerEvents:"none", zIndex:0, borderTop:"1px solid var(--border-2)", borderRight:"1px solid var(--border-2)" }} />
      <div style={{ position:"absolute", bottom:32, left:32, width:60, height:60, pointerEvents:"none", zIndex:0, borderBottom:"1px solid var(--border-2)", borderLeft:"1px solid var(--border-2)" }} />
      <div style={{ position:"absolute", bottom:32, right:32, width:60, height:60, pointerEvents:"none", zIndex:0, borderBottom:"1px solid var(--border-2)", borderRight:"1px solid var(--border-2)" }} />

      <button
        style={{ ...s.actionBtn, position: "absolute", top: 44, left: 44, zIndex: 2, background: "var(--surface)" }}
        onClick={() => navigate("/")}
      >
        ← Hub
      </button>

      <div style={{ zIndex: 1, width: "100%", maxWidth: "960px", padding: "40px 32px", textAlign: "center" }}>

        {/* Top ornament */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: "32px" }}>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, var(--border-2))" }} />
          <div style={{ width: "10px", height: "10px", background: "var(--accent)", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
          <div style={{ width: "6px", height: "6px", background: "var(--border-2)", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
          <div style={{ width: "10px", height: "10px", background: "var(--accent)", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, var(--border-2))" }} />
        </div>

        {/* Label */}
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.35em", color: "var(--text-dim)", textTransform: "uppercase", marginBottom: "12px" }}>
          Warhammer 40,000
        </div>

        {/* Title */}
        <h1 style={{ fontSize: "clamp(36px, 6vw, 60px)", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text)", lineHeight: 1, margin: "0 0 4px" }}>
          Army Builder
        </h1>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "40px", opacity: 0.8 }}>
          Muster your forces. Forge your warhost.
        </div>

        {/* Faction selector */}
        <div style={{ marginBottom: "40px" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.25em", color: "var(--text-dim)", textTransform: "uppercase", marginBottom: "20px" }}>
            // Select Allegiance
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", textAlign: "left" }}>
            {(Object.keys(SUPERFACTIONS) as SuperFaction[]).map((sf) => {
              const sfColor = SF_COLORS[sf];
              const hasSel = SUPERFACTIONS[sf].includes(selectedFaction);
              return (
                <div key={sf} style={{
                  border: `1px solid ${hasSel ? sfColor + "55" : "var(--border-2)"}`,
                  background: hasSel ? sfColor + "08" : "var(--surface)",
                  transition: "border-color 0.2s, background 0.2s",
                }}>
                  <div style={{
                    padding: "10px 14px",
                    borderBottom: `1px solid ${hasSel ? sfColor + "44" : "var(--border)"}`,
                    background: "rgba(0,0,0,0.2)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}>
                    <div style={{ width: "6px", height: "6px", background: sfColor, clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", flexShrink: 0 }} />
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.2em", color: sfColor, textTransform: "uppercase", fontWeight: 700 }}>
                      {SUPERFACTION_LABELS[sf]}
                    </span>
                  </div>
                  {SUPERFACTIONS[sf].map((faction) => {
                    const active = selectedFaction === faction;
                    return (
                      <button
                        key={faction}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          width: "100%",
                          padding: "9px 14px",
                          border: "none",
                          borderBottom: "1px solid var(--border)",
                          background: active ? sfColor + "22" : "none",
                          color: active ? sfColor : "var(--text)",
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          letterSpacing: "0.07em",
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "background 0.1s, color 0.1s",
                        }}
                        onMouseEnter={(e) => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; } }}
                        onMouseLeave={(e) => { if (!active) { e.currentTarget.style.background = "none"; } }}
                        onClick={() => setSelectedFaction(faction)}
                      >
                        <span style={{
                          width: "5px", height: "5px", flexShrink: 0,
                          background: active ? sfColor : "var(--border-2)",
                          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                          transition: "background 0.15s",
                        }} />
                        {FACTION_LABELS[faction]}
                        {active && <span style={{ marginLeft: "auto", fontSize: "9px", opacity: 0.7 }}>◈</span>}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Begin + saved armies */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
          {factionSaves.length > 0 && (
            <div style={{ width: "100%", maxWidth: "480px", marginBottom: "4px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "10px", textAlign: "left" }}>
                // Saved Armies
              </div>
              {factionSaves.map((save) => (
                <div key={save.id} style={{
                  border: "1px solid var(--border-2)",
                  background: "rgba(232,197,71,0.03)",
                  padding: "10px 16px",
                  marginBottom: "4px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}>
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text)", marginBottom: "2px" }}>{save.name}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-dim)" }}>
                      {save.totalPoints} pts · {new Date(save.savedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <button
                    style={{ padding: "6px 16px", background: "none", border: "1px solid var(--accent)", color: "var(--accent)", fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent-dim)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}
                    onClick={() => { setArmyUnits(save.armyUnits); setArmyCharacters(save.armyCharacters); setArmyName(save.name); setShowStartScreen(false); }}
                  >
                    Resume →
                  </button>
                  <button
                    style={{ padding: "6px 10px", background: "none", border: "1px solid var(--border-2)", color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "11px", cursor: "pointer", transition: "all 0.15s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#c04040"; e.currentTarget.style.color = "#c04040"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-2)"; e.currentTarget.style.color = "var(--text-dim)"; }}
                    onClick={() => deleteSave(save.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
          <button
            style={{
              padding: "14px 56px",
              background: "var(--accent)",
              border: "none",
              color: "#000",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
            onClick={startNewArmy}
          >
            New Army
          </button>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.15em", color: "var(--text-dim)" }}>
            FACTION // <span style={{ color: "var(--accent)" }}>{FACTION_LABELS[selectedFaction].toUpperCase()}</span>
          </div>
        </div>

        {/* Bottom ornament */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginTop: "40px" }}>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, var(--border))" }} />
          <div style={{ width: "4px", height: "4px", background: "var(--border-2)", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, var(--border))" }} />
        </div>
      </div>
    </div>
  );

  return (
    <DisplaySettingsContext.Provider value={{ compactCards: settings.compactCards, hideImages: settings.hideImages, keywordTooltips: settings.keywordTooltips }}>
    <div style={s.page} onClick={() => { setOpenCategory(null); setCharacterMenuOpen(false); setEpicMenuOpen(false); }}>

      {/* HEADER */}
      <header style={s.header}>
        <div style={s.headerTitle}>
          <div style={s.sigil} />
          <div>
            <div style={s.titleText}>Warhammer 40,000</div>
            <div style={s.titleMain}>Army Builder</div>
          </div>
        </div>

        {/* Faction is picked on the main menu and fixed for the list */}
        <div style={s.factionBadge(factionColor)} title="Faction is set when the list is created">
          <span style={{ width: "6px", height: "6px", background: factionColor, clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", flexShrink: 0 }} />
          {FACTION_LABELS[selectedFaction]}
        </div>

        <div style={s.pointsDisplay}>
          <input
            value={armyName}
            onChange={(e) => setArmyName(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "none",
              border: "1px solid transparent",
              borderBottom: "1px solid var(--border-2)",
              color: "var(--text)",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "0.08em",
              padding: "4px 6px",
              width: "160px",
              outline: "none",
              transition: "border-color 0.15s",
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.borderBottomColor = "var(--accent)"; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.borderBottomColor = "var(--border-2)"; }}
          />
          <div>
            <div style={{ ...s.pointsLabel, display: "flex", alignItems: "center", gap: "6px" }}>
              Army Strength
              {pointsLimit > 0 && totalPoints > pointsLimit && (
                <span style={{ color: "#e05252", fontSize: "9px", letterSpacing: "0.1em" }}>OVER LIMIT</span>
              )}
            </div>
            <div style={{
              ...s.pointsValue,
              color: pointsLimit > 0 && totalPoints > pointsLimit ? "#e05252" : "var(--accent)",
              transition: "color 0.2s",
            }}>
              {totalPoints}
              {pointsLimit > 0 && (
                <span style={{ fontSize: "13px", color: pointsLimit > 0 && totalPoints > pointsLimit ? "#e05252" : "var(--text-dim)", fontWeight: 400 }}>
                  {" "}/ {pointsLimit}
                </span>
              )}
              <span style={{ fontSize: "12px", color: "var(--text-dim)" }}> pts</span>
            </div>
          </div>
          {settings.showPaintProgress && paintProgress.units > 0 && (
            <div
              title={`${progressBreakdown(paintProgress.details)}\n\n${paintProgress.unitsDone} of ${paintProgress.units} units fully painted. Units use the Paint Tracker mini picked under Settings → Your images, or the mini named after them.`}
              style={{ display: "flex", flexDirection: "column", gap: "3px" }}
            >
              <div style={s.pointsLabel}>Painted</div>
              <div style={{ ...s.pointsValue, fontSize: "18px", color: paintProgress.painted >= paintProgress.models ? "var(--accent)" : "var(--text)" }}>
                {paintProgress.painted}
                <span style={{ fontSize: "12px", color: "var(--text-dim)", fontWeight: 400 }}> / {paintProgress.models}</span>
              </div>
              <div style={{ height: "3px", width: "80px", background: "var(--border-2)" }}>
                <div style={{ height: "100%", width: `${Math.round((paintProgress.painted / paintProgress.models) * 100)}%`, background: "var(--accent)", transition: "width 0.3s" }} />
              </div>
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: "3px", paddingRight: "8px" }}>
            <div style={{ ...s.pointsLabel }}>Limit</div>
            <input
              type="number"
              min={0}
              value={pointsLimit || ""}
              placeholder="—"
              onChange={(e) => setPointsLimit(Number(e.target.value) || 0)}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "72px",
                background: "none",
                border: "1px solid var(--border-2)",
                color: "var(--text)",
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                fontWeight: 700,
                padding: "3px 6px",
                outline: "none",
                textAlign: "center",
              }}
            />
          </div>
        </div>

        <div style={s.actions}>
          <button
            style={{
              ...s.actionBtn,
              borderColor: saveFlash ? "var(--accent)" : "var(--border-2)",
              color: saveFlash ? "var(--accent)" : "var(--text-dim)",
            }}
            onClick={(e) => { e.stopPropagation(); saveArmy(); }}
          >
            {saveFlash ? "SAVED ✓" : "Save"}
          </button>
          <button
            style={s.actionBtn}
            onClick={(e) => { e.stopPropagation(); exportArmy(); }}
          >
            Export
          </button>
          <input
            ref={importFileRef}
            type="file"
            accept=".json"
            style={{ display: "none" }}
            onChange={(e) => { const f = e.target.files?.[0]; if (f) importArmy(f); e.target.value = ""; }}
          />
          <button
            style={s.actionBtn}
            onClick={(e) => { e.stopPropagation(); importFileRef.current?.click(); }}
          >
            Import
          </button>
          <span style={s.actionDivider} />
          <button
            style={s.actionBtn}
            onClick={(e) => { e.stopPropagation(); setSettingsOpen(true); }}
          >
            Settings
          </button>
          <button
            style={s.actionBtn}
            onClick={(e) => { e.stopPropagation(); setKeywordsOpen(true); }}
          >
            Keywords
          </button>
          <button
            style={s.actionBtn}
            onClick={(e) => { e.stopPropagation(); setInfoOpen(true); }}
          >
            Info
          </button>
          <span style={s.actionDivider} />
          <button
            style={{ ...s.actionBtn, color: "var(--text)" }}
            onClick={(e) => { e.stopPropagation(); backToMainMenu(); }}
          >
            ← Main menu
          </button>
        </div>
      </header>

      {/* GAME TRACKERS */}
      {settings.gameTrackers && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap",
            padding: "8px 24px",
            borderBottom: "1px solid var(--border)",
            background: "var(--surface)",
          }}
        >
          <Stepper label="Round" value={game.round} min={1} max={5} onChange={(round) => updateGame({ round })} />
          <Stepper label="CP" value={game.cp} onChange={(cp) => updateGame({ cp })} />
          <Stepper label="Your VP" value={game.vp} onChange={(vp) => updateGame({ vp })} />
          <Stepper label="Opponent VP" value={game.opponentVp} onChange={(opponentVp) => updateGame({ opponentVp })} />
          {selectedFaction === "drukhari" && (
            <Stepper label="Pain tokens" value={game.pain} onChange={(pain) => updateGame({ pain })} />
          )}
          <button
            style={{ ...s.actionBtn, marginLeft: "auto" }}
            onClick={() => updateGame(NEW_GAME)}
          >
            New game
          </button>
        </div>
      )}

      {/* BODY */}
      <main style={s.body}>

        {/* DEPLOY TOOLBAR */}
        <div style={s.toolbar} onClick={(e) => e.stopPropagation()}>
          <span style={s.toolbarLabel}>Deploy</span>

          {categories.map((category) => {
            const available = getCategoryEntries(category);
            const isOpen = openCategory === category;
            return (
              <div key={category} style={{ position: "relative" }}>
                <button
                  disabled={!addingUnit}
                  style={s.categoryBtn(isOpen, !addingUnit)}
                  onClick={() => setOpenCategory(isOpen ? null : category)}
                >
                  <span style={{
                    display: "inline-block",
                    width: "6px",
                    height: "6px",
                    background: CATEGORY_COLORS[category] ?? "var(--accent)",
                    marginRight: "8px",
                    verticalAlign: "middle",
                    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                  }} />
                  {category}
                </button>

                {isOpen && addingUnit && (
                  <div style={s.dropdown}>
                    <div style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>
                      <input
                        autoFocus
                        value={unitSearch}
                        onChange={(e) => setUnitSearch(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        placeholder="Search units…"
                        style={{
                          width: "100%",
                          background: "var(--bg)",
                          border: "1px solid var(--border-2)",
                          color: "var(--text)",
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          letterSpacing: "0.05em",
                          padding: "5px 8px",
                          outline: "none",
                        }}
                      />
                    </div>
                    {available.filter((u) => u.name.toLowerCase().includes(unitSearch.toLowerCase())).length === 0 ? (
                      <div style={{ ...s.dropdownItem, color: "var(--text-dim)", cursor: "default" }}>
                        No units found
                      </div>
                    ) : available
                        .filter((u) => u.name.toLowerCase().includes(unitSearch.toLowerCase()))
                        .map((unit) => {
                          const epicTaken = isEpicHeroTaken(unit.id);
                          const taken = epicTaken || isDatasheetFull(unit.id);
                          const badge = datasheetBadge(unit.id);
                          return (
                          <button
                            key={`${unit.kind}-${unit.id}`}
                            disabled={taken}
                            title={epicTaken ? "Epic Hero — already in this army" : taken ? `Rule of Three — max ${datasheetLimit(unit.id)} per army` : undefined}
                            style={{ ...s.dropdownItem, ...(taken ? { opacity: 0.4, cursor: "not-allowed" } : {}) }}
                            onMouseEnter={(e) => {
                              if (taken) return;
                              (e.target as HTMLElement).style.background = "var(--accent-dim)";
                              (e.target as HTMLElement).style.color = "var(--accent)";
                            }}
                            onMouseLeave={(e) => {
                              (e.target as HTMLElement).style.background = "none";
                              (e.target as HTMLElement).style.color = "var(--text)";
                            }}
                            onClick={() => {
                              if (unit.kind === "character") addCharacter(unit.id);
                              else addUnit(unit.id);
                              setUnitSearch("");
                            }}
                          >
                            <span style={{ color: "var(--text-dim)", marginRight: "8px" }}>{unit.kind === "character" ? (epicHeroKey(unit.id) ? "★" : "◎") : "+"}</span>
                            {unit.name}
                            {epicTaken
                              ? <span style={{ marginLeft: "8px", fontSize: "9px", color: "var(--text-dim)" }}>IN ARMY</span>
                              : badge && <span style={{ marginLeft: "8px", fontSize: "9px", color: taken ? "#e05555" : "var(--text-dim)" }}>{badge}</span>}
                            <span style={{ float: "right", color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
                              {unit.points}
                            </span>
                          </button>
                          );
                        })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Epic Heroes button */}
          <div style={{ position: "relative", marginLeft: "auto" }}>
            <button
              disabled={factionEpicHeroes.length === 0}
              title={factionEpicHeroes.length === 0 ? "No Epic Heroes for this faction" : undefined}
              style={{
                background: epicMenuOpen ? "rgba(232,197,71,0.15)" : "none",
                border: `1px solid ${epicMenuOpen ? "var(--accent)" : "var(--border-2)"}`,
                color: epicMenuOpen ? "var(--accent)" : "var(--text)",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "8px 20px",
                cursor: factionEpicHeroes.length === 0 ? "not-allowed" : "pointer",
                opacity: factionEpicHeroes.length === 0 ? 0.5 : 1,
                whiteSpace: "nowrap",
                transition: "all 0.15s",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
              onClick={(e) => {
                e.stopPropagation();
                setEpicMenuOpen(!epicMenuOpen);
                setCharacterMenuOpen(false);
                setAddingUnit(false);
                setOpenCategory(null);
              }}
            >
              <span style={{ color: epicMenuOpen ? "var(--accent)" : "var(--text-dim)", fontSize: "10px" }}>★</span>
              Epic Heroes
              <span style={{ fontSize: "8px", opacity: 0.6 }}>{epicMenuOpen ? "▲" : "▼"}</span>
            </button>

            {epicMenuOpen && (
              <div style={{ ...s.dropdown, minWidth: "280px" }} onClick={(e) => e.stopPropagation()}>
                <div style={{
                  padding: "8px 16px 6px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  borderBottom: "1px solid var(--border)",
                }}>
                  {FACTION_LABELS[selectedFaction]} · max 1 of each
                </div>
                {factionEpicHeroes.map((hero) => {
                  const taken = isEpicHeroTaken(hero.id);
                  return (
                    <button
                      key={hero.id}
                      disabled={taken}
                      title={taken ? "Epic Hero — already in this army" : undefined}
                      style={{ ...s.dropdownItem, ...(taken ? { opacity: 0.4, cursor: "not-allowed" } : {}) }}
                      onMouseEnter={(e) => {
                        if (taken) return;
                        e.currentTarget.style.background = "var(--accent-dim)";
                        e.currentTarget.style.color = "var(--accent)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "none";
                        e.currentTarget.style.color = "var(--text)";
                      }}
                      onClick={() => {
                        if (hero.kind === "character") addCharacter(hero.id);
                        else addUnit(hero.id);
                        setEpicMenuOpen(false);
                      }}
                    >
                      <span style={{ color: "var(--text-dim)", marginRight: "8px" }}>★</span>
                      {hero.name}
                      {taken && <span style={{ marginLeft: "8px", fontSize: "9px", color: "var(--text-dim)" }}>IN ARMY</span>}
                      <span style={{ float: "right", color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
                        {hero.points}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Characters button */}
          <div style={{ position: "relative" }}>
            <button
              style={{
                background: characterMenuOpen ? "rgba(232,197,71,0.15)" : "none",
                border: `1px solid ${characterMenuOpen ? "var(--accent)" : "var(--border-2)"}`,
                color: characterMenuOpen ? "var(--accent)" : "var(--text)",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "8px 20px",
                cursor: "pointer",
                transition: "all 0.15s",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (characterMenuOpen) setCharacterSearch("");
                setCharacterMenuOpen(!characterMenuOpen);
                setEpicMenuOpen(false);
                setAddingUnit(false);
                setOpenCategory(null);
              }}
            >
              <span style={{
                width: "6px", height: "6px",
                background: characterMenuOpen ? "var(--accent)" : "var(--border-2)",
                borderRadius: "50%",
                transition: "background 0.15s",
              }} />
              Characters
              <span style={{ fontSize: "8px", opacity: 0.6 }}>{characterMenuOpen ? "▲" : "▼"}</span>
            </button>

            {characterMenuOpen && (
              <div style={{ ...s.dropdown, minWidth: "260px" }}>
                <div style={{
                  padding: "8px 16px 6px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  borderBottom: "1px solid var(--border)",
                }}>
                  {FACTION_LABELS[selectedFaction]}
                </div>
                <div style={{ padding: "6px 8px", borderBottom: "1px solid var(--border)" }}>
                  <input
                    autoFocus
                    value={characterSearch}
                    onChange={(e) => setCharacterSearch(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="Search characters…"
                    style={{
                      width: "100%",
                      background: "var(--bg)",
                      border: "1px solid var(--border-2)",
                      color: "var(--text)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      letterSpacing: "0.05em",
                      padding: "5px 8px",
                      outline: "none",
                    }}
                  />
                </div>
                {factionCharacters.filter((c) => c.name.toLowerCase().includes(characterSearch.toLowerCase())).length === 0 ? (
                  <div style={{ ...s.dropdownItem, color: "var(--text-dim)", cursor: "default" }}>
                    No characters found
                  </div>
                ) : factionCharacters.filter((c) => c.name.toLowerCase().includes(characterSearch.toLowerCase())).map((char) => {
                  const taken = isDatasheetFull(char.id);
                  const badge = datasheetBadge(char.id);
                  return (
                  <button
                    key={char.id}
                    disabled={taken}
                    title={taken ? (char.maxPerArmy ? `Max ${char.maxPerArmy} per army` : "Rule of Three — max 3 per army") : undefined}
                    style={{ ...s.dropdownItem, ...(taken ? { opacity: 0.4, cursor: "not-allowed" } : {}) }}
                    onMouseEnter={(e) => {
                      if (taken) return;
                      (e.currentTarget.style.background = "var(--accent-dim)");
                      (e.currentTarget.style.color = "var(--accent)");
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget.style.background = "none");
                      (e.currentTarget.style.color = "var(--text)");
                    }}
                    onClick={() => addCharacter(char.id)}
                  >
                    <span style={{ color: "var(--text-dim)", marginRight: "8px" }}>◎</span>
                    {char.name}
                    {badge && <span style={{ marginLeft: "8px", fontSize: "9px", color: taken ? "#e05555" : "var(--text-dim)" }}>{badge}</span>}
                    <span style={{ float: "right", color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
                      {datasheetPoints(char, (datasheetsInArmy.get(char.id) ?? 0) + 1)}
                    </span>
                  </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            style={s.addBtn(addingUnit)}
            onClick={(e) => { e.stopPropagation(); setEpicMenuOpen(false); setAddingUnit(!addingUnit); if (addingUnit) { setOpenCategory(null); setUnitSearch(""); } }}
          >
            {addingUnit ? "✕ Cancel" : "+ Add Unit"}
          </button>
        </div>

        {/* EPIC HERO WARNING (e.g. an imported or older saved list) */}
        {duplicateEpicHeroes.length > 0 && (
          <div style={{
            marginBottom: "16px",
            padding: "10px 14px",
            border: "1px solid #e05555",
            background: "rgba(224,85,85,0.1)",
            color: "#e05555",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            letterSpacing: "0.05em",
          }}>
            Epic Heroes can only be included once per army: {duplicateEpicHeroes.join(", ")}
          </div>
        )}
        {overLimitDatasheets.length > 0 && (
          <div style={{
            marginBottom: "16px",
            padding: "10px 14px",
            border: "1px solid #e05555",
            background: "rgba(224,85,85,0.1)",
            color: "#e05555",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            letterSpacing: "0.05em",
          }}>
            Rule of Three — too many of: {overLimitDatasheets.join(", ")}
          </div>
        )}

        {/* CHARACTER LIST */}
        {armyCharacters.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "8px",
            }}>
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--accent)",
                opacity: 0.8,
              }}>
                Characters
              </span>
              <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
            </div>
            <div style={s.unitList}>
              {sortedArmyCharacters.map((armyChar) => {
                const char = characters.find((c) => c.id === armyChar.characterId);
                if (!char) return null;
                return (
                  <div key={armyChar.id}>
                    <CardStrip
                      warlords={warlordTogglesFor(`c:${armyChar.id}`)}
                      onWarlordToggle={toggleWarlord}
                      showUsed={settings.trackUsedUnits}
                      used={!!armyChar.used}
                      onUsedChange={(used) => updateCharacter(armyChar.id, { used })}
                      woundsTotal={settings.trackWounds ? (Number(char.stats?.wounds) > 0 ? Number(char.stats?.wounds) : null) : null}
                      woundsLost={armyChar.woundsLost ?? 0}
                      onWoundsLostChange={(woundsLost) => updateCharacter(armyChar.id, { woundsLost })}
                    />
                    <div style={settings.trackUsedUnits && armyChar.used ? { opacity: 0.45 } : undefined}>
                      <CharacterCard
                        character={char}
                        selectedWargear={armyChar.wargear}
                        points={calculateCharacterPoints(armyChar)}
                        onWargearChange={(gear) => updateCharacter(armyChar.id, { wargear: gear })}
                        onRemove={() => removeCharacter(armyChar.id)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* UNIT LIST */}
        {(armyUnits.length > 0 || armyCharacters.length === 0) && (
          <div>
            {armyCharacters.length > 0 && armyUnits.length > 0 && (
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "8px",
              }}>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--text-dim)",
                  opacity: 0.8,
                }}>
                  Units
                </span>
                <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
              </div>
            )}
            <div style={s.unitList}>
              {armyUnits.length === 0 ? (
                <div style={s.emptyState}>
                  <div style={{ marginBottom: "12px", fontSize: "24px", opacity: 0.3 }}>◈</div>
                  <div>NO UNITS DEPLOYED</div>
                  <div style={{ marginTop: "8px", opacity: 0.6 }}>Press + ADD UNIT to begin mustering your forces</div>
                </div>
              ) : sortedArmyUnits.map((armyUnit) => {
                const selectedUnit = units.find((u) => u.id === armyUnit.unitId && u.faction === selectedFaction);
                if (!selectedUnit) return null;

                return (
                  <div key={armyUnit.id}>
                  <CardStrip
                    warlords={warlordTogglesFor(`u:${armyUnit.id}`)}
                    onWarlordToggle={toggleWarlord}
                    showUsed={settings.trackUsedUnits}
                    used={!!armyUnit.used}
                    onUsedChange={(used) => updateUnit(armyUnit.id, { used })}
                    woundsTotal={settings.trackWounds ? unitTotalWounds(selectedUnit, armyUnit.modelCount) : null}
                    woundsLost={armyUnit.woundsLost ?? 0}
                    onWoundsLostChange={(woundsLost) => updateUnit(armyUnit.id, { woundsLost })}
                  />
                  <div style={settings.trackUsedUnits && armyUnit.used ? { opacity: 0.45 } : undefined}>
                  <UnitCard
                    unit={selectedUnit}
                    characters={characters}
                    allUnits={units}
                    takenEpicHeroes={settings.ignoreListRules ? new Set() : new Set(epicHeroCounts(armyUnit.id).keys())}
                    fullDatasheets={settings.ignoreListRules ? new Set() : fullDatasheets(armyUnit.id)}
                    modelCount={armyUnit.modelCount}
                    selectedWargear={armyUnit.wargear}
                    attachedCharacter={armyUnit.attachedCharacter}
                    characterWargear={armyUnit.characterWargear}
                    attachedCharacter2={armyUnit.attachedCharacter2}
                    characterWargear2={armyUnit.characterWargear2}
                    attachedUnit={armyUnit.attachedUnit}
                    attachedUnitWargear={armyUnit.attachedUnitWargear}
                    checkedNotes={armyUnit.checkedNotes}
                    noteWeaponSelections={armyUnit.noteWeaponSelections}
                    noteCounts={armyUnit.noteCounts}
                    transportedUnits={armyUnit.transportedUnits}
                    deployedUnits={armyUnits.filter((u) => u.id !== armyUnit.id).reduce<{ unit: Unit; modelCount: number; attachedCharacterCount: number }[]>((acc, u) => { const found = units.find((x) => x.id === u.unitId); if (found) acc.push({ unit: found, modelCount: u.modelCount, attachedCharacterCount: (u.attachedCharacter ? 1 : 0) + (u.attachedCharacter2 ? 1 : 0) }); return acc; }, [])}
                    points={calculateUnitPoints(armyUnit)}
                    onModelCountChange={(count) => updateUnit(armyUnit.id, { modelCount: count })}
                    onWargearChange={(gear) => updateUnit(armyUnit.id, { wargear: gear })}
                    onCharacterChange={(char) => updateUnit(armyUnit.id, { attachedCharacter: char, characterWargear: defaultCharacterWargear(char), attachedCharacter2: undefined, characterWargear2: [], ...(armyUnit.warlord && armyUnit.warlord !== "unit" ? { warlord: undefined } : {}) })}
                    onCharacterWargearChange={(gear) => updateUnit(armyUnit.id, { characterWargear: gear })}
                    onCharacter2Change={(char) => updateUnit(armyUnit.id, { attachedCharacter2: char, characterWargear2: defaultCharacterWargear(char), ...(armyUnit.warlord === "character2" ? { warlord: undefined } : {}) })}
                    onCharacterWargear2Change={(gear) => updateUnit(armyUnit.id, { characterWargear2: gear })}
                    onAttachedUnitChange={(unitId) => updateUnit(armyUnit.id, { attachedUnit: unitId, attachedUnitWargear: [] })}
                    onAttachedUnitWargearChange={(gear) => updateUnit(armyUnit.id, { attachedUnitWargear: gear })}
                    wargearCounts={armyUnit.wargearCounts ?? {}}
                    onWargearCountsChange={(counts) => updateUnit(armyUnit.id, { wargearCounts: counts })}
                    onCheckedNotesChange={(notes) => updateUnit(armyUnit.id, { checkedNotes: notes })}
                    onNoteWeaponSelect={(noteId, weaponId) => updateUnit(armyUnit.id, { noteWeaponSelections: { ...armyUnit.noteWeaponSelections, [noteId]: weaponId } })}
                    noteSlotSelections={armyUnit.noteSlotSelections ?? {}}
                    onNoteSlotSelectionsChange={(slots) => updateUnit(armyUnit.id, { noteSlotSelections: slots })}
                    onNoteCountsChange={(counts) => updateUnit(armyUnit.id, { noteCounts: counts })}
                    onTransportChange={(u) => updateUnit(armyUnit.id, { transportedUnits: u })}
                    onRemove={() => removeUnit(armyUnit.id)}
                  />
                  </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </main>

      {/* KEYWORDS GLOSSARY */}
      {keywordsOpen && <KeywordGlossary onClose={closeKeywords} />}

      {/* SETTINGS MODAL */}
      {settingsOpen && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 500,
            background: "rgba(0,0,0,0.75)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "24px",
          }}
          onClick={() => setSettingsOpen(false)}
        >
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border-2)",
              borderTop: "2px solid var(--accent)",
              maxWidth: "520px",
              width: "100%",
              maxHeight: "85vh",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 16px 64px rgba(0,0,0,0.8)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px 14px", borderBottom: "1px solid var(--border)" }}>
              <div style={s.titleMain}>Settings</div>
              <button
                style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: "18px", lineHeight: 1, padding: "4px 8px" }}
                onClick={() => setSettingsOpen(false)}
              >
                ✕
              </button>
            </div>
            <div style={{ overflowY: "auto", padding: "8px 24px 24px" }}>
              {([
                {
                  heading: "// during a game",
                  toggles: [
                    { key: "gameTrackers", label: "Game trackers", text: "Shows a bar under the header with battle round, Command Points and Victory Points for you and your opponent. Drukhari armies also get a Pain token counter." },
                    { key: "trackUsedUnits", label: "Track used units", text: "Adds a Used box to every unit and character in your list, so you can tick them off during a game. Used units are dimmed." },
                    { key: "trackWounds", label: "Track wounds", text: "Adds a wounds-left counter to every unit and character, based on its Wounds and model count. Units without a stat line don't get one." },
                  ],
                },
                {
                  heading: "// list building",
                  toggles: [
                    { key: "ignoreListRules", label: "Ignore list rules (casual play)", text: "Rule of Three, Epic Hero and other per-army limits no longer block adding units. The warning still shows if you go over." },
                    { key: "confirmRemove", label: "Confirm before removing", text: "Asks before a unit or character is removed from the army." },
                  ],
                },
                {
                  heading: "// display",
                  toggles: [
                    { key: "compactCards", label: "Compact cards", text: "Units and characters you add start collapsed, showing only the header. Click a card to open it." },
                    { key: "hideImages", label: "Hide unit images", text: "Removes model images from the cards for a cleaner, faster list." },
                    { key: "keywordTooltips", label: "Keyword tooltips", text: "Explains weapon and rule keywords when you hover them." },
                  ],
                },
                {
                  heading: "// your images",
                  toggles: [
                    { key: "useCustomImages", label: "Use my own images", text: "Shows your own pictures on the cards instead of the default art: photos of your painted minis from the Paint Tracker, or pictures you upload." },
                    { key: "autoMatchPaintedMinis", label: "Match painted minis by name", text: "A Paint Tracker mini with a photo is used automatically for the unit it's named after, e.g. \"Intercessors\" for Intercessor Squad." },
                    { key: "showPaintProgress", label: "Show painting progress", text: "Shows how many of the army's models are painted, from the model counts in the Paint Tracker. A unit uses the mini picked for it under Your images, or the mini named after it." },
                  ],
                },
              ] as { heading: string; toggles: { key: keyof BuilderSettings; label: string; text: string }[] }[]).map((section) => (
                <div key={section.heading} style={{ marginTop: "16px" }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "10px" }}>
                    {section.heading}
                  </div>
                  {section.toggles.map((t) => (
                    <label key={t.key} style={{ display: "flex", gap: "12px", alignItems: "flex-start", cursor: "pointer", marginBottom: "12px" }}>
                      <input
                        type="checkbox"
                        checked={settings[t.key] as boolean}
                        onChange={(e) => updateSettings({ [t.key]: e.target.checked })}
                        style={{ accentColor: "var(--accent)", marginTop: "2px", cursor: "pointer" }}
                      />
                      <div>
                        <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text)", letterSpacing: "0.05em" }}>{t.label}</div>
                        <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-dim)", lineHeight: 1.6, marginTop: "2px" }}>{t.text}</div>
                      </div>
                    </label>
                  ))}
                  {section.heading === "// during a game" && (settings.trackUsedUnits || settings.trackWounds) && (
                    <button
                      style={{
                        marginLeft: "26px", marginBottom: "4px",
                        background: "none", border: "1px solid var(--border-2)", color: "var(--text-dim)",
                        fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase",
                        padding: "6px 14px", cursor: "pointer",
                      }}
                      onClick={() => {
                        setArmyUnits(armyUnits.map((u) => ({ ...u, used: false, woundsLost: 0 })));
                        setArmyCharacters(armyCharacters.map((c) => ({ ...c, used: false, woundsLost: 0 })));
                      }}
                    >
                      Reset used and wounds
                    </button>
                  )}
                  {section.heading === "// your images" && (
                    <button
                      style={{
                        marginLeft: "26px", marginBottom: "4px",
                        background: "none", border: "1px solid var(--accent)", color: "var(--accent)",
                        fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase",
                        padding: "6px 14px", cursor: "pointer",
                      }}
                      onClick={() => { refreshPaintRecords(); setImagesOpen(true); }}
                    >
                      Choose images for {FACTION_LABELS[selectedFaction]}
                    </button>
                  )}
                  {section.heading === "// list building" && (
                    <>
                      <label style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "12px", marginLeft: "26px" }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text)", letterSpacing: "0.05em" }}>Default points limit</span>
                        <input
                          type="number"
                          min={0}
                          step={250}
                          value={settings.defaultPointsLimit || ""}
                          placeholder="none"
                          onChange={(e) => updateSettings({ defaultPointsLimit: Math.max(0, Number(e.target.value) || 0) })}
                          style={{ width: "80px", background: "none", border: "1px solid var(--border-2)", color: "var(--text)", fontFamily: "var(--font-mono)", fontSize: "12px", padding: "3px 6px", outline: "none", textAlign: "center" }}
                        />
                      </label>
                      <label style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "4px", marginLeft: "26px" }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text)", letterSpacing: "0.05em" }}>Sort list by</span>
                        <select
                          value={settings.listSort}
                          onChange={(e) => updateSettings({ listSort: e.target.value as ListSort })}
                          style={{ background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", fontFamily: "var(--font-mono)", fontSize: "12px", padding: "3px 6px" }}
                        >
                          <option value="added">Order added</option>
                          <option value="category">Category</option>
                          <option value="points">Points (highest first)</option>
                        </select>
                      </label>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {imagesOpen && (
        <CustomImagesManager
          factionLabel={FACTION_LABELS[selectedFaction]}
          entries={[
            ...baseUnits.filter((u) => u.faction === selectedFaction).map((u) => ({ id: u.id, name: u.name, faction: u.faction, image: u.image, kind: "unit" as const })),
            ...baseCharacters.filter((c) => c.faction === selectedFaction).map((c) => ({ id: c.id, name: c.name, faction: c.faction, image: c.image, kind: "character" as const })),
          ]}
          // Models each entry fields in the army (the first copy of a unit wins), for the model-count warning.
          armyModels={new Map<string, number>([
            ...armyCharacters.map((c) => [c.characterId, 1] as [string, number]),
            ...armyUnits.flatMap((u) => [u.attachedCharacter, u.attachedCharacter2].filter((id): id is string => !!id).map((id) => [id, 1] as [string, number])),
            ...[...armyUnits].reverse().map((u) => [u.unitId, u.modelCount] as [string, number]),
          ])}
          custom={customImages}
          onChange={updateCustomImages}
          minis={paintedMinis}
          loadError={paintRecordsError}
          autoMatch={settings.autoMatchPaintedMinis}
          knownFactions={knownFactions}
          enabled={settings.useCustomImages}
          onClose={() => setImagesOpen(false)}
        />
      )}

      {/* INFO MODAL */}
      {infoOpen && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 500,
            background: "rgba(0,0,0,0.75)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "24px",
          }}
          onClick={() => setInfoOpen(false)}
        >
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border-2)",
              borderTop: "2px solid var(--accent)",
              maxWidth: "720px",
              width: "100%",
              maxHeight: "85vh",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 16px 64px rgba(0,0,0,0.8)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header (stays put while the sections scroll) */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 28px 16px", borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={s.sigil} />
                <div>
                  <div style={{ ...s.titleText, marginBottom: "2px" }}>Warhammer 40,000</div>
                  <div style={s.titleMain}>Army Builder</div>
                </div>
              </div>
              <button
                style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: "18px", lineHeight: 1, padding: "4px 8px" }}
                onClick={() => setInfoOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* Sections */}
            <div style={{ overflowY: "auto", padding: "20px 28px 24px" }}>
            {[
              {
                label: "// about",
                content: "A browser-based army builder for Warhammer 40,000 10th Edition. Select a faction, deploy units and characters, configure wargear, and track your total army points.",
              },
              {
                label: "// data",
                content: `Unit and character data is served from a local Express API. The database covers all 22 factions with ${units.length} units and ${characters.length} characters, including points costs, wargear options, model count variants, and special rules.`,
              },
              {
                label: "// how to use",
                content: "1. Pick a faction on the main menu and press New Army (or resume a saved list).\n2. Click + Add Unit and select a category to browse available units.\n3. Use the Characters and Epic Heroes menus to add characters.\n4. Expand any card to configure wargear, model count, and attachments.\n5. Army strength is tracked live in the header. Use ← Main menu to start a list for another faction.",
              },
              {
                label: "// list rules",
                content: "Rule of Three: max 3 of each datasheet (6 for Battleline and Dedicated Transports).\nEpic Heroes: max 1 of each.\nHover any highlighted keyword to see what it does, or open Keywords for the full list.",
              },
              {
                label: "// tech stack",
                content: "React · TypeScript · Express · Node.js",
              },
              {
                label: "// IP & disclaimer",
                content: "Respectful usage of IP. Everything that makes this hobby great — from models to lore — is thanks to Games Workshop. I make every effort to credit IP ownership and take no credit for any creation except the models I have painted myself. Any other models shown are credited to their respective owners.\n\nThis project is not aiming to replace anything GW offers. It is a fun personal project built for portfolio purposes and as a complement to what GW provides. I do not earn any money from this site: it has no ads, no paid features and no sponsorships. For official model information and datasheets, please refer to Games Workshop's official channels.",
              },
            ].map(({ label, content }) => (
              <div key={label} style={{ marginBottom: "20px" }}>
                <div style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                }}>
                  {label}
                </div>
                <div style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--text-dim)",
                  lineHeight: 1.7,
                  whiteSpace: "pre-line",
                }}>
                  {content}
                </div>
              </div>
            ))}

            <button
              style={{
                marginTop: "8px",
                background: "none",
                border: "1px solid var(--border-2)",
                color: "var(--text-dim)",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "8px 20px",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "var(--text)"; e.currentTarget.style.borderColor = "var(--text-dim)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-dim)"; e.currentTarget.style.borderColor = "var(--border-2)"; }}
              onClick={() => setInfoOpen(false)}
            >
              Close
            </button>
            </div>
          </div>
        </div>
      )}

    </div>
    </DisplaySettingsContext.Provider>
  );
}
