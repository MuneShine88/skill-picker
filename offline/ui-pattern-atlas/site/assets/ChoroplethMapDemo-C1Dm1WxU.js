var e=`import { ChoroplethMap } from "@/shared/ui/patterns/choropleth-map/ChoroplethMap";

// Seoul's 25 districts as tiles placed roughly where they are: [name, column, row, orders].
const DISTRICTS = [
  ["은평구", 2, 0, 31],
  ["강북구", 4, 0, 22],
  ["도봉구", 5, 0, 18],
  ["노원구", 6, 0, 34],
  ["서대문구", 2, 1, 26],
  ["종로구", 3, 1, 15],
  ["성북구", 4, 1, 29],
  ["동대문구", 5, 1, 27],
  ["중랑구", 6, 1, 24],
  ["강서구", 0, 2, 44],
  ["마포구", 2, 2, 47],
  ["중구", 3, 2, 19],
  ["성동구", 4, 2, 33],
  ["광진구", 5, 2, 36],
  ["강동구", 6, 2, 38],
  ["양천구", 0, 3, 35],
  ["영등포구", 1, 3, 45],
  ["동작구", 2, 3, 32],
  ["용산구", 3, 3, 25],
  ["구로구", 0, 4, 30],
  ["금천구", 1, 4, null],
  ["관악구", 2, 4, 41],
  ["서초구", 3, 4, 52],
  ["강남구", 4, 4, 58],
  ["송파구", 5, 4, 55],
] as const;

const REGIONS = DISTRICTS.map(([name, col, row, value]) => ({ id: name, name, col, row, value }));
const BREAKS = [20, 30, 40, 50];
const RANGES: readonly (readonly [number, number | null])[] = [
  [0, 20],
  [20, 30],
  [30, 40],
  [40, 50],
  [50, null],
];

function rangeText([from, to]: readonly [number, number | null]) {
  return to === null ? \`\${from}천 이상\` : \`\${from}–\${to}천\`;
}

export function ChoroplethMapDemo() {
  return (
    <section className="w-80 rounded-xl border border-slate-200 bg-white p-3">
      <ChoroplethMap
        regions={REGIONS}
        breaks={BREAKS}
        labels={{
          title: "구별 배달 주문 (11월)",
          legend: "주문 수 구간",
          noData: "자료 없음",
          hint: "화살표 키로 구 이동",
          step: rangeText,
          readout: (region, step) =>
            region.value === null || step === null
              ? \`\${region.name} · 자료 없음\`
              : \`\${region.name} · \${region.value}천 건 · \${rangeText(RANGES[step]!)} 구간\`,
        }}
      />
    </section>
  );
}
`;export{e as default};