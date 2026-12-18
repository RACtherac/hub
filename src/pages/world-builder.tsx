import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import "../components/styles/dm-screen.css";

import ConfirmButton from "../components/DmScreen/ConfirmButton";
import WorldMapDialog from "../components/WorldBuilder/WorldMapDialog";
import CulturesView from "../components/WorldBuilder/CulturesView";
import DynastiesView from "../components/WorldBuilder/DynastiesView";
import EconomyView from "../components/WorldBuilder/EconomyView";
import FactionsView from "../components/WorldBuilder/FactionsView";
import HistoryView from "../components/WorldBuilder/HistoryView";
import HolidaysView from "../components/WorldBuilder/HolidaysView";
import RegionsView from "../components/WorldBuilder/RegionsView";
import ReligionsView from "../components/WorldBuilder/ReligionsView";
import RumoursView from "../components/WorldBuilder/RumoursView";
import { WorldNavContext, type CampaignNpcs, type WorldNav } from "../components/WorldBuilder/worldNav";
import { createCalendar, type Calendar } from "../utils/dmCalendar";
import { relativeTime } from "../utils/devTools";
import {
    campaignsInWorld,
    changeCampaigns,
    findCampaign,
    loadCampaigns,
    setCampaignWorld,
    sortedCampaigns,
    unlinkWorld,
    type Campaign,
    type CampaignList,
    campaignDataKey,
} from "../utils/dmCampaigns";
import { parseData } from "../utils/dmScreen";
import {
    exportWorld,
    parseWorldExport,
    worldFileName,
    addWorld,
    changeWorld,
    changeWorlds,
    createWorld,
    findWorld,
    loadWorlds,
    removeWorld,
    sortedWorlds,
    updateWorld,
    type World,
    type WorldList,
} from "../utils/dmWorld";

// =====================================
// World Builder
// =====================================
//
// Worlds stand on their own: make one without a campaign and connect
// campaigns to it later, or start from a campaign that has none yet.
// ?world= opens a world; ?campaign= opens that campaign's world (or offers to
// make one), which is how the DM screen and Campaigns page link here.
// ?section= picks the section, and ?faction= / ?religion= / ?region= /
// ?event= (history event or era) / ?culture= / ?dynasty= what is open in it. Dates (holidays, when clocks fill) use a connected campaign's
// calendar, or the default calendar while no campaign is connected.

const SECTIONS = [
    { id: "overview", label: "Overview" },
    { id: "factions", label: "Factions" },
    { id: "regions", label: "Regions" },
    { id: "religions", label: "Religions" },
    { id: "holidays", label: "Holidays" },
    { id: "history", label: "History" },
    { id: "cultures", label: "Peoples" },
    { id: "dynasties", label: "Houses" },
    { id: "economy", label: "Economy" },
    { id: "rumours", label: "Rumours" },
] as const;

type SectionId = typeof SECTIONS[number]["id"];

// The campaign's DM screen calendar, or the default one before it has a save.
function readCalendar(campaignId: string | undefined): Calendar {
    if (!campaignId) return createCalendar();
    try {
        return parseData(localStorage.getItem(campaignDataKey(campaignId)))?.calendar ?? createCalendar();
    }
    catch {
        return createCalendar();
    }
}

// Each campaign's NPCs, for linking a faction's leader to one.
function readCampaignNpcs(campaigns: Campaign[]): CampaignNpcs[] {
    return campaigns.map((c) => {
        let npcs: CampaignNpcs["npcs"] = [];
        try {
            npcs = (parseData(localStorage.getItem(campaignDataKey(c.id)))?.npcs ?? []).map((n) => ({ id: n.id, name: n.name }));
        }
        catch {
            // Unreadable save: no NPCs to offer from it.
        }
        return { campaignId: c.id, campaignName: c.name || "Untitled campaign", npcs };
    });
}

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

const campaignLabel = (c: Campaign, worlds: WorldList) =>
    `${c.name || "Untitled campaign"}${c.worldId ? ` (now in ${findWorld(worlds, c.worldId)?.name || "an untitled world"})` : ""}`;

