var e=`import type { ReactNode } from "react";

export interface CanvasSplitViewProps {
  /** Conversation pane shown on the left side. */
  readonly chat: ReactNode;
  /** Document or artifact title shown in the right canvas header. */
  readonly title: string;
  /** Current version tag, e.g. "v1" or "v2". */
  readonly version: string;
  readonly content: string;
  readonly onChange: (next: string) => void;
  readonly canvasLabel?: string;
}

/**
 * Side-by-side layout pairing an AI conversation on the left with a live editable document
 * or artifact canvas on the right so users can iterate without losing chat context.
 */
export function CanvasSplitView({
  chat,
  title,
  version,
  content,
  onChange,
  canvasLabel = "캔버스 문서",
}: CanvasSplitViewProps) {
  return (
    <div className="grid w-full max-w-md grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-2">
      <div className="flex flex-col justify-between border-b border-slate-200 bg-slate-50/60 p-3 sm:border-r sm:border-b-0">
        {chat}
      </div>
      <section aria-label={canvasLabel} className="flex flex-col p-3">
        <header className="mb-2 flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold text-slate-900">{title}</h3>
          <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[11px] font-medium text-blue-700">
            {version}
          </span>
        </header>
        <textarea
          aria-label={title}
          value={content}
          onChange={(event) => onChange(event.target.value)}
          rows={4}
          className="w-full flex-1 resize-none rounded-lg border border-slate-200 p-2 text-xs leading-relaxed text-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        />
      </section>
    </div>
  );
}
`;export{e as default};