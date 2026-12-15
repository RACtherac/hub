import { forwardRef, useId, type ReactNode } from "react";
import { tincture, type ChargeId, type Crest, type DivisionId, type OrdinaryId, type ShapeId } from "../../utils/dmCrest";

// =====================================
// Crest maker: drawing a crest
// =====================================
//
// The shield is 200 × 240; a motto adds a ribbon underneath. Everything is
// clipped to the shield's outline, which is drawn last on top.

const CREST_WIDTH = 200;
const CREST_HEIGHT = 240;
const MOTTO_HEIGHT = 48;

const OUTLINE = "#1d1d1f";

const SHAPE_PATHS: Record<ShapeId, string> = {
    heater: "M10 10 H190 V110 C190 170 150 205 100 230 C50 205 10 170 10 110 Z",
    kite: "M100 8 C150 8 186 28 186 68 C186 140 142 194 100 232 C58 194 14 140 14 68 C14 28 50 8 100 8 Z",
    spade: "M12 12 H188 V142 A88 88 0 0 1 12 142 Z",
    round: "M100 25 A95 95 0 1 1 99.99 25 Z",
    lozenge: "M100 6 L192 120 L100 234 L8 120 Z",
};

function division(id: DivisionId, fill: string): ReactNode {
    switch (id) {
        case "perPale":
            return <rect x={100} y={0} width={100} height={240} fill={fill} />;
        case "perFess":
            return <rect x={0} y={118} width={200} height={122} fill={fill} />;
        case "quarterly":
            return <path d="M100 0 H200 V118 H100 Z M0 118 H100 V240 H0 Z" fill={fill} />;
        case "perBend":
            return <polygon points="0,0 200,240 0,240" fill={fill} />;
        case "perBendSinister":
            return <polygon points="200,0 0,240 200,240" fill={fill} />;
        case "perChevron":
            return <polygon points="0,240 0,215 100,105 200,215 200,240" fill={fill} />;
        case "perSaltire":
            return <path d="M0 0 H200 L100 118 Z M0 240 H200 L100 118 Z" fill={fill} />;
        case "paly":
            return <path d={[1, 3, 5].map((i) => `M${(i * 200) / 6} 0 h${200 / 6} v240 h${-200 / 6} Z`).join(" ")} fill={fill} />;
        case "barry":
            return <path d={[1, 3, 5].map((i) => `M0 ${i * 40} h200 v40 h-200 Z`).join(" ")} fill={fill} />;
        case "chequy": {
            const squares: string[] = [];
            for (let row = 0; row < 6; row++) for (let col = 0; col < 5; col++) if ((row + col) % 2) squares.push(`M${col * 40} ${row * 40} h40 v40 h-40 Z`);
            return <path d={squares.join(" ")} fill={fill} />;
        }
        default:
            return null;
    }
}

function ordinary(id: OrdinaryId, fill: string, shape: string): ReactNode {
    const band = { fill: "none", stroke: fill, strokeWidth: 46 };
    switch (id) {
        case "fess":
            return <rect x={0} y={92} width={200} height={54} fill={fill} />;
        case "pale":
            return <rect x={73} y={0} width={54} height={240} fill={fill} />;
        case "bend":
            return <path d="M-10 -12 L210 252" {...band} />;
        case "bendSinister":
            return <path d="M210 -12 L-10 252" {...band} />;
        case "chevron":
            return <path d="M-10 222 L100 108 L210 222" {...band} strokeWidth={40} />;
        case "cross":
            return <path d="M78 0 H122 V98 H200 V142 H122 V240 H78 V142 H0 V98 H78 Z" fill={fill} />;
        case "saltire":
            return <path d="M-10 -12 L210 252 M210 -12 L-10 252" {...band} strokeWidth={40} />;
        case "chief":
            return <rect x={0} y={0} width={200} height={70} fill={fill} />;
        case "pile":
            return <polygon points="55,0 145,0 100,190" fill={fill} />;
        case "bordure":
            return <path d={shape} fill="none" stroke={fill} strokeWidth={34} />;
        default:
            return null;
    }
}

