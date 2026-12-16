var e=`import { WaypointReorder } from "@/shared/ui/patterns/waypoint-reorder/WaypointReorder";

const STOPS = [
  { id: "stay", name: "숙소", x: 20, y: 125 },
  { id: "cafe", name: "카페", x: 40, y: 40 },
  { id: "museum", name: "미술관", x: 110, y: 60 },
  { id: "dinner", name: "식당", x: 100, y: 130 },
];

export function WaypointReorderDemo() {
  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">
      <h3 className="text-base font-semibold text-slate-900">성수동 하루 일정</h3>
      <WaypointReorder
        stops={STOPS}
        mapSize={{ width: 130, height: 150 }}
        initialSelectedId="cafe"
        minutesBetween={(from, to) => Math.round(Math.hypot(to.x - from.x, to.y - from.y) / 6)}
        labels={{
          map: "일정 지도",
          list: "방문 순서",
          handle: (name) => \`\${name} 순서 바꾸기. 위아래 화살표로 이동\`,
          leg: (minutes) => \`도보 \${minutes}분\`,
          total: (minutes) => \`총 도보 \${minutes}분\`,
        }}
      />
    </section>
  );
}
`;export{e as default};