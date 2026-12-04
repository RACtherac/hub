import { useState, type CSSProperties } from "react";
import { explainKeyword } from "../../../data/warhammer/weaponKeywords";
import { useDisplaySettings } from "../builderSettings";

const BASE_STYLE: CSSProperties = {
  display: "inline-block",
  fontSize: "9px",
  letterSpacing: "0.08em",
  color: "var(--accent)",
  border: "1px solid var(--accent)",
  padding: "1px 5px",
  marginRight: "4px",
  opacity: 0.75,
};

// A weapon keyword tag. Known keywords are underlined and show what they do on hover/focus.
export default function WeaponKeyword({ keyword, style }: { keyword: string; style?: CSSProperties }) {
  const [open, setOpen] = useState(false);
  const { keywordTooltips } = useDisplaySettings();
  const explanation = explainKeyword(keyword);

  if (!explanation || !keywordTooltips) return <span style={{ ...BASE_STYLE, ...style }}>{keyword}</span>;

  return (
    <span
      style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span
        tabIndex={0}
        aria-label={`${keyword}: ${explanation}`}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        style={{
          ...BASE_STYLE,
          ...style,
          opacity: open ? 1 : (style?.opacity ?? BASE_STYLE.opacity),
          background: open ? "var(--accent-dim)" : undefined,
          cursor: "help",
          textDecoration: "underline dotted",
          textUnderlineOffset: "2px",
        }}
      >
        {keyword}
      </span>
      {open && (
        <span
          role="tooltip"
          style={{
            position: "absolute",
            bottom: "calc(100% + 6px)",
            left: 0,
            zIndex: 1000,
            width: "220px",
            background: "var(--surface, #1a1a1a)",
            border: "1px solid var(--accent)",
            color: "var(--text)",
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.02em",
            lineHeight: 1.45,
            textTransform: "none",
            padding: "8px 10px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
            whiteSpace: "normal",
            pointerEvents: "none",
          }}
        >
          <span style={{ display: "block", color: "var(--accent)", fontSize: "9px", letterSpacing: "0.12em", marginBottom: "4px" }}>{keyword}</span>
          {explanation}
        </span>
      )}
    </span>
  );
}
