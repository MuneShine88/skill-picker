var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function MusinsaRankingExample() {
  const [trending, setTrending] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">무신사</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!trending}
              onClick={() => setTrending(false)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                !trending ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              순위 표시 없음
            </button>
            <button
              type="button"
              aria-pressed={trending}
              onClick={() => setTrending(true)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                trending ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              급상승 + 맞는 체형
            </button>
          </div>
          <div className="space-y-1 rounded-lg border border-slate-200 bg-white p-2.5">
            {trending ? (
              <span className="inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900">
                실시간 급상승 1위 · 오늘 2,400명 구매
              </span>
            ) : null}
            <p className="font-semibold text-slate-900">오버핏 후드 집업 · 59,000원</p>
            <p className="text-[11px] text-slate-500">코튼 100% · 실측 치수 보기</p>
            {trending ? (
              <p className="text-[11px] font-medium text-slate-700">
                어깨 넓은 체형에 추천 · 평소보다 한 치수 작게
              </p>
            ) : null}
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {trending
          ? "‘급상승 1위’ 배지가 붙으면 남들을 따라 고르고 싶어져요. 맞는 체형을 함께 적어 두면 따라 사도 후회가 적어요"
          : "인기 표시가 없으면 소재와 가격만 보고 판단해요"}
      </p>
    </div>
  );
}

export function BandwagonEffectDemo() {
  return (
    <ExampleCompareTabs
      name="bandwagon-effect"
      serviceLabel="무신사 예시"
      serviceDemo={<MusinsaRankingExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "순위 없이 비교",
            note: "인기 문구가 없으면 내 사용 규모에 맞는 요금제를 차분히 골라요",
            content: (
              <DiffMark label="대세 배지 없이 기능·가격 비교">
                <div className="space-y-1 text-xs">
                  <p className="font-medium text-slate-900">스타터 · 월 9,000원 (개인용)</p>
                  <p className="text-slate-600">프로 · 월 29,000원 (팀 5인 이상)</p>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "인기와 맞는 대상 함께",
            note: "‘가장 인기’ 배지가 선택을 끌어요. 누구에게 맞는지 함께 밝혀 따라 골라도 후회가 없게 해요",
            content: (
              <DiffMark label="인기 배지와 맞는 대상을 함께 표기">
                <div className="space-y-1 text-xs">
                  <span className="inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900">
                    지금 84%가 선택 · 가장 인기
                  </span>
                  <p className="font-medium text-slate-900">프로 · 월 29,000원</p>
                  <p className="text-[11px] text-slate-500">팀 5인 이상에 맞아요</p>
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