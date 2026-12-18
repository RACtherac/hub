import { useState } from "react";
import { REMOTE_PACK_LEVELS, secretCodeFor, type MekfarmersData, type SecretFeature } from "../../utils/mekfarmers";

// =====================================
// Mekfarmers: secret codes
// =====================================
//
// A button on the Stats board that opens a box for a secret code. Codes turn
// on extra features at a level (see SECRET_CODES in mekfarmers.ts); unlocked
// ones are listed underneath, each with a button to remove it.

interface SecretCodesProps {
    unlocked: MekfarmersData["unlocked"];
    // Returns an error to show, or null when the code worked.
    onRedeem: (code: string) => string | null;
    onRemove: (feature: SecretFeature) => void;
}

export default function SecretCodes({ unlocked, onRedeem, onRemove }: SecretCodesProps) {
    const [open, setOpen] = useState(false);
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const features = (Object.entries(unlocked) as [SecretFeature, number][]).flatMap(([feature, level]) => {
        const entry = secretCodeFor(feature, level);
        return entry ? [entry] : [];
    });

    return (
        <section className="mek-card mek-secret" aria-label="Secret codes">
            <div className="mek-secret-head">
                <h2>Secret codes</h2>
                {!open && (
                    <button type="button" className="dms-button dms-button--ghost" onClick={() => setOpen(true)}>
                        Enter a secret code
                    </button>
                )}
            </div>
            {open && (
                <form
                    className="mek-secret-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        const problem = onRedeem(code);
                        setError(problem ?? "");
                        if (!problem) {
                            setCode("");
                            setOpen(false);
                        }
                    }}
                >
                    <label className="dms-field">
                        <span>Code</span>
                        <input autoFocus value={code} autoComplete="off" spellCheck={false} onChange={(e) => setCode(e.target.value)} />
                    </label>
                    <button type="submit" className="dms-button" disabled={!code.trim()}>
                        Unlock
                    </button>
                    <button
                        type="button"
                        className="dms-button dms-button--ghost"
                        onClick={() => {
                            setOpen(false);
                            setError("");
                        }}
                    >
                        Cancel
                    </button>
                    {error && (
                        <p className="mek-secret-error" role="alert">
                            {error}
                        </p>
                    )}
                </form>
            )}
            {features.length > 0 ? (
                <ul className="mek-secret-list">
                    {features.map((f) => (
                        <li key={f.feature}>
                            <div>
                                <strong>{f.label}.</strong> {f.description}
                                {f.level < REMOTE_PACK_LEVELS && <small> A higher level's code replaces it.</small>}
                            </div>
                            <button type="button" className="dms-link-button" onClick={() => onRemove(f.feature)}>
                                Remove
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                !open && <p className="dms-inspector-help">Nothing unlocked yet.</p>
            )}
        </section>
    );
}
