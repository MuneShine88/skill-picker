var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function NikeRunExample() {
  const [stage, setStage] = useState<"early" | "near">("near");
  const [km, setKm] = useState(8);
  const startKm = stage === "early" ? 2 : 8;
  const remaining = Math.max(0, 10 - km);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">나이키 런 클럽</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-0.5 text-[11px]">
          <button
            type="button"
            aria-pressed={stage === "early"}
            onClick={() => {
              setStage("early");
              setKm(2);
            }}
            className={\`cursor-pointer rounded-md py-1 font-medium \${
              stage === "early"
                ? "bg-white font-semibold text-slate-900 shadow-xs"
                : "text-slate-600"
            }\`}
          >
            초반 구간 (2km)
          </button>
          <button
            type="button"
            aria-pressed={stage === "near"}
            onClick={() => {
              setStage("near");
              setKm(8);
            }}
            className={\`cursor-pointer rounded-md py-1 font-medium \${
              stage === "near"
                ? "bg-white font-semibold text-slate-900 shadow-xs"
                : "text-slate-600"
            }\`}
          >
            막판 구간 (8km)
          </button>
        </div>
        <div className="mt-2 flex h-32 flex-col justify-between rounded-xl bg-slate-950 p-3 text-white">
          <div>
            <div className="flex items-baseline justify-between text-xs">
              <span className="font-bold">이번 주 목표 10km</span>
              <span className="font-bold text-lime-300 tabular-nums">{km} / 10km</span>
            </div>
            <div
              role="progressbar"
              aria-label="주간 러닝 목표"
              aria-valuenow={km}
              aria-valuemin={0}
              aria-valuemax={10}
              className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"
            >
              <span
                className="block h-full rounded-full bg-lime-400 transition-[width]"
                style={{ width: \`\${(km / 10) * 100}%\` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-slate-300">
              {remaining > 0 ? \`\${remaining}km만 더 달리면 목표 달성\` : "이번 주 10km 목표 달성!"}
            </p>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              disabled={remaining === 0}
              onClick={() => setKm((current) => Math.min(10, current + 1))}
              className="flex-1 cursor-pointer rounded-lg bg-lime-400 py-1.5 text-xs font-bold text-slate-950 hover:bg-lime-300 disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-slate-400"
            >
              1km 달리기 기록
            </button>
            {km !== startKm ? (
              <button
                type="button"
                onClick={() => setKm(startKm)}
                className="cursor-pointer rounded-lg bg-white/15 px-2.5 py-1.5 text-xs text-white hover:bg-white/25"
              >
                초기화
              </button>
            ) : null}
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {remaining === 0
          ? "목표를 끝까지 채웠어요 · 남은 거리가 줄수록 달성 속도가 빨라져요"
          : remaining >= 6
            ? \`아직 \${remaining}km가 남아 목표가 멀게 느껴지지만, 가까워질수록 속도가 빨라져요\`
            : \`목표까지 \${remaining}km만 남았다고 보이면 마지막 구간에 더 강한 의욕이 생겨요\`}
      </p>
    </div>
  );
}

export function GoalGradientDemo() {
  return (
    <ExampleCompareTabs
      name="goal-gradient-effect"
      serviceLabel="나이키 런 클럽 예시"
      serviceDemo={<NikeRunExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "0부터 빈 쿠폰",
            note: "시작점이 비어 있으면 10칸이 멀게 느껴져요",
            content: (
              <DiffMark label="초기 진행감 없음">
                <p className="text-sm font-bold">스탬프 0 / 10</p>
                <p className="mt-1 text-xs text-slate-500">10잔 모으면 무료 음료</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "이미 시작된 쿠폰",
            note: "초기 2칸이 채워져 보이면 목표에 더 가까워 보여 빠르게 채워요",
            content: (
              <DiffMark label="시작 진행률 표시">
                <p className="text-sm font-bold text-blue-800">스탬프 2 / 12 (2칸 보너스)</p>
                <p className="mt-1 text-xs text-slate-600">같은 10잔이지만 이미 시작된 느낌</p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};