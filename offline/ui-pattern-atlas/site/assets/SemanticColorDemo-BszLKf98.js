var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function SemanticColorDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "브랜드 색 하나",
        note: "성공과 실패가 같은 색이라 한눈에 구분이 안 돼요",
        content: (
          <>
            <DiffMark label="모든 알림에 브랜드 색">
              <div className="space-y-1">
                <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-blue-50 text-blue-800">
                  <span>저장됐어요</span>
                  <code className="text-[10px]">blue-600</code>
                </div>
                <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-blue-50 text-blue-800">
                  <span>결제에 실패했어요</span>
                  <code className="text-[10px]">blue-600</code>
                </div>
                <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-blue-50 text-blue-800">
                  <span>곧 만료돼요</span>
                  <code className="text-[10px]">blue-600</code>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "역할마다 색",
        note: "성공, 위험, 주의를 역할 이름의 색으로 나눠 어디서나 같게 써요",
        content: (
          <>
            <DiffMark label="뜻마다 정해진 색">
              <div className="space-y-1">
                <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-emerald-50 text-emerald-800">
                  <span>저장됐어요</span>
                  <code className="text-[10px]">success</code>
                </div>
                <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-rose-50 text-rose-800">
                  <span>결제에 실패했어요</span>
                  <code className="text-[10px]">danger</code>
                </div>
                <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-amber-50 text-amber-900">
                  <span>곧 만료돼요</span>
                  <code className="text-[10px]">warning</code>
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