function star(points: number, outer: number, inner: number) {
    const corners: string[] = [];
    for (let i = 0; i < points * 2; i++) {
        const r = i % 2 ? inner : outer;
        const a = (i * Math.PI) / points - Math.PI / 2;
        corners.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`);
    }
    return `M${corners.join(" L")} Z`;
}

// Each charge drawn in a 100 × 100 box.
function charge(id: ChargeId, fill: string): ReactNode {
    const paint = { fill, stroke: OUTLINE, strokeWidth: 2.5, strokeLinejoin: "round" as const };
    switch (id) {
        case "mullet":
            return <path d={star(5, 46, 19)} {...paint} />;
        case "sun":
            return (
                <>
                    <path d={star(12, 47, 30)} {...paint} />
                    <circle cx={50} cy={50} r={22} {...paint} />
                </>
            );
        case "crescent":
            return <path d="M12 38 A40 40 0 1 0 88 38 A38 38 0 0 1 12 38 Z" {...paint} />;
        case "crown":
            return (
                <>
                    <path d="M12 72 L12 30 L31 52 L50 18 L69 52 L88 30 L88 72 Z" {...paint} />
                    <rect x={12} y={72} width={76} height={14} {...paint} />
                </>
            );
        case "tower":
            return (
                <>
                    <path d="M22 36 V16 H33 V25 H44 V16 H56 V25 H67 V16 H78 V36 Z" {...paint} />
                    <rect x={27} y={36} width={46} height={56} {...paint} />
                    <path d="M42 92 V74 A8 8 0 0 1 58 74 V92 Z" fill={OUTLINE} />
                </>
            );
        case "sword":
            return (
                <>
                    <path d="M50 2 L56 12 L56 66 L44 66 L44 12 Z" {...paint} />
                    <rect x={28} y={64} width={44} height={8} rx={2} {...paint} />
                    <rect x={46} y={72} width={8} height={16} {...paint} />
                    <circle cx={50} cy={92} r={6} {...paint} />
                </>
            );
        case "key":
            return (
                <>
                    <path d="M50 4 A18 18 0 1 1 49.99 4 Z M50 14 A8 8 0 1 0 50.01 14 Z" fillRule="evenodd" {...paint} />
                    <path d="M45 39 H55 V94 H45 Z M55 72 H68 V80 H55 Z M55 84 H64 V92 H55 Z" {...paint} />
                </>
            );
        case "hammer":
            return (
                <>
                    <rect x={45} y={34} width={10} height={60} rx={3} {...paint} />
                    <path d="M18 12 H82 V36 H18 Z" {...paint} />
                </>
            );
        case "tree":
            return (
                <>
                    <rect x={44} y={58} width={12} height={36} {...paint} />
                    <path d="M50 6 C66 6 74 18 72 30 C86 32 90 48 82 58 C76 68 62 66 50 64 C38 66 24 68 18 58 C10 48 14 32 28 30 C26 18 34 6 50 6 Z" {...paint} />
                </>
            );
        case "flame":
            return <path d="M50 4 C62 24 82 36 82 60 C82 80 68 96 50 96 C32 96 18 80 18 60 C18 44 30 36 34 20 C40 32 46 36 50 42 C54 30 52 16 50 4 Z" {...paint} />;
        case "heart":
            return <path d="M50 90 C20 66 8 50 8 33 C8 19 20 10 31 10 C40 10 47 16 50 25 C53 16 60 10 69 10 C80 10 92 19 92 33 C92 50 80 66 50 90 Z" {...paint} />;
        case "cross":
            return <path d="M38 6 H62 V38 H94 V62 H62 V94 H38 V62 H6 V38 H38 Z" {...paint} />;
        case "roundel":
            return <circle cx={50} cy={50} r={44} {...paint} />;
        case "lozenge":
            return <path d="M50 4 L88 50 L50 96 L12 50 Z" {...paint} />;
        default:
            return null;
    }
}

// Where 1, 2 or 3 charges go, as [x, y, size] with (x, y) the centre.
const PLACES: Record<1 | 2 | 3, [number, number, number][]> = {
    1: [[100, 112, 86]],
    2: [
        [62, 104, 54],
        [138, 104, 54],
    ],
    3: [
        [60, 74, 50],
        [140, 74, 50],
        [100, 156, 50],
    ],
};

interface CrestSvgProps {
    crest: Crest;
    title?: string;
    className?: string;
}

const CrestSvg = forwardRef<SVGSVGElement, CrestSvgProps>(function CrestSvg({ crest, title, className }, ref) {
    const clip = `dms-crest-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const shape = SHAPE_PATHS[crest.shape];
    const height = CREST_HEIGHT + (crest.motto ? MOTTO_HEIGHT : 0);
    const motto = crest.motto.trim();
    return (
        <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${CREST_WIDTH} ${height}`} width={CREST_WIDTH} height={height} className={className} role="img" aria-label={title ?? "Crest"}>
            {title && <title>{title}</title>}
            <defs>
                <clipPath id={clip}>
                    <path d={shape} />
                </clipPath>
            </defs>
            <g clipPath={`url(#${clip})`}>
                <rect x={0} y={0} width={CREST_WIDTH} height={CREST_HEIGHT} fill={tincture(crest.field).color} />
                {division(crest.division, tincture(crest.field2).color)}
                {ordinary(crest.ordinary, tincture(crest.ordinaryTincture).color, shape)}
                {crest.charge !== "none" &&
                    PLACES[crest.chargeCount].map(([x, y, size], i) => (
                        <g key={i} transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 100})`}>
                            {charge(crest.charge, tincture(crest.chargeTincture).color)}
                        </g>
                    ))}
            </g>
            <path d={shape} fill="none" stroke={OUTLINE} strokeWidth={5} strokeLinejoin="round" />
            {motto && (
                <g>
                    <path d="M6 246 H194 L186 262 L194 278 H6 L14 262 Z" fill="#f1e7cc" stroke={OUTLINE} strokeWidth={2.5} strokeLinejoin="round" />
                    <text x={100} y={263} textAnchor="middle" dominantBaseline="middle" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontSize={Math.min(16, 300 / Math.max(motto.length, 1))} fill={OUTLINE}>
                        {motto}
                    </text>
                </g>
            )}
        </svg>
    );
});

export default CrestSvg;
