var e=`import { useId, useState } from "react";

export interface ZoneCity {
  /** IANA time zone, e.g. "America/New_York". */
  readonly zone: string;
  readonly label: string;
}

export interface LocalTime {
  readonly year: number;
  readonly month: number;
  readonly day: number;
  /** 0 = Sunday. */
  readonly weekday: number;
  readonly minutes: number;
}

export interface TimeZoneConverterLabels {
  readonly date: string;
  /** Name of the time slider, e.g. (city) => \`\${city} 시간\`. */
  readonly time: (city: string) => string;
  readonly dateText: (time: LocalTime) => string;
  readonly previousDay: string;
  readonly nextDay: string;
  readonly outsideHours: string;
  /** Gap from the base city in hours, e.g. -14 => "14시간 늦음". */
  readonly gap: (hours: number) => string;
}

export interface TimeZoneConverterProps {
  readonly base: ZoneCity;
  readonly cities: readonly ZoneCity[];
  /** "YYYY-MM-DD" in the base city. */
  readonly initialDate: string;
  /** Minutes after midnight in the base city. */
  readonly initialMinutes: number;
  /** Working hours as [start, end) in hours, e.g. [9, 18]. */
  readonly workHours?: readonly [number, number];
  readonly labels: TimeZoneConverterLabels;
}

const STEP = 30;

function localTime(instant: number, zone: string): LocalTime {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(instant)
      .map((part) => [part.type, Number(part.value)]),
  ) as Record<string, number>;
  const { year = 0, month = 1, day = 1, hour = 0, minute = 0 } = parts;
  return {
    year,
    month,
    day,
    weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay(),
    minutes: hour * 60 + minute,
  };
}

/** Wall-clock time as if it were UTC, for comparing days and gaps between zones. */
function asUtc(time: LocalTime) {
  return Date.UTC(time.year, time.month - 1, time.day) + time.minutes * 60_000;
}

/** The instant when the clock in \`zone\` shows this date and time; follows daylight saving. */
export function instantAt(date: string, minutes: number, zone: string) {
  const [year = 0, month = 1, day = 1] = date.split("-").map(Number);
  const wall = Date.UTC(year, month - 1, day) + minutes * 60_000;
  let instant = wall;
  for (let pass = 0; pass < 2; pass += 1) {
    instant = wall - (asUtc(localTime(instant, zone)) - instant);
  }
  return instant;
}

export function clock(minutes: number) {
  return \`\${String(Math.floor(minutes / 60)).padStart(2, "0")}:\${String(minutes % 60).padStart(2, "0")}\`;
}

/**
 * Time picker for one city that shows the same moment in other cities as the slider moves.
 * Each city says when the date differs from the base city and when the time falls outside
 * working hours, and the gap follows daylight saving for the chosen date.
 */
export function TimeZoneConverter({
  base,
  cities,
  initialDate,
  initialMinutes,
  workHours = [9, 18],
  labels,
}: TimeZoneConverterProps) {
  const id = useId();
  const [date, setDate] = useState(initialDate);
  const [minutes, setMinutes] = useState(initialMinutes);
  const instant = instantAt(date, minutes, base.zone);
  const baseTime = localTime(instant, base.zone);
  const working = (time: LocalTime) =>
    time.minutes >= workHours[0] * 60 && time.minutes < workHours[1] * 60;

  return (
    <div className="space-y-3 text-sm">
      <div className="flex items-end gap-3">
        <label className="grid gap-1 text-xs text-slate-500">
          {labels.date}
          <input
            type="date"
            value={date}
            onChange={(event) => event.target.value && setDate(event.target.value)}
            className="rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          />
        </label>
        <output
          htmlFor={\`\${id}-time\`}
          className="pb-1 text-lg font-semibold text-slate-900 tabular-nums"
        >
          {base.label} {clock(minutes)}
        </output>
      </div>
      <input
        id={\`\${id}-time\`}
        type="range"
        min={0}
        max={24 * 60 - STEP}
        step={STEP}
        value={minutes}
        aria-label={labels.time(base.label)}
        aria-valuetext={\`\${base.label} \${clock(minutes)}\`}
        onChange={(event) => setMinutes(Number(event.target.value))}
        className="w-full accent-slate-900"
      />
      <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">
        {cities.map((city) => {
          const time = localTime(instant, city.zone);
          const days = Math.round(
            (Date.UTC(time.year, time.month - 1, time.day) -
              Date.UTC(baseTime.year, baseTime.month - 1, baseTime.day)) /
              86_400_000,
          );
          const gap = (asUtc(time) - asUtc(baseTime)) / 3_600_000;
          return (
            <li key={city.zone} className="flex items-center justify-between gap-2 px-3 py-2">
              <span>
                <span className="font-medium text-slate-900">{city.label}</span>{" "}
                <span className="text-xs text-slate-500">{labels.gap(gap)}</span>
              </span>
              <span className="text-right">
                <span className="block font-semibold text-slate-900 tabular-nums">
                  {clock(time.minutes)}
                </span>
                <span className="block text-xs text-slate-500">
                  {labels.dateText(time)}
                  {days < 0 ? \` · \${labels.previousDay}\` : days > 0 ? \` · \${labels.nextDay}\` : ""}
                  {working(time) ? (
                    ""
                  ) : (
                    <span className="text-amber-700"> · {labels.outsideHours}</span>
                  )}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
`;export{e as default};