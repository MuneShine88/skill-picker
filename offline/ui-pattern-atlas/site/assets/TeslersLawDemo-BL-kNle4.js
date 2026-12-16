var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const RECENT = ["성수역", "서울숲"];

function TeslersLawServiceExample() {
  const [on, setOn] = useState(false);
  const [destination, setDestination] = useState("");

  return (
    <ServiceExampleFrame
      service="우버"
      labels={["직접 입력", "자동 감지"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setDestination("");
      }}
      status={
        !on
          ? "출발지와 상세 위치를 사용자가 전부 입력하면 호출까지 단계가 길어져요"
          : destination
            ? \`출발지는 앱이 채우고 \${destination}만 골라 호출했어요\`
            : "출발지 파악은 앱이 맡아 목적지 한 칸만 남았어요"
      }
    >
      {on ? (
        <div className="space-y-1.5">
          <p className="text-[11px] text-emerald-700">현재 위치 자동 감지 · 강남역 2번 출구</p>
          <p
            className={\`rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-semibold \${
              destination ? "text-slate-900" : "text-slate-400"
            }\`}
          >
            {destination || "어디로 갈까요?"}
          </p>
          {destination ? (
            <p className="rounded-md bg-slate-900 px-2.5 py-1.5 text-[11px] text-white">
              우버 X 호출 중 · 4분 뒤 도착
            </p>
          ) : (
            <div className="flex gap-1.5">
              {RECENT.map((place) => (
                <button
                  key={place}
                  type="button"
                  onClick={() => setDestination(place)}
                  className="cursor-pointer rounded-full bg-white px-2.5 py-1 text-[11px] ring-1 ring-slate-200"
                >
                  {place}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-1 text-[11px] text-slate-600">
          <p className="rounded border border-slate-300 bg-white px-2 py-1">출발 시·구·동 입력</p>
          <p className="rounded border border-slate-300 bg-white px-2 py-1">출발 상세 위치 입력</p>
          <p className="rounded border border-slate-300 bg-white px-2 py-1">목적지 주소 입력</p>
        </div>
      )}
    </ServiceExampleFrame>
  );
}

export function TeslersLawDemo() {
  return (
    <ExampleCompareTabs
      name="teslers-law"
      serviceLabel="우버 예시"
      serviceDemo={<TeslersLawServiceExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "사용자가 직접 처리",
            note: "시·도, 우편번호, 도로명을 모두 따로 입력해야 해요",
            content: (
              <DiffMark label="복잡성을 사용자에게 전가">
                <p className="text-xs text-slate-700">우편번호 · 시/도 · 구/군 · 도로명 4칸 입력</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "시스템이 복잡성 흡수",
            note: "도로명 하나만 찾으면 나머지는 시스템이 자동으로 채워요",
            content: (
              <DiffMark label="자동 완성으로 입력 축소">
                <p className="text-xs font-medium text-slate-800">
                  주소 검색 1칸 → 우편번호·행정구역 자동 채움
                </p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};