import { dayNumber, type Calendar } from "./dmCalendar";
import { formatPrice, tradeRuns } from "./dmEconomy";
import { clockDone, findFaction, stanceInfo } from "./dmFactions";
import { sortedHistory, yearsAgo } from "./dmHistory";
import { findRegion, regionPath } from "./dmRegions";
import { holidaysBetween } from "./dmReligions";
import type { World } from "./dmWorld";

// =====================================
// World Builder: rumours
// =====================================
//
// Tavern talk made from what is going on in the world right now: plans close
// to happening, feuds, who holds what, holidays coming up, old history and
// trade. Some are built on DM-only secrets; those are marked, so the DM can
// decide whether to let them slip.

export type RumourSection = "factions" | "regions" | "religions" | "holidays" | "history" | "economy";

export interface Rumour {
    // Stable for the same fact, so a list can be keyed and filtered.
    id: string;
    text: string;
    // true: it's so. secret: it leaks a DM-only secret.
    truth: "true" | "secret";
    section: RumourSection;
    targetId: string;
    // Regions it is about, to prefer rumours heard nearby.
    regionIds: string[];
}

type Random = () => number;
const pick = <T,>(list: readonly T[], random: Random): T => list[Math.floor(random() * list.length) % list.length];
const name = (value: string, fallback: string) => value.trim() || fallback;
// "Wants the crown." → "wants the crown"
const clause = (value: string) => value.trim().replace(/[.!]+$/, "").replace(/^./, (c) => c.toLowerCase());

