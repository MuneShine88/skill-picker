var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function FigmaToolbarExample() {
  const [unified, setUnified] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">피그마</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!unified}
              onClick={() => setUnified(false)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                !unified ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              스타일 혼용
            </button>
            <button
              type="button"
              aria-pressed={unified}
              onClick={() => setUnified(true)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                unified ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              역할별 통일
            </button>
          </div>
          <div className="overflow-hidden rounded-lg border border-slate-300 bg-slate-100">
            <div className="flex items-center justify-between bg-zinc-800 px-2 py-1.5 text-[10px] text-white">
              <b>Drafts / 랜딩 시안</b>
              <span className="rounded bg-blue-600 px-2 py-0.5 font-semibold">공유</span>
            </div>
            <div className="flex items-center justify-between gap-3 px-2 py-2">
              <div className="border border-blue-500 bg-white px-2 py-1 text-[10px] font-medium text-blue-700">
                Frame 01
              </div>
              <div className="flex items-center gap-1 text-[10px]">
                <span
                  className={
                    unified
                      ? "rounded border border-slate-300 bg-white px-1.5 py-1"
                      : "rounded-full bg-emerald-600 px-1.5 py-1 text-white"
                  }
                >
                  복사
                </span>
                <span
                  className={
                    unified
                      ? "rounded border border-slate-300 bg-white px-1.5 py-1"
                      : "rounded border border-amber-400 bg-amber-50 px-1.5 py-1 text-amber-900"
                  }
                >
                  내보내기
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {unified
          ? "복사와 내보내기의 테두리와 모양이 같아 한 묶음의 보조 도구로 읽혀요"
          : "같은 보조 버튼인데 색과 모양이 달라 서로 다른 종류의 기능처럼 보여요"}
      </p>
    </div>
  );
}

export function LawOfSimilarityDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-similarity"
      serviceLabel="피그마 예시"
      serviceDemo={<FigmaToolbarExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "역할과 무관한 스타일",
            note: "누를 수 있는 링크와 정적 배지의 스타일이 뒤섞여 무엇이 같은 역할인지 헷갈려요",
            content: (
              <DiffMark label="링크와 정적 배지 스타일이 혼용됨">
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[11px] text-white">
                      정상 운영
                    </span>
                    <button
                      type="button"
                      className="cursor-pointer rounded border border-amber-400 bg-amber-50 px-2 py-0.5 text-[11px] text-amber-900"
                    >
                      도움말 보기
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      className="cursor-pointer text-[11px] font-medium text-emerald-700 underline"
                    >
                      이용 약관
                    </button>
                    <span className="rounded border border-slate-300 px-2 py-0.5 text-[11px] text-slate-600">
                      베타
                    </span>
                  </div>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "역할별로 통일한 스타일",
            note: "떨어져 있어도 같은 스타일(파란 밑줄 링크 / 회색 배지)끼리 같은 기능으로 바로 묶여요",
            content: (
              <DiffMark label="떨어져 있어도 링크·배지 역할이 즉시 구분됨">
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                      정상 운영
                    </span>
                    <button
                      type="button"
                      className="cursor-pointer text-[11px] font-medium text-blue-700 underline"
                    >
                      도움말 보기
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      className="cursor-pointer text-[11px] font-medium text-blue-700 underline"
                    >
                      이용 약관
                    </button>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                      베타
                    </span>
                  </div>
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