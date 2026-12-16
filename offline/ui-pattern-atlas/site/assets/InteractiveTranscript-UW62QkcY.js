var e=`import { useEffect, useRef, useState } from "react";

export interface TranscriptCue {
  /** Start time in seconds. */
  readonly start: number;
  readonly text: string;
}

export interface InteractiveTranscriptLabels {
  readonly play: string;
  readonly pause: string;
  readonly transcript: string;
  /** Button that turns following back on after the reader scrolled away. */
  readonly follow: string;
}

export interface InteractiveTranscriptProps {
  readonly cues: readonly TranscriptCue[];
  /** Length of the recording in seconds. */
  readonly duration: number;
  readonly labels: InteractiveTranscriptLabels;
}

const TICK_SECONDS = 0.25;
const SCROLL_KEYS = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];

export function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return \`\${Math.floor(whole / 60)}:\${String(whole % 60).padStart(2, "0")}\`;
}

/**
 * Player with a transcript that follows playback. The sentence being spoken is highlighted
 * and kept in view; pressing any sentence seeks there. When the reader scrolls the transcript
 * themselves, following pauses so the list does not jump away, and a button brings it back.
 * Playback is simulated with a timer here; connect \`time\` to a real media element in use.
 */
export function InteractiveTranscript({ cues, duration, labels }: InteractiveTranscriptProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const cueRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [following, setFollowing] = useState(true);
  const current = cues.findLastIndex((cue) => cue.start <= time);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setTime((previous) => {
        const next = previous + TICK_SECONDS;
        if (next >= duration) setPlaying(false);
        return Math.min(next, duration);
      });
    }, TICK_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [playing, duration]);

  // Keep the spoken sentence in view, without scrolling the page around the transcript.
  useEffect(() => {
    const list = listRef.current;
    const cue = cueRefs.current[current];
    if (!following || !list || !cue) return;
    const top = cue.offsetTop - list.offsetTop - list.clientHeight / 2 + cue.offsetHeight / 2;
    if (list.scrollTo) list.scrollTo({ top, behavior: "smooth" });
    else list.scrollTop = top;
  }, [current, following]);

  function seek(start: number) {
    setTime(start);
    setFollowing(true);
  }

  return (
    <div className="space-y-2 text-sm">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={playing ? labels.pause : labels.play}
          onClick={() => {
            if (time >= duration) setTime(0);
            setPlaying((value) => !value);
          }}
          className="grid size-9 shrink-0 place-items-center rounded-full bg-slate-900 text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
        </button>
        <span aria-hidden="true" className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
          <span
            className="block h-full bg-slate-900"
            style={{ width: \`\${(time / duration) * 100}%\` }}
          />
        </span>
        <span className="text-xs text-slate-500 tabular-nums">
          <time>{formatTime(time)}</time> / <time>{formatTime(duration)}</time>
        </span>
      </div>

      <div className="relative">
        <ol
          ref={listRef}
          aria-label={labels.transcript}
          onWheel={() => setFollowing(false)}
          onTouchMove={() => setFollowing(false)}
          onKeyDown={(event) => {
            if (SCROLL_KEYS.includes(event.key)) setFollowing(false);
          }}
          className="max-h-40 space-y-0.5 overflow-y-auto overscroll-contain rounded-lg border border-slate-200 p-1"
        >
          {cues.map((cue, index) => (
            <li key={cue.start}>
              <button
                ref={(element) => {
                  cueRefs.current[index] = element;
                }}
                type="button"
                aria-current={index === current ? "true" : undefined}
                onClick={() => seek(cue.start)}
                className="flex w-full gap-2 rounded-md px-2 py-1.5 text-left text-slate-600 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-[current]:bg-amber-100 aria-[current]:text-slate-900"
              >
                <time className="w-9 shrink-0 text-xs leading-5 text-slate-400 tabular-nums">
                  {formatTime(cue.start)}
                </time>
                <span>{cue.text}</span>
              </button>
            </li>
          ))}
        </ol>
        {!following && (
          <button
            type="button"
            onClick={() => setFollowing(true)}
            className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-3 py-1 text-xs text-white shadow focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {labels.follow}
          </button>
        )}
      </div>
    </div>
  );
}
`;export{e as default};