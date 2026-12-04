import type { Character, Unit, WargearOption, WeaponProfile } from "../../types/warhammer";

// =====================================
// Factions and weapons from the army builder data
// =====================================

export function factionLabel(faction: string): string {
    return faction
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

export function listFactions(units: Unit[], characters: Character[]): string[] {
    return [...new Set([...units, ...characters].map((item) => item.faction))].sort();
}

export interface Datasheet {
    id: string;
    name: string;
    defaultModels: number;
    wargear: { option: WargearOption; isDefault: boolean }[];
}

export function listDatasheets(units: Unit[], characters: Character[], faction: string): Datasheet[] {
    const fromUnits = units
        .filter((unit) => unit.faction === faction)
        .map((unit) => ({
            id: `unit:${unit.id}`,
            name: unit.name,
            defaultModels: unit.modelCountOptions?.[0] ?? 1,
            wargear: [
                ...(unit.defaultWargear ?? []).map((option) => ({ option, isDefault: true })),
                ...unit.wargear.map((option) => ({ option, isDefault: false })),
            ],
        }));

    const fromCharacters = characters
        .filter((character) => character.faction === faction)
        .map((character) => ({
            id: `character:${character.id}`,
            name: character.name,
            defaultModels: 1,
            wargear: [
                ...(character.defaultWargear ?? []).map((option) => ({ option, isDefault: true })),
                ...(character.wargear ?? []).map((option) => ({ option, isDefault: false })),
            ],
        }));

    return [...fromUnits, ...fromCharacters]
        .filter((sheet) => sheet.wargear.some(({ option }) => option.profiles?.length))
        .sort((a, b) => a.name.localeCompare(b.name));
}

export interface WeaponChoice {
    key: string;
    label: string;
    profile: WeaponProfile;
    // Default wargear is usually carried by every model; options by one.
    models: number;
}

export function listWeapons(sheet: Datasheet): WeaponChoice[] {
    const seen = new Set<string>();

    return sheet.wargear.flatMap(({ option, isDefault }) =>
        (option.profiles ?? []).map((profile, index) => ({
            key: `${option.id}:${index}`,
            label: `${option.name}${profile.profileName ? ` – ${profile.profileName}` : ""} (${profile.range})`,
            profile,
            models: isDefault ? sheet.defaultModels : 1,
        }))
    ).filter((choice) => {
        if (seen.has(choice.key)) return false;
        seen.add(choice.key);
        return true;
    });
}

// =====================================
// Saved army lists (from the army builder)
// =====================================

const ARMY_SAVES_KEY = "army-builder-saves";

interface SavedArmy {
    id: string;
    faction: string;
    name: string;
    totalPoints: number;
    armyUnits: {
        unitId: string;
        modelCount: number;
        wargear?: string[];
        wargearCounts?: Record<string, number>;
        checkedNotes?: string[];
        noteWeaponSelections?: Record<string, string>;
        attachedCharacter?: string;
        characterWargear?: string[];
        attachedCharacter2?: string;
        characterWargear2?: string[];
        attachedUnit?: string;
        attachedUnitWargear?: string[];
    }[];
    armyCharacters: { characterId: string; wargear?: string[] }[];
}

function readSavedArmies(): SavedArmy[] {
    try {
        const parsed = JSON.parse(localStorage.getItem(ARMY_SAVES_KEY) ?? "[]");
        return Array.isArray(parsed) ? parsed.filter(isSavedArmy) : [];
    }
    catch {
        return [];
    }
}

// =====================================
// Weapons of a unit in a saved army (for the Mathhammer)
// =====================================

export type AttackPhase = "ranged" | "melee";

export interface LoadoutWeapon {
    sheetId: string;
    weaponKey: string;
    name: string;
    models: number;
    profile: WeaponProfile;
}

export interface LoadoutEntry {
    key: string;
    label: string;
    // The weapons it brings, grouped per bearer so pistols can be dropped per model group.
    bearers: { sheetId: string; name: string; weapons: { option: WargearOption; models: number }[] }[];
}

export interface ArmyLoadouts {
    id: string;
    name: string;
    faction: string;
    totalPoints: number;
    entries: LoadoutEntry[];
}

function characterWeapons(character: Character, selected: string[]) {
    const replaced = new Set(
        (character.wargear ?? []).filter((w) => selected.includes(w.id)).flatMap((w) => w.replacesDefaultWargear ?? [])
    );
    return [
        ...(character.defaultWargear ?? []).filter((w) => !replaced.has(w.id)),
        ...(character.wargear ?? []).filter((w) => selected.includes(w.id)),
    ].map((option) => ({ option, models: 1 }));
}

// Mirrors what the builder's Stats window shows for a unit: default wargear for
// every model, plus the selected options (toggled ones on 1 model, counted ones
// on that many). Model counts are a starting point and can be edited after loading.
function unitWeapons(unit: Unit, entry: SavedArmy["armyUnits"][number]) {
    const modelCount = entry.modelCount || 1;
    const selected = entry.wargear ?? [];
    const counts = entry.wargearCounts ?? {};
    const checkedNotes = entry.checkedNotes ?? [];
    const notes = (unit.notes ?? []).filter((n) => checkedNotes.includes(n.id));

    const replaced = new Set(notes.flatMap((n) => (n.replacesDefaultWargear ? [n.replacesDefaultWargear] : [])));
    const noteWeaponIds = new Set(notes.flatMap((n) => {
        if (n.weaponIds?.length) {
            const pick = entry.noteWeaponSelections?.[n.id];
            return pick ? [pick] : [];
        }
        return n.weaponId ? [n.weaponId] : [];
    }));

    const defaults = (unit.defaultWargear ?? [])
        .filter((w) => !replaced.has(w.id) && (!w.showForModelCounts || w.showForModelCounts.includes(modelCount)))
        .map((option) => ({ option, models: modelCount }));

    const options = unit.wargear.flatMap((option) => {
        if (noteWeaponIds.has(option.id)) return [{ option, models: 1 }];
        if (!option.countable) return selected.includes(option.id) ? [{ option, models: 1 }] : [];
        const count = option.linkedCounterId
            ? (option.maxCountByModelCount?.[modelCount] ?? 0) - (counts[option.linkedCounterId] ?? 0)
            : counts[option.id] ?? 0;
        return count > 0 ? [{ option, models: count }] : [];
    });

    return [...defaults, ...options];
}

export function loadArmyLoadouts(units: Unit[], characters: Character[]): ArmyLoadouts[] {
    return readSavedArmies().map((army) => {
        const findUnit = (id?: string) => (id ? units.find((u) => u.id === id && u.faction === army.faction) : undefined);
        const findCharacter = (id?: string) => (id ? characters.find((c) => c.id === id && c.faction === army.faction) : undefined);

        const entries: LoadoutEntry[] = [];
        army.armyUnits.forEach((entry, index) => {
            const unit = findUnit(entry.unitId);
            if (!unit) return;
            const char1 = findCharacter(entry.attachedCharacter);
            const char2 = findCharacter(entry.attachedCharacter2);
            const extra = findUnit(entry.attachedUnit);

            const bearers: LoadoutEntry["bearers"] = [
                { sheetId: `unit:${unit.id}`, name: unit.name, weapons: unitWeapons(unit, entry) },
            ];
            if (char1) bearers.push({ sheetId: `character:${char1.id}`, name: char1.name, weapons: characterWeapons(char1, entry.characterWargear ?? []) });
            if (char2) bearers.push({ sheetId: `character:${char2.id}`, name: char2.name, weapons: characterWeapons(char2, entry.characterWargear2 ?? []) });
            if (extra) {
                const chosen = entry.attachedUnitWargear ?? [];
                bearers.push({
                    sheetId: `unit:${extra.id}`,
                    name: extra.name,
                    weapons: [...(extra.defaultWargear ?? []), ...extra.wargear.filter((w) => chosen.includes(w.id))].map((option) => ({ option, models: 1 })),
                });
            }

            const leaders = [char1, char2].filter(Boolean).map((c) => c!.name);
            const size = entry.modelCount > 1 ? ` (${entry.modelCount})` : "";
            entries.push({
                key: `unit-${index}`,
                label: `${unit.name}${size}${leaders.length ? ` + ${leaders.join(" + ")}` : ""}`,
                bearers,
            });
        });

        army.armyCharacters.forEach((entry, index) => {
            const character = findCharacter(entry.characterId);
            if (!character) return;
            entries.push({
                key: `character-${index}`,
                label: character.name,
                bearers: [{ sheetId: `character:${character.id}`, name: character.name, weapons: characterWeapons(character, entry.wargear ?? []) }],
            });
        });

        return { id: army.id, name: army.name, faction: army.faction, totalPoints: army.totalPoints ?? 0, entries };
    });
}

// Picks the weapons used in one phase. Weapons with several profiles use the
// first one (it can be switched in the Weapon dropdown). In the ranged phase a
// group that has other guns doesn't also fire its pistols.
export function loadoutWeapons(entry: LoadoutEntry, phase: AttackPhase): LoadoutWeapon[] {
    return entry.bearers.flatMap((bearer) => {
        const inPhase = bearer.weapons.filter(({ option }) => {
            const first = option.profiles?.[0];
            if (!first) return false;
            return phase === "melee" ? first.range === "Melee" : first.range !== "Melee";
        });
        const isPistol = (option: WargearOption) => !!option.profiles?.[0]?.keywords?.includes("PISTOL");
        const hasGuns = inPhase.some(({ option }) => !isPistol(option));
        const used = phase === "ranged" && hasGuns ? inPhase.filter(({ option }) => !isPistol(option)) : inPhase;

        return used.map(({ option, models }) => {
            const profile = option.profiles![0];
            const clean = option.name.replace(/^►\s*/, "");
            return {
                sheetId: bearer.sheetId,
                weaponKey: `${option.id}:0`,
                name: `${bearer.name}: ${clean}${profile.profileName ? ` – ${profile.profileName}` : ""}`,
                models,
                profile,
            };
        });
    });
}

export interface ArmyListOption {
    id: string;
    name: string;
    faction: string;
    totalPoints: number;
    units: { name: string; points: number }[];
}

function isSavedArmy(value: unknown): value is SavedArmy {
    const army = value as SavedArmy;
    return !!army
        && typeof army.id === "string"
        && typeof army.name === "string"
        && Array.isArray(army.armyUnits)
        && Array.isArray(army.armyCharacters);
}

export function loadArmyLists(units: Unit[], characters: Character[]): ArmyListOption[] {
    let saves: unknown[] = [];
    try {
        const parsed = JSON.parse(localStorage.getItem(ARMY_SAVES_KEY) ?? "[]");
        if (Array.isArray(parsed)) saves = parsed;
    }
    catch {
        return [];
    }

    const unitById = new Map(units.map((unit) => [unit.id, unit]));
    const characterById = new Map(characters.map((character) => [character.id, character]));

    const unitEntry = (id: string | undefined, modelCount?: number) => {
        const unit = id ? unitById.get(id) : undefined;
        if (!unit) return [];
        const points = (modelCount ? unit.pointsByModelCount?.[modelCount] : undefined) ?? unit.points ?? 0;
        return [{ name: modelCount && modelCount > 1 ? `${unit.name} (${modelCount})` : unit.name, points }];
    };

    const characterEntry = (id: string | undefined) => {
        const character = id ? characterById.get(id) : undefined;
        return character ? [{ name: character.name, points: character.points }] : [];
    };

    return saves.filter(isSavedArmy).map((army) => ({
        id: army.id,
        name: army.name,
        faction: army.faction,
        totalPoints: army.totalPoints ?? 0,
        units: [
            ...army.armyUnits.flatMap((entry) => [
                ...unitEntry(entry.unitId, entry.modelCount),
                ...characterEntry(entry.attachedCharacter),
                ...characterEntry(entry.attachedCharacter2),
                ...unitEntry(entry.attachedUnit),
            ]),
            ...army.armyCharacters.flatMap((entry) => characterEntry(entry.characterId)),
        ],
    }));
}
