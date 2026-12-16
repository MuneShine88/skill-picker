var e=`import { SearchThisArea } from "@/shared/ui/patterns/search-this-area/SearchThisArea";

const LISTINGS = [
  { id: "s1", name: "성수 스테이", price: "9.8만", x: 60, y: 45 },
  { id: "s2", name: "뚝섬 게스트하우스", price: "6.4만", x: 150, y: 70 },
  { id: "s3", name: "카페거리 숙소", price: "8.7만", x: 215, y: 40 },
  { id: "s4", name: "연무장 스튜디오", price: "7.5만", x: 110, y: 105 },
  { id: "f1", name: "서울숲 하우스", price: "11.2만", x: 330, y: 50 },
  { id: "f2", name: "숲길 스테이", price: "9.5만", x: 410, y: 85 },
  { id: "f3", name: "한강뷰 룸", price: "13만", x: 480, y: 40 },
  { id: "f4", name: "응봉 게스트하우스", price: "5.8만", x: 530, y: 100 },
  { id: "f5", name: "서울숲 스튜디오", price: "8.1만", x: 370, y: 120 },
];

function Streets() {
  return (
    <svg aria-hidden="true" className="absolute inset-0" width={640} height={150}>
      <path d="M0 80 L640 60" className="stroke-white" strokeWidth={10} />
      <path d="M180 0 L200 150 M440 0 L420 150" className="stroke-white" strokeWidth={6} />
      <path d="M560 0 L640 40" className="stroke-sky-200" strokeWidth={14} />
      <text x={90} y={140} className="fill-emerald-700/60 text-[13px] font-semibold">
        성수동
      </text>
      <text x={455} y={140} className="fill-emerald-700/60 text-[13px] font-semibold">
        서울숲
      </text>
    </svg>
  );
}

export function SearchThisAreaDemo() {
  return (
    <section className="w-[300px] space-y-2">
      <h3 className="text-base font-semibold text-slate-900">숙소 지도</h3>
      <SearchThisArea
        world={{ width: 640, height: 150 }}
        view={{ width: 300, height: 150 }}
        listings={LISTINGS}
        background={<Streets />}
        labels={{
          map: "숙소 지도. 끌거나 화살표 키로 이동",
          searchHere: "이 지역 검색",
          results: "검색 결과",
          count: (count) => \`이 지역 숙소 \${count}개\`,
        }}
      />
    </section>
  );
}
`;export{e as default};