var e=`export interface AudioPlayerLabels {
  readonly play: string;
  readonly pause: string;
  readonly seek: string;
  /** e.g. 15 → "15초 뒤로". */
  readonly back: (seconds: number) => string;
  readonly forward: (seconds: number) => string;
}

export interface AudioPlayerProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly playing: boolean;
  readonly onPlayingChange: (playing: boolean) => void;
  /** Current position and length in seconds, read from the audio element. */
  readonly time: number;
  readonly duration: number;
  readonly onSeek: (time: number) => void;
  readonly skipBack?: number;
  readonly skipForward?: number;
  readonly labels: AudioPlayerLabels;
}

function formatTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const rest = String(whole % 60).padStart(2, "0");
  return hours > 0 ? \`\${hours}:\${String(minutes).padStart(2, "0")}:\${rest}\` : \`\${minutes}:\${rest}\`;
}

/**
 * A player for spoken audio such as podcasts: the episode, a timeline with the time on either
 * side, and skip buttons that jump back a little and forward a little more, since people rewind
 * to re-hear a sentence and skip ahead past an ad.
 */
export function AudioPlayer({
  title,
  subtitle,
  playing,
  onPlayingChange,
  time,
  duration,
  onSeek,
  skipBack = 15,
  skipForward = 30,
  labels,
}: AudioPlayerProps) {
  const skip = "grid size-10 place-items-center rounded-full text-slate-700 hover:bg-slate-100";

  return (
    <section aria-label={title} className="space-y-3 rounded-xl border border-slate-200 p-4">
      <div>
        <h3 className="font-semibold text-slate-900">{title}</h3>
        {subtitle ? <p className="text-sm text-slate-500">{subtitle}</p> : null}
      </div>
      <div>
        <input
          type="range"
          min={0}
          max={duration}
          step={1}
          value={time}
          aria-label={labels.seek}
          aria-valuetext={\`\${formatTime(time)} / \${formatTime(duration)}\`}
          onChange={(event) => onSeek(Number(event.target.value))}
          className="w-full accent-violet-600"
        />
        <p className="flex justify-between text-xs text-slate-500 tabular-nums">
          <span>{formatTime(time)}</span>
          <span>{formatTime(duration)}</span>
        </p>
      </div>
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label={labels.back(skipBack)}
          onClick={() => onSeek(Math.max(time - skipBack, 0))}
          className={skip}
        >
          <span aria-hidden="true" className="text-sm font-medium">
            -{skipBack}
          </span>
        </button>
        <button
          type="button"
          aria-label={playing ? labels.pause : labels.play}
          onClick={() => onPlayingChange(!playing)}
          className="grid size-12 place-items-center rounded-full bg-violet-600 text-white hover:bg-violet-700"
        >
          <svg viewBox="0 0 20 20" className="size-5 fill-current" aria-hidden="true">
            <path d={playing ? "M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" : "M6 3.5v13l10.5-6.5z"} />
          </svg>
        </button>
        <button
          type="button"
          aria-label={labels.forward(skipForward)}
          onClick={() => onSeek(Math.min(time + skipForward, duration))}
          className={skip}
        >
          <span aria-hidden="true" className="text-sm font-medium">
            +{skipForward}
          </span>
        </button>
      </div>
    </section>
  );
}
`;export{e as default};