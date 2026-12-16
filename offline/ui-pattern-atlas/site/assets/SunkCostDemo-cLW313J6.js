var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

function NetflixExample() {
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [removed, setRemoved] = useState(false);

  return (
    <ServiceExampleFrame
      service="넷플릭스"
      labels={["이어 보기만", "그만두기도 함께"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setPlaying(false);
        setRemoved(false);
      }}
      status={
        removed
          ? "시청 중 목록에서 뺐어요 · 이미 본 5화에 묶이지 않고 다른 작품을 골라요"
          : playing
            ? "이미 본 5화가 아까워 ‘별로예요’를 누른 시리즈를 6화째 이어 보고 있어요"
            : on
              ? "‘목록에서 빼기’를 이어 보기와 같은 무게로 두면 이미 본 시간에 묶이지 않고 그만둘 수 있어요"
              : "이미 본 5화가 아까워, ‘별로예요’를 눌러 놓고도 남은 3화를 이어 보게 돼요"
      }
    >
      <div className="space-y-2">
        <p className="text-[11px] font-semibold text-slate-900">시청 중인 콘텐츠</p>
        {removed ? (
          <div className="flex items-center justify-between rounded-lg bg-white p-2.5 ring-1 ring-slate-200">
            <p className="text-[11px] text-slate-600">
              목록에서 뺐어요 · 검색하면 다시 볼 수 있어요
            </p>
            <button
              type="button"
              onClick={() => setRemoved(false)}
              className="cursor-pointer rounded px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 ring-1 ring-slate-300"
            >
              되돌리기
            </button>
          </div>
        ) : (
          <div className="space-y-1.5 rounded-lg bg-slate-900 p-2.5 text-white">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold">한강 미스터리</span>
              <span className="text-slate-300">내 평가: 별로예요</span>
            </div>
            <p className="text-[10px] text-slate-300">시즌 1 · 8화 중 5화 시청</p>
            <div
              role="progressbar"
              aria-label="한강 미스터리 시청 진행률"
              aria-valuenow={5}
              aria-valuemin={0}
              aria-valuemax={8}
              className="h-1 rounded-full bg-slate-600"
            >
              <div className="h-1 w-[62.5%] rounded-full bg-red-600" />
            </div>
            <div className={\`grid gap-1.5 pt-0.5 \${on ? "grid-cols-2" : "grid-cols-1"}\`}>
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="cursor-pointer rounded bg-white px-2 py-1 text-[11px] font-semibold text-slate-900"
              >
                {playing ? "6화 재생 중" : "이어 보기"}
              </button>
              {on ? (
                <button
                  type="button"
                  onClick={() => setRemoved(true)}
                  className="cursor-pointer rounded bg-white px-2 py-1 text-[11px] font-semibold text-slate-900"
                >
                  목록에서 빼기
                </button>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </ServiceExampleFrame>
  );
}

export function SunkCostDemo() {
  return (
    <ExampleCompareTabs
      name="sunk-cost-effect"
      serviceLabel="넷플릭스 예시"
      serviceDemo={<NetflixExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "들인 비용만 보고 계속",
            note: "이미 낸 89,000원이 아까워 맞지 않는 강의를 끝까지 들어요",
            content: (
              <DiffMark label="지난 결제만 강조">
                <p className="text-sm font-bold">데이터 분석 입문</p>
                <p className="mt-1 text-xs text-slate-500">12강 중 6강 수강</p>
                <p className="mt-1 text-xs text-slate-700">
                  이미 89,000원을 냈어요. 끝까지 들어 볼까요?
                </p>
              </DiffMark>
            ),
          }}
          right={{
            label: "남은 쓸모로 판단",
            note: "지난 비용은 돌아오지 않으니 남은 내용이 필요한지로 고르게 도와요",
            content: (
              <DiffMark label="남은 내용과 그만두기를 함께 안내">
                <p className="text-sm font-bold">데이터 분석 입문</p>
                <p className="mt-1 text-xs text-slate-500">12강 중 6강 수강</p>
                <p className="mt-1 text-xs text-slate-700">남은 6강: 회귀 분석 · 실무 예제 3시간</p>
                <p className="mt-1 text-xs text-blue-700">이어 듣기 · 다른 강의 둘러보기</p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};