var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  DiffMissing,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function SteamExample() {
  const [showAnchor, setShowAnchor] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">스팀</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl bg-slate-900 p-3 text-white">
          <div>
            <p className="text-xs font-bold">인디 어드벤처 에디션</p>
            <p className="text-[11px] text-slate-400">실제 정가 판매 이력 기준</p>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-800/90 px-2.5 py-2">
            {showAnchor ? (
              <span className="rounded bg-lime-400 px-1.5 py-0.5 text-xs font-black text-slate-950 tabular-nums">
                -50%
              </span>
            ) : (
              <span className="text-[11px] text-slate-400">할인가</span>
            )}
            <div className="text-right tabular-nums">
              {showAnchor ? (
                <span className="block text-[10px] text-slate-400 line-through">₩64,000</span>
              ) : null}
              <span className="text-sm font-bold text-lime-300">₩32,000</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!showAnchor}
              onClick={() => setShowAnchor(false)}
              className={\`cursor-pointer rounded-md py-1 font-semibold \${
                !showAnchor ? "bg-white text-slate-950" : "bg-white/10 text-slate-300"
              }\`}
            >
              할인가만
            </button>
            <button
              type="button"
              aria-pressed={showAnchor}
              onClick={() => setShowAnchor(true)}
              className={\`cursor-pointer rounded-md py-1 font-semibold \${
                showAnchor ? "bg-lime-400 text-slate-950" : "bg-white/10 text-slate-300"
              }\`}
            >
              정가·할인율 표시
            </button>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {showAnchor
          ? "실제 정가 ₩64,000이 기준점이 되어 ₩32,000의 할인 폭이 바로 체감돼요"
          : "₩32,000만 보면 원래 가격에 비해 얼마나 할인된 건지 알기 어려워요"}
      </p>
    </div>
  );
}

export function AnchoringDemo() {
  return (
    <ExampleCompareTabs
      name="anchoring"
      serviceLabel="스팀 예시"
      serviceDemo={<SteamExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "가격만",
            note: "49,000원만 보면 싼지 비싼지 판단하기 어려워요",
            content: (
              <>
                <p className="text-sm font-bold">기계식 키보드</p>
                <DiffMissing label="비교할 기준 가격 없음" className="mt-2" />
                <p className="mt-1.5 text-xl font-bold tabular-nums">49,000원</p>
              </>
            ),
          }}
          right={{
            label: "기준 가격 먼저",
            note: "처음 본 숫자가 기준이 돼요. 실제로 판매된 적 있는 가격만 쓰세요",
            content: (
              <>
                <p className="text-sm font-bold">기계식 키보드</p>
                <DiffMark label="먼저 제시한 기준 가격" className="mt-2">
                  <p className="text-xs text-slate-500 line-through tabular-nums">정가 89,000원</p>
                </DiffMark>
                <p className="mt-1.5 text-xl font-bold tabular-nums">49,000원</p>
              </>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};