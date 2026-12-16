var e=`export interface PinnedBannerProps {
  /** Short tag such as "공지". */
  readonly label: string;
  readonly author: string;
  readonly text: string;
  /** Scrolls to the pinned message. */
  readonly onJump: () => void;
  readonly onUnpin: () => void;
  readonly jumpLabel: string;
  readonly unpinLabel: string;
}

/**
 * A message pinned to the top of a chat, such as the meeting time, so it stays in sight while
 * the conversation scrolls on. Pressing it jumps to the original; the close button unpins it.
 */
export function PinnedBanner({
  label,
  author,
  text,
  onJump,
  onUnpin,
  jumpLabel,
  unpinLabel,
}: PinnedBannerProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 p-1 shadow-sm backdrop-blur">
      <button
        type="button"
        onClick={onJump}
        aria-label={\`\${jumpLabel}: \${label}, \${author}, \${text}\`}
        className="flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-left hover:bg-slate-50"
      >
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 text-amber-600" aria-hidden="true">
          <path
            d="M7 2.5h6l-1 5 3 3H5l3-3zM10 10.5v7"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="shrink-0 text-xs font-semibold text-amber-700">{label}</span>
        <span className="truncate text-sm text-slate-800">{text}</span>
      </button>
      <button
        type="button"
        aria-label={unpinLabel}
        onClick={onUnpin}
        className="grid size-7 shrink-0 place-items-center rounded-md text-slate-500 hover:bg-slate-100"
      >
        <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
          <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
    </div>
  );
}
`;export{e as default};