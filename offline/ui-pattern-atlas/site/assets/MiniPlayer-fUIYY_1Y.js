var e=`export interface MiniPlayerLabels {
  readonly play: string;
  readonly pause: string;
  readonly expand: string;
  readonly close: string;
}

export interface MiniPlayerProps {
  readonly title: string;
  readonly playing: boolean;
  readonly onPlayingChange: (playing: boolean) => void;
  /** Scroll back to the full player. */
  readonly onExpand: () => void;
  readonly onClose: () => void;
  /** 0–1, drawn as a thin line along the bottom. */
  readonly progress: number;
  readonly labels: MiniPlayerLabels;
}

/**
 * The small player that docks at the edge of the screen once the full player scrolls away, so
 * playback continues while people read on. Tapping it goes back to the full player; closing it
 * stops playback.
 */
export function MiniPlayer({
  title,
  playing,
  onPlayingChange,
  onExpand,
  onClose,
  progress,
  labels,
}: MiniPlayerProps) {
  const button =
    "grid size-8 shrink-0 place-items-center rounded-md text-slate-700 hover:bg-slate-100";

  return (
    <section
      aria-label={title}
      className="relative flex w-64 items-center gap-2 overflow-hidden rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg"
    >
      <button
        type="button"
        aria-label={labels.expand}
        onClick={onExpand}
        className="flex min-w-0 flex-1 items-center gap-2 rounded-md text-left hover:bg-slate-50"
      >
        <span className="aspect-video w-16 shrink-0 rounded-sm bg-linear-to-br from-slate-700 to-slate-900" />
        <span className="truncate text-sm font-medium text-slate-900">{title}</span>
      </button>
      <button
        type="button"
        aria-label={playing ? labels.pause : labels.play}
        onClick={() => onPlayingChange(!playing)}
        className={button}
      >
        <svg viewBox="0 0 20 20" className="size-4 fill-current" aria-hidden="true">
          <path d={playing ? "M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" : "M6 3.5v13l10.5-6.5z"} />
        </svg>
      </button>
      <button type="button" aria-label={labels.close} onClick={onClose} className={button}>
        <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
          <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 bg-red-600"
        style={{ width: \`\${progress * 100}%\` }}
      />
    </section>
  );
}
`;export{e as default};