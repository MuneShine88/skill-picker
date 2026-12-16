var e=`export type SendStatus = "sending" | "sent" | "failed";

export interface OutgoingMessageLabels {
  readonly sending: string;
  readonly failed: string;
  readonly retry: string;
  readonly remove: string;
}

export interface OutgoingMessageProps {
  readonly text: string;
  readonly status: SendStatus;
  /** Shown once sent. */
  readonly time: string;
  readonly onRetry: () => void;
  readonly onRemove: () => void;
  readonly labels: OutgoingMessageLabels;
}

/**
 * One of your own messages with its delivery state: faded with a spinner while sending, the time
 * once sent, and on failure a warning with retry and delete, so the text is never lost silently.
 */
export function OutgoingMessage({
  text,
  status,
  time,
  onRetry,
  onRemove,
  labels,
}: OutgoingMessageProps) {
  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-end gap-1.5">
        {status === "sending" ? (
          <span
            className="size-3 rounded-full border-2 border-slate-300 border-t-slate-600 motion-safe:animate-spin"
            role="img"
            aria-label={labels.sending}
          />
        ) : status === "failed" ? (
          <span
            role="img"
            aria-label={labels.failed}
            className="grid size-4 place-items-center rounded-full bg-rose-600 text-[11px] font-bold text-white"
          >
            !
          </span>
        ) : (
          <span className="text-[11px] text-slate-400">{time}</span>
        )}
        <p
          className={\`max-w-56 rounded-2xl px-3 py-1.5 text-sm text-white \${
            status === "failed" ? "bg-rose-500" : "bg-blue-600"
          } \${status === "sending" ? "opacity-60" : ""}\`}
        >
          {text}
        </p>
      </div>
      {status === "failed" ? (
        <div className="flex items-center gap-2 text-xs">
          <span className="text-rose-700" aria-hidden="true">
            {labels.failed}
          </span>
          <button
            type="button"
            onClick={onRetry}
            className="rounded-md border border-slate-300 px-2 py-1 font-medium text-slate-800 hover:bg-slate-50"
          >
            {labels.retry}
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="rounded-md px-2 py-1 text-slate-500 hover:bg-slate-100"
          >
            {labels.remove}
          </button>
        </div>
      ) : null}
    </div>
  );
}
`;export{e as default};