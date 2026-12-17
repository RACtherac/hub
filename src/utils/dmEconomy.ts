import { findRegion, quickestRoute, regionPath, type TravelPlan } from "./dmRegions";
import type { World } from "./dmWorld";
import { makeId } from "./makeId";

// =====================================
// World Builder: economy
// =====================================
//
// Currencies, trade goods and what each region makes and wants. Prices are in
// base units (what one of the currency worth 1 is worth). Where a good is
// made it is cheap, where it is wanted it is dear, and a region with no say
// of its own follows the region it lies in. Trade runs pair a maker with a
// buyer along the world's routes.

export interface Currency {
    id: string;
    name: string;
    symbol: string;
    // Worth in base units: 1 for the base coin, 10 for one worth ten of it.
    value: number;
    notes: string;
    // A picture of the coin (or shell, bead, bar...), kept small.
    image: string;
    // Where it's used: regions (and everything inside them) and factions
    // (and the regions they hold). Both empty means used everywhere.
    regionIds: string[];
    factionIds: string[];
}

export interface TradeGood {
    id: string;
    name: string;
    // What the price is for: "barrel", "bolt", "head".
    unit: string;
    // The usual price in base units.
    price: number;
    notes: string;
}

export type Market = "produces" | "needs" | "";

// Price where it is made, and where it is wanted, as part of the usual price.
export const PRODUCED_FACTOR = 0.6;
export const NEEDED_FACTOR = 1.6;

export function createCurrency(fields: Partial<Currency> = {}): Currency {
    return { id: makeId(), name: "New coin", symbol: "", value: 1, notes: "", image: "", regionIds: [], factionIds: [], ...fields };
}

export function createGood(fields: Partial<TradeGood> = {}): TradeGood {
    return { id: makeId(), name: "New good", unit: "", price: 1, notes: "", ...fields };
}

// ---- Reading saved data

const text = (value: unknown) => (typeof value === "string" ? value : "");
const records = (value: unknown) => (Array.isArray(value) ? value : []).filter((v): v is Record<string, unknown> => !!v && typeof v === "object");
const positive = (value: unknown, fallback: number) => (typeof value === "number" && Number.isFinite(value) && value > 0 ? value : fallback);

const knownIds = (value: unknown, known: Set<string> | undefined) =>
    [...new Set((Array.isArray(value) ? value : []).filter((id): id is string => typeof id === "string" && (!known || known.has(id))))];

export function normalizeCurrencies(value: unknown, known?: { regions: Set<string>; factions: Set<string> }): Currency[] {
    const currencies: Currency[] = [];
    for (const c of records(value)) {
        const id = text(c.id);
        if (!id || currencies.some((x) => x.id === id)) continue;
        currencies.push({
            id,
            name: text(c.name),
            symbol: text(c.symbol),
            value: positive(c.value, 1),
            notes: text(c.notes),
            image: text(c.image).startsWith("data:image/") ? text(c.image) : "",
            regionIds: knownIds(c.regionIds, known?.regions),
            factionIds: knownIds(c.factionIds, known?.factions),
        });
    }
    return currencies;
}

export function normalizeGoods(value: unknown): TradeGood[] {
    const goods: TradeGood[] = [];
    for (const g of records(value)) {
        const id = text(g.id);
        if (!id || goods.some((x) => x.id === id)) continue;
        goods.push({ id, name: text(g.name), unit: text(g.unit), price: positive(g.price, 1), notes: text(g.notes) });
    }
    return goods;
}

// ---- Changing

export const addCurrency = (world: World, currency: Currency): World => ({ ...world, currencies: [...world.currencies, currency] });
export const updateCurrency = (world: World, id: string, fields: Partial<Omit<Currency, "id">>): World =>
    ({ ...world, currencies: world.currencies.map((c) => (c.id === id ? { ...c, ...fields } : c)) });
export const removeCurrency = (world: World, id: string): World => ({ ...world, currencies: world.currencies.filter((c) => c.id !== id) });

export const addGood = (world: World, good: TradeGood): World => ({ ...world, goods: [...world.goods, good] });
export const updateGood = (world: World, id: string, fields: Partial<Omit<TradeGood, "id">>): World =>
    ({ ...world, goods: world.goods.map((g) => (g.id === id ? { ...g, ...fields } : g)) });
/** Also takes it off every region's made and wanted lists. */
export const removeGood = (world: World, id: string): World => ({
    ...world,
    goods: world.goods.filter((g) => g.id !== id),
    regions: world.regions.map((r) => ({ ...r, produces: r.produces.filter((x) => x !== id), needs: r.needs.filter((x) => x !== id) })),
});

