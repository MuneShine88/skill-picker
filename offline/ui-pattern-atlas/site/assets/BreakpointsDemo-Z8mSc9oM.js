var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function BreakpointsDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "기기마다",
        note: "새 기기가 나올 때마다 기준을 더해야 해요",
        content: (
          <>
            <DiffMark label="기기 너비마다 하나씩">
              <div className="flex flex-wrap gap-1">
                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                  360px
                </span>
                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                  375px
                </span>
                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                  390px
                </span>
                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                  412px
                </span>
                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                  430px
                </span>
              </div>
            </DiffMark>
            <p className="text-xs mt-2 text-slate-500">기기가 나올 때마다 늘어나요</p>
          </>
        ),
      }}
      right={{
        label: "내용 기준",
        note: "카드가 답답해지는 너비에서만 열 수를 바꿔요",
        content: (
          <>
            <DiffMark label="내용이 답답해지는 곳에서만">
              <div className="flex items-end justify-between">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="grid w-12 gap-0.5 rounded border border-slate-300 p-1"
                    style={{ gridTemplateColumns: "repeat(1, 1fr)" }}
                  >
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                  </div>
                  <span className="text-[10px] text-slate-600">640px 미만</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="grid w-16 gap-0.5 rounded border border-slate-300 p-1"
                    style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
                  >
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                  </div>
                  <span className="text-[10px] text-slate-600">640px부터</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="grid w-20 gap-0.5 rounded border border-slate-300 p-1"
                    style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
                  >
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                    <div className="h-2.5 rounded-sm bg-blue-200" />
                  </div>
                  <span className="text-[10px] text-slate-600">1024px부터</span>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};