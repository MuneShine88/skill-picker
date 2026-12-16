var e=`import { useState } from "react";

export interface FareDay {
  /** ISO date, e.g. "2026-12-12". */
  readonly date: string;
  /** Lowest fare that day, or null when sold out. */
  readonly price: number | null;
}

export interface FareCalendarLabels {
  /** Weekday names starting on Monday, e.g. ["월", "화", …]. */
  readonly weekdays: readonly string[];
  readonly previous: string;
  readonly next: string;
  readonly lowest: string;
  readonly soldOut: string;
  /** Short price for a cell, e.g. 84000 → "8.4만". */
  readonly shortPrice: (price: number) => string;
  /** Accessible name of a day, e.g. "12월 12일 토요일, 84,000원". */
  readonly dayName: (day: FareDay, weekday: number, isLowest: boolean) => string;
}

export interface FareCalendarProps {
  /** Consecutive days starting on a Monday, a whole number of weeks. */
  readonly days: readonly FareDay[];
  readonly weeksPerPage?: number;
  readonly selected: string | null;
  readonly onSelect: (day: FareDay) => void;
  readonly labels: FareCalendarLabels;
}

/**
 * Date picker that shows each day's lowest fare before anything is pressed, so people can
 * compare days at a glance. The cheapest day on the page is marked in words as well as
 * colour, sold-out days stay visible but disabled, and the arrows move a week at a time.
 */
export function FareCalendar({
  days,
  weeksPerPage = 2,
  selected,
  onSelect,
  labels,
}: FareCalendarProps) {
  const [firstWeek, setFirstWeek] = useState(0);
  const totalWeeks = Math.ceil(days.length / 7);
  const page = days.slice(firstWeek * 7, (firstWeek + weeksPerPage) * 7);
  const prices = page.flatMap((day) => (day.price === null ? [] : [day.price]));
  const lowest = prices.length > 0 ? Math.min(...prices) : null;
  const arrow =
    "grid size-7 place-items-center rounded-md text-slate-600 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300 disabled:hover:bg-transparent";

  return (
    <div className="space-y-1.5 text-sm">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label={labels.previous}
          disabled={firstWeek === 0}
          onClick={() => setFirstWeek((week) => week - 1)}
          className={arrow}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <p className="text-xs text-slate-500 tabular-nums">
          {page[0]?.date.slice(5).replace("-", ".")} –{" "}
          {page.at(-1)?.date.slice(5).replace("-", ".")}
        </p>
        <button
          type="button"
          aria-label={labels.next}
          disabled={firstWeek + weeksPerPage >= totalWeeks}
          onClick={() => setFirstWeek((week) => week + 1)}
          className={arrow}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {labels.weekdays.map((weekday, index) => (
          <span
            key={weekday}
            aria-hidden="true"
            className={\`text-[11px] \${index === 5 ? "text-blue-600" : index === 6 ? "text-rose-600" : "text-slate-500"}\`}
          >
            {weekday}
          </span>
        ))}
        {page.map((day, index) => {
          const weekday = index % 7;
          const isLowest = day.price !== null && day.price === lowest;
          const isSelected = day.date === selected;
          return (
            <button
              key={day.date}
              type="button"
              disabled={day.price === null}
              aria-pressed={isSelected}
              aria-label={labels.dayName(day, weekday, isLowest)}
              onClick={() => onSelect(day)}
              className={\`relative flex h-11 flex-col items-center justify-center rounded-md border text-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none \${isSelected ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 hover:border-slate-400"} disabled:border-slate-100 disabled:text-slate-300\`}
            >
              <span className="font-medium tabular-nums">{Number(day.date.slice(8))}</span>
              <span
                className={\`text-[10px] tabular-nums \${isSelected ? "text-white" : isLowest ? "font-semibold text-emerald-700" : "text-slate-500"}\`}
              >
                {day.price === null ? labels.soldOut : labels.shortPrice(day.price)}
              </span>
              {isLowest && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 rounded-sm bg-emerald-600 px-1 text-[9px] leading-3 text-white"
                >
                  {labels.lowest}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
`;export{e as default};