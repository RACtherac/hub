import {
    NEEDED_FACTOR,
    PRODUCED_FACTOR,
    addCurrency,
    addGood,
    createCurrency,
    createGood,
    formatPrice,
    marketOf,
    ownMarket,
    priceAt,
    removeCurrency,
    removeGood,
    setMarket,
    sortedCurrencies,
    sortedGoods,
    tradeRuns,
    updateCurrency,
    updateGood,
    usedEverywhere,
    type Currency,
    type Market,
} from "../../utils/dmEconomy";
import { sortedFactions } from "../../utils/dmFactions";
import { findRegion, formatDays, regionTree } from "../../utils/dmRegions";
import type { World } from "../../utils/dmWorld";
import SymbolPicker from "./SymbolPicker";
import { ToggleChips } from "./WorldLinks";
import { useWorldNav } from "./worldNav";

// =====================================
// World Builder: Economy section
// =====================================
//
// Coins (with a picture, and the regions and factions that use them), trade goods, which regions make and want each good, and the most
// profitable trade runs along the world's routes.

interface EconomyViewProps {
    world: World;
    onChangeWorld: (change: (world: World) => World) => void;
}

const MARKETS: { value: Market; label: string; short: string }[] = [
    { value: "", label: "Neither", short: "·" },
    { value: "produces", label: "Makes it (cheap)", short: "makes" },
    { value: "needs", label: "Wants it (dear)", short: "wants" },
];

const number = (value: string, fallback: number) => {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : fallback;
};

export default function EconomyView({ world, onChangeWorld }: EconomyViewProps) {
    const { openRegion } = useWorldNav();
    const coins = sortedCurrencies(world.currencies);
    const goods = sortedGoods(world.goods);
    const regions = regionTree(world);
    const runs = tradeRuns(world, 8);
    const name = (id: string) => findRegion(world, id)?.name || "Untitled region";

    return (
        <div className="dms-economy">
            <div className="dms-economy-top">
                {/* ---------------- Coins ---------------- */}
                <section className="dms-inspector-section" aria-label="Coins">
                    <span className="dms-subtitle">Coins</span>
                    <p className="dms-inspector-help">
                        Worth is counted in your smallest coin, which is worth 1. Prices below use these. Tie a coin to the regions or factions that use it, or
                        leave both empty for a coin used everywhere.
                    </p>
                    {coins.length > 0 && (
                        <ul className="dms-coin-list">
                            {coins.map((c) => (
                                <CoinCard key={c.id} coin={c} world={world} onChange={(fields) => onChangeWorld((w) => updateCurrency(w, c.id, fields))} onRemove={() => onChangeWorld((w) => removeCurrency(w, c.id))} />
                            ))}
                        </ul>
                    )}
                    <div className="dms-inspector-buttons">
                        <button
                            type="button"
                            className="dms-button dms-button--ghost"
                            onClick={() => onChangeWorld((w) => addCurrency(w, createCurrency(coins.length ? { name: "New coin", value: coins[coins.length - 1].value * 10 } : { name: "Copper", symbol: "cp", value: 1 })))}
                        >
                            + Coin
                        </button>
                        {coins.length === 0 && (
                            <button
                                type="button"
                                className="dms-button dms-button--ghost"
                                onClick={() =>
                                    onChangeWorld((w) => [
                                        createCurrency({ name: "Copper", symbol: "cp", value: 1 }),
                                        createCurrency({ name: "Silver", symbol: "sp", value: 10 }),
                                        createCurrency({ name: "Gold", symbol: "gp", value: 100 }),
                                    ].reduce(addCurrency, w))
                                }
                            >
                                Use copper, silver, gold
                            </button>
                        )}
                    </div>
                </section>

                {/* ---------------- Goods ---------------- */}
                <section className="dms-inspector-section" aria-label="Trade goods">
                    <span className="dms-subtitle">Trade goods</span>
                    <p className="dms-inspector-help">The usual price, in your smallest coin. Where it's made it costs {Math.round(PRODUCED_FACTOR * 100)}%, where it's wanted {Math.round(NEEDED_FACTOR * 100)}%.</p>
                    {goods.length > 0 && (
                        <table className="dms-economy-table">
                            <thead>
                                <tr><th>Good</th><th>Per</th><th>Price</th><th aria-label="Remove" /></tr>
                            </thead>
                            <tbody>
                                {goods.map((g) => (
                                    <tr key={g.id}>
                                        <td><input aria-label="Good" value={g.name} onChange={(e) => onChangeWorld((w) => updateGood(w, g.id, { name: e.target.value }))} /></td>
                                        <td><input aria-label="Unit" className="dms-economy-short" value={g.unit} placeholder="barrel" onChange={(e) => onChangeWorld((w) => updateGood(w, g.id, { unit: e.target.value }))} /></td>
                                        <td>
                                            <input
                                                aria-label={`Price of ${g.name || "this good"}`}
                                                className="dms-economy-short"
                                                type="number"
                                                min={0.01}
                                                step="any"
                                                value={g.price}
                                                onChange={(e) => onChangeWorld((w) => updateGood(w, g.id, { price: number(e.target.value, g.price) }))}
                                            />
                                            <small> {formatPrice(world, g.price)}</small>
                                        </td>
                                        <td>
                                            <button type="button" className="dms-icon-button" aria-label={`Remove ${g.name || "good"}`} title="Remove" onClick={() => onChangeWorld((w) => removeGood(w, g.id))}>×</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                    <div className="dms-inspector-buttons">
                        <button type="button" className="dms-button dms-button--ghost" onClick={() => onChangeWorld((w) => addGood(w, createGood({ name: `Good ${w.goods.length + 1}` })))}>
                            + Good
                        </button>
                    </div>
                </section>
            </div>

            {/* ---------------- Markets ---------------- */}
            <section className="dms-inspector-section" aria-label="Markets">
                <span className="dms-subtitle">Who makes and wants what</span>
                {goods.length === 0 || regions.length === 0 ? (
                    <p className="dms-inspector-help">Add trade goods here and regions in the Regions section to set what each place makes and wants.</p>
                ) : (
                    <div className="dms-economy-scroll">
                        <table className="dms-economy-table dms-economy-markets">
                            <thead>
                                <tr>
                                    <th>Region</th>
                                    {goods.map((g) => <th key={g.id}>{g.name || "Untitled"}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {regions.map(({ region, depth }) => (
                                    <tr key={region.id}>
                                        <th scope="row" style={{ paddingLeft: `${0.4 + Math.min(depth, 6) * 0.8}rem` }}>
                                            <button type="button" className="dms-link-button" onClick={() => openRegion(region.id)}>{region.name || "Untitled region"}</button>
                                        </th>
                                        {goods.map((g) => {
                                            const own = ownMarket(world, region.id, g.id);
                                            const inherited = !own ? marketOf(world, region.id, g.id) : "";
                                            return (
                                                <td key={g.id} className={own ? `dms-market dms-market-${own}` : inherited ? `dms-market dms-market-${inherited} dms-market-inherited` : "dms-market"}>
                                                    <select
                                                        aria-label={`${region.name || "Region"} and ${g.name || "good"}`}
                                                        value={own}
                                                        onChange={(e) => onChangeWorld((w) => setMarket(w, region.id, g.id, e.target.value as Market))}
                                                    >
                                                        {MARKETS.map((m) => (
                                                            <option key={m.value} value={m.value}>
                                                                {m.value === "" && inherited ? `like where it lies (${MARKETS.find((x) => x.value === inherited)?.short})` : m.short}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <small>{formatPrice(world, priceAt(world, g, region.id))}</small>
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {/* ---------------- Trade runs ---------------- */}
            <section className="dms-inspector-section" aria-label="Trade runs">
                <span className="dms-subtitle">Best trade runs</span>
                {runs.length === 0 ? (
                    <p className="dms-inspector-help">
                        Mark where a good is made and where it's wanted, and join those places with routes. The best runs show here: good for merchant
                        NPCs, caravan jobs and smugglers.
                    </p>
                ) : (
                    <ol className="dms-trade-runs">
                        {runs.map((run) => (
                            <li key={`${run.good.id}-${run.from}-${run.to}`}>
                                <strong>{run.good.name || "Untitled good"}</strong>{" "}
                                <button type="button" className="dms-link-button" onClick={() => openRegion(run.from)}>{name(run.from)}</button>
                                {" → "}
                                <button type="button" className="dms-link-button" onClick={() => openRegion(run.to)}>{name(run.to)}</button>
                                <small>
                                    {" "}buy {formatPrice(world, run.buy)}, sell {formatPrice(world, run.sell)}{run.good.unit && ` per ${run.good.unit}`} · {formatDays(run.plan.days)} ·{" "}
                                    +{formatPrice(world, run.perDay)} a day
                                </small>
                            </li>
                        ))}
                    </ol>
                )}
            </section>
        </div>
    );
}

// One coin: its picture, name, symbol and worth, and where it's used.
function CoinCard({ coin, world, onChange, onRemove }: { coin: Currency; world: World; onChange: (fields: Partial<Omit<Currency, "id">>) => void; onRemove: () => void }) {
    const regions = regionTree(world).map(({ region, depth }) => ({ id: region.id, label: `${"· ".repeat(depth)}${region.name || "Untitled region"}` }));
    const factions = sortedFactions(world.factions).map((f) => ({ id: f.id, label: f.name || "Untitled faction" }));
    const where = [
        ...coin.regionIds.map((id) => findRegion(world, id)?.name).filter(Boolean),
        ...coin.factionIds.map((id) => world.factions.find((f) => f.id === id)?.name).filter(Boolean),
    ];
    return (
        <li className="dms-coin">
            <SymbolPicker
                label="Picture"
                symbol=""
                image={coin.image}
                placeholder=""
                alt={`Picture of ${coin.name || "this coin"}`}
                allowText={false}
                onChange={({ symbolImage = "" }) => onChange({ image: symbolImage })}
            />
            <div className="dms-coin-body">
                <div className="dms-coin-row">
                    <label className="dms-field">
                        <span>Name</span>
                        <input value={coin.name} onChange={(e) => onChange({ name: e.target.value })} />
                    </label>
                    <label className="dms-field dms-coin-short">
                        <span>Symbol</span>
                        <input value={coin.symbol} placeholder="gp" onChange={(e) => onChange({ symbol: e.target.value })} />
                    </label>
                    <label className="dms-field dms-coin-short">
                        <span>Worth</span>
                        <input type="number" min={0.01} step="any" value={coin.value} onChange={(e) => onChange({ value: number(e.target.value, coin.value) })} />
                    </label>
                    <button type="button" className="dms-icon-button" aria-label={`Remove ${coin.name || "coin"}`} title="Remove" onClick={onRemove}>×</button>
                </div>
                <details className="dms-coin-where">
                    <summary>Used in: {usedEverywhere(coin) ? "everywhere" : where.join(", ")}</summary>
                    <span className="dms-subtitle">Regions</span>
                    <ToggleChips label={`Regions using ${coin.name || "this coin"}`} items={regions} selected={coin.regionIds} onChange={(regionIds) => onChange({ regionIds })} empty="No regions yet." />
                    <span className="dms-subtitle">Factions</span>
                    <ToggleChips label={`Factions using ${coin.name || "this coin"}`} items={factions} selected={coin.factionIds} onChange={(factionIds) => onChange({ factionIds })} empty="No factions yet." />
                </details>
            </div>
        </li>
    );
}
