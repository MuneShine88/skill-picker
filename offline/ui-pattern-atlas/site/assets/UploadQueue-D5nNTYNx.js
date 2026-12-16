var e=`export type UploadStatus = "uploading" | "paused" | "done" | "failed";

export interface UploadItem {
  readonly id: string;
  readonly name: string;
  /** Readable size, e.g. "18MB". */
  readonly size: string;
  /** 0–100. */
  readonly progress: number;
  readonly status: UploadStatus;
  /** Why the upload failed, shown next to the retry button. */
  readonly error?: string;
}

export interface UploadQueueLabels {
  readonly uploading: string;
  readonly done: string;
  readonly failed: string;
  readonly retry: string;
  /** Accessible name of a row's retry button, e.g. (name) => \`\${name} 다시 시도\`. */
  readonly retryFile: (fileName: string) => string;
  readonly summary: (counts: { total: number; done: number; failed: number }) => string;
}

export interface UploadQueueProps {
  readonly items: readonly UploadItem[];
  readonly controls?: {
    readonly pause: string;
    readonly resume: string;
    readonly paused: string;
    readonly onPause: (id: string) => void;
    readonly onResume: (id: string) => void;
  };
  readonly onRetry: (id: string) => void;
  readonly labels: UploadQueueLabels;
}

/**
 * Upload list where every file keeps its own row, progress bar and outcome. A failed file
 * shows the reason and its own retry button; retrying restarts only that row while finished
 * files stay finished. States are spelled out in text and icons as well as colour.
 */
export function UploadQueue({ items, onRetry, labels, controls }: UploadQueueProps) {
  const counts = {
    total: items.length,
    done: items.filter((item) => item.status === "done").length,
    failed: items.filter((item) => item.status === "failed").length,
  };

  return (
    <div className="space-y-2 text-sm">
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="space-y-1">
            <p className="flex justify-between gap-2">
              <span className="truncate font-medium text-slate-900">{item.name}</span>
              <span className="shrink-0 text-xs text-slate-500">{item.size}</span>
            </p>
            <div
              role="progressbar"
              aria-label={item.name}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(item.progress)}
              className="h-1.5 overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className={\`h-full origin-left rounded-full \${item.status === "failed" ? "bg-rose-500" : item.status === "paused" ? "bg-amber-500" : item.status === "done" ? "bg-emerald-500" : "bg-blue-600"}\`}
                style={{ transform: \`scaleX(\${item.progress / 100})\` }}
              />
            </div>
            <div className="flex min-h-5 items-center justify-between gap-2 text-xs">
              {item.status === "uploading" && (
                <span className="text-slate-500 tabular-nums">
                  {labels.uploading} {Math.round(item.progress)}%
                </span>
              )}
              {item.status === "paused" && (
                <span className="text-amber-800 tabular-nums">
                  {controls?.paused ?? "일시정지"} {Math.round(item.progress)}%
                </span>
              )}
              {controls && (item.status === "uploading" || item.status === "paused") && (
                <button
                  type="button"
                  aria-label={
                    item.name + " " + (item.status === "paused" ? controls.resume : controls.pause)
                  }
                  onClick={() =>
                    item.status === "paused"
                      ? controls.onResume(item.id)
                      : controls.onPause(item.id)
                  }
                  className="shrink-0 rounded-md border border-slate-300 px-2 py-0.5 text-slate-700"
                >
                  {item.status === "paused" ? controls.resume : controls.pause}
                </button>
              )}
              {item.status === "done" && (
                <span className="text-emerald-700">
                  <span aria-hidden="true">✓ </span>
                  {labels.done}
                </span>
              )}
              {item.status === "failed" && (
                <>
                  <span className="text-rose-700">
                    <span aria-hidden="true">! </span>
                    {labels.failed}
                    {item.error ? \` · \${item.error}\` : ""}
                  </span>
                  <button
                    type="button"
                    aria-label={labels.retryFile(item.name)}
                    onClick={() => onRetry(item.id)}
                    className="shrink-0 rounded-md border border-slate-300 px-2 py-0.5 text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
                  >
                    {labels.retry}
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p role="status" className="border-t border-slate-100 pt-2 text-slate-600">
        {labels.summary(counts)}
      </p>
    </div>
  );
}
`;export{e as default};