var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function AppStoreExample() {
  const [balanced, setBalanced] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 앱스토어</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!balanced}
              onClick={() => setBalanced(false)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                !balanced ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              수상 배지만 강조
            </button>
            <button
              type="button"
              aria-pressed={balanced}
              onClick={() => setBalanced(true)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                balanced ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              핵심 조건 함께 표기
            </button>
          </div>
          <div className="space-y-1 rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="flex items-center gap-1.5">
              <p className="font-semibold text-slate-900">포커스 노트</p>
              <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                에디터 추천
              </span>
            </div>
            <p className="text-[11px] text-slate-600">올해의 앱 수상 · 미니멀 디자인</p>
            {balanced ? (
              <p className="text-[11px] font-medium text-slate-700">
                구독 월 9,900원 · 위치 데이터 수집
              </p>
            ) : null}
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {balanced
          ? "수상 배지 옆에 구독료와 개인정보 수집 항목을 함께 보여 주면 후광에 치우치지 않고 판단해요"
          : "‘에디터 추천’ 배지만 크게 보이면 비용이나 개인정보 조건까지 좋을 거라 넘겨짚기 쉬워요"}
      </p>
    </div>
  );
}

export function HaloEffectDemo() {
  return (
    <ExampleCompareTabs
      name="halo-effect"
      serviceLabel="애플 앱스토어 예시"
      serviceDemo={<AppStoreExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "브랜드 후광만 강조",
            note: "유명 브랜드·수상 이력 하나만 보고 수수료나 위험성까지 안전할 거라 짐작하기 쉬워요",
            content: (
              <DiffMark label="수상 이력만 강조해 핵심 조건이 묻힘">
                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-slate-900">A은행 시그니처 펀드</p>
                  <p className="font-semibold text-amber-700">브랜드 대상 1위</p>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "세부 조건 나란히 표기",
            note: "브랜드 인상과 무관한 수수료·위험 등급을 같은 위계로 보여 객관적으로 판단해요",
            content: (
              <DiffMark label="브랜드 인상과 독립 지표를 함께 제시">
                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-slate-900">A은행 시그니처 펀드</p>
                  <p className="text-slate-700">브랜드 대상 1위 · 연 보수 1.4% · 원금 손실 가능</p>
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