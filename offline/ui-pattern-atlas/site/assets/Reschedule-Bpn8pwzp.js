var e=`import { useId, useState } from "react";

export interface RescheduleDay {
  readonly id: string;
  readonly label: string;
  /** Short chip text, e.g. "12 토". */
  readonly short: string;
  /** Extra charge for this day, e.g. weekend pricing. */
  readonly surcharge?: number;
  /** Times already taken on this day. */
  readonly taken: readonly string[];
}

export interface Booking {
  readonly dayId: string;
  readonly time: string;
}

export interface RescheduleLabels {
  readonly current: string;
  readonly day: string;
  readonly time: string;
  readonly currentSlot: string;
  readonly pick: string;
  /** From → to line, with the price change: (from, to, surcharge change) => string. */
  readonly change: (from: string, to: string, extra: number) => string;
  readonly confirm: (to: string) => string;
  readonly choose: string;
  readonly moved: (to: string) => string;
}

export interface RescheduleProps {
  readonly days: readonly RescheduleDay[];
  readonly times: readonly string[];
  readonly booking: Booking;
  readonly labels: RescheduleLabels;
  readonly onConfirm?: (booking: Booking) => void;
}

/**
 * Moves an existing booking to another slot. The current booking stays on screen and stays
 * booked until the new slot is confirmed; the change line shows from and to with any price
 * difference before the button, and the current slot is marked rather than offered.
 */
export function Reschedule({ days, times, booking: initial, labels, onConfirm }: RescheduleProps) {
  const id = useId();
  const [booking, setBooking] = useState(initial);
  const [dayId, setDayId] = useState(initial.dayId);
  const [time, setTime] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const dayOf = (target: string) => days.find((day) => day.id === target)!;
  const day = dayOf(dayId);
  const from = \`\${dayOf(booking.dayId).label} \${booking.time}\`;
  const to = time ? \`\${day.label} \${time}\` : "";
  const extra = (day.surcharge ?? 0) - (dayOf(booking.dayId).surcharge ?? 0);

  return (
    <div className="space-y-2 text-sm">
      <p className="flex justify-between rounded-lg bg-slate-50 px-3 py-2">
        <span className="text-xs text-slate-500">{labels.current}</span>
        <span className="font-semibold text-slate-900 tabular-nums">{from}</span>
      </p>

      <fieldset>
        <legend className="mb-1 text-xs text-slate-500">{labels.day}</legend>
        <div className="grid grid-cols-4 gap-1">
          {days.map((option) => (
            <label
              key={option.id}
              className="cursor-pointer rounded-md border border-slate-300 py-1 text-center text-xs has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
            >
              <input
                type="radio"
                name={\`\${id}-day\`}
                checked={option.id === dayId}
                onChange={() => {
                  setDayId(option.id);
                  setTime(null);
                }}
                className="sr-only"
              />
              {option.short}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-1 text-xs text-slate-500">{labels.time}</legend>
        <div className="grid grid-cols-3 gap-1">
          {times.map((option) => {
            const isCurrent = dayId === booking.dayId && option === booking.time;
            const taken = day.taken.includes(option);
            return (
              <label
                key={option}
                className={\`relative rounded-md border py-1 text-center text-xs tabular-nums \${
                  isCurrent
                    ? "border-dashed border-slate-400 text-slate-500"
                    : taken
                      ? "border-slate-100 text-slate-300 line-through"
                      : "cursor-pointer border-slate-300 has-checked:border-blue-600 has-checked:bg-blue-50 has-checked:font-semibold has-checked:text-blue-700 has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
                }\`}
              >
                <input
                  type="radio"
                  name={\`\${id}-time\`}
                  disabled={isCurrent || taken}
                  checked={option === time}
                  onChange={() => {
                    setTime(option);
                    setMessage("");
                  }}
                  className="sr-only"
                />
                {option}
                {isCurrent ? <span className="text-[10px]"> · {labels.currentSlot}</span> : null}
              </label>
            );
          })}
        </div>
      </fieldset>

      <p role="status" className="min-h-8 text-xs text-slate-700">
        {message || (time ? labels.change(from, to, extra) : labels.pick)}
      </p>

      <button
        type="button"
        disabled={!time}
        onClick={() => {
          if (!time) return;
          const next = { dayId, time };
          setBooking(next);
          setTime(null);
          setMessage(labels.moved(to));
          onConfirm?.(next);
        }}
        className="w-full rounded-lg bg-slate-900 py-2 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"
      >
        {time ? labels.confirm(to) : labels.choose}
      </button>
    </div>
  );
}
`;export{e as default};