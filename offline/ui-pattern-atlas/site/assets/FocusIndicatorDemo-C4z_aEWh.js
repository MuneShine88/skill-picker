var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function FocusIndicatorDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "표시 없음",
        note: "키보드로 옮기면 지금 어디 있는지 알 수 없어요",
        content: (
          <>
            <p className="text-xs text-slate-500">Tab으로 '다음'에 왔어요</p>
            <DiffMark label="포커스 위치가 안 보임" className="mt-2.5">
              <div className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-500">
                이메일
              </div>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                다음
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "두꺼운 테두리",
        note: "Tab으로 옮길 때마다 지금 위치가 분명히 보여요",
        content: (
          <>
            <p className="text-xs text-slate-500">Tab으로 '다음'에 왔어요</p>
            <DiffMark label="두꺼운 테두리로 위치 표시" className="mt-2.5">
              <div className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-500">
                이메일
              </div>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full ring-2 ring-blue-600 ring-offset-2"
              >
                다음
              </button>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};