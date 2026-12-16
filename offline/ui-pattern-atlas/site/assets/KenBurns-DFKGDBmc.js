var e=`import { useState, type CSSProperties, type ReactNode } from "react";

export interface KenBurnsProps {
  /** The picture: an <img>, <svg> or any element that fills the frame. */
  readonly children: ReactNode;
  /** Text over the picture. It stays still while the picture moves. */
  readonly caption?: ReactNode;
  /** Seconds for one slow move in one direction. */
  readonly duration?: number;
  readonly pauseLabel?: string;
  readonly playLabel?: string;
}

/**
 * Still picture that slowly zooms and drifts, then returns, so a photo feels like a shot from
 * a film. It never stops by itself, so it has a pause button (WCAG 2.2.2); reduced motion
 * leaves the picture still and removes the button.
 */
export function KenBurns({
  children,
  caption,
  duration = 8,
  pauseLabel = "멈추기",
  playLabel = "재생",
}: KenBurnsProps) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative overflow-hidden rounded-xl">
      <style>
        {"@keyframes ken-burns-drift { to { transform: scale(1.25) translate(-5%, -4%) } }"}
      </style>
      <div
        style={
          {
            "--ken-burns-duration": \`\${duration}s\`,
            animationPlayState: paused ? "paused" : undefined,
          } as CSSProperties
        }
        className="motion-safe:animate-[ken-burns-drift_var(--ken-burns-duration)_ease-in-out_infinite_alternate]"
      >
        {children}
      </div>
      {caption ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3 pt-10 text-white">
          {caption}
        </div>
      ) : null}
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
        className="absolute top-2 right-2 rounded-md bg-black/60 px-2 py-1 text-xs text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none motion-reduce:hidden"
      >
        {paused ? playLabel : pauseLabel}
      </button>
    </div>
  );
}
`;export{e as default};