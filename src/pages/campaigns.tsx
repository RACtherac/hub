import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import "../components/styles/dm-screen.css";

import ConfirmButton from "../components/DmScreen/ConfirmButton";
import { relativeTime } from "../utils/devTools";
import {
    addCampaign,
    campaignDataKey,
    changeCampaigns,
    createCampaign,
    deleteCampaign,
    loadCampaigns,
    sortedCampaigns,
    updateCampaign,
    type Campaign,
    type CampaignList,
} from "../utils/dmCampaigns";
import { parseData } from "../utils/dmScreen";
import { findWorld, loadWorlds, type WorldList } from "../utils/dmWorld";

// =====================================
// Campaigns
// =====================================
//
// The way into the DM screen: pick a campaign (each has its own data) or start
// a new one. Every change re-reads storage first (changeCampaigns), so an open
// DM screen in another tab never has its changes overwritten.

const EMPTY_CAMPAIGNS: CampaignList = { version: 1, campaigns: [] };
const EMPTY_WORLDS: WorldList = { version: 1, worlds: [] };

function readCampaigns(): CampaignList {
    try {
        return loadCampaigns(localStorage);
    }
    catch {
        return EMPTY_CAMPAIGNS;
    }
}

function readWorlds(): WorldList {
    try {
        return loadWorlds(localStorage);
    }
    catch {
        return EMPTY_WORLDS;
    }
}

export default function CampaignsPage() {
    const navigate = useNavigate();
    const [list, setList] = useState<CampaignList>(readCampaigns);
    const [worlds, setWorlds] = useState<WorldList>(readWorlds);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const fileInput = useRef<HTMLInputElement>(null);

    // Pick up campaigns played or worlds made in another tab.
    useEffect(() => {
        const refresh = () => {
            setList(readCampaigns());
            setWorlds(readWorlds());
        };
        window.addEventListener("storage", refresh);
        window.addEventListener("focus", refresh);
        return () => {
            window.removeEventListener("storage", refresh);
            window.removeEventListener("focus", refresh);
        };
    }, []);

    const change = (fn: (current: CampaignList) => CampaignList) => {
        try {
            setList(changeCampaigns(localStorage, fn));
            setError("");
        }
        catch {
            setError("Couldn't save: the browser's storage is full or blocked.");
        }
    };

    const openCampaign = (id: string) => navigate(`/dm-screen?campaign=${encodeURIComponent(id)}`);
    const openWorld = (id: string) => navigate(`/world-builder?campaign=${encodeURIComponent(id)}`);

    const create = () => {
        const campaign = createCampaign({ name: name.trim() || `Campaign ${list.campaigns.length + 1}`, description: description.trim() });
        change((current) => addCampaign(current, campaign));
        setName("");
        setDescription("");
    };

    // A DM screen export becomes a new campaign, named after the file.
    const importCampaign = async (file: File | undefined) => {
        if (!file) return;
        const data = parseData(await file.text());
        if (!data) {
            setError("That file isn't a DM Screen export.");
            return;
        }
        const campaign = createCampaign({ name: file.name.replace(/\.json$/i, "").replace(/[-_]+/g, " ").trim() || "Imported campaign" });
        try {
            localStorage.setItem(campaignDataKey(campaign.id), JSON.stringify(data));
        }
        catch {
            setError("Couldn't import: the browser's storage is full or blocked.");
            return;
        }
        change((current) => addCampaign(current, campaign));
    };

    const campaigns = sortedCampaigns(list.campaigns);

    return (
        <div className="dms-page">
            <header className="dms-topbar">
                <button className="dms-topbar-back" onClick={() => navigate("/")}>
                    ← OH<span>/</span>Hub
                </button>
                <span className="dms-topbar-title">Campaigns</span>
                <button type="button" className="dms-button dms-button--ghost dms-topbar-action" onClick={() => navigate("/world-builder")}>
                    🌍 World Builder
                </button>
            </header>

            <section className="dms-hero">
                <p className="dms-eyebrow">// tabletop · any system</p>
                <h1 className="dms-title">Your <em>Campaigns</em></h1>
                <p className="dms-subtitle-text">
                    Each campaign has its own DM screen: party, NPCs, encounters, maps, story boards and calendar. Pick one to run it, or set it in a
                    world from the World Builder.
                </p>
                <div className="dms-backup">
                    <button type="button" className="dms-button dms-button--ghost" onClick={() => fileInput.current?.click()}>
                        Import campaign from JSON
                    </button>
                    <input
                        ref={fileInput}
                        type="file"
                        accept="application/json,.json"
                        hidden
                        onChange={(e) => {
                            void importCampaign(e.target.files?.[0]);
                            e.target.value = "";
                        }}
                    />
                    {error && <span className="dms-error-text" role="alert">{error}</span>}
                </div>
            </section>

            <main className="dms-content dms-campaigns">
                <form
                    className="dms-panel dms-campaign-new"
                    onSubmit={(e) => {
                        e.preventDefault();
                        create();
                    }}
                >
                    <h2 className="dms-panel-title">New campaign</h2>
                    <label className="dms-field">
                        <span>Name</span>
                        <input value={name} placeholder={`Campaign ${list.campaigns.length + 1}`} onChange={(e) => setName(e.target.value)} />
                    </label>
                    <label className="dms-field">
                        <span>Description</span>
                        <textarea rows={3} value={description} placeholder="The party, the hook, the system…" onChange={(e) => setDescription(e.target.value)} />
                    </label>
                    <button type="submit" className="dms-button">+ Create campaign</button>
                </form>

                {campaigns.length === 0 ? (
                    <p className="dms-empty dms-campaign-empty">No campaigns yet. Create your first one to open the DM screen.</p>
                ) : (
                    <ul className="dms-campaign-grid">
                        {campaigns.map((campaign) => (
                            <CampaignCard
                                key={campaign.id}
                                campaign={campaign}
                                worldName={campaign.worldId ? findWorld(worlds, campaign.worldId)?.name || "Untitled world" : ""}
                                onOpen={() => openCampaign(campaign.id)}
                                onOpenWorld={() => openWorld(campaign.id)}
                                onChange={(fields) => change((current) => updateCampaign(current, campaign.id, fields))}
                                onDelete={() => {
                                    try {
                                        setList(deleteCampaign(localStorage, campaign.id));
                                    }
                                    catch {
                                        setError("Couldn't delete: the browser's storage is blocked.");
                                    }
                                }}
                            />
                        ))}
                    </ul>
                )}
            </main>
        </div>
    );
}

interface CampaignCardProps {
    campaign: Campaign;
    worldName: string;
    onOpen: () => void;
    onOpenWorld: () => void;
    onChange: (fields: Partial<Pick<Campaign, "name" | "description">>) => void;
    onDelete: () => void;
}

function CampaignCard({ campaign, worldName, onOpen, onOpenWorld, onChange, onDelete }: CampaignCardProps) {
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(campaign.name);
    const [description, setDescription] = useState(campaign.description);

    const startEditing = () => {
        setName(campaign.name);
        setDescription(campaign.description);
        setEditing(true);
    };

    return (
        <li className="dms-panel dms-campaign-card">
            {editing ? (
                <form
                    className="dms-campaign-edit"
                    onSubmit={(e) => {
                        e.preventDefault();
                        onChange({ name: name.trim() || campaign.name, description: description.trim() });
                        setEditing(false);
                    }}
                >
                    <label className="dms-field">
                        <span>Name</span>
                        <input value={name} autoFocus onChange={(e) => setName(e.target.value)} />
                    </label>
                    <label className="dms-field">
                        <span>Description</span>
                        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                    </label>
                    <div className="dms-inspector-buttons">
                        <button type="submit" className="dms-button">Save</button>
                        <button type="button" className="dms-button dms-button--ghost" onClick={() => setEditing(false)}>Cancel</button>
                    </div>
                </form>
            ) : (
                <>
                    <h2 className="dms-campaign-name">{campaign.name || "Untitled campaign"}</h2>
                    {campaign.description && <p className="dms-campaign-description">{campaign.description}</p>}
                    <p className="dms-campaign-meta">
                        <span>{worldName ? `🌍 ${worldName}` : "No world yet"}</span>
                        {campaign.updatedAt > 0 && <small>Played {relativeTime(new Date(campaign.updatedAt), new Date())}</small>}
                    </p>
                    <div className="dms-inspector-buttons">
                        <button type="button" className="dms-button" onClick={onOpen}>Open DM screen →</button>
                        <button type="button" className="dms-button dms-button--ghost" onClick={onOpenWorld}>
                            {worldName ? "🌍 World" : "🌍 Start making a world for this campaign"}
                        </button>
                    </div>
                    <div className="dms-campaign-actions">
                        <button type="button" className="dms-link-button" onClick={startEditing}>Rename</button>
                        <ConfirmButton label="Delete" confirmLabel="Click again to delete this campaign and its data" onConfirm={onDelete} />
                    </div>
                </>
            )}
        </li>
    );
}
