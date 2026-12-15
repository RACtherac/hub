import { useRef, useState, type ReactNode } from "react";
import { resizeImageToDataUrl } from "../../utils/imageResize";

// =====================================
// World Builder: symbol or crest box
// =====================================
//
// Upload a picture (kept small, with a see-through background), or type a
// symbol such as an emoji instead (unless allowText is false: then it's a
// picture button only). Used for holy symbols and faction crests.

interface SymbolPickerProps {
    label: string;
    symbol: string;
    image: string;
    placeholder: string;
    // Describes the uploaded picture, e.g. "Crest of the Iron Crown".
    alt: string;
    onChange: (fields: { symbol?: string; symbolImage?: string }) => void;
    // False for a picture only, with no text box.
    allowText?: boolean;
    // More buttons next to Change / Remove.
    children?: ReactNode;
}

export default function SymbolPicker({ label, symbol, image, placeholder, alt, onChange, allowText = true, children }: SymbolPickerProps) {
    const input = useRef<HTMLInputElement>(null);
    const [error, setError] = useState("");

    async function upload(file: File | undefined) {
        if (!file) return;
        setError("");
        try {
            onChange({ symbolImage: await resizeImageToDataUrl(file, 160, 0.9, true) });
        } catch (e) {
            setError(e instanceof Error ? e.message : "That image couldn't be used.");
        }
    }

    return (
        <div className={allowText ? "dms-field dms-religion-symbol" : "dms-field dms-religion-symbol dms-faction-crest-field"}>
            <span>{label}</span>
            {image ? (
                <button type="button" className="dms-religion-symbol-box" title="Change the picture" onClick={() => input.current?.click()}>
                    <img src={image} alt={alt} />
                </button>
            ) : !allowText ? (
                <button type="button" className="dms-religion-symbol-box dms-religion-symbol-box--empty" onClick={() => input.current?.click()}>
                    🖼<small>Add image</small>
                </button>
            ) : (
                <input value={symbol} placeholder={placeholder} maxLength={4} aria-label={label} onChange={(e) => onChange({ symbol: e.target.value })} />
            )}
            <div className="dms-religion-symbol-actions">
                <button type="button" className="dms-link-button" onClick={() => input.current?.click()}>
                    {image ? "Change" : allowText ? "🖼 Image" : "Upload"}
                </button>
                {image && (
                    <button type="button" className="dms-link-button" onClick={() => onChange({ symbolImage: "" })}>
                        Remove
                    </button>
                )}
                {children}
            </div>
            <input
                ref={input}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                    void upload(e.target.files?.[0]);
                    e.target.value = "";
                }}
            />
            {error && <small className="dms-religion-symbol-error">{error}</small>}
        </div>
    );
}

// A symbol or crest in a line of text: the picture, else the typed symbol, else nothing.
export function InlineSymbol({ symbol, image }: { symbol: string; image: string }) {
    if (image) return <img className="dms-religion-symbol-img" src={image} alt="" />;
    return symbol ? <>{symbol} </> : null;
}
