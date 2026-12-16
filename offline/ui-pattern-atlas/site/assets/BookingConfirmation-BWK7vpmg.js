var e=`import { useId, useState } from "react";

export interface BookingDetail {
  readonly label: string;
  readonly value: string;
}

export interface BookingConfirmationLabels {
  readonly title: string;
  readonly codeLabel: string;
  readonly copy: string;
  readonly copied: string;
  /** Shown when the clipboard is blocked; the number stays on screen to copy by hand. */
  readonly copyFailed: string;
  readonly addToCalendar: string;
}

export interface BookingConfirmationProps {
  readonly code: string;
  readonly details: readonly BookingDetail[];
  /** The deadline for a free cancellation, or what happens if the guest cancels. */
  readonly policy: string;
  readonly labels: BookingConfirmationLabels;
  readonly onAddToCalendar: () => void;
}

/** A one-event calendar file (RFC 5545) that phone and desktop calendars can open. */
export function buildIcs(event: {
  readonly uid: string;
  readonly title: string;
  readonly location: string;
  /** YYYYMMDD; an all-day event that ends the morning of \`end\`. */
  readonly start: string;
  readonly end: string;
}): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//booking-confirmation//EN",
    "BEGIN:VEVENT",
    \`UID:\${event.uid}\`,
    \`DTSTART;VALUE=DATE:\${event.start}\`,
    \`DTEND;VALUE=DATE:\${event.end}\`,
    \`SUMMARY:\${event.title}\`,
    \`LOCATION:\${event.location}\`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\\r\\n");
}

/**
 * The page after a booking goes through: the booking number to quote, what was booked, the
 * cancellation deadline, and a way to put the stay in the guest's own calendar.
 */
export function BookingConfirmation({
  code,
  details,
  policy,
  labels,
  onAddToCalendar,
}: BookingConfirmationProps) {
  const titleId = useId();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <section
      aria-labelledby={titleId}
      className="space-y-4 rounded-2xl border border-slate-200 p-5"
    >
      <h3 id={titleId} className="text-lg font-semibold text-slate-900">
        {labels.title}
      </h3>
      <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2">
        <div>
          <p className="text-xs text-slate-500">{labels.codeLabel}</p>
          <p className="font-mono text-base font-semibold tracking-wider text-slate-900">{code}</p>
        </div>
        <button
          type="button"
          onClick={() => void copy()}
          className="rounded-md border border-slate-300 bg-white px-3 py-1 text-sm hover:border-slate-900"
        >
          <span aria-live="polite">
            {copyState === "copied"
              ? labels.copied
              : copyState === "failed"
                ? labels.copyFailed
                : labels.copy}
          </span>
        </button>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
        {details.map((detail) => (
          <div key={detail.label} className="contents">
            <dt className="text-slate-500">{detail.label}</dt>
            <dd className="text-slate-900">{detail.value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-emerald-700">{policy}</p>
      <button
        type="button"
        onClick={onAddToCalendar}
        className="w-full rounded-lg border border-slate-300 py-2 text-sm font-medium text-slate-900 hover:border-slate-900"
      >
        {labels.addToCalendar}
      </button>
    </section>
  );
}
`;export{e as default};