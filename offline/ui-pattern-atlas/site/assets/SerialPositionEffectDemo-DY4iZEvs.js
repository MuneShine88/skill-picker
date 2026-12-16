var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const TABS = ["홈", "검색", "만들기", "릴스", "프로필"] as const;

function InstagramTabExample() {
  const [selected, setSelected] = useState<(typeof TABS)[number]>("홈");
  const isAnchor = selected === "홈" || selected === "프로필";

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">인스타그램</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="rounded-lg border border-slate-200 bg-white p-2.5">
            <p className="font-semibold text-slate-900">{selected}</p>
            <p className="mt-1 text-[11px] text-slate-500">
              {selected === "홈"
                ? "맨 앞(초두 위치)에 고정된 기본 피드"
                : selected === "프로필"
                  ? "맨 끝(최신 위치)에 고정된 내 공간"
                  : "가운데 탐색·제작 기능"}
            </p>
          </div>
          <div className="grid grid-cols-5 gap-1 rounded-lg border border-slate-200 bg-white p-1 text-center text-[11px]">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={selected === tab}
                onClick={() => setSelected(tab)}
                className={\`cursor-pointer rounded py-1 font-medium \${
                  selected === tab
                    ? "bg-slate-900 font-semibold text-white"
                    : tab === "홈" || tab === "프로필"
                      ? "bg-blue-50 text-blue-800"
                      : "text-slate-600"
                }\`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {isAnchor
          ? "양 끝(홈·프로필)에 핵심 목적지를 두면 보지 않고도 위치를 쉽게 기억해요"
          : "가운데 탭은 양 끝보다 기억 회상률이 낮아 보조 탐색 기능을 배치해요"}
      </p>
    </div>
  );
}

export function SerialPositionEffectDemo() {
  return (
    <ExampleCompareTabs
      name="serial-position-effect"
      serviceLabel="인스타그램 예시"
      serviceDemo={<InstagramTabExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "핵심 메뉴가 가운데",
            note: "자주 쓰는 홈·내 정보가 중간에 묻혀 시선과 기억에 덜 남아요",
            content: (
              <DiffMark label="중요 항목이 가운데 위치">
                <div className="grid grid-cols-5 gap-1 rounded-lg border border-slate-200 bg-white p-1.5 text-center text-[11px]">
                  <span className="py-1 text-slate-500">소식</span>
                  <span className="rounded bg-slate-100 py-1 font-semibold text-slate-800">홈</span>
                  <span className="rounded bg-slate-100 py-1 font-semibold text-slate-800">
                    내 정보
                  </span>
                  <span className="py-1 text-slate-500">탐색</span>
                  <span className="py-1 text-slate-500">저장</span>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "처음과 끝에 핵심 배치",
            note: "가장 먼저 보는 맨 앞과 마지막에 핵심 메뉴를 두면 찾기 쉬워요",
            content: (
              <DiffMark label="초두(홈)·최신(내 정보) 위치 활용">
                <div className="grid grid-cols-5 gap-1 rounded-lg border border-blue-200 bg-white p-1.5 text-center text-[11px]">
                  <span className="rounded bg-blue-600 py-1 font-semibold text-white">홈</span>
                  <span className="py-1 text-slate-500">탐색</span>
                  <span className="py-1 text-slate-500">소식</span>
                  <span className="py-1 text-slate-500">저장</span>
                  <span className="rounded bg-blue-50 py-1 font-semibold text-blue-800">
                    내 정보
                  </span>
                </div>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};