var e=`import { useState } from "react";

export interface StayNight {
  /** ISO date of the night, e.g. "2026-12-12" for Saturday night. */
  readonly date: string;
  /** No room is left for this night. */
  readonly soldOut: boolean;
}

export interface StayRange {
  readonly checkIn: number;
  readonly checkOut: number | null;
}

export interface StayAvailabilityLabels {
  /** Weekday names starting on Monday. */
  readonly weekdays: readonly string[];
  readonly soldOut: string;
  readonly checkIn: string;
  readonly checkOut: string;
  readonly reset: string;
  /** Accessible name of a date, e.g. "12월 12일 토요일, 이 날 밤 매진". */
  readonly dayName: (night: StayNight, weekday: number) => string;
  /** Status line for the current step. */
  readonly status: (range: StayRange | null, lastCheckOut: number | null) => string;
}

export interface StayAvailabilityProps {
  /** Consecutive dates starting on a Monday. */
  readonly nights: readonly StayNight[];
  readonly onChange?: (range: StayRange | null) => void;
  readonly labels: StayAvailabilityLabels;
}

/**
 * Check-in/check-out picker that follows room inventory night by night. After a check-in
 * date is picked, only check-out dates reachable without crossing a sold-out night stay
 * enabled: a sold-out Saturday night still allows a Saturday check-out, but not Sunday.
 */
export function StayAvailability({ nights, onChange, labels }: StayAvailabilityProps) {
  const [range, setRange] = useState<StayRange | null>(null);
  const choosingCheckOut = range !== null && range.checkOut === null;

  // Last date you can check out on when checking in on \`checkIn\`: the morning after the
  // first sold-out night, or the last date shown.
  function lastCheckOutFrom(checkIn: number) {
    let index = checkIn;
    while (index < nights.length - 1 && !nights[index]!.soldOut) index += 1;
    return index;
  }
  const lastCheckOut = choosingCheckOut ? lastCheckOutFrom(range.checkIn) : null;

  function canCheckIn(index: number) {
    return !nights[index]!.soldOut && index < nights.length - 1;
  }

  function isEnabled(index: number) {
    if (choosingCheckOut) return index > range.checkIn && index <= lastCheckOut!;
    return canCheckIn(index);
  }

  function pick(index: number) {
    const next: StayRange = choosingCheckOut
      ? { checkIn: range.checkIn, checkOut: index }
      : { checkIn: index, checkOut: null };
    setRange(next);
    onChange?.(next);
  }

  function reset() {
    setRange(null);
    onChange?.(null);
  }

  return (
    <div className="space-y-2 text-sm">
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
        {nights.map((night, index) => {
          const isCheckIn = range?.checkIn === index;
          const isCheckOut = range?.checkOut === index;
          const isInside =
            range?.checkOut != null && index > range.checkIn && index < range.checkOut;
          const tone =
            isCheckIn || isCheckOut
              ? "border-slate-900 bg-slate-900 text-white"
              : isInside
                ? "border-slate-200 bg-slate-100"
                : "border-slate-200 hover:border-slate-400";
          return (
            <button
              key={night.date}
              type="button"
              disabled={!isEnabled(index) && !isCheckIn && !isCheckOut}
              aria-pressed={isCheckIn || isCheckOut}
              aria-label={labels.dayName(night, index % 7)}
              // Pressing a chosen end again starts over.
              onClick={() =>
                (isCheckIn && choosingCheckOut) || isCheckOut ? reset() : pick(index)
              }
              className={\`flex h-11 flex-col items-center justify-center rounded-md border text-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none disabled:border-slate-100 disabled:bg-white disabled:text-slate-300 \${tone}\`}
            >
              <span className="font-medium tabular-nums">{Number(night.date.slice(8))}</span>
              <span className="text-[10px] leading-3">
                {isCheckIn
                  ? labels.checkIn
                  : isCheckOut
                    ? labels.checkOut
                    : night.soldOut
                      ? labels.soldOut
                      : ""}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2">
        <p role="status" className="text-slate-700">
          {labels.status(range, lastCheckOut)}
        </p>
        <button
          type="button"
          disabled={range === null}
          onClick={reset}
          className="shrink-0 rounded-md px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300 disabled:hover:bg-transparent"
        >
          {labels.reset}
        </button>
      </div>
    </div>
  );
}
`;export{e as default};