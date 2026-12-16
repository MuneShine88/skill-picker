var e=`import { useEffect, useId, useState } from "react";

export interface UpNextLabels {
  readonly heading: string;
  /** Visible countdown, e.g. 5 → "5초 후 재생". */
  readonly countdown: (seconds: number) => string;
  readonly play: string;
  readonly cancel: string;
}

export interface UpNextProps {
  readonly title: string;
  readonly onPlay: () => void;
  readonly onCancel: () => void;
  readonly labels: UpNextLabels;
  /** Off: no countdown, the next video waits for a tap. */
  readonly autoplay?: boolean;
  readonly seconds?: number;
}

/**
 * The card shown when a video ends: what plays next, a short countdown that starts it, and a
 * cancel that is just as easy to reach. The ring and number count down visually only, so screen
 * readers are not interrupted every second.
 */
export function UpNext({
  title,
  onPlay,
  onCancel,
  labels,
  autoplay = true,
  seconds = 5,
}: UpNextProps) {
  const id = useId();
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setTimeout(() => {
      if (left <= 1) onPlay();
      else setLeft(left - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [autoplay, left, onPlay]);

  return (
    <section
      aria-labelledby={id}
      className="w-64 rounded-lg bg-slate-900/90 p-3 text-white shadow-lg"
    >
      <p className="text-xs text-slate-300">{labels.heading}</p>
      <h3 id={id} className="mt-0.5 truncate text-sm font-semibold">
        {title}
      </h3>
      {autoplay ? (
        <div className="mt-2 flex items-center gap-2 text-xs text-slate-300" aria-hidden="true">
          <svg viewBox="0 0 20 20" className="size-5 -rotate-90">
            <circle
              cx="10"
              cy="10"
              r="8"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeWidth="2"
            />
            <circle
              cx="10"
              cy="10"
              r="8"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="50.27"
              strokeDashoffset={50.27 * (left / seconds)}
            />
          </svg>
          {labels.countdown(left)}
        </div>
      ) : null}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-8 rounded-md bg-white/15 text-sm hover:bg-white/25"
        >
          {labels.cancel}
        </button>
        <button
          type="button"
          onClick={onPlay}
          className="h-8 rounded-md bg-white text-sm font-medium text-slate-900 hover:bg-slate-200"
        >
          {labels.play}
        </button>
      </div>
    </section>
  );
}
`;export{e as default};