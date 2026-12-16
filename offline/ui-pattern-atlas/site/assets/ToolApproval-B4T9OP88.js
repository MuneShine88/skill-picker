var e=`export type ToolApprovalStatus = "pending" | "approved" | "rejected";

export interface ToolApprovalCardProps {
  /** Action name requested by the agent, e.g. "메일 보내기". */
  readonly actionName: string;
  /** Target or scope affected by the action, e.g. "팀 전체 (12명)". */
  readonly target: string;
  /** Plain-language summary of what will happen on approval. */
  readonly summary: string;
  readonly status: ToolApprovalStatus;
  readonly onApprove: () => void;
  readonly onReject: () => void;
  readonly onReset?: () => void;
}

/**
 * Human-in-the-loop approval card shown before an AI agent executes a side-effecting tool
 * call (sending mail, editing files, making a payment). Clearly states what will happen and
 * requires an explicit approve or reject decision.
 */
export function ToolApprovalCard({
  actionName,
  target,
  summary,
  status,
  onApprove,
  onReject,
  onReset,
}: ToolApprovalCardProps) {
  return (
    <section
      aria-label={\`도구 실행 승인: \${actionName}\`}
      className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white"
    >
      <div className="flex items-center justify-between border-b border-slate-100 bg-amber-50/70 px-4 py-2.5">
        <span className="text-xs font-semibold text-amber-900">실행 승인 요청</span>
        <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200">
          {status === "pending" ? "승인 대기" : status === "approved" ? "실행 완료" : "거절됨"}
        </span>
      </div>

      <div className="space-y-2 p-4">
        <h3 className="text-sm font-semibold text-slate-900">{actionName}</h3>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
          <dt className="text-slate-500">대상</dt>
          <dd className="font-medium text-slate-800">{target}</dd>
          <dt className="text-slate-500">내용</dt>
          <dd className="text-slate-700">{summary}</dd>
        </dl>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-4 py-2.5">
        {status === "pending" ? (
          <>
            <button
              type="button"
              onClick={onReject}
              className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
            >
              거절
            </button>
            <button
              type="button"
              onClick={onApprove}
              className="flex-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
            >
              승인
            </button>
          </>
        ) : (
          <>
            <p
              role="status"
              className={\`text-xs font-medium \${status === "approved" ? "text-emerald-700" : "text-slate-600"}\`}
            >
              {status === "approved" ? "승인해 실행을 마쳤어요" : "실행을 거절했어요"}
            </p>
            {onReset ? (
              <button
                type="button"
                onClick={onReset}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              >
                다시 요청
              </button>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}
`;export{e as default};