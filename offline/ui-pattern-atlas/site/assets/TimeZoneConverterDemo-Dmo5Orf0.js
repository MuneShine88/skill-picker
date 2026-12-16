var e=`import { TimeZoneConverter } from "@/shared/ui/patterns/time-zone-converter/TimeZoneConverter";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function TimeZoneConverterDemo() {
  return (
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-slate-900">디자인 리뷰 시간 정하기</h3>
      <TimeZoneConverter
        base={{ zone: "Asia/Seoul", label: "서울" }}
        cities={[
          { zone: "America/New_York", label: "뉴욕" },
          { zone: "Europe/London", label: "런던" },
        ]}
        initialDate="2026-12-15"
        initialMinutes={10 * 60}
        labels={{
          date: "날짜 (서울)",
          time: (city) => \`\${city} 시간\`,
          dateText: (time) => \`\${time.month}월 \${time.day}일 (\${WEEKDAYS[time.weekday]})\`,
          previousDay: "전날",
          nextDay: "다음 날",
          outsideHours: "업무 시간 밖",
          gap: (hours) => (hours < 0 ? \`\${-hours}시간 늦음\` : \`\${hours}시간 빠름\`),
        }}
      />
    </section>
  );
}
`;export{e as default};