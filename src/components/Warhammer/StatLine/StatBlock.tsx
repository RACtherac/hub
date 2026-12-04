import StatLine from "./StatLine";
import type { Statted } from "./hasStatline";

// A datasheet's statlines: one row normally, or one row per model type
// (e.g. Ravener Prime + Raveners). Core abilities go on the last row.
export default function StatBlock({ item, label, compact = false, showCore = true }: { item: Statted; label?: string; compact?: boolean; showCore?: boolean }) {
  const core = showCore ? item.coreAbilities : undefined;

  if (!item.modelStats?.length) {
    return <StatLine stats={item.stats} coreAbilities={core} label={label} compact={compact} />;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {item.modelStats.map((m, i) => (
        <StatLine
          key={m.name}
          stats={m.stats}
          label={label ? `${label} · ${m.name}` : m.name}
          compact={compact}
          coreAbilities={i === item.modelStats!.length - 1 ? core : undefined}
        />
      ))}
    </div>
  );
}
