var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function IconSizeStrokeDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "제각각",
        note: "아이콘마다 크기와 선 굵기가 달라 어수선해요",
        content: (
          <>
            <DiffMark label="크기와 굵기가 제각각">
              <div className="flex h-14 items-end justify-around">
                <div className="flex flex-col items-center gap-1">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4 text-slate-800"
                    aria-hidden="true"
                  >
                    <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
                  </svg>
                  <span className="text-[11px] text-slate-600">홈</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-7 text-slate-800"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>
                  <span className="text-[11px] text-slate-600">검색</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5 text-slate-800"
                    aria-hidden="true"
                  >
                    <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" />
                    <path d="M10 20a2 2 0 0 0 4 0" />
                  </svg>
                  <span className="text-[11px] text-slate-600">알림</span>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "한 격자로",
        note: "같은 격자와 굵기로 맞춰 한 세트로 보여요",
        content: (
          <>
            <DiffMark label="24px 격자, 같은 굵기">
              <div className="flex h-14 items-end justify-around">
                <div className="flex flex-col items-center gap-1">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-6 text-slate-800"
                    aria-hidden="true"
                  >
                    <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
                  </svg>
                  <span className="text-[11px] text-slate-600">홈</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-6 text-slate-800"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </svg>
                  <span className="text-[11px] text-slate-600">검색</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-6 text-slate-800"
                    aria-hidden="true"
                  >
                    <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" />
                    <path d="M10 20a2 2 0 0 0 4 0" />
                  </svg>
                  <span className="text-[11px] text-slate-600">알림</span>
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