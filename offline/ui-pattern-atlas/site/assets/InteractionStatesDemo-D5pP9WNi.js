var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function InteractionStatesDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "한 가지 모양",
        note: "눌렀는지, 누를 수 있는지 구분이 안 돼요",
        content: (
          <>
            <DiffMark label="모든 상태가 같은 모양">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  className="rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white"
                >
                  기본
                </button>
                <button
                  type="button"
                  className="rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white"
                >
                  올렸을 때
                </button>
                <button
                  type="button"
                  className="rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white"
                >
                  누를 때
                </button>
                <button
                  type="button"
                  className="rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white"
                >
                  비활성
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "상태마다 다르게",
        note: "올렸을 때, 누를 때, 못 누를 때가 모두 달라 보여요",
        content: (
          <>
            <DiffMark label="상태마다 다른 모양">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  className="rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white"
                >
                  기본
                </button>
                <button
                  type="button"
                  className="rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-700 text-white"
                >
                  올렸을 때
                </button>
                <button
                  type="button"
                  className="rounded-lg py-1.5 text-center text-xs font-semibold scale-95 bg-blue-800 text-white"
                >
                  누를 때
                </button>
                <button
                  type="button"
                  className="rounded-lg py-1.5 text-center text-xs font-semibold bg-slate-200 text-slate-500"
                >
                  비활성
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};