export const findGood = (world: World, id: string | null | undefined) => (id ? world.goods.find((g) => g.id === id) : undefined);
export const sortedGoods = (goods: readonly TradeGood[]) => [...goods].sort((a, b) => (a.name || "Untitled").localeCompare(b.name || "Untitled"));
/** Cheapest first. */
/** True when a coin is tied to no region and no faction, so it's used everywhere. */
export const usedEverywhere = (currency: Currency) => !currency.regionIds.length && !currency.factionIds.length;

/**
 * The coins used in a region: ones tied to it or to a region it lies in, ones
 * tied to the faction holding it (or holding a region it lies in), and ones
 * used everywhere.
 */
export function currenciesIn(world: World, regionId: string): Currency[] {
    const path = [findRegion(world, regionId), ...regionPath(world, regionId)].filter((r): r is NonNullable<typeof r> => !!r);
    const regionIds = new Set(path.map((r) => r.id));
    const factionIds = new Set(path.map((r) => r.factionId).filter(Boolean));
    return sortedCurrencies(world.currencies).filter(
        (c) => usedEverywhere(c) || c.regionIds.some((id) => regionIds.has(id)) || c.factionIds.some((id) => factionIds.has(id)),
    );
}

/** The coins a faction uses. */
export const currenciesOfFaction = (world: World, factionId: string) => sortedCurrencies(world.currencies).filter((c) => c.factionIds.includes(factionId));

export const sortedCurrencies = (currencies: readonly Currency[]) => [...currencies].sort((a, b) => a.value - b.value || a.name.localeCompare(b.name));

/** Makes a region make a good, want it, or neither. */
export function setMarket(world: World, regionId: string, goodId: string, market: Market): World {
    return {
        ...world,
        regions: world.regions.map((r) => {
            if (r.id !== regionId) return r;
            const produces = r.produces.filter((x) => x !== goodId);
            const needs = r.needs.filter((x) => x !== goodId);
            if (market === "produces") produces.push(goodId);
            if (market === "needs") needs.push(goodId);
            return { ...r, produces, needs };
        }),
    };
}

// ---- Prices

/** What a region itself says about a good. */
export function ownMarket(world: World, regionId: string, goodId: string): Market {
    const region = findRegion(world, regionId);
    if (!region) return "";
    if (region.produces.includes(goodId)) return "produces";
    if (region.needs.includes(goodId)) return "needs";
    return "";
}

/** A region's market for a good: its own, or the nearest region it lies in that has one. */
export function marketOf(world: World, regionId: string, goodId: string): Market {
    for (const id of [regionId, ...regionPath(world, regionId).reverse().map((r) => r.id)]) {
        const market = ownMarket(world, id, goodId);
        if (market) return market;
    }
    return "";
}

export function priceAt(world: World, good: TradeGood, regionId: string): number {
    const market = marketOf(world, regionId, good.id);
    return good.price * (market === "produces" ? PRODUCED_FACTOR : market === "needs" ? NEEDED_FACTOR : 1);
}

/** "12 gp" in the biggest coin that makes at least one, or a plain number with no currencies. */
export function formatPrice(world: World, amount: number): string {
    const coins = sortedCurrencies(world.currencies);
    const round = (n: number) => (n >= 10 ? Math.round(n).toString() : (Math.round(n * 10) / 10).toString());
    if (!coins.length) return round(amount);
    const coin = [...coins].reverse().find((c) => amount / c.value >= 1) ?? coins[0];
    return `${round(amount / coin.value)} ${coin.symbol || coin.name || "coins"}`;
}

export interface TradeRun {
    good: TradeGood;
    from: string;
    to: string;
    buy: number;
    sell: number;
    plan: TravelPlan;
    // Profit for one unit, and per day on the road.
    profit: number;
    perDay: number;
}

/** Best trips first: buy where a good is made, sell where it is wanted, by the quickest route. */
export function tradeRuns(world: World, limit = 10): TradeRun[] {
    const runs: TradeRun[] = [];
    for (const good of world.goods) {
        const makers = world.regions.filter((r) => r.produces.includes(good.id));
        const buyers = world.regions.filter((r) => r.needs.includes(good.id));
        for (const from of makers) {
            for (const to of buyers) {
                if (from.id === to.id) continue;
                const plan = quickestRoute(world, from.id, to.id);
                if (!plan) continue;
                const buy = priceAt(world, good, from.id);
                const sell = priceAt(world, good, to.id);
                const profit = sell - buy;
                if (profit <= 0) continue;
                runs.push({ good, from: from.id, to: to.id, buy, sell, plan, profit, perDay: profit / Math.max(plan.days, 0.25) });
            }
        }
    }
    return runs.sort((a, b) => b.perDay - a.perDay).slice(0, limit);
}
