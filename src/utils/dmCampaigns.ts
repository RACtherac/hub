import { STORAGE_KEY } from "./dmScreen";
import { makeId } from "./makeId";

// =====================================
// Campaigns
// =====================================
//
// Each campaign has its own DM screen data, saved under its own localStorage
// key, and can be linked to a world from the World Builder. The list of
// campaigns is kept separately so the Campaigns page doesn't have to load
// every campaign's data.

export const CAMPAIGNS_KEY = "dm-campaigns-v1";
export const CAMPAIGN_DATA_PREFIX = `${STORAGE_KEY}:`;

/** Where one campaign's DmScreenData is saved. */
export const campaignDataKey = (campaignId: string) => `${CAMPAIGN_DATA_PREFIX}${campaignId}`;

export interface Campaign {
    id: string;
    name: string;
    description: string;
    // The world it is set in, from the World Builder, or "" for none.
    worldId: string;
    createdAt: number;
    updatedAt: number;
}

export interface CampaignList {
    version: 1;
    campaigns: Campaign[];
}

/** The bits of Storage this needs, so tests can pass a plain object. */
export interface CampaignStore {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
}

export function createCampaign(fields: Partial<Campaign> = {}, now = Date.now()): Campaign {
    return { id: makeId(), name: "New campaign", description: "", worldId: "", createdAt: now, updatedAt: now, ...fields };
}

const text = (value: unknown) => (typeof value === "string" ? value : "");
const time = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? value : 0);

export function normalizeCampaigns(value: unknown): CampaignList {
    const raw = value && typeof value === "object" ? (value as { campaigns?: unknown }).campaigns : undefined;
    const campaigns: Campaign[] = [];
    const seen = new Set<string>();
    for (const item of Array.isArray(raw) ? raw : []) {
        if (!item || typeof item !== "object") continue;
        const c = item as Record<string, unknown>;
        const id = text(c.id);
        if (!id || seen.has(id)) continue;
        seen.add(id);
        campaigns.push({
            id,
            name: text(c.name),
            description: text(c.description),
            worldId: text(c.worldId),
            createdAt: time(c.createdAt),
            updatedAt: time(c.updatedAt),
        });
    }
    return { version: 1, campaigns };
}

/**
 * Reads the campaign list. The first time, a DM screen saved before campaigns
 * existed becomes a campaign called "My campaign", so nothing is lost.
 */
export function loadCampaigns(store: CampaignStore, now = Date.now()): CampaignList {
    const raw = store.getItem(CAMPAIGNS_KEY);
    if (raw !== null) {
        try {
            return normalizeCampaigns(JSON.parse(raw));
        }
        catch {
            return { version: 1, campaigns: [] };
        }
    }
    const legacy = store.getItem(STORAGE_KEY);
    if (!legacy) return { version: 1, campaigns: [] };
    const campaign = createCampaign({ name: "My campaign" }, now);
    const list: CampaignList = { version: 1, campaigns: [campaign] };
    // Copy first and remove the old key last, so a failed write loses nothing.
    store.setItem(campaignDataKey(campaign.id), legacy);
    store.setItem(CAMPAIGNS_KEY, JSON.stringify(list));
    store.removeItem(STORAGE_KEY);
    return list;
}

export function saveCampaigns(store: CampaignStore, list: CampaignList): void {
    store.setItem(CAMPAIGNS_KEY, JSON.stringify(list));
}

/**
 * Reads the latest list, changes it and saves it. Reading first means a page
 * that has been open a while doesn't overwrite changes made in another tab.
 */
export function changeCampaigns(store: CampaignStore, change: (list: CampaignList) => CampaignList): CampaignList {
    const next = change(loadCampaigns(store));
    saveCampaigns(store, next);
    return next;
}

export function addCampaign(list: CampaignList, campaign: Campaign): CampaignList {
    return { ...list, campaigns: [...list.campaigns, campaign] };
}

export function updateCampaign(list: CampaignList, id: string, fields: Partial<Omit<Campaign, "id" | "createdAt">>, now = Date.now()): CampaignList {
    return {
        ...list,
        campaigns: list.campaigns.map((c) => (c.id === id ? { ...c, ...fields, updatedAt: fields.updatedAt ?? now } : c)),
    };
}

export function removeCampaign(list: CampaignList, id: string): CampaignList {
    return { ...list, campaigns: list.campaigns.filter((c) => c.id !== id) };
}

/** Deletes a campaign and its DM screen data. */
export function deleteCampaign(store: CampaignStore, id: string): CampaignList {
    const next = changeCampaigns(store, (list) => removeCampaign(list, id));
    store.removeItem(campaignDataKey(id));
    return next;
}

/** Most recently played first. */
export function sortedCampaigns(campaigns: readonly Campaign[]): Campaign[] {
    return [...campaigns].sort((a, b) => b.updatedAt - a.updatedAt || a.name.localeCompare(b.name));
}

export function findCampaign(list: CampaignList, id: string | null | undefined): Campaign | undefined {
    return id ? list.campaigns.find((c) => c.id === id) : undefined;
}

/** Links a campaign to a world, or unlinks it with "". */
export function setCampaignWorld(list: CampaignList, campaignId: string, worldId: string, now = Date.now()): CampaignList {
    return updateCampaign(list, campaignId, { worldId }, now);
}

/** Unlinks every campaign from a world that is being deleted. */
export function unlinkWorld(list: CampaignList, worldId: string): CampaignList {
    return { ...list, campaigns: list.campaigns.map((c) => (c.worldId === worldId ? { ...c, worldId: "" } : c)) };
}

export function campaignsInWorld(list: CampaignList, worldId: string): Campaign[] {
    return worldId ? list.campaigns.filter((c) => c.worldId === worldId) : [];
}
