import { createContext, useContext } from "react";

export type ListSort = "added" | "category" | "points";

/** Per-user army builder settings, kept in this browser's localStorage. */
export interface BuilderSettings {
  trackUsedUnits: boolean;
  trackWounds: boolean;
  gameTrackers: boolean;
  ignoreListRules: boolean;
  defaultPointsLimit: number;
  confirmRemove: boolean;
  compactCards: boolean;
  listSort: ListSort;
  hideImages: boolean;
  keywordTooltips: boolean;
  /** Show the pictures chosen under Settings → Your images instead of the default art. */
  useCustomImages: boolean;
  /** Use a Paint Tracker photo automatically when the mini is named after the unit. */
  autoMatchPaintedMinis: boolean;
  /** Show how much of the army is painted, from the Paint Tracker's model counts. */
  showPaintProgress: boolean;
}

export const DEFAULT_SETTINGS: BuilderSettings = {
  trackUsedUnits: false,
  trackWounds: false,
  gameTrackers: false,
  ignoreListRules: false,
  defaultPointsLimit: 0,
  confirmRemove: false,
  compactCards: false,
  listSort: "added",
  hideImages: false,
  keywordTooltips: true,
  useCustomImages: true,
  autoMatchPaintedMinis: true,
  showPaintProgress: true,
};

const SETTINGS_KEY = "army-builder-settings";

export function readSettings(): BuilderSettings {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") }; }
  catch { return DEFAULT_SETTINGS; }
}

export function writeSettings(settings: BuilderSettings) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* storage unavailable */ }
}

/** Display settings the cards and keyword tags read. Defaults apply outside the army builder. */
export const DisplaySettingsContext = createContext<Pick<BuilderSettings, "compactCards" | "hideImages" | "keywordTooltips">>({
  compactCards: DEFAULT_SETTINGS.compactCards,
  hideImages: DEFAULT_SETTINGS.hideImages,
  keywordTooltips: DEFAULT_SETTINGS.keywordTooltips,
});

export const useDisplaySettings = () => useContext(DisplaySettingsContext);
