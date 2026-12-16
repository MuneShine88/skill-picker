var e=`const STEPS: readonly (readonly [Intl.RelativeTimeFormatUnit, number])[] = [
  ["year", 60 * 60 * 24 * 365],
  ["month", 60 * 60 * 24 * 30],
  ["week", 60 * 60 * 24 * 7],
  ["day", 60 * 60 * 24],
  ["hour", 60 * 60],
  ["minute", 60],
];

/** "5분 전", "어제", "3주 전"… in the given locale; under a minute it returns \`justNow\`. */
export function formatRelativeTime(date: Date, now: Date, locale: string, justNow: string) {
  const seconds = Math.round((date.getTime() - now.getTime()) / 1000);
  const format = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  for (const [unit, size] of STEPS) {
    if (Math.abs(seconds) >= size) return format.format(Math.trunc(seconds / size), unit);
  }
  return justNow;
}

export interface RelativeTimeProps {
  readonly date: Date;
  /** The moment to count from. Pass it in so a list shares one clock and tests stay stable. */
  readonly now: Date;
  readonly locale?: string;
  /** Text for anything under a minute old. */
  readonly justNow?: string;
  /** Show the exact date and time instead, e.g. after the reader asks for it. */
  readonly exact?: boolean;
}

/**
 * A time written relative to now ("5분 전"). It renders \`<time>\` with the machine-readable date,
 * and the exact time is in its title so it is never more than a hover or a tap away.
 */
export function RelativeTime({
  date,
  now,
  locale = "ko-KR",
  justNow = "방금 전",
  exact = false,
}: RelativeTimeProps) {
  const exactText = new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
  return (
    <time dateTime={date.toISOString()} title={exactText}>
      {exact ? exactText : formatRelativeTime(date, now, locale, justNow)}
    </time>
  );
}
`;export{e as default};