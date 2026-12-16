var e=`import { HistoryBackButton, useHistoryStack } from "@/shared/ui/patterns/history-back/HistoryBack";

type ScreenId = "search" | "earbuds" | "case";

const SCREEN_LABELS: Readonly<Record<ScreenId, string>> = {
  search: "검색",
  earbuds: "무선 이어폰",
  case: "휴대용 케이스",
};

const INITIAL_STACK: readonly [ScreenId, ...ScreenId[]] = ["search", "earbuds", "case"];

export function HistoryBackDemo() {
  const { stack, current, previous, canGoBack, push, back } = useHistoryStack(INITIAL_STACK);

  return (
    <div className="flex h-64 w-full max-w-xs flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <header className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
        <HistoryBackButton
          previousLabel={previous ? SCREEN_LABELS[previous] : undefined}
          disabled={!canGoBack}
          onBack={back}
        />
        <span className="text-xs text-slate-500">기록 {stack.length}단계</span>
      </header>

      <div className="flex-1 space-y-2.5 p-4">
        <h3 className="text-base font-semibold text-slate-900">{SCREEN_LABELS[current]}</h3>

        {current === "case" ? (
          <p className="text-sm text-slate-600">
            방금 거쳐 온 방문 기록 순서대로 직전 화면으로 되돌아가요.
          </p>
        ) : current === "earbuds" ? (
          <div className="space-y-2">
            <p className="text-xs text-slate-500">함께 본 상품</p>
            <button
              type="button"
              onClick={() => push("case")}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
            >
              <span>휴대용 케이스</span>
              <span aria-hidden="true" className="text-slate-400">
                ›
              </span>
            </button>
          </div>
        ) : (
          <div className="space-y-1.5">
            {(["earbuds", "case"] as const).map((target) => (
              <button
                key={target}
                type="button"
                onClick={() => push(target)}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              >
                <span>{SCREEN_LABELS[target]}</span>
                <span aria-hidden="true" className="text-slate-400">
                  ›
                </span>
              </button>
            ))}
            <p className="text-xs text-slate-500">이전 기록의 시작 화면이에요.</p>
          </div>
        )}
      </div>

      <p
        aria-label="방문 기록"
        className="truncate border-t border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-500"
      >
        방문 기록: {stack.map((id) => SCREEN_LABELS[id]).join(" → ")}
      </p>
    </div>
  );
}
`;export{e as default};