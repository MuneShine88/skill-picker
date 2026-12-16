var e=`import { Reschedule } from "@/shared/ui/patterns/reschedule/Reschedule";

const DAYS = [
  { id: "fri", label: "12월 11일 (금)", short: "11 금", taken: ["13:00", "16:00"] },
  {
    id: "sat",
    label: "12월 12일 (토)",
    short: "12 토",
    surcharge: 3000,
    taken: ["10:00", "14:00", "15:00"],
  },
  {
    id: "sun",
    label: "12월 13일 (일)",
    short: "13 일",
    surcharge: 3000,
    taken: ["11:00", "13:00", "16:00"],
  },
  { id: "mon", label: "12월 14일 (월)", short: "14 월", taken: [] },
];
const TIMES = ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

export function RescheduleDemo() {
  return (
    <section className="w-80 rounded-xl border border-slate-200 bg-white p-3">
      <Reschedule
        days={DAYS}
        times={TIMES}
        booking={{ dayId: "fri", time: "15:00" }}
        labels={{
          current: "성수 헤어 · 커트 · 지수",
          day: "날짜",
          time: "시간",
          currentSlot: "지금",
          pick: "새 시간을 고르세요. 바꾸기 전까지 지금 예약은 그대로예요",
          change: (from, to, extra) =>
            \`\${from} → \${to} · \${
              extra > 0
                ? \`주말 요금 +\${extra.toLocaleString("ko-KR")}원\`
                : extra < 0
                  ? \`\${(-extra).toLocaleString("ko-KR")}원 돌려받음\`
                  : "요금 그대로"
            }\`,
          confirm: (to) => \`\${to}으로 변경\`,
          choose: "새 시간을 고르세요",
          moved: (to) => \`예약을 \${to}으로 옮겼어요\`,
        }}
      />
    </section>
  );
}
`;export{e as default};