import { useEffect, useId, useMemo, useState } from "react";
import type { Loadout } from "../../utils/mekfarmers";
import { buildMekModel, projectSegments } from "./mekModel";

// =====================================
// Mekfarmers: the mek on a vector screen
// =====================================
//
// An 80s sci-fi computer display: the mek as a green 3D wireframe that slowly
// turns above a grid floor, with glowing lines, scanlines and HUD text. The
// model is built from the installed parts (mekModel.ts), so every part looks
// different. It stands still for people who ask for reduced motion.

const TURN_SECONDS = 24;
const FRAME_MS = 40;
const START_ANGLE = 0.6;

function useTurningAngle(): number {
    const [angle, setAngle] = useState(START_ANGLE);
    useEffect(() => {
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
        let frame = 0;
        let last = 0;
        const start = performance.now();
        const tick = (now: number) => {
            if (now - last >= FRAME_MS) {
                last = now;
                setAngle(START_ANGLE + ((now - start) / 1000 / TURN_SECONDS) * Math.PI * 2);
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, []);
    return angle;
}

export default function MekSprite({ loadout, color, title }: { loadout: Loadout; color: string; title: string }) {
    const model = useMemo(() => buildMekModel(loadout), [loadout]);
    const angle = useTurningAngle();
    const glow = `mek-glow-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const degrees = Math.round((((angle * 180) / Math.PI) % 360 + 360) % 360);

    return (
        <div className="mek-screen">
            <svg viewBox="0 0 200 200" className="mek-sprite" role="img" aria-label={title}>
                <title>{title}</title>
                <defs>
                    <filter id={glow} x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="1.2" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>
                <g filter={`url(#${glow})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d={projectSegments(model.floor, angle)} className="mek-line-floor" />
                    <path d={projectSegments(model.faint, angle)} className="mek-line-faint" />
                    <path d={projectSegments(model.main, angle)} className="mek-line" />
                    <path d={projectSegments(model.bright, angle)} className="mek-line-bright" />
                </g>
                <g className="mek-hud">
                    <rect x={8} y={9} width={5} height={5} fill={color} />
                    <text x={16} y={14}>{title.toUpperCase().slice(0, 26)}</text>
                    <text x={8} y={192}>SYS OK</text>
                    <text x={192} y={192} textAnchor="end">
                        ROT {String(degrees).padStart(3, "0")}°
                    </text>
                    <path d="M4 22 V4 H22 M178 4 H196 V22 M196 178 V196 H178 M22 196 H4 V178" className="mek-hud-frame" />
                </g>
            </svg>
        </div>
    );
}