/** Every rumour the world can give right now, each with its phrasings to pick from. */
export function rumourSeeds(world: World, calendar?: Calendar): (Omit<Rumour, "text"> & { variants: string[] })[] {
    const seeds: (Omit<Rumour, "text"> & { variants: string[] })[] = [];
    const heldBy = (factionId: string) => world.regions.filter((r) => r.factionId === factionId).map((r) => r.id);

    for (const faction of world.factions) {
        const who = name(faction.name, "a faction");
        const where = heldBy(faction.id);
        for (const clock of faction.clocks) {
            const plan = clause(clock.label || faction.goal || "their plan");
            if (clockDone(clock)) {
                seeds.push({
                    id: `clock-done:${clock.id}`, truth: "true", section: "factions", targetId: faction.id, regionIds: where,
                    variants: [`It's done: ${who} managed to ${plan}, and folk are uneasy about what comes next.`, `Since ${who} pulled it off (${plan}), nothing's been the same.`],
                });
            }
            else if (clock.filled > 0 && clock.filled / clock.segments >= 0.5) {
                seeds.push({
                    id: `clock:${clock.id}`, truth: "true", section: "factions", targetId: faction.id, regionIds: where,
                    variants: [`They say ${who} are close to it now: ${plan}.`, `${who} agents have been busy lately. Something to do with "${plan}".`, `Mark my words, ${who} will ${plan} before the year is out.`],
                });
            }
        }
        for (const relation of faction.relations) {
            const other = findFaction(world, relation.factionId);
            if (!other) continue;
            const them = name(other.name, "their rivals");
            const why = relation.note.trim() ? ` ${relation.note.trim().replace(/([^.!?])$/, "$1.")}` : "";
            if (relation.stance === "war" || relation.stance === "rival") {
                seeds.push({
                    id: `feud:${faction.id}:${other.id}`, truth: "true", section: "factions", targetId: faction.id, regionIds: [...where, ...heldBy(other.id)],
                    variants: [`Bad blood between ${who} and ${them}.${why}`, `Don't mention ${them} where ${who} can hear you.${why}`, `${who} and ${them} are ${stanceInfo(relation.stance).label.toLowerCase()} now, and everyone knows it.${why}`],
                });
            }
            else if (relation.stance === "ally") {
                seeds.push({
                    id: `allies:${faction.id}:${other.id}`, truth: "true", section: "factions", targetId: faction.id, regionIds: where,
                    variants: [`${who} and ${them} have been meeting behind closed doors.`, `Word is ${who} would bleed for ${them}, and the other way round.`],
                });
            }
        }
        if (faction.secret.trim()) {
            seeds.push({
                id: `faction-secret:${faction.id}`, truth: "secret", section: "factions", targetId: faction.id, regionIds: where,
                variants: [`A drunk swore blind that ${who} hide something: ${clause(faction.secret)}.`, `Nobody believes it, but some say ${who} ${clause(faction.secret)}.`],
            });
        }
    }

    for (const region of world.regions) {
        const place = name(region.name, "that place");
        const holder = findFaction(world, region.factionId);
        if (holder) {
            seeds.push({
                id: `held:${region.id}`, truth: "true", section: "regions", targetId: region.id, regionIds: [region.id],
                variants: [`${name(holder.name, "Soldiers")} patrols in ${place} are stopping travellers and asking questions.`, `${place} answers to ${name(holder.name, "new masters")} now. Mind your manners there.`],
            });
        }
        if (region.secret.trim()) {
            seeds.push({
                id: `region-secret:${region.id}`, truth: "secret", section: "regions", targetId: region.id, regionIds: [region.id],
                variants: [`The folk of ${place} keep a secret. Some whisper: ${clause(region.secret)}.`, `Ask in ${place} about it and watch them go quiet: ${clause(region.secret)}.`],
            });
        }
    }

    for (const route of world.routes) {
        if (!route.note.trim()) continue;
        const a = name(findRegion(world, route.from)?.name ?? "", "one place");
        const b = name(findRegion(world, route.to)?.name ?? "", "another");
        seeds.push({
            id: `route:${route.id}`, truth: "true", section: "regions", targetId: route.from, regionIds: [route.from, route.to],
            variants: [`Travellers on the way between ${a} and ${b} warn: ${clause(route.note)}.`],
        });
    }

    for (const religion of world.religions) {
        const faith = name(religion.name, "the temple");
        const where = world.regions.filter((r) => r.religionIds.includes(religion.id)).map((r) => r.id);
        seeds.push({
            id: `faith:${religion.id}`, truth: "true", section: "religions", targetId: religion.id, regionIds: where,
            variants: [`The priests of ${faith} have been preaching louder than ever.`, `${faith} is taking in more pilgrims than it can feed.`],
        });
        if (religion.secret.trim()) {
            seeds.push({
                id: `faith-secret:${religion.id}`, truth: "secret", section: "religions", targetId: religion.id, regionIds: where,
                variants: [`An acolyte of ${faith} let it slip: ${clause(religion.secret)}.`],
            });
        }
    }

    if (calendar) {
        const today = dayNumber(calendar, calendar.today);
        for (const { holiday, date } of holidaysBetween(world, calendar, today - 1, today + 30)) {
            const days = dayNumber(calendar, date) - today;
            seeds.push({
                id: `holiday:${holiday.id}`, truth: "true", section: "holidays", targetId: holiday.id, regionIds: [],
                variants: [`Everyone's getting ready for ${name(holiday.name, "the holiday")}: ${days <= 1 ? "it's tomorrow" : `only ${days} days to go`}.`],
            });
        }
        for (const event of sortedHistory(world.history).filter((e) => e.year <= calendar.today.year).slice(-8)) {
            seeds.push({
                id: `history:${event.id}`, truth: "true", section: "history", targetId: event.id, regionIds: event.regionIds,
                variants: [`Old folk still talk about ${name(event.title, "the old days")}, ${yearsAgo(event.year, calendar.today.year)}.`],
            });
        }
    }

    for (const run of tradeRuns(world, 5)) {
        const to = name(findRegion(world, run.to)?.name ?? "", "the city");
        const from = name(findRegion(world, run.from)?.name ?? "", "where it's made");
        seeds.push({
            id: `trade:${run.good.id}:${run.from}:${run.to}`, truth: "true", section: "economy", targetId: run.good.id, regionIds: [run.from, run.to],
            variants: [`${name(run.good.name, "Cargo")} goes for ${formatPrice(world, run.sell)} in ${to}, and only ${formatPrice(world, run.buy)} in ${from}. Someone's getting rich.`],
        });
    }
    return seeds;
}

/**
 * Some rumours, shuffled. With a region, rumours about that region, the
 * places it lies in or what's inside it come first.
 */
export function pickRumours(world: World, options: { calendar?: Calendar; count?: number; regionId?: string; secrets?: boolean; random?: Random } = {}): Rumour[] {
    const { calendar, count = 6, regionId, secrets = true, random = Math.random } = options;
    const seeds = rumourSeeds(world, calendar).filter((s) => secrets || s.truth !== "secret");
    const nearby = new Set(regionId ? [regionId, ...regionPath(world, regionId).map((r) => r.id), ...world.regions.filter((r) => regionPath(world, r.id).some((p) => p.id === regionId)).map((r) => r.id)] : []);
    const shuffled = seeds.map((s) => ({ s, key: random() + (s.regionIds.some((id) => nearby.has(id)) ? -1 : 0) })).sort((a, b) => a.key - b.key).map((x) => x.s);
    return shuffled.slice(0, count).map(({ variants, ...rest }) => ({ ...rest, text: pick(variants, random) }));
}
