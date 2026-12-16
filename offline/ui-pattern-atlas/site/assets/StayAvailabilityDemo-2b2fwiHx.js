var e=`import { StayAvailability } from "@/shared/ui/patterns/stay-availability/StayAvailability";

const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"];
// Two weeks from Monday 7 December; both Saturday nights are sold out.
const NIGHTS = Array.from({ length: 14 }, (_, index) => {
  const day = 7 + index;
  return { date: \`2026-12-\${String(day).padStart(2, "0")}\`, soldOut: day === 12 || day === 19 };
});

const dateText = (index: number) =>
  \`\${Number(NIGHTS[index]!.date.slice(8))}일 (\${WEEKDAYS[index % 7]})\`;

export function StayAvailabilityDemo() {
  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-base font-semibold text-slate-900">성수 스테이 · 2명</h3>
      <StayAvailability
        nights={NIGHTS}
        labels={{
          weekdays: WEEKDAYS,
          soldOut: "매진",
          checkIn: "체크인",
          checkOut: "체크아웃",
          reset: "다시 고르기",
          dayName: (night, weekday) =>
            \`12월 \${Number(night.date.slice(8))}일 \${WEEKDAYS[weekday]}요일\${night.soldOut ? ", 이 날 밤 매진" : ""}\`,
          status: (range, lastCheckOut) => {
            if (range === null) return "체크인 날짜를 고르세요";
            if (range.checkOut === null) {
              return \`체크아웃은 \${dateText(lastCheckOut ?? range.checkIn)}까지 가능해요\`;
            }
            const nights = range.checkOut - range.checkIn;
            return \`12월 \${dateText(range.checkIn)} – \${dateText(range.checkOut)} · \${nights}박\`;
          },
        }}
      />
    </section>
  );
}
`;export{e as default};