var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const BASE_WATCHED = 12;

function YouTubePremiumExample() {
  const [on, setOn] = useState(false);
  const [watched, setWatched] = useState(BASE_WATCHED);

  return (
    <ServiceExampleFrame
      service="유튜브 프리미엄"
      labels={["체험 전 안내", "내 이용권으로 체험"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setWatched(BASE_WATCHED);
      }}
      status={
        !on
          ? "아직 써 보기 전이라 월 14,900원이 혜택보다 커 보여요"
          : watched > BASE_WATCHED
            ? \`광고 없이 \${watched}번째 영상을 봤어요 · 이미 내 것이 된 혜택이라 놓기 아까워져요\`
            : "‘내 Premium’으로 써 보면 같은 14,900원이라도 혜택을 놓기 아까워져요. 결제일은 함께 밝혀 두세요"
      }
    >
      {on ? (
        <div className="space-y-1.5 rounded-lg bg-white p-2.5 ring-1 ring-slate-200">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-900">내 Premium</span>
            <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
              체험 중
            </span>
          </div>
          <p className="text-[11px] text-slate-700">
            광고 없이 본 영상 {watched}개 · 오프라인 저장 2개
          </p>
          <p className="text-[11px] text-slate-500">12월 28일부터 월 14,900원 결제</p>
          <button
            type="button"
            onClick={() => setWatched((count) => count + 1)}
            className="w-full cursor-pointer rounded bg-red-600 px-2 py-1 text-[11px] font-semibold text-white"
          >
            광고 없이 재생
          </button>
        </div>
      ) : (
        <div className="space-y-1.5 rounded-lg bg-white p-2.5 ring-1 ring-slate-200">
          <span className="font-semibold text-slate-900">YouTube Premium</span>
          <p className="text-[11px] text-slate-700">광고 없는 재생 · 오프라인 저장</p>
          <p className="text-[11px] text-slate-500">월 14,900원</p>
          <button
            type="button"
            onClick={() => setOn(true)}
            className="w-full cursor-pointer rounded bg-red-600 px-2 py-1 text-[11px] font-semibold text-white"
          >
            1개월 무료 체험
          </button>
        </div>
      )}
    </ServiceExampleFrame>
  );
}

export function EndowmentEffectDemo() {
  return (
    <ExampleCompareTabs
      name="endowment-effect"
      serviceLabel="유튜브 프리미엄 예시"
      serviceDemo={<YouTubePremiumExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "아직 갖기 전 혜택",
            note: "써 보기 전에는 같은 기능도 결제할 가치가 작게 느껴져요",
            content: (
              <DiffMark label="소유 전 · 새로 구매해야 하는 혜택">
                <p className="text-sm font-bold">프로 기능 안내</p>
                <p className="mt-1 text-xs text-slate-500">월 9,900원 · 저장소 2TB · 기기 3대</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "이미 보유한 혜택",
            note: "내 계정에 열린 혜택으로 써 본 뒤에는 포기하기 훨씬 아깝게 느껴져요",
            content: (
              <DiffMark label="소유 후 · 이미 내 혜택으로 보유 중">
                <p className="text-sm font-bold text-blue-800">내 프로 이용권 (14일 체험 중)</p>
                <p className="mt-1 text-xs text-slate-600">저장소 2TB · 기기 3대에서 쓰는 중</p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};