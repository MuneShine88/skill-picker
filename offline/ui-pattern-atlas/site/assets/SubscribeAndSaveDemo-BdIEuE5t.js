var e=`import { SubscribeAndSave } from "@/shared/ui/patterns/subscribe-and-save/SubscribeAndSave";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function SubscribeAndSaveDemo() {
  return (
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-slate-900">성수 로스터리 원두 500g</h3>
      <SubscribeAndSave
        price={18000}
        discountRate={10}
        intervals={[1, 2, 4]}
        initialWeeks={2}
        firstDelivery="2026-12-03"
        labels={{
          once: "한 번 구매",
          subscribe: "정기 배송",
          discount: (rate) => \`\${rate}% 할인\`,
          every: "배송 주기",
          weeks: (weeks) => \`\${weeks}주\`,
          dateText: ({ month, day, weekday }) => \`\${month}월 \${day}일 (\${WEEKDAYS[weekday]})\`,
          schedule: (dates) => \`다음 배송 \${dates.join(", ")}\`,
          perFourWeeks: (total) => \`4주에 \${total}\`,
          terms: "배송 3일 전까지 건너뛰거나 해지할 수 있어요",
          buyOnce: (price) => \`구매하기 · \${price}\`,
          start: (price) => \`정기 배송 시작 · \${price}\`,
        }}
      />
    </section>
  );
}
`;export{e as default};