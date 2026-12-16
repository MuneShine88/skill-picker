var e=`export interface InlineAiAction {
  readonly id: string;
  readonly label: string;
}

export interface InlineAiCommandProps {
  readonly open: boolean;
  readonly actions: readonly InlineAiAction[];
  readonly preview?: string;
  readonly onOpen: () => void;
  readonly onSelect: (id: string) => void;
  readonly onApply: () => void;
  readonly onCancel: () => void;
}

/**
 * Lightweight command trigger and anchored popover inside a writing surface so users can
 * ask AI to rewrite or summarize selected text without switching to a separate chat window.
 */
export function InlineAiCommand({
  open,
  actions,
  preview,
  onOpen,
  onSelect,
  onApply,
  onCancel,
}: InlineAiCommandProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={open ? onCancel : onOpen}
          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          <span aria-hidden="true">/</span>
          <span>AI 요청</span>
        </button>
      </div>

      {open ? (
        <div
          role="region"
          aria-label="인라인 AI 명령"
          className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5"
        >
          {preview ? (
            <>
              <p className="rounded-lg bg-white p-2 text-xs text-slate-800 ring-1 ring-slate-200">
                {preview}
              </p>
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={onCancel}
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={onApply}
                  className="rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
                >
                  적용
                </button>
              </div>
            </>
          ) : (
            <ul role="menu" aria-label="AI 작업 선택" className="grid gap-1">
              {actions.map((action) => (
                <li key={action.id} role="none">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => onSelect(action.id)}
                    className="w-full rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-slate-800 hover:bg-white focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
                  >
                    {action.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
`;export{e as default};