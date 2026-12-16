var e=`import { useId, useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function ApplePrintExample() {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">애플</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 overflow-hidden rounded-xl border border-zinc-300 bg-zinc-50 text-xs">
          <div className="flex items-center justify-between border-b border-zinc-300 bg-zinc-100 px-2 py-1">
            <span aria-hidden="true" className="flex gap-1">
              <i className="size-1.5 rounded-full bg-red-400" />
              <i className="size-1.5 rounded-full bg-amber-400" />
              <i className="size-1.5 rounded-full bg-green-500" />
            </span>
            <b className="text-[10px] text-zinc-700">인쇄</b>
          </div>
          <div className="grid grid-cols-[28%_1fr] gap-2 p-2">
            <div className="flex flex-col items-center justify-center gap-1 rounded bg-zinc-200 px-1 py-2">
              <div className="aspect-[3/4] w-full max-w-16 border border-zinc-300 bg-white px-1.5 py-2 text-[9px] text-zinc-800 shadow-xs">
                <b>주간 보고</b>
                <div aria-hidden="true" className="mt-2 h-px bg-zinc-300" />
                <div aria-hidden="true" className="mt-1 h-px w-2/3 bg-zinc-300" />
              </div>
              <span className="text-[9px] text-zinc-600">1 / 1</span>
            </div>
            <div className="space-y-2">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                  <span className="text-slate-500">프린터</span>
                  <span className="font-medium text-slate-900">거실 프린터</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                  <span className="text-slate-500">매수</span>
                  <span className="font-medium text-slate-900">1부</span>
                </div>
              </div>
              <div className="space-y-1.5">
                <button
                  type="button"
                  aria-expanded={advancedOpen}
                  aria-controls={panelId}
                  onClick={() => setAdvancedOpen((current) => !current)}
                  className={\`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 \${
                    advancedOpen
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  }\`}
                >
                  <span>고급 옵션</span>
                  <span aria-hidden="true">{advancedOpen ? "접기 ▴" : "펼치기 ▾"}</span>
                </button>
                <div
                  id={panelId}
                  hidden={!advancedOpen}
                  className="grid grid-cols-2 gap-1.5 text-[11px]"
                >
                  <div className="rounded-lg border border-slate-200 bg-white px-2 py-1.5">
                    <span className="block text-[10px] text-slate-500">양면 인쇄</span>
                    <span className="font-medium text-slate-900">끔</span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white px-2 py-1.5">
                    <span className="block text-[10px] text-slate-500">배율</span>
                    <span className="font-medium text-slate-900">100%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {advancedOpen
          ? "고급 옵션을 펼쳐 양면 인쇄와 배율을 필요할 때만 조절할 수 있어요"
          : "자주 쓰는 설정만 먼저 보여 주고, 고급 옵션은 필요할 때만 펼쳐요"}
      </p>
    </div>
  );
}

export function ProgressiveDisclosureDemo() {
  return (
    <ExampleCompareTabs
      name="progressive-disclosure"
      serviceLabel="애플 예시"
      serviceDemo={<ApplePrintExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "처음부터 전부 노출",
            note: "아직 쓸 일이 없는 옵션까지 한꺼번에 보이면 화면이 복잡해져요",
            content: (
              <DiffMark label="고급·미사용 옵션까지 한 화면에 표시">
                <div className="space-y-1 text-xs text-slate-700">
                  <p>매수 · 양면 인쇄 · 배율</p>
                  <p className="text-[11px] text-slate-500">예약 날짜(미사용) · 워터마크(미사용)</p>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "필요할 때만 노출",
            note: "핵심 설정만 먼저 두고, 고급·조건부 옵션은 필요할 때만 드러내요",
            content: (
              <DiffMark label="고급 옵션은 펼치고 미사용 옵션은 숨김">
                <div className="space-y-1 text-xs font-medium text-slate-800">
                  <p>매수 (기본 표시)</p>
                  <p className="text-[11px] text-blue-700">
                    고급 옵션 펼치기 · 예약 선택 시에만 날짜 표시
                  </p>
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