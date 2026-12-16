var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";

export interface Chapter {
  /** Start time in seconds; the first chapter starts at 0. */
  readonly start: number;
  readonly title: string;
}

export interface SeekPreviewProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (time: number) => void;
  readonly duration: number;
  readonly chapters: readonly Chapter[];
  /** The frame shown above the time, e.g. a sprite of video stills. */
  readonly renderPreview?: (time: number, chapter: Chapter) => ReactNode;
}

function formatTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  return \`\${Math.floor(whole / 60)}:\${String(whole % 60).padStart(2, "0")}\`;
}

function chapterAt(chapters: readonly Chapter[], time: number): Chapter {
  return chapters.findLast((chapter) => chapter.start <= time) ?? chapters[0]!;
}

/**
 * A timeline that shows a preview of where it would jump: hover or drag over it and a frame,
 * the chapter and the time float above the pointer. Chapter starts split the track, and the
 * range input underneath keeps arrow-key seeking.
 */
export function SeekPreview({
  label,
  value,
  onChange,
  duration,
  chapters,
  renderPreview,
}: SeekPreviewProps) {
  const track = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [focused, setFocused] = useState(false);
  const shown = hover ?? (focused ? value : null);
  const current = chapterAt(chapters, value);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const box = track.current?.getBoundingClientRect();
    if (!box || box.width === 0) return;
    const ratio = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
    setHover(Math.round(ratio * duration));
  }

  return (
    <div className="relative pt-2">
      {shown !== null ? (
        <div
          aria-hidden="true"
          style={{ left: \`clamp(3.5rem, \${(shown / duration) * 100}%, calc(100% - 3.5rem))\` }}
          className="pointer-events-none absolute bottom-full mb-1 w-28 -translate-x-1/2 rounded-md bg-slate-900 p-1 text-center text-white shadow-lg"
        >
          {renderPreview?.(shown, chapterAt(chapters, shown))}
          <p className="mt-1 truncate text-xs font-medium">{chapterAt(chapters, shown).title}</p>
          <p className="text-xs text-slate-300 tabular-nums">{formatTime(shown)}</p>
        </div>
      ) : null}
      <div
        ref={track}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHover(null)}
        className="relative h-5"
      >
        <div className="absolute inset-x-0 top-2 h-1 overflow-hidden rounded-full bg-slate-300">
          <div className="h-full bg-red-600" style={{ width: \`\${(value / duration) * 100}%\` }} />
        </div>
        {chapters.slice(1).map((chapter) => (
          <span
            key={chapter.start}
            className="absolute top-2 h-1 w-0.5 bg-white"
            style={{ left: \`\${(chapter.start / duration) * 100}%\` }}
          />
        ))}
        <input
          type="range"
          min={0}
          max={duration}
          step={1}
          value={value}
          aria-label={label}
          aria-valuetext={\`\${formatTime(value)}, \${current.title}\`}
          onChange={(event) => onChange(Number(event.target.value))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="absolute inset-0 w-full cursor-pointer opacity-0"
        />
      </div>
      <p className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
        <span>
          {formatTime(value)} · {current.title}
        </span>
        <span>{formatTime(duration)}</span>
      </p>
    </div>
  );
}
`;export{e as default};