import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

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
import { STORAGE_KEY, createDefaultData, parseData, type DmScreenData } from "../utils/dmScreen";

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

function loadStored(): DmScreenData {
    try {
        return parseData(localStorage.getItem(STORAGE_KEY)) ?? createDefaultData();
    }
    catch {
        return createDefaultData();
    }
}

// ?view=player is the players' window for the Map tab.
export default function DmScreenPage() {
    const [searchParams] = useSearchParams();
    return searchParams.get("view") === "player" ? <PlayerMapView /> : <DmScreen />;
}

function DmScreen() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [data, setData] = useState<DmScreenData>(loadStored);
    const [importError, setImportError] = useState("");
    // A card to select (and scroll to) the next time the story board opens.
    const [focusNodeId, setFocusNodeId] = useState<string | null>(null);
    // A day to show the next time the calendar opens.
    const [focusDate, setFocusDate] = useState<CalendarDate | null>(null);
    const fileInput = useRef<HTMLInputElement>(null);

    // The tab lives in the URL so it survives reloads and can be linked to.
    const tab: TabId = TABS.find((t) => t.id === searchParams.get("tab"))?.id ?? "tracker";
    const showTab = (id: TabId) => setSearchParams(id === "tracker" ? {} : { tab: id }, { replace: true });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }
        catch {
            // Storage can be full or blocked; the page keeps working in memory.
        }
    }, [data]);

    const exportJson = () => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `dm-screen-${new Date().toISOString().slice(0, 10)}.json`;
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
    const openLore = (ref: LoreRef) => setSearchParams({ tab: "lore", page: ref });

    const showCard = (boardId: string, nodeId: string) => {
        setData((current) => ({ ...current, activeBoardId: boardId }));
        setFocusNodeId(nodeId);
        showTab("board");
    };

    return (
        <div className="dms-page">
            <header className="dms-topbar">
                <button className="dms-topbar-back" onClick={() => navigate("/")}>
                    ← OH<span>/</span>Hub
                </button>
                <span className="dms-topbar-title">DM Screen</span>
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

            <main className="dms-content" role="tabpanel" id={`dms-panel-${tab}`} aria-labelledby={`dms-tab-${tab}`}>
                {tab === "tracker" && <EncounterTracker data={data} setData={setData} onOpenNpc={openNpc} onOpenPlayer={openPlayer} onOpenMonster={openMonster} />}
                {tab === "monsters" && <MonsterManager data={data} setData={setData} onRunEncounter={runEncounter} />}
                {tab === "players" && <PlayerManager data={data} setData={setData} onOpenEncounter={runEncounter} onOpenLore={openLore} />}
                {tab === "npcs" && <NpcManager data={data} setData={setData} onShowCard={showCard} onOpenItem={openItem} onOpenQuest={openQuest} onOpenLore={openLore} />}
                {tab === "quests" && (
                    <QuestManager data={data} setData={setData} onShowCard={showCard} onOpenNpc={openNpc} onOpenItem={openItem} onOpenLore={openLore} />
                )}
                {tab === "items" && <ItemManager data={data} setData={setData} onShowCard={showCard} onOpenLore={openLore} />}
                {tab === "locations" && <LocationManager data={data} setData={setData} onShowCard={showCard} onOpenLore={openLore} />}
                {tab === "notes" && <NoteManager data={data} setData={setData} onShowCard={showCard} onOpenRecap={openRecap} onOpenLore={openLore} />}
                {tab === "recaps" && <RecapManager data={data} setData={setData} onShowCard={showCard} onOpenLore={openLore} />}
                {tab === "lore" && <LoreWiki data={data} setData={setData} onEdit={openForEditing} onShowCard={showCard} />}
                {tab === "calendar" && (
                    <CalendarView data={data} setData={setData} focusDate={focusDate} onFocused={() => setFocusDate(null)} onShowCard={showCard} />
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
                {tab === "map" && <MapMaker data={data} setData={setData} />}
                {tab === "settings" && <SettingsView data={data} setData={setData} />}
            </main>
        </div>
    );
}
