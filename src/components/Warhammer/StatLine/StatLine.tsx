import type { UnitStats } from "../../../types/warhammer";
import WeaponKeyword from "../WeaponKeyword/WeaponKeyword";

const FIELDS: { key: keyof UnitStats; label: string; title: string }[] = [
  { key: "movement", label: "M", title: "Movement" },
  { key: "toughness", label: "T", title: "Toughness" },
  { key: "save", label: "Sv", title: "Save" },
  { key: "wounds", label: "W", title: "Wounds" },
  { key: "leadership", label: "Ld", title: "Leadership" },
  { key: "objectiveControl", label: "OC", title: "Objective Control" },
];

// The datasheet characteristics row: M T Sv W Ld OC (+ invulnerable save if any),
// followed by the core abilities (with hover explanations) when given.
export default function StatLine({ stats, compact = false, label, coreAbilities }: { stats?: UnitStats; compact?: boolean; label?: string; coreAbilities?: string[] }) {
  const box = compact ? 34 : 46;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
      {label && (
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-dim)", minWidth: "120px" }}>
          {label}
        </span>
      )}
      {stats && (<div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
        {FIELDS.map(({ key, label: short, title }) => (
          <div
            key={key}
            title={title}
            style={{
              width: `${box}px`,
              border: "1px solid var(--border-2)",
              background: "rgba(255,255,255,0.02)",
              textAlign: "center",
              fontFamily: "var(--font-mono)",
            }}
          >
            <div style={{
              fontSize: compact ? "8px" : "9px",
              letterSpacing: "0.1em",
              color: "var(--accent)",
              background: "rgba(232,197,71,0.08)",
              borderBottom: "1px solid var(--border-2)",
              padding: compact ? "1px 0" : "2px 0",
            }}>
              {short}
            </div>
            <div style={{ fontSize: compact ? "12px" : "15px", fontWeight: 700, color: "var(--text)", padding: compact ? "2px 0" : "4px 0" }}>
              {stats[key] ?? "–"}
            </div>
          </div>
        ))}
        {stats.invulnerableSave && (
          <div
            title={stats.invulnerableNote ? `Invulnerable save: ${stats.invulnerableNote}` : "Invulnerable save"}
            style={{
              width: `${box}px`,
              border: "1px solid var(--accent)",
              textAlign: "center",
              fontFamily: "var(--font-mono)",
            }}
          >
            <div style={{ fontSize: compact ? "8px" : "9px", letterSpacing: "0.1em", color: "#000", background: "var(--accent)", padding: compact ? "1px 0" : "2px 0" }}>
              INV
            </div>
            <div style={{ fontSize: compact ? "12px" : "15px", fontWeight: 700, color: "var(--accent)", padding: compact ? "2px 0" : "4px 0" }}>
              {stats.invulnerableSave}{stats.invulnerableNote && "*"}
            </div>
          </div>
        )}
      </div>)}
      {!!coreAbilities?.length && (
        <div style={{ display: "flex", alignItems: "center", gap: "4px", flexWrap: "wrap" }}>
          <span title="Core abilities" style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.12em", color: "var(--text-dim)", marginRight: "2px" }}>CORE</span>
          {coreAbilities.map((a) => <WeaponKeyword key={a} keyword={a} />)}
        </div>
      )}
    </div>
  );
}