export default function WorldBuilderPage() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [campaigns, setCampaigns] = useState<CampaignList>(readCampaigns);
    const [worlds, setWorlds] = useState<WorldList>(readWorlds);
    const [error, setError] = useState("");

    useEffect(() => {
        const refresh = () => {
            setCampaigns(readCampaigns());
            setWorlds(readWorlds());
        };
        window.addEventListener("storage", refresh);
        return () => window.removeEventListener("storage", refresh);
    }, []);

    const campaign = findCampaign(campaigns, searchParams.get("campaign"));
    const world = findWorld(worlds, searchParams.get("world")) ?? (campaign ? findWorld(worlds, campaign.worldId) : undefined);
    const usedBy = world ? campaignsInWorld(campaigns, world.id) : [];
    // Whose calendar the dates are on: the campaign in the address if it is in this world, else the first one that is.
    const calendarCampaign = campaign && world && campaign.worldId === world.id ? campaign : usedBy[0];

    const section: SectionId = SECTIONS.find((s) => s.id === searchParams.get("section"))?.id ?? "overview";
    // Changes some search parameters and keeps the rest.
    const setParams = (fields: Record<string, string | null>) => {
        const next = new URLSearchParams(searchParams);
        for (const [key, value] of Object.entries(fields)) {
            if (value) next.set(key, value);
            else next.delete(key);
        }
        setSearchParams(next, { replace: true });
    };
    const openWorld = (id: string) => setSearchParams({ world: id });
    const showAllWorlds = () => setSearchParams({});

    // Re-read when the campaign changes or the page regains focus, e.g. after moving time in the DM screen.
    const [calendarStamp, setCalendarStamp] = useState(0);
    useEffect(() => {
        const bump = () => setCalendarStamp((n) => n + 1);
        window.addEventListener("focus", bump);
        return () => window.removeEventListener("focus", bump);
    }, []);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- calendarStamp only forces a re-read
    const calendar = useMemo(() => readCalendar(calendarCampaign?.id), [calendarCampaign?.id, calendarStamp]);
    const usedByKey = usedBy.map((c) => `${c.id}:${c.name}`).join(",");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- usedByKey stands for usedBy; calendarStamp forces a re-read
    const campaignNpcs = useMemo(() => readCampaignNpcs(usedBy), [usedByKey, calendarStamp]);

    const nav: WorldNav = {
        calendar,
        openFaction: (id) => setParams({ section: "factions", faction: id }),
        openRegion: (id) => setParams({ section: "regions", region: id }),
        openReligion: (id) => setParams({ section: "religions", religion: id }),
        openEvent: (id) => setParams({ section: "history", event: id }),
        openCulture: (id) => setParams({ section: "cultures", culture: id }),
        openDynasty: (id) => setParams({ section: "dynasties", dynasty: id }),
        campaignNpcs,
        openNpc: (campaignId, npcId) => navigate(`/dm-screen?${new URLSearchParams({ campaign: campaignId, tab: "npcs", npc: npcId })}`),
    };

    const saveCampaigns = (fn: (current: CampaignList) => CampaignList) => {
        try {
            setCampaigns(changeCampaigns(localStorage, fn));
            setError("");
        }
        catch {
            setError("Couldn't save: the browser's storage is full or blocked.");
        }
    };

    const saveWorlds = (fn: (current: WorldList) => WorldList) => {
        try {
            setWorlds(changeWorlds(localStorage, fn));
            setError("");
        }
        catch {
            setError("Couldn't save: the browser's storage is full or blocked.");
        }
    };

    /** Makes a world, connected to a campaign or not, and opens it. */
    const create = (fields: Partial<World>, campaignId: string) => {
        const created = createWorld(fields);
        saveWorlds((current) => addWorld(current, created));
        if (campaignId) saveCampaigns((current) => setCampaignWorld(current, campaignId, created.id));
        setSearchParams(campaignId ? { world: created.id, campaign: campaignId } : { world: created.id });
    };

    /** Downloads one world as a JSON file. */
    const downloadWorld = (world: World) => {
        const blob = new Blob([exportWorld(world)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = worldFileName(world);
        link.click();
        URL.revokeObjectURL(url);
    };

    /** Adds an exported world as a new world, with no campaign, and opens it. */
    const importWorld = async (file: File | undefined) => {
        if (!file) return;
        const imported = parseWorldExport(await file.text(), worlds.worlds);
        if (!imported) {
            setError("That file isn't a world export.");
            return;
        }
        saveWorlds((current) => addWorld(current, imported));
        openWorld(imported.id);
    };

    const connect = (campaignId: string, worldId: string) => saveCampaigns((current) => setCampaignWorld(current, campaignId, worldId));

    const deleteWorld = (id: string) => {
        saveCampaigns((current) => unlinkWorld(current, id));
        saveWorlds((current) => removeWorld(current, id));
        showAllWorlds();
    };

    const allCampaigns = sortedCampaigns(campaigns.campaigns);
    const allWorlds = sortedWorlds(worlds.worlds);

    return (
        <div className="dms-page">
            <header className="dms-topbar">
                <button className="dms-topbar-back" onClick={() => navigate("/campaigns")}>
                    ← Campaigns
                </button>
                <span className="dms-topbar-title">World Builder</span>
                {calendarCampaign && (
                    <button
                        type="button"
                        className="dms-button dms-button--ghost dms-topbar-action"
                        onClick={() => navigate(`/dm-screen?campaign=${encodeURIComponent(calendarCampaign.id)}`)}
                    >
                        Open DM screen
                    </button>
                )}
            </header>

            <section className="dms-hero">
                <p className="dms-eyebrow">// tabletop · worldbuilding</p>
                <h1 className="dms-title">World <em>Builder</em></h1>
                <p className="dms-subtitle-text">
                    Build a world on its own, or for a campaign. Connect campaigns to it whenever you like; several can share one world, so a
                    sequel or a second party plays in the same setting.
                </p>
                {error && <span className="dms-error-text" role="alert">{error}</span>}
            </section>

            <main className="dms-content">
                <div className="dms-world-layout">
                    {/* ---------------- World picker ---------------- */}
                    {allWorlds.length > 0 && (
                        <label className="dms-field dms-world-campaign">
                            <span>World</span>
                            <select value={world?.id ?? ""} onChange={(e) => (e.target.value ? openWorld(e.target.value) : showAllWorlds())}>
                                <option value="">All worlds</option>
                                {allWorlds.map((w) => (
                                    <option key={w.id} value={w.id}>
                                        {w.name || "Untitled world"}
                                        {campaignsInWorld(campaigns, w.id).length === 0 ? " · no campaign yet" : ""}
                                    </option>
                                ))}
                            </select>
                        </label>
                    )}

                    <section className="dms-panel dms-encounter">
                        {world ? (
                            <WorldNavContext.Provider value={nav}>
                                <WorldSheet
                                    key={world.id}
                                    world={world}
                                    saveError={error}
                                    usedBy={usedBy}
                                    otherCampaigns={allCampaigns.filter((c) => c.worldId !== world.id)}
                                    campaignLabel={(c) => campaignLabel(c, worlds)}
                                    calendarCampaignId={calendarCampaign?.id ?? ""}
                                    onPickCalendar={(id) => setParams({ campaign: id })}
                                    onChange={(fields) => saveWorlds((current) => updateWorld(current, world.id, fields))}
                                    onChangeWorld={(change) => saveWorlds((current) => changeWorld(current, world.id, change))}
                                    section={section}
                                    onSection={(id) => setParams({ section: id === "overview" ? null : id })}
                                    calendar={calendar}
                                    calendarName={calendarCampaign ? `${calendarCampaign.name || "this campaign"}'s calendar` : "the default calendar (connect a campaign to use its own)"}
                                    activeFactionId={searchParams.get("faction")}
                                    onOpenFaction={(id) => setParams({ section: "factions", faction: id })}
                                    activeReligionId={searchParams.get("religion")}
                                    onOpenReligion={(id) => setParams({ section: "religions", religion: id })}
                                    activeRegionId={searchParams.get("region")}
                                    onOpenRegion={(id) => setParams({ section: "regions", region: id })}
                                    onConnect={(campaignId) => connect(campaignId, world.id)}
                                    onUnlink={(campaignId) => {
                                        connect(campaignId, "");
                                        if (campaignId === campaign?.id) setParams({ campaign: null, world: world.id });
                                    }}
                                    onDelete={() => deleteWorld(world.id)}
                                    onExport={() => downloadWorld(world)}
                                    onOpenCampaign={(id) => navigate(`/dm-screen?campaign=${encodeURIComponent(id)}`)}
                                    activeEventId={searchParams.get("event")}
                                    activeCultureId={searchParams.get("culture")}
                                    activeDynastyId={searchParams.get("dynasty")}
                                />
                            </WorldNavContext.Provider>
                        ) : campaign ? (
                            <CampaignWithoutWorld
                                key={campaign.id}
                                campaign={campaign}
                                worlds={allWorlds}
                                onCreate={(fields) => create(fields, campaign.id)}
                                onUse={(worldId) => {
                                    connect(campaign.id, worldId);
                                    setSearchParams({ world: worldId, campaign: campaign.id });
                                }}
                                onShowAll={showAllWorlds}
                            />
                        ) : (
                            <WorldsHome
                                worlds={allWorlds}
                                campaigns={allCampaigns}
                                campaignsIn={(id) => campaignsInWorld(campaigns, id)}
                                campaignLabel={(c) => campaignLabel(c, worlds)}
                                onOpen={openWorld}
                                onCreate={create}
                                onImport={(file) => void importWorld(file)}
                            />
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}

// =====================================
// All worlds, and making a new one
// =====================================

interface WorldsHomeProps {
    worlds: World[];
    campaigns: Campaign[];
    campaignsIn: (worldId: string) => Campaign[];
    campaignLabel: (campaign: Campaign) => string;
    onOpen: (worldId: string) => void;
    onCreate: (fields: Partial<World>, campaignId: string) => void;
    onImport: (file: File | undefined) => void;
}

function WorldsHome({ worlds, campaigns, campaignsIn, campaignLabel, onOpen, onCreate, onImport }: WorldsHomeProps) {
    const fileInput = useRef<HTMLInputElement>(null);
    return (
        <div className="dms-worlds-home">
            <div className="dms-worlds-home-side">
                <NewWorldForm campaigns={campaigns} campaignLabel={campaignLabel} onCreate={onCreate} />
                <div className="dms-panel dms-world-import">
                    <h2 className="dms-panel-title">Import a world</h2>
                    <p className="dms-hint">Load a world someone exported. It's added as a new world, with no campaign connected.</p>
                    <button type="button" className="dms-button dms-button--ghost" onClick={() => fileInput.current?.click()}>
                        Import world from JSON
                    </button>
                    <input
                        ref={fileInput}
                        type="file"
                        accept="application/json,.json"
                        hidden
                        onChange={(e) => {
                            onImport(e.target.files?.[0]);
                            e.target.value = "";
                        }}
                    />
                </div>
            </div>
            {worlds.length === 0 ? (
                <p className="dms-empty">No worlds yet. Make one here, with or without a campaign.</p>
            ) : (
                <ul className="dms-campaign-grid" aria-label="Worlds">
                    {worlds.map((w) => {
                        const inWorld = campaignsIn(w.id);
                        return (
                            <li key={w.id} className="dms-panel dms-campaign-card">
                                <h2 className="dms-campaign-name">{w.name || "Untitled world"}</h2>
                                {w.pitch && <p className="dms-campaign-description">{w.pitch}</p>}
                                <p className="dms-campaign-meta">
                                    <span>{inWorld.length ? inWorld.map((c) => c.name || "Untitled campaign").join(", ") : "No campaign yet"}</span>
                                    <small>
                                        {[
                                            w.factions.length && `${w.factions.length} factions`,
                                            w.regions.length && `${w.regions.length} regions`,
                                            w.religions.length && `${w.religions.length} religions`,
                                            w.holidays.length && `${w.holidays.length} holidays`,
                                            w.history.length && `${w.history.length} events`,
                                            w.cultures.length && `${w.cultures.length} peoples`,
                                            w.dynasties.length && `${w.dynasties.length} houses`,
                                        ].filter(Boolean).join(" · ")}
                                    </small>
                                </p>
                                <div className="dms-inspector-buttons">
                                    <button type="button" className="dms-button" onClick={() => onOpen(w.id)}>Open world →</button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

interface NewWorldFormProps {
    campaigns: Campaign[];
    campaignLabel: (campaign: Campaign) => string;
    onCreate: (fields: Partial<World>, campaignId: string) => void;
}

function NewWorldForm({ campaigns, campaignLabel, onCreate }: NewWorldFormProps) {
    const [name, setName] = useState("");
    const [pitch, setPitch] = useState("");
    const [campaignId, setCampaignId] = useState("");

    return (
        <form
            className="dms-panel dms-campaign-new"
            onSubmit={(e) => {
                e.preventDefault();
                onCreate({ name: name.trim() || "New world", pitch: pitch.trim() }, campaignId);
            }}
        >
            <h2 className="dms-panel-title">New world</h2>
            <label className="dms-field">
                <span>World name</span>
                <input value={name} placeholder="The Shattered Coast" onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="dms-field">
                <span>Pitch</span>
                <input value={pitch} placeholder="One line: what is this world about?" onChange={(e) => setPitch(e.target.value)} />
            </label>
            <label className="dms-field">
                <span>Campaign (optional)</span>
                <select value={campaignId} onChange={(e) => setCampaignId(e.target.value)}>
                    <option value="">No campaign, connect one later</option>
                    {campaigns.map((c) => <option key={c.id} value={c.id}>{campaignLabel(c)}</option>)}
                </select>
            </label>
            <button type="submit" className="dms-button">Create world</button>
        </form>
    );
}

interface CampaignWithoutWorldProps {
    campaign: Campaign;
    worlds: World[];
    onCreate: (fields: Partial<World>) => void;
    onUse: (worldId: string) => void;
    onShowAll: () => void;
}

function CampaignWithoutWorld({ campaign, worlds, onCreate, onUse, onShowAll }: CampaignWithoutWorldProps) {
    const [name, setName] = useState("");
    const [pitch, setPitch] = useState("");
    const [existing, setExisting] = useState(worlds[0]?.id ?? "");

    return (
        <div className="dms-world-create">
            <h2 className="dms-panel-title">{campaign.name || "Untitled campaign"} has no world yet</h2>
            <form
                className="dms-world-create-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    onCreate({ name: name.trim() || "New world", pitch: pitch.trim() });
                }}
            >
                <label className="dms-field">
                    <span>World name</span>
                    <input value={name} placeholder="The Shattered Coast" autoFocus onChange={(e) => setName(e.target.value)} />
                </label>
                <label className="dms-field">
                    <span>Pitch</span>
                    <input value={pitch} placeholder="One line: what is this world about?" onChange={(e) => setPitch(e.target.value)} />
                </label>
                <button type="submit" className="dms-button">Create world for this campaign</button>
            </form>

            {worlds.length > 0 && (
                <form
                    className="dms-world-create-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        if (existing) onUse(existing);
                    }}
                >
                    <p className="dms-inspector-help">Or set this campaign in a world you already made:</p>
                    <label className="dms-field">
                        <span>Existing world</span>
                        <select value={existing} onChange={(e) => setExisting(e.target.value)}>
                            {worlds.map((w) => (
                                <option key={w.id} value={w.id}>{w.name || "Untitled world"}</option>
                            ))}
                        </select>
                    </label>
                    <button type="submit" className="dms-button dms-button--ghost">Use this world</button>
                </form>
            )}
            <button type="button" className="dms-link-button" onClick={onShowAll}>See all worlds</button>
        </div>
    );
}

// =====================================
// One world
// =====================================

interface WorldSheetProps {
    world: World;
    // The last save error, shown inside the map window too.
    saveError: string;
    usedBy: Campaign[];
    // Campaigns not in this world, for "Connect a campaign".
    otherCampaigns: Campaign[];
    campaignLabel: (campaign: Campaign) => string;
    calendarCampaignId: string;
    onPickCalendar: (campaignId: string) => void;
    onChange: (fields: Partial<Omit<World, "id" | "createdAt" | "updatedAt">>) => void;
    onChangeWorld: (change: (world: World) => World) => void;
    section: SectionId;
    onSection: (section: SectionId) => void;
    calendar: Calendar;
    calendarName: string;
    activeFactionId: string | null;
    onOpenFaction: (factionId: string | null) => void;
    activeReligionId: string | null;
    onOpenReligion: (religionId: string | null) => void;
    activeRegionId: string | null;
    onOpenRegion: (regionId: string | null) => void;
    onConnect: (campaignId: string) => void;
    onUnlink: (campaignId: string) => void;
    onDelete: () => void;
    onExport: () => void;
    onOpenCampaign: (id: string) => void;
    activeEventId: string | null;
    activeCultureId: string | null;
    activeDynastyId: string | null;
}

function WorldSheet(props: WorldSheetProps) {
    const { world, usedBy, onChange, onDelete, section, onSection } = props;
    return (
        <>
            <div className="dms-encounter-header">
                <label className="dms-field dms-encounter-name">
                    <span>World</span>
                    <input value={world.name} onChange={(e) => onChange({ name: e.target.value })} />
                </label>
                {usedBy.length > 1 && (
                    <label className="dms-field dms-world-dates">
                        <span>Dates from</span>
                        <select value={props.calendarCampaignId} onChange={(e) => props.onPickCalendar(e.target.value)}>
                            {usedBy.map((c) => <option key={c.id} value={c.id}>{c.name || "Untitled campaign"}'s calendar</option>)}
                        </select>
                    </label>
                )}
                <button type="button" className="dms-button dms-button--ghost" onClick={props.onExport}>
                    Export world
                </button>
                <ConfirmButton
                    label="Delete world"
                    confirmLabel={usedBy.length > 1 ? `Click again: ${usedBy.length} campaigns use it` : "Click again to delete"}
                    onConfirm={onDelete}
                />
            </div>

            <div className="dms-item-filters dms-world-sections" role="tablist" aria-label="World sections">
                {SECTIONS.map((s) => (
                    <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={section === s.id}
                        className={section === s.id ? "dms-chip active" : "dms-chip"}
                        onClick={() => onSection(s.id)}
                    >
                        {s.label}
                        {s.id === "factions" && world.factions.length > 0 && ` (${world.factions.length})`}
                        {s.id === "regions" && world.regions.length > 0 && ` (${world.regions.length})`}
                        {s.id === "religions" && world.religions.length > 0 && ` (${world.religions.length})`}
                        {s.id === "holidays" && world.holidays.length > 0 && ` (${world.holidays.length})`}
                        {s.id === "history" && world.history.length > 0 && ` (${world.history.length})`}
                        {s.id === "cultures" && world.cultures.length > 0 && ` (${world.cultures.length})`}
                        {s.id === "dynasties" && world.dynasties.length > 0 && ` (${world.dynasties.length})`}
                    </button>
                ))}
            </div>

            {section === "factions" ? (
                <FactionsView
                    world={world}
                    calendar={props.calendar}
                    calendarName={props.calendarName}
                    onChangeWorld={props.onChangeWorld}
                    activeFactionId={props.activeFactionId}
                    onOpenFaction={props.onOpenFaction}
                    onOpenReligion={props.onOpenReligion}
                    onOpenRegion={props.onOpenRegion}
                />
            ) : section === "regions" ? (
                <RegionsView
                    world={world}
                    onChangeWorld={props.onChangeWorld}
                    activeRegionId={props.activeRegionId}
                    onOpenRegion={props.onOpenRegion}
                    onOpenFaction={props.onOpenFaction}
                    onOpenReligion={props.onOpenReligion}
                />
            ) : section === "religions" ? (
                <ReligionsView
                    world={world}
                    calendar={props.calendar}
                    onChangeWorld={props.onChangeWorld}
                    activeReligionId={props.activeReligionId}
                    onOpenReligion={props.onOpenReligion}
                    onOpenFaction={props.onOpenFaction}
                    onOpenRegion={props.onOpenRegion}
                />
            ) : section === "history" ? (
                <HistoryView world={world} onChangeWorld={props.onChangeWorld} activeId={props.activeEventId} />
            ) : section === "cultures" ? (
                <CulturesView world={world} onChangeWorld={props.onChangeWorld} activeCultureId={props.activeCultureId} />
            ) : section === "dynasties" ? (
                <DynastiesView world={world} onChangeWorld={props.onChangeWorld} activeDynastyId={props.activeDynastyId} />
            ) : section === "economy" ? (
                <EconomyView world={world} onChangeWorld={props.onChangeWorld} />
            ) : section === "rumours" ? (
                <RumoursView key={world.id} world={world} />
            ) : section === "holidays" ? (
                <HolidaysView
                    world={world}
                    calendar={props.calendar}
                    calendarName={props.calendarName}
                    onChangeWorld={props.onChangeWorld}
                    onOpenReligion={props.onOpenReligion}
                />
            ) : (
                <WorldOverview {...props} />
            )}
        </>
    );
}

function WorldOverview({ world, usedBy, otherCampaigns, campaignLabel, onChange, onChangeWorld, onConnect, onUnlink, onOpenCampaign, saveError }: WorldSheetProps) {
    const [picked, setPicked] = useState("");
    const [mapOpen, setMapOpen] = useState(false);
    const drawnIds = new Set(world.map?.regions.filter((r) => r.points.length).map((r) => r.regionId));
    const drawnRegions = world.regions.filter((r) => drawnIds.has(r.id)).length;
    // A faction is on the map through a drawn region it holds, or (with no land) its own marker.
    const placedFactions = world.factions.filter((f) =>
        world.regions.some((r) => r.factionId === f.id)
            ? world.regions.some((r) => r.factionId === f.id && drawnIds.has(r.id))
            : world.map?.factions.some((m) => m.factionId === f.id),
    ).length;
    const toConnect = otherCampaigns.some((c) => c.id === picked) ? picked : otherCampaigns[0]?.id ?? "";

    return (
        <div className="dms-npc-sheet">
            <div className="dms-recap-main">
                <label className="dms-field">
                    <span>Pitch</span>
                    <input value={world.pitch} placeholder="One line: what is this world about?" onChange={(e) => onChange({ pitch: e.target.value })} />
                </label>
                <div className="dms-world-row">
                    <label className="dms-field">
                        <span>Tone</span>
                        <input value={world.tone} placeholder="Grim, hopeful, swashbuckling…" onChange={(e) => onChange({ tone: e.target.value })} />
                    </label>
                    <label className="dms-field">
                        <span>Themes</span>
                        <input value={world.themes} placeholder="Faith vs. reason, the cost of empire…" onChange={(e) => onChange({ themes: e.target.value })} />
                    </label>
                </div>
                <label className="dms-field">
                    <span>Summary</span>
                    <textarea
                        rows={6}
                        value={world.summary}
                        placeholder="The big picture: who rules, what went wrong, what everyone is afraid of."
                        onChange={(e) => onChange({ summary: e.target.value })}
                    />
                </label>
                <label className="dms-field dms-notes">
                    <span>Notes</span>
                    <textarea rows={10} value={world.notes} placeholder="Anything else about the world." onChange={(e) => onChange({ notes: e.target.value })} />
                    {world.updatedAt > 0 && <small className="dms-inspector-help">Edited {relativeTime(new Date(world.updatedAt), new Date())}</small>}
                </label>
            </div>

            <div className="dms-npc-side">
                <div className="dms-inspector-section">
                    <span className="dms-subtitle">Map</span>
                    {world.map ? (
                        <button type="button" className="dms-map-thumb" onClick={() => setMapOpen(true)} aria-label="Open the map">
                            <img src={world.map.image} alt="" />
                        </button>
                    ) : (
                        <p className="dms-inspector-help">Import a picture of the world, then place the factions and draw the regions' borders on it.</p>
                    )}
                    <button type="button" className="dms-button dms-button--ghost" onClick={() => setMapOpen(true)}>
                        {world.map ? "Open map" : "Map"}
                    </button>
                    {world.map && (
                        <p className="dms-inspector-help">
                            {placedFactions} of {world.factions.length} factions on the map · {drawnRegions} of {world.regions.length} regions drawn
                        </p>
                    )}
                </div>
                {mapOpen && <WorldMapDialog world={world} onChangeWorld={onChangeWorld} saveError={saveError} onClose={() => setMapOpen(false)} />}

                <div className="dms-inspector-section">
                    <span className="dms-subtitle">Campaigns in this world</span>
                    {usedBy.length === 0 ? (
                        <p className="dms-inspector-help">
                            None yet. The world works on its own; connect a campaign to put its holidays and faction plans on that campaign's calendar.
                        </p>
                    ) : (
                        <ul className="dms-world-campaigns">
                            {usedBy.map((c) => (
                                <li key={c.id}>
                                    <button type="button" className="dms-link-button" onClick={() => onOpenCampaign(c.id)}>
                                        {c.name || "Untitled campaign"} →
                                    </button>
                                    <ConfirmButton label="Unlink" confirmLabel="Click again" onConfirm={() => onUnlink(c.id)} />
                                </li>
                            ))}
                        </ul>
                    )}
                    {otherCampaigns.length > 0 && (
                        <div className="dms-relation-add">
                            <select aria-label="Campaign to connect" value={toConnect} onChange={(e) => setPicked(e.target.value)}>
                                {otherCampaigns.map((c) => <option key={c.id} value={c.id}>{campaignLabel(c)}</option>)}
                            </select>
                            <button type="button" className="dms-button dms-button--ghost" onClick={() => toConnect && onConnect(toConnect)}>
                                + Connect
                            </button>
                        </div>
                    )}
                    <p className="dms-inspector-help">
                        A campaign is set in one world at a time; connecting one that is in another world moves it here. Unlinking keeps the world.
                    </p>
                </div>
            </div>
        </div>
    );
}
