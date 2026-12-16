var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function MotionDurationDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "모두 600ms",
        note: "작은 변화까지 느려 화면이 굼떠 보여요",
        content: (
          <>
            <DiffMark label="작은 변화도 느리게">
              <div className="space-y-1.5">
                <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                  <span>버튼 색</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: "100%" }} />
                  </div>
                  <span className="text-right">600ms</span>
                </div>
                <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                  <span>메뉴 열림</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: "100%" }} />
                  </div>
                  <span className="text-right">600ms</span>
                </div>
                <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                  <span>화면 전환</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: "100%" }} />
                  </div>
                  <span className="text-right">600ms</span>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "크기에 맞춤",
        note: "작은 변화는 짧게, 큰 전환은 조금 길게 맞춰요",
        content: (
          <>
            <DiffMark label="움직이는 크기에 맞춤">
              <div className="space-y-1.5">
                <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                  <span>버튼 색</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: "17%" }} />
                  </div>
                  <span className="text-right">100ms</span>
                </div>
                <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                  <span>메뉴 열림</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: "33%" }} />
                  </div>
                  <span className="text-right">200ms</span>
                </div>
                <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                  <span>화면 전환</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: "50%" }} />
                  </div>
                  <span className="text-right">300ms</span>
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