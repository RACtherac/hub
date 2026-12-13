import ConfirmButton from "../DmScreen/ConfirmButton";
import { formatDate, type Calendar } from "../../utils/dmCalendar";
import {
    addHoliday,
    createHoliday,
    holidayDate,
    removeHoliday,
    sortedHolidays,
    sortedReligions,
    updateHoliday,
    type Holiday,
} from "../../utils/dmReligions";
import type { World } from "../../utils/dmWorld";

// =====================================
// World Builder: Holidays section
// =====================================
//
// Every holiday in the world, civic ones and religions' holy days, in the
// order they come in the year. They show on the DM screen calendar of each
// campaign set in this world.

interface HolidaysViewProps {
    world: World;
    calendar: Calendar;
    calendarName: string;
    onChangeWorld: (change: (world: World) => World) => void;
    onOpenReligion: (religionId: string) => void;
}

export default function HolidaysView({ world, calendar, calendarName, onChangeWorld, onOpenReligion }: HolidaysViewProps) {
    const holidays = sortedHolidays(world.holidays);
    return (
        <div className="dms-holidays">
            <p className="dms-inspector-help">
                Holidays come round every year on the same day, and show on the DM screen calendar of every campaign in this world. Months are
                from {calendarName}.
            </p>
            {holidays.length === 0 ? (
                <p className="dms-empty">No holidays yet. Add festivals, market days and remembrance days here, and holy days on a religion.</p>
            ) : (
                <ul className="dms-holiday-list">
                    {holidays.map((holiday) => (
                        <HolidayRow
                            key={holiday.id}
                            holiday={holiday}
                            world={world}
                            calendar={calendar}
                            showReligion
                            onChangeWorld={onChangeWorld}
                            onOpenReligion={onOpenReligion}
                        />
                    ))}
                </ul>
            )}
            <button
                type="button"
                className="dms-button dms-button--ghost"
                onClick={() => onChangeWorld((w) => addHoliday(w, createHoliday({ month: calendar.today.month, day: calendar.today.day })))}
            >
                + New holiday
            </button>
        </div>
    );
}

interface HolidayRowProps {
    holiday: Holiday;
    world: World;
    calendar: Calendar;
    // Show the "belongs to" picker; a religion's own list leaves it out.
    showReligion?: boolean;
    onChangeWorld: (change: (world: World) => World) => void;
    onOpenReligion?: (religionId: string) => void;
}

export function HolidayRow({ holiday, world, calendar, showReligion = false, onChangeWorld, onOpenReligion }: HolidayRowProps) {
    const set = (fields: Partial<Omit<Holiday, "id">>) => onChangeWorld((w) => updateHoliday(w, holiday.id, fields));
    const month = calendar.months[holiday.month];
    const next = holidayDate(calendar, holiday, calendar.today.year);
    const religion = world.religions.find((r) => r.id === holiday.religionId);

    return (
        <li className="dms-holiday" style={{ borderLeftColor: religion?.color ?? "var(--dms-time)" }}>
            <div className="dms-holiday-head">
                <input className="dms-holiday-name" aria-label="Holiday" value={holiday.name} onChange={(e) => set({ name: e.target.value })} />
                <ConfirmButton label="Remove" confirmLabel="Click again" onConfirm={() => onChangeWorld((w) => removeHoliday(w, holiday.id))} />
            </div>
            <div className="dms-holiday-when">
                <input
                    aria-label="Day"
                    inputMode="numeric"
                    className="dms-holiday-day"
                    value={holiday.day}
                    onChange={(e) => {
                        const day = Number.parseInt(e.target.value, 10);
                        if (Number.isFinite(day)) set({ day: Math.max(1, Math.min(month?.days ?? 999, day)) });
                    }}
                />
                <select aria-label="Month" value={holiday.month} onChange={(e) => set({ month: Number(e.target.value) })}>
                    {calendar.months.map((m, i) => <option key={i} value={i}>{m.name}</option>)}
                    {!month && <option value={holiday.month}>Month {holiday.month + 1} (not on this calendar)</option>}
                </select>
                {showReligion && (
                    <select aria-label="Belongs to" value={holiday.religionId} onChange={(e) => set({ religionId: e.target.value })}>
                        <option value="">🎉 Civic holiday</option>
                        {sortedReligions(world.religions).map((r) => <option key={r.id} value={r.id}>🕯 {r.name || "Untitled religion"}</option>)}
                    </select>
                )}
                {showReligion && religion && onOpenReligion && (
                    <button type="button" className="dms-link-button" onClick={() => onOpenReligion(religion.id)}>Open religion →</button>
                )}
            </div>
            {next && <small className="dms-inspector-help">This year: {formatDate(calendar, next)}</small>}
            <textarea
                rows={2}
                aria-label="How it is kept"
                className="dms-holiday-description"
                value={holiday.description}
                placeholder="How it is kept: feasts, fasts, processions, what's forbidden…"
                onChange={(e) => set({ description: e.target.value })}
            />
        </li>
    );
}
