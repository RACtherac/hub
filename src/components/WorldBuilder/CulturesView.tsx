import { useState } from "react";

import ConfirmButton from "../DmScreen/ConfirmButton";
import {
    CULTURE_COLORS,
    NAME_PRESETS,
    addCulture,
    createCulture,
    findCulture,
    generatePersonName,
    generatePlaceName,
    namesPeople,
    namesPlaces,
    removeCulture,
    sortedCultures,
    updateCulture,
    type Culture,
} from "../../utils/dmCultures";
import { regionTree } from "../../utils/dmRegions";
import type { World } from "../../utils/dmWorld";
import { ToggleChips } from "./WorldLinks";
import { useWorldNav } from "./worldNav";

// =====================================
// World Builder: Peoples section
// =====================================
//
// Cultures with their language and customs, and naming rules that name NPCs
// and places on the DM screen to fit the region they are in.

interface CulturesViewProps {
    world: World;
    onChangeWorld: (change: (world: World) => World) => void;
    activeCultureId: string | null;
}

export default function CulturesView({ world, onChangeWorld, activeCultureId }: CulturesViewProps) {
    const { openCulture } = useWorldNav();
    const cultures = sortedCultures(world.cultures);
    const culture = findCulture(world, activeCultureId) ?? cultures[0];

    const newCulture = () => {
        const created = createCulture({
            name: `People ${world.cultures.length + 1}`,
            color: CULTURE_COLORS.find((c) => !world.cultures.some((x) => x.color === c)) ?? CULTURE_COLORS[world.cultures.length % CULTURE_COLORS.length],
        });
        onChangeWorld((w) => addCulture(w, created));
        openCulture(created.id);
    };

    return (
        <div className="dms-faction-layout">
            <aside className="dms-faction-list" aria-label="Peoples">
                {cultures.length > 0 && (
                    <ul>
                        {cultures.map((c) => (
                            <li key={c.id}>
                                <button
                                    type="button"
                                    className={c.id === culture?.id ? "dms-encounter-item active" : "dms-encounter-item"}
                                    aria-current={c.id === culture?.id}
                                    onClick={() => openCulture(c.id)}
                                >
                                    <span>
                                        <span className="dms-faction-dot" style={{ background: c.color }} aria-hidden="true" />
                                        {c.name || "Untitled people"}
                                    </span>
                                    <small>{[c.language, namesPeople(c) || namesPlaces(c) ? "names" : ""].filter(Boolean).join(" · ")}</small>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                <button type="button" className="dms-button dms-button--ghost" onClick={newCulture}>+ New people</button>
            </aside>
            <div className="dms-faction-main">
                {culture ? (
                    <CultureSheet key={culture.id} culture={culture} world={world} onChangeWorld={onChangeWorld} />
                ) : (
                    <p className="dms-empty">
                        No peoples yet. Add the cultures who live in this world, with their language, customs and how they name people and places. Mark
                        the regions they live in, and the DM screen names NPCs and locations there to fit.
                    </p>
                )}
            </div>
        </div>
    );
}

const NAME_FIELDS = ["givenNames", "familyNames", "placeStarts", "placeEnds"] as const;

function sampleNames(culture: Culture) {
    return {
        people: namesPeople(culture) ? Array.from({ length: 6 }, () => generatePersonName(culture)) : [],
        places: namesPlaces(culture) ? Array.from({ length: 4 }, () => generatePlaceName(culture)) : [],
    };
}

function CultureSheet({ culture, world, onChangeWorld }: { culture: Culture; world: World; onChangeWorld: (change: (world: World) => World) => void }) {
    const { openCulture } = useWorldNav();
    // Sample names, rolled again when the naming rules change or on "More names".
    const [samples, setSamples] = useState(() => sampleNames(culture));
    const set = (fields: Partial<Omit<Culture, "id">>) => {
        onChangeWorld((w) => updateCulture(w, culture.id, fields));
        if (NAME_FIELDS.some((key) => key in fields)) setSamples(sampleNames({ ...culture, ...fields }));
    };
    const livesIn = world.regions.filter((r) => r.cultureIds.includes(culture.id)).map((r) => r.id);

    const setRegions = (ids: string[]) =>
        onChangeWorld((w) => ({
            ...w,
            regions: w.regions.map((r) => {
                const on = ids.includes(r.id);
                const has = r.cultureIds.includes(culture.id);
                if (on === has) return r;
                return { ...r, cultureIds: on ? [...r.cultureIds, culture.id] : r.cultureIds.filter((id) => id !== culture.id) };
            }),
        }));

    return (
        <>
            <div className="dms-encounter-header">
                <label className="dms-field dms-encounter-name">
                    <span>People</span>
                    <input value={culture.name} onChange={(e) => set({ name: e.target.value })} />
                </label>
                <div className="dms-faction-colors" role="group" aria-label="Colour">
                    {CULTURE_COLORS.map((color) => (
                        <button
                            key={color}
                            type="button"
                            className={color === culture.color ? "dms-faction-swatch active" : "dms-faction-swatch"}
                            style={{ background: color }}
                            aria-label={`Colour ${color}`}
                            aria-pressed={color === culture.color}
                            onClick={() => set({ color })}
                        />
                    ))}
                </div>
                <ConfirmButton label="Delete people" onConfirm={() => { onChangeWorld((w) => removeCulture(w, culture.id)); openCulture(""); }} />
            </div>
            <div className="dms-npc-sheet">
                <div className="dms-recap-main dms-faction-fields">
                    <div className="dms-world-row">
                        <label className="dms-field">
                            <span>Language</span>
                            <input value={culture.language} placeholder="Old Nordish, Trade Common…" onChange={(e) => set({ language: e.target.value })} />
                        </label>
                        <label className="dms-field">
                            <span>Look</span>
                            <input value={culture.appearance} placeholder="Tall, braided hair, tattooed hands" onChange={(e) => set({ appearance: e.target.value })} />
                        </label>
                    </div>
                    <label className="dms-field">
                        <span>Customs and festivals</span>
                        <textarea rows={3} value={culture.customs} placeholder="Greetings, food, weddings, how they bury their dead" onChange={(e) => set({ customs: e.target.value })} />
                    </label>
                    <label className="dms-field">
                        <span>What they value</span>
                        <textarea rows={2} value={culture.values} placeholder="Honour, family, the sea, never owing a debt" onChange={(e) => set({ values: e.target.value })} />
                    </label>

                    <fieldset className="dms-culture-names">
                        <legend>Naming rules</legend>
                        <p className="dms-inspector-help">
                            Separate names with commas or new lines. Places join a start and an end, like Frost + heim.{" "}
                            Start from:{" "}
                            {NAME_PRESETS.map((p, i) => (
                                <span key={p.label}>
                                    <button type="button" className="dms-link-button" onClick={() => set(p.fields)}>{p.label}</button>
                                    {i < NAME_PRESETS.length - 1 ? ", " : ""}
                                </span>
                            ))}
                        </p>
                        <div className="dms-world-row">
                            <label className="dms-field">
                                <span>Given names</span>
                                <textarea rows={3} value={culture.givenNames} placeholder="Bjorn, Astrid, Ulf" onChange={(e) => set({ givenNames: e.target.value })} />
                            </label>
                            <label className="dms-field">
                                <span>Family names</span>
                                <textarea rows={3} value={culture.familyNames} placeholder="Ironside, Stormborn (optional)" onChange={(e) => set({ familyNames: e.target.value })} />
                            </label>
                        </div>
                        <div className="dms-world-row">
                            <label className="dms-field">
                                <span>Place name starts</span>
                                <textarea rows={2} value={culture.placeStarts} placeholder="Frost, Skal, Raven" onChange={(e) => set({ placeStarts: e.target.value })} />
                            </label>
                            <label className="dms-field">
                                <span>Place name ends</span>
                                <textarea rows={2} value={culture.placeEnds} placeholder="heim, fjord, vik" onChange={(e) => set({ placeEnds: e.target.value })} />
                            </label>
                        </div>
                    </fieldset>

                    <label className="dms-field">
                        <span>Notes</span>
                        <textarea rows={4} value={culture.notes} onChange={(e) => set({ notes: e.target.value })} />
                    </label>
                </div>
                <div className="dms-npc-side">
                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Try the names</span>
                        {samples.people.length === 0 && samples.places.length === 0 ? (
                            <p className="dms-inspector-help">Fill in the naming rules to see names here.</p>
                        ) : (
                            <ul className="dms-culture-samples">
                                {samples.people.map((n, i) => <li key={`p${i}`}>👤 {n}</li>)}
                                {samples.places.map((n, i) => <li key={`l${i}`}>📍 {n}</li>)}
                            </ul>
                        )}
                        <div className="dms-inspector-buttons">
                            <button type="button" className="dms-button dms-button--ghost" onClick={() => setSamples(sampleNames(culture))}>🎲 More names</button>
                        </div>
                    </div>
                    <div className="dms-inspector-section">
                        <span className="dms-subtitle">Lives in</span>
                        <ToggleChips
                            label="Lives in"
                            items={regionTree(world).map(({ region }) => ({ id: region.id, label: region.name || "Untitled region" }))}
                            selected={livesIn}
                            onChange={setRegions}
                            empty="Add regions in the Regions section to say where they live."
                        />
                        <p className="dms-inspector-help">Places inside a region share its peoples unless they have their own.</p>
                    </div>
                </div>
            </div>
        </>
    );
}
