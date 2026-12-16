var e=`import { useState } from "react";

import { FareCalendar, type FareDay } from "@/shared/ui/patterns/fare-calendar/FareCalendar";

const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"];
// Lowest one-way fares (in 만원) from Monday 7 December, three weeks.
const FARES = [
  9.2,
  7.9,
  7.6,
  9.8,
  12.8,
  8.4,
  11.2,
  8.8,
  6.9,
  7.4,
  9.6,
  13.5,
  10.2,
  12.0,
  9.1,
  8.0,
  10.4,
  14.9,
  null,
  11.3,
  9.9,
];
const DAYS: readonly FareDay[] = FARES.map((fare, index) => ({
  date: \`2026-12-\${String(7 + index).padStart(2, "0")}\`,
  price: fare === null ? null : Math.round(fare * 10000),
}));

const won = (price: number) => \`\${price.toLocaleString("ko-KR")}원\`;
const dayText = (day: FareDay, weekday: number) =>
  \`12월 \${Number(day.date.slice(8))}일 (\${WEEKDAYS[weekday]})\`;

export function FareCalendarDemo() {
  const [selected, setSelected] = useState<{ day: FareDay; weekday: number } | null>(null);

  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-base font-semibold text-slate-900">김포 → 김해 · 성인 1명</h3>
      <FareCalendar
        days={DAYS}
        selected={selected?.day.date ?? null}
        onSelect={(day) => setSelected({ day, weekday: DAYS.indexOf(day) % 7 })}
        labels={{
          weekdays: WEEKDAYS,
          previous: "이전 주",
          next: "다음 주",
          lowest: "최저",
          soldOut: "매진",
          shortPrice: (price) => \`\${(price / 10000).toFixed(1)}만\`,
          dayName: (day, weekday, isLowest) =>
            \`\${dayText(day, weekday)}, \${day.price === null ? "매진" : won(day.price)}\${isLowest ? ", 최저가" : ""}\`,
        }}
      />
      <p role="status" className="border-t border-slate-100 pt-2 text-sm text-slate-700">
        {selected?.day.price ? (
          <>
            {dayText(selected.day, selected.weekday)} 출발 ·{" "}
            <strong className="text-slate-900">{won(selected.day.price)}</strong>
          </>
        ) : (
          <span className="text-slate-500">출발일을 고르세요</span>
        )}
      </p>
    </section>
  );
}
`;export{e as default};