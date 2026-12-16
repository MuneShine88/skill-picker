var e=`import type { KeyboardEvent } from "react";

/** 75 → "1:15". */
export function formatTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  return \`\${Math.floor(whole / 60)}:\${String(whole % 60).padStart(2, "0")}\`;
}

export interface VideoControlsLabels {
  readonly group: string;
  readonly play: string;
  readonly pause: string;
  readonly seek: string;
  readonly mute: string;
  readonly unmute: string;
  readonly fullscreen: string;
}

export interface VideoControlsProps {
  readonly playing: boolean;
  readonly onPlayingChange: (playing: boolean) => void;
  /** Current position and length in seconds, read from the video element. */
  readonly time: number;
  readonly duration: number;
  readonly onSeek: (time: number) => void;
  readonly muted: boolean;
  readonly onMutedChange: (muted: boolean) => void;
  readonly onFullscreen?: () => void;
  readonly labels: VideoControlsLabels;
}

const ICON = "size-5 fill-current";

/**
 * The control bar laid over a video: play and pause, the timeline with the time, mute and full
 * screen. K toggles playback and M toggles sound while focus is inside the bar; the timeline is a
 * native range, so the arrow keys seek.
 */
export function VideoControls({
  playing,
  onPlayingChange,
  time,
  duration,
  onSeek,
  muted,
  onMutedChange,
  onFullscreen,
  labels,
}: VideoControlsProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "k") onPlayingChange(!playing);
    else if (event.key === "m") onMutedChange(!muted);
  }

  const button = "grid size-8 shrink-0 place-items-center rounded-md hover:bg-white/15";

  return (
    <div
      role="group"
      aria-label={labels.group}
      onKeyDown={handleKeyDown}
      className="flex items-center gap-2 bg-linear-to-t from-black/75 to-transparent px-2 pt-6 pb-1.5 text-white"
    >
      <button
        type="button"
        aria-label={playing ? labels.pause : labels.play}
        onClick={() => onPlayingChange(!playing)}
        className={button}
      >
        {playing ? (
          <svg viewBox="0 0 20 20" className={ICON} aria-hidden="true">
            <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" />
          </svg>
        ) : (
          <svg viewBox="0 0 20 20" className={ICON} aria-hidden="true">
            <path d="M6 3.5v13l10.5-6.5z" />
          </svg>
        )}
      </button>
      <input
        type="range"
        min={0}
        max={duration}
        step={1}
        value={time}
        aria-label={labels.seek}
        aria-valuetext={\`\${formatTime(time)} / \${formatTime(duration)}\`}
        onChange={(event) => onSeek(Number(event.target.value))}
        className="min-w-0 flex-1 accent-white"
      />
      <span className="shrink-0 text-xs tabular-nums">
        {formatTime(time)} / {formatTime(duration)}
      </span>
      <button
        type="button"
        aria-label={muted ? labels.unmute : labels.mute}
        onClick={() => onMutedChange(!muted)}
        className={button}
      >
        <svg viewBox="0 0 20 20" className={ICON} aria-hidden="true">
          <path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" />
          {muted ? (
            <path d="M13 7.5l4 5M17 7.5l-4 5" stroke="currentColor" strokeWidth="1.6" />
          ) : (
            <path
              d="M13 7a4 4 0 0 1 0 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>
      {onFullscreen ? (
        <button
          type="button"
          aria-label={labels.fullscreen}
          onClick={onFullscreen}
          className={button}
        >
          <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
            <path
              d="M3.5 8V3.5H8M12 3.5h4.5V8M16.5 12v4.5H12M8 16.5H3.5V12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
`;export{e as default};