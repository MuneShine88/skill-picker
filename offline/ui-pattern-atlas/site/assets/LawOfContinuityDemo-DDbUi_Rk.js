var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

type Layout = "bent" | "straight";

type Station = {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly labelX: number;
  readonly labelY: number;
  readonly anchor: "start" | "middle";
};

const MAPS: Record<
  Layout,
  { readonly line2: string; readonly bundang: string; readonly stations: readonly Station[] }
> = {
  bent: {
    line2: "M 30 25 L 120 55 L 210 25",
    bundang: "M 30 85 L 120 55 L 210 85",
    stations: [
      { name: "역삼", x: 30, y: 25, labelX: 30, labelY: 14, anchor: "middle" },
      { name: "삼성", x: 210, y: 25, labelX: 210, labelY: 14, anchor: "middle" },
      { name: "선정릉", x: 30, y: 85, labelX: 30, labelY: 104, anchor: "middle" },
      { name: "한티", x: 210, y: 85, labelX: 210, labelY: 104, anchor: "middle" },
      { name: "선릉", x: 120, y: 55, labelX: 120, labelY: 76, anchor: "middle" },
    ],
  },
  straight: {
    line2: "M 20 55 L 220 55",
    bundang: "M 120 8 L 120 102",
    stations: [
      { name: "역삼", x: 40, y: 55, labelX: 40, labelY: 45, anchor: "middle" },
      { name: "삼성", x: 200, y: 55, labelX: 200, labelY: 45, anchor: "middle" },
      { name: "선정릉", x: 120, y: 18, labelX: 129, labelY: 21, anchor: "start" },
      { name: "한티", x: 120, y: 92, labelX: 129, labelY: 95, anchor: "start" },
      { name: "선릉", x: 120, y: 55, labelX: 129, labelY: 48, anchor: "start" },
    ],
  },
};

function SubwayMap({
  layout,
  highlight,
}: {
  readonly layout: Layout;
  readonly highlight: boolean;
}) {
  const map = MAPS[layout];
  return (
    <svg
      viewBox="0 0 240 110"
      role="img"
      aria-label={
        layout === "bent"
          ? "2호선과 수인분당선이 선릉역에서 꺾여 만나는 노선도"
          : "2호선과 수인분당선이 선릉역을 곧게 지나 교차하는 노선도"
      }
      className="h-24 w-full rounded-md bg-stone-100"
    >
      <g aria-hidden="true">
        <rect x="6" y="6" width="53" height="31" rx="5" fill="#dbead8" />
        <path
          d="M-5 39 L245 75 M63 -10 L28 120 M166 -10 L143 120 M-5 93 L245 20"
          fill="none"
          stroke="white"
          strokeWidth="7"
        />
      </g>
      <path d={map.bundang} fill="none" stroke="#cbd5e1" strokeWidth="4" strokeLinejoin="round" />
      <path
        d={map.line2}
        fill="none"
        stroke={highlight ? "#16a34a" : "#cbd5e1"}
        strokeWidth={highlight ? 5 : 4}
        strokeLinejoin="round"
      />
      {map.stations.map((station) => (
        <g key={station.name}>
          <circle
            cx={station.x}
            cy={station.y}
            r="4"
            fill="white"
            stroke="#64748b"
            strokeWidth="2"
          />
          <text
            x={station.labelX}
            y={station.labelY}
            textAnchor={station.anchor}
            fontSize="11"
            fill="#334155"
          >
            {station.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

function LawOfContinuityServiceExample() {
  const [on, setOn] = useState(false);
  const [highlight, setHighlight] = useState(false);

  return (
    <ServiceExampleFrame
      service="구글 지도"
      labels={["역에서 꺾임", "곧게 교차"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setHighlight(false);
      }}
      status={
        !on
          ? highlight
            ? "2호선은 삼성으로 꺾이는데, 곧게 이어지는 역삼–한티가 한 노선처럼 보여요"
            : "두 노선이 선릉에서 꺾여 만나 어느 선이 어디로 이어지는지 헷갈려요"
          : highlight
            ? "곧게 이어진 선을 따라 역삼에서 삼성까지 2호선이 한 번에 읽혀요"
            : "두 노선이 선릉을 곧게 지나 교차점에서도 각각 한 줄로 이어져 보여요"
      }
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px]">
          <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-slate-700">
            <b className="mr-1 text-blue-600">⌕</b>선릉역 주변 노선
          </span>
          <button
            type="button"
            aria-pressed={highlight}
            onClick={() => setHighlight((current) => !current)}
            className={\`cursor-pointer rounded px-2 py-0.5 text-[10px] font-semibold text-white \${
              highlight ? "bg-green-700" : "bg-blue-700"
            }\`}
          >
            2호선 보기
          </button>
        </div>
        <SubwayMap layout={on ? "straight" : "bent"} highlight={highlight} />
      </div>
    </ServiceExampleFrame>
  );
}

function LawOfContinuityCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "흩어진 단계",
        note: "단계가 두 줄로 흩어져 어떤 순서로 읽을지 헷갈려요",
        content: (
          <>
            <p className="text-sm font-bold">배송 단계</p>
            <DiffMark label="두 줄로 흩어진 단계" className="mt-2.5">
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[11px] text-slate-700">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  주문 확인
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  상품 준비
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  배송 중
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  도착
                </span>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "한 줄로 이음",
        note: "한 선으로 이어져 있어 순서대로 따라 읽어요",
        content: (
          <>
            <p className="text-sm font-bold">배송 단계</p>
            <DiffMark label="한 선 위에 이은 단계" className="mt-2.5">
              <div className="relative flex justify-between text-[11px] text-slate-700">
                <div className="absolute top-1 right-5 left-5 h-0.5 bg-blue-200" />
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>주문 확인</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>상품 준비</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>배송 중</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  <span>도착</span>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function LawOfContinuityDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-continuity"
      serviceLabel="구글 지도 예시"
      serviceDemo={<LawOfContinuityServiceExample />}
      compareDemo={<LawOfContinuityCompare />}
    />
  );
}
`;export{e as default};