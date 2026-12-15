import { createContext, useContext } from "react";

import type { Calendar } from "../../utils/dmCalendar";

// =====================================
// World Builder: links between sections
// =====================================
//
// Every section can open a faction, region, religion, history entry, people
// or house, and link a faction's leader to a campaign NPC. The page provides
// these once instead of passing each one down through every view.

export interface CampaignNpcs {
    campaignId: string;
    campaignName: string;
    npcs: { id: string; name: string }[];
}

export interface WorldNav {
    // The calendar dates and "years ago" are measured on.
    calendar: Calendar;
    openFaction: (id: string) => void;
    openRegion: (id: string) => void;
    openReligion: (id: string) => void;
    openEvent: (id: string) => void;
    openCulture: (id: string) => void;
    openDynasty: (id: string) => void;
    // NPCs of the campaigns connected to this world, for linking faction leaders.
    campaignNpcs: CampaignNpcs[];
    openNpc: (campaignId: string, npcId: string) => void;
}

export const WorldNavContext = createContext<WorldNav | null>(null);

export function useWorldNav(): WorldNav {
    const nav = useContext(WorldNavContext);
    if (!nav) throw new Error("useWorldNav() needs a WorldNavContext provider");
    return nav;
}
