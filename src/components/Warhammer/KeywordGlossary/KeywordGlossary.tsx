import { useEffect, useState } from "react";
import { KEYWORD_GLOSSARY, type KeywordGroup } from "../../../data/warhammer/weaponKeywords";

const GROUPS: { id: KeywordGroup; label: string }[] = [
  { id: "weapon", label: "// weapon abilities" },
  { id: "core", label: "// core unit abilities" },
];

// A searchable list of every weapon keyword and core ability the builder knows.
export default function KeywordGlossary({ onClose }: { onClose: () => void }) {
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const query = search.trim().toLowerCase();
  const matches = KEYWORD_GLOSSARY.filter((e) =>
    !query || e.name.toLowerCase().includes(query) || e.explanation.toLowerCase().includes(query)
  );

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 500,
        background: "rgba(0,0,0,0.75)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "24px",
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Keywords"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border-2)",
          borderTop: "2px solid var(--accent)",
          maxWidth: "640px",
          width: "100%",
          maxHeight: "85vh",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 16px 64px rgba(0,0,0,0.8)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ padding: "24px 28px 16px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.2em", color: "var(--text-dim)", textTransform: "uppercase", marginBottom: "2px" }}>
                10th edition
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "16px", fontWeight: 700, letterSpacing: "0.1em", color: "var(--accent)", textTransform: "uppercase" }}>
                Keywords
              </div>
            </div>
            <button
              aria-label="Close"
              style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: "18px", lineHeight: 1, padding: "4px 8px" }}
              onClick={onClose}
            >
              ✕
            </button>
          </div>
          <input
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search keywords…"
            style={{
              width: "100%",
              boxSizing: "border-box",
              background: "var(--bg)",
              border: "1px solid var(--border-2)",
              color: "var(--text)",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              letterSpacing: "0.05em",
              padding: "7px 10px",
              outline: "none",
            }}
          />
        </div>

        <div style={{ overflowY: "auto", padding: "8px 28px 24px" }}>
          {matches.length === 0 && (
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-dim)", padding: "16px 0" }}>
              No keywords match “{search}”.
            </div>
          )}
          {GROUPS.map(({ id, label }) => {
            const entries = matches.filter((e) => e.group === id);
            if (entries.length === 0) return null;
            return (
              <div key={id} style={{ marginTop: "16px" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase", marginBottom: "8px" }}>
                  {label}
                </div>
                {entries.map((entry) => (
                  <div
                    key={entry.name}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(120px, 170px) 1fr",
                      gap: "12px",
                      padding: "8px 0",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", color: "var(--accent)", alignSelf: "start", overflowWrap: "anywhere" }}>
                      {entry.name}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-dim)", lineHeight: 1.55 }}>
                      {entry.explanation}
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
