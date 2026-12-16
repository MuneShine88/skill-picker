var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  DiffMissing,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function AirbnbExample() {
  const [showBadge, setShowBadge] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">에어비앤비</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              {showBadge ? (
                <span className="inline-block rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700 ring-1 ring-rose-200">
                  게스트 선호
                </span>
              ) : null}
              <p className="mt-1 text-xs font-bold text-slate-900">서울 명동 부티크 호텔</p>
              <p className="text-[11px] text-slate-600 tabular-nums">1박 145,000원</p>
            </div>
            {showBadge ? (
              <span className="shrink-0 text-right text-[11px] font-semibold text-slate-800 tabular-nums">
                ★ 4.92
                <span className="block text-[10px] font-normal text-slate-500">후기 248개</span>
              </span>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              aria-pressed={!showBadge}
              onClick={() => setShowBadge(false)}
              className={\`cursor-pointer rounded-lg border py-1 text-[11px] font-medium \${
                !showBadge
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }\`}
            >
              숙소 정보만
            </button>
            <button
              type="button"
              aria-pressed={showBadge}
              onClick={() => setShowBadge(true)}
              className={\`cursor-pointer rounded-lg border py-1 text-[11px] font-medium \${
                showBadge
                  ? "border-rose-600 bg-rose-600 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }\`}
            >
              게스트 선호 표시
            </button>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {showBadge
          ? "실제 투숙객 평점과 후기 수가 처음 가는 숙소를 고르는 근거가 돼요"
          : "후기와 평점이 없으면 사진과 가격만으로 품질을 가늠해야 해요"}
      </p>
    </div>
  );
}

export function SocialProofDemo() {
  return (
    <ExampleCompareTabs
      name="social-proof"
      serviceLabel="에어비앤비 예시"
      serviceDemo={<AirbnbExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "정보만",
            note: "상품 정보만으로 판단해야 해요",
            content: (
              <>
                <p className="text-sm font-bold">스테인리스 텀블러</p>
                <p className="text-sm tabular-nums">28,000원</p>
                <DiffMissing label="검증된 구매자 평가·후기 없음" className="mt-2.5" />
              </>
            ),
          }}
          right={{
            label: "다른 사람의 평가",
            note: "실제 사용자의 검증된 평점과 후기가 품질 판단을 도와요",
            content: (
              <>
                <p className="text-sm font-bold">스테인리스 텀블러</p>
                <p className="text-sm tabular-nums">28,000원</p>
                <DiffMark label="검증된 평점·후기 근거 추가" className="mt-2.5">
                  <p className="text-xs font-medium text-slate-800">★ 4.8 · 구매 후기 312개</p>
                  <p className="mt-0.5 text-[11px] text-slate-600">“보온력이 하루 종일 유지돼요”</p>
                </DiffMark>
              </>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};