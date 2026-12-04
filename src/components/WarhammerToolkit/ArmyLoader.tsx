import { useMemo, useState } from "react";

import { useWarhammerData } from "../../hooks/useWarhammerData";
import { factionLabel, loadArmyLoadouts, loadoutWeapons, type AttackPhase } from "./armyData";
import { newRow, type ProfileRow } from "./profileRows";

// Loads the weapons of one unit from a list saved in the army builder, using
// the wargear picked in that list, as Mathhammer weapon rows.
export default function ArmyLoader({ onLoad }: { onLoad: (rows: ProfileRow[]) => void }) {
    const { units, characters } = useWarhammerData();
    const armies = useMemo(() => loadArmyLoadouts(units, characters), [units, characters]);

    const [armyId, setArmyId] = useState("");
    const [entryKey, setEntryKey] = useState("");
    const [phase, setPhase] = useState<AttackPhase>("ranged");

    const army = armies.find((a) => a.id === armyId);
    const entry = army?.entries.find((e) => e.key === entryKey);
    const weapons = entry ? loadoutWeapons(entry, phase) : [];

    if (armies.length === 0) {
        return (
            <p className="whk-hint">
                No saved army lists yet. Save a list in the Army Builder to load its units here.
            </p>
        );
    }

    const load = () => {
        if (!army || weapons.length === 0) return;
        onLoad(weapons.map((weapon) => ({
            ...newRow(weapon.models),
            name: weapon.name,
            attacks: weapon.profile.attacks,
            skill: weapon.profile.skill,
            strength: weapon.profile.strength,
            ap: weapon.profile.ap,
            damage: weapon.profile.damage,
            keywords: (weapon.profile.keywords ?? []).join(", "),
            faction: army.faction,
            sheetId: weapon.sheetId,
            weaponKey: weapon.weaponKey,
        })));
    };

    return (
        <div className="whk-profile">
            <div className="whk-profile-header">
                <span className="whk-profile-index">Load from army list</span>
            </div>

            <div className="whk-picker">
                <select
                    value={armyId}
                    onChange={(e) => { setArmyId(e.target.value); setEntryKey(""); }}
                    aria-label="Saved army list"
                >
                    <option value="">Army list…</option>
                    {armies.map((a) => (
                        <option key={a.id} value={a.id}>
                            {a.name} · {factionLabel(a.faction)} · {a.totalPoints} pts
                        </option>
                    ))}
                </select>
                <select
                    value={entryKey}
                    onChange={(e) => setEntryKey(e.target.value)}
                    disabled={!army}
                    aria-label="Unit from the list"
                >
                    <option value="">Unit…</option>
                    {army?.entries.map((e) => (
                        <option key={e.key} value={e.key}>{e.label}</option>
                    ))}
                </select>
                <select
                    value={phase}
                    onChange={(e) => setPhase(e.target.value as AttackPhase)}
                    aria-label="Shooting or melee"
                >
                    <option value="ranged">Shooting</option>
                    <option value="melee">Melee</option>
                </select>
            </div>

            {entry && (
                <p className="whk-hint">
                    {weapons.length === 0
                        ? `No ${phase === "ranged" ? "ranged" : "melee"} weapons with profiles for this unit yet.`
                        : `${weapons.length} weapon${weapons.length === 1 ? "" : "s"}: ${weapons.map((w) => `${w.name} ×${w.models}`).join(", ")}. This replaces the weapons below. Check the model counts after loading.`}
                </p>
            )}

            <button type="button" className="whk-button" onClick={load} disabled={!entry || weapons.length === 0}>
                Load weapons
            </button>
        </div>
    );
}
