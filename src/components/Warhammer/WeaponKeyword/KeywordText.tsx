import { splitKeywords } from "../../../data/warhammer/weaponKeywords";
import WeaponKeyword from "./WeaponKeyword";

const INLINE_STYLE = {
  fontSize: "inherit",
  padding: "0 4px",
  marginRight: 0,
  opacity: 0.9,
};

// Ability text with any known keywords highlighted, each with a hover explanation.
// Line breaks in the text are kept, so long rules can be split into points.
export default function KeywordText({ text }: { text: string }) {
  return (
    <span style={{ whiteSpace: "pre-line" }}>
      {splitKeywords(text).map((part, i) =>
        "keyword" in part
          ? <WeaponKeyword key={i} keyword={part.keyword} style={INLINE_STYLE} />
          : <span key={i}>{part.text}</span>
      )}
    </span>
  );
}
