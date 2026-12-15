import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";

import "../components/styles/dm-screen.css";

import CalendarView from "../components/DmScreen/CalendarView";
import EncounterTracker from "../components/DmScreen/EncounterTracker";
import ItemManager from "../components/DmScreen/ItemManager";
import LocationManager from "../components/DmScreen/LocationManager";
import LoreWiki from "../components/DmScreen/LoreWiki";
import MapMaker from "../components/DmScreen/MapMaker";
import NoteManager from "../components/DmScreen/NoteManager";
import MonsterManager from "../components/DmScreen/MonsterManager";
import NpcManager from "../components/DmScreen/NpcManager";
import SettingsView from "../components/DmScreen/SettingsView";
import PlayerManager from "../components/DmScreen/PlayerManager";
import PlayerMapView from "../components/DmScreen/PlayerMapView";
import QuestManager from "../components/DmScreen/QuestManager";
import RecapManager from "../components/DmScreen/RecapManager";
import StoryBoard from "../components/DmScreen/StoryBoard";
import { formatDate, passedEvents, type CalendarDate } from "../utils/dmCalendar";
import type { LoreKind, LoreRef } from "../utils/dmLore";
import { campaignDataKey, changeCampaigns, findCampaign, loadCampaigns, updateCampaign, type Campaign } from "../utils/dmCampaigns";
import { createDefaultData, parseData, type DmScreenData } from "../utils/dmScreen";
import { WORLDS_KEY, changeWorld, changeWorlds, findWorld, loadWorlds, type World } from "../utils/dmWorld";
import { hasNews, mergeNews, worldAfterDays, type WorldNews } from "../utils/dmWorldCalendar";

const TABS = [
    { id: "tracker", label: "Encounter Tracker" },
    { id: "players", label: "Players" },
    { id: "npcs", label: "NPCs" },
    { id: "quests", label: "Quests" },
    { id: "monsters", label: "Monsters" },
    { id: "locations", label: "Locations" },
    { id: "items", label: "Items" },
    { id: "notes", label: "Notes" },
    { id: "recaps", label: "Session Recaps" },
    { id: "lore", label: "Lore" },
    { id: "calendar", label: "Calendar" },
    { id: "board", label: "Story Board" },
    { id: "map", label: "Map" },
    { id: "settings", label: "Settings" },
] as const;

type TabId = typeof TABS[number]["id"];

// The World Builder's search parameter for what is open in each section.
const WORLD_PARAMS: Record<string, string> = {
    factions: "faction",
    religions: "religion",
    regions: "region",
    history: "event",
    cultures: "culture",
    dynasties: "dynasty",
};

function loadStored(storageKey: string): DmScreenData {
    try {
        return parseData(localStorage.getItem(storageKey)) ?? createDefaultData();
    }
    catch {
        return createDefaultData();
    }
}

// The world this campaign is set in, read fresh so changes made in the World Builder show.
function readWorld(campaignId: string): World | undefined {
    try {
        return findWorld(loadWorlds(localStorage), findCampaign(loadCampaigns(localStorage), campaignId)?.worldId);
    }
    catch {
        return undefined;
    }
}

function findStoredCampaign(campaignId: string | null): Campaign | undefined {
    try {
        return findCampaign(loadCampaigns(localStorage), campaignId);
    }
    catch {
        return undefined;
    }
}

// ?campaign=<id> picks the campaign; without one (or with an unknown one) the
// Campaigns page opens instead. ?view=player is the players' window for the Map tab.
export default function DmScreenPage() {
    const [searchParams] = useSearchParams();
    const campaignId = searchParams.get("campaign");
    const campaign = useMemo(() => findStoredCampaign(campaignId), [campaignId]);
    if (!campaign) return <Navigate to="/campaigns" replace />;
    const storageKey = campaignDataKey(campaign.id);
    return searchParams.get("view") === "player"
        ? <PlayerMapView storageKey={storageKey} />
        : <DmScreen key={campaign.id} campaign={campaign} storageKey={storageKey} />;
}

function DmScreen({ campaign, storageKey }: { campaign: Campaign; storageKey: string }) {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    // ?npc= (from a faction leader in the World Builder) opens that NPC.
    const [data, setData] = useState<DmScreenData>(() => {
        const loaded = loadStored(storageKey);
        const npcId = searchParams.get("npc");
        return npcId && loaded.npcs.some((n) => n.id === npcId) ? { ...loaded, activeNpcId: npcId } : loaded;
    });
    const [importError, setImportError] = useState("");
    // A card to select (and scroll to) the next time the story board opens.
    const [focusNodeId, setFocusNodeId] = useState<string | null>(null);
    // A day to show the next time the calendar opens.
    const [focusDate, setFocusDate] = useState<CalendarDate | null>(null);
    const fileInput = useRef<HTMLInputElement>(null);
    // The campaign's world, and what changed in it the last times time passed here.
    const [world, setWorld] = useState<World | undefined>(() => readWorld(campaign.id));
    const [worldNews, setWorldNews] = useState<WorldNews | null>(null);
    // calendar.daysPassed when the world was last moved on, to see how far time moved.
    const daysSeen = useRef(data.calendar.daysPassed);

    // Pick up world changes made in the World Builder in another tab.
    useEffect(() => {
        const refresh = (event?: StorageEvent) => {
            if (!event || event.key === WORLDS_KEY || event.key === null) setWorld(readWorld(campaign.id));
        };
        const onFocus = () => refresh();
        window.addEventListener("storage", refresh);
        window.addEventListener("focus", onFocus);
        return () => {
            window.removeEventListener("storage", refresh);
            window.removeEventListener("focus", onFocus);
        };
    }, [campaign.id]);

    // When time moves on the calendar (the calendar itself, a time card, a
    // rest), the world moves with it: timed faction clocks fill, and the
    // holidays passed are reported.
    useEffect(() => {
        const days = data.calendar.daysPassed - daysSeen.current;
        daysSeen.current = data.calendar.daysPassed;
        if (days === 0) return;
        const worldId = readWorld(campaign.id)?.id;
        if (!worldId) return;
        try {
            let news = null as WorldNews | null;
            const list = changeWorlds(localStorage, (current) => {
                const latest = findWorld(current, worldId);
                if (!latest) return current;
                const moved = worldAfterDays(latest, data.calendar, days);
                news = moved.news;
                return changeWorld(current, worldId, () => moved.world);
            });
            setWorld(findWorld(list, worldId));
            if (news && hasNews(news)) setWorldNews((current) => mergeNews(current, news!));
        }
        catch {
            // Storage blocked: the world just doesn't move this time.
        }
    }, [data.calendar, campaign.id]);

    // Opens the World Builder, at something in a section when given.
    const openWorld = (link?: { section: string; targetId: string }) => {
        const params = new URLSearchParams({ campaign: campaign.id });
        if (link) {
            params.set("section", link.section);
            const key = WORLD_PARAMS[link.section];
            if (key) params.set(key, link.targetId);
        }
        navigate(`/world-builder?${params}`);
    };

    // The tab lives in the URL so it survives reloads and can be linked to.
    const tab: TabId = TABS.find((t) => t.id === searchParams.get("tab"))?.id ?? "tracker";
    const showTab = (id: TabId) => setSearchParams(id === "tracker" ? { campaign: campaign.id } : { campaign: campaign.id, tab: id }, { replace: true });

    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(data));
            // So the Campaigns page lists the campaign played last first.
            changeCampaigns(localStorage, (list) => updateCampaign(list, campaign.id, {}));
        }
        catch {
            // Storage can be full or blocked; the page keeps working in memory.
        }
    }, [data, storageKey, campaign.id]);

    const exportJson = () => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        const slug = campaign.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        link.download = `dm-screen-${slug ? `${slug}-` : ""}${new Date().toISOString().slice(0, 10)}.json`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const importJson = async (file: File | undefined) => {
        if (!file) return;
        const imported = parseData(await file.text());
        if (!imported) {
            setImportError("That file isn't a DM Screen export.");
            return;
        }
        setImportError("");
        // A different save's calendar isn't time passing.
        daysSeen.current = imported.calendar.daysPassed;
        setData(imported);
    };

    const runEncounter = (encounterId: string) => {
        setData((current) => ({ ...current, activeEncounterId: encounterId }));
        showTab("tracker");
    };

    const openNpc = (npcId: string) => {
        setData((current) => ({ ...current, activeNpcId: npcId }));
        showTab("npcs");
    };

    const openPlayer = (playerId: string) => {
        setData((current) => ({ ...current, activePlayerId: playerId }));
        showTab("players");
    };

    const openItem = (itemId: string) => {
        setData((current) => ({ ...current, activeItemId: itemId }));
        showTab("items");
    };

    const openNote = (noteId: string) => {
        setData((current) => ({ ...current, activeNoteId: noteId }));
        showTab("notes");
    };

    const openQuest = (questId: string) => {
        setData((current) => ({ ...current, activeQuestId: questId }));
        showTab("quests");
    };

    const openMonster =(monsterId: string) => {
        setData((current) => ({ ...current, activeMonsterId: monsterId }));
        showTab("monsters");
    };

    const openLocation = (locationId: string) => {
        setData((current) => ({ ...current, activeLocationId: locationId }));
        showTab("locations");
    };

    const openCalendar = (date: CalendarDate) => {
        setFocusDate({ year: date.year, month: date.month, day: date.day });
        showTab("calendar");
    };

    const openRecap = (recapId: string) => {
        setData((current) => ({ ...current, activeRecapId: recapId }));
        showTab("recaps");
    };

    // The Lore tab's "Edit" button opens the page's own tab.
    const openForEditing = (kind: LoreKind, id: string) => {
        const open = { npc: openNpc, player: openPlayer, monster: openMonster, location: openLocation, item: openItem, quest: openQuest, note: openNote, recap: openRecap };
        open[kind](id);
    };

    // A page in the Lore tab, kept in history so Back returns here.
    const openLore = (ref: LoreRef) => setSearchParams({ campaign: campaign.id, tab: "lore", page: ref });

    const showCard = (boardId: string, nodeId: string) => {
        setData((current) => ({ ...current, activeBoardId: boardId }));
        setFocusNodeId(nodeId);
        showTab("board");
    };

    return (
        <div className="dms-page">
            <header className="dms-topbar">
                <button className="dms-topbar-back" onClick={() => navigate("/campaigns")}>
                    ← Campaigns
                </button>
                <span className="dms-topbar-title">{campaign.name || "Untitled campaign"}</span>
                <button
                    type="button"
                    className="dms-button dms-button--ghost dms-topbar-action"
                    onClick={() => openWorld()}
                >
                    🌍 {world ? world.name || "World" : "Start making a world for this campaign"}
                </button>
            </header>

            <section className="dms-hero">
                <p className="dms-eyebrow">// tabletop · any system</p>
                <h1 className="dms-title">DM <em>Screen</em></h1>
                <p className="dms-subtitle-text">
                    Run encounters turn by turn, track the party's HP and resources across fights, keep sheets for your named NPCs and loot, map out your story as cards and strings, and build maps from premade pieces.
                </p>
                <div className="dms-backup">
                    <button type="button" className="dms-button dms-button--ghost" onClick={exportJson}>
                        Export JSON
                    </button>
                    <button type="button" className="dms-button dms-button--ghost" onClick={() => fileInput.current?.click()}>
                        Import JSON
                    </button>
                    <input
                        ref={fileInput}
                        type="file"
                        accept="application/json,.json"
                        hidden
                        onChange={(e) => {
                            void importJson(e.target.files?.[0]);
                            e.target.value = "";
                        }}
                    />
                    {importError && <span className="dms-error-text" role="alert">{importError}</span>}
                </div>
            </section>

            <div className="dms-tabs" role="tablist" aria-label="DM Screen sections">
                {TABS.map(({ id, label }) => (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        id={`dms-tab-${id}`}
                        aria-selected={tab === id}
                        aria-controls={`dms-panel-${id}`}
                        className={tab === id ? "dms-tab active" : "dms-tab"}
                        onClick={() => showTab(id)}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {passedEvents(data.calendar).length > 0 && (
                <div className="dms-time-alert" role="status">
                    <span className="dms-time-alert-icon" aria-hidden="true">⏰</span>
                    <p>
                        <strong>Time passed:</strong> you reached{" "}
                        {passedEvents(data.calendar).map((event, i, all) => (
                            <span key={event.id}>
                                <button type="button" className="dms-link-button" onClick={() => openCalendar(event)}>
                                    {event.title || "Untitled"}
                                </button>
                                {" "}<small>({formatDate(data.calendar, event)})</small>
                                {i < all.length - 2 ? ", " : i === all.length - 2 ? " and " : "."}
                            </span>
                        ))}
                    </p>
                    <button
                        type="button"
                        className="dms-icon-button"
                        aria-label="Dismiss"
                        title="Dismiss"
                        onClick={() => setData((current) => ({ ...current, calendar: { ...current.calendar, passed: [] } }))}
                    >
                        ×
                    </button>
                </div>
            )}

            {worldNews && hasNews(worldNews) && (
                <div className="dms-time-alert dms-world-news" role="status">
                    <span className="dms-time-alert-icon" aria-hidden="true">🌍</span>
                    <div>
                        <strong>The world moved on.</strong>
                        <ul>
                            {worldNews.changes.map(({ faction, clock, from, to }) => (
                                <li key={clock.id}>
                                    ⏳{" "}
                                    <button type="button" className="dms-link-button" onClick={() => openWorld({ section: "factions", targetId: faction.id })}>
                                        {faction.name || "Untitled faction"}
                                    </button>
                                    : {clock.label || "a plan"} {from}/{clock.segments} → {to}/{clock.segments}
                                    {to >= clock.segments && <strong> · it happened!</strong>}
                                </li>
                            ))}
                            {worldNews.holidays.map(({ holiday, date }) => (
                                <li key={`${holiday.id}-${date.year}`}>
                                    {holiday.religionId ? "🕯" : "🎉"} {holiday.name || "Untitled holiday"}{" "}
                                    <button type="button" className="dms-link-button" onClick={() => openCalendar(date)}>
                                        ({formatDate(data.calendar, date)})
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <button type="button" className="dms-icon-button" aria-label="Dismiss" title="Dismiss" onClick={() => setWorldNews(null)}>
                        ×
                    </button>
                </div>
            )}

            <main className="dms-content" role="tabpanel" id={`dms-panel-${tab}`} aria-labelledby={`dms-tab-${tab}`}>
                {tab === "tracker" && <EncounterTracker data={data} setData={setData} onOpenNpc={openNpc} onOpenPlayer={openPlayer} onOpenMonster={openMonster} />}
                {tab === "monsters" && <MonsterManager data={data} setData={setData} onRunEncounter={runEncounter} />}
                {tab === "players" && <PlayerManager data={data} setData={setData} onOpenEncounter={runEncounter} onOpenLore={openLore} />}
                {tab === "npcs" && (
                    <NpcManager
                        data={data}
                        setData={setData}
                        onShowCard={showCard}
                        onOpenItem={openItem}
                        onOpenQuest={openQuest}
                        onOpenLore={openLore}
                        world={world}
                        campaignId={campaign.id}
                        onOpenWorld={openWorld}
                    />
                )}
                {tab === "quests" && (
                    <QuestManager data={data} setData={setData} onShowCard={showCard} onOpenNpc={openNpc} onOpenItem={openItem} onOpenLore={openLore} />
                )}
                {tab === "items" && <ItemManager data={data} setData={setData} onShowCard={showCard} onOpenLore={openLore} />}
                {tab === "locations" && <LocationManager data={data} setData={setData} onShowCard={showCard} onOpenLore={openLore} world={world} onOpenWorld={openWorld} />}
                {tab === "notes" && <NoteManager data={data} setData={setData} onShowCard={showCard} onOpenRecap={openRecap} onOpenLore={openLore} />}
                {tab === "recaps" && <RecapManager data={data} setData={setData} onShowCard={showCard} onOpenLore={openLore} />}
                {tab === "lore" && <LoreWiki data={data} setData={setData} onEdit={openForEditing} onShowCard={showCard} />}
                {tab === "calendar" && (
                    <CalendarView
                        data={data}
                        setData={setData}
                        focusDate={focusDate}
                        onFocused={() => setFocusDate(null)}
                        onShowCard={showCard}
                        world={world}
                        onOpenWorld={openWorld}
                    />
                )}
                {tab === "board" && (
                    <StoryBoard
                        data={data}
                        setData={setData}
                        onRunEncounter={runEncounter}
                        onOpenNpc={openNpc}
                        onOpenItem={openItem}
                        onOpenNote={openNote}
                        onOpenQuest={openQuest}
                        onOpenLocation={openLocation}
                        onOpenCalendar={openCalendar}
                        onOpenRecap={openRecap}
                        focusNodeId={focusNodeId}
                        onFocused={() => setFocusNodeId(null)}
                    />
                )}
                {tab === "map" && <MapMaker data={data} setData={setData} playerViewUrl={`/dm-screen?view=player&campaign=${encodeURIComponent(campaign.id)}`} />}
                {tab === "settings" && <SettingsView data={data} setData={setData} />}
            </main>
        </div>
    );
}
