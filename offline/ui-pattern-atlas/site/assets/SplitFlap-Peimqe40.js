var e=`import { useEffect, useState } from "react";

export interface SplitFlapProps {
  /** Every text shown on one board should have the same length. */
  readonly text: string;
  /** Characters a flap passes on its way. Use ones that suit the language of the text. */
  readonly charset?: string;
  /** Time one character stays up, in ms. */
  readonly step?: number;
}

function wantsReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Departure-board text: each cell flips through a few characters and lands on its own, one
 * after another from the left. Change \`text\` to flip again. The cells are decorative; screen
 * readers get the whole text, and reduced motion shows it at once.
 */
export function SplitFlap({ text, charset = "0123456789ABCDEF", step = 70 }: SplitFlapProps) {
  return (
    <p>
      <span className="sr-only">{text}</span>
      <Flaps key={text} text={text} charset={charset} step={step} />
    </p>
  );
}

/** Number of flips before the cell at \`index\` lands. */
const flipsBefore = (index: number) => 3 + index * 2;

function Flaps({ text, charset, step }: Required<SplitFlapProps>) {
  const cells = Array.from(text);
  const last = flipsBefore(cells.length - 1);
  const [tick, setTick] = useState(() => (wantsReducedMotion() ? last : 0));
  const done = tick >= last;

  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => setTick((value) => value + 1), step);
    return () => clearInterval(timer);
  }, [done, step]);

  return (
    <span aria-hidden="true" className="flex gap-1">
      <style>{"@keyframes split-flap-drop { from { transform: rotateX(-80deg) } }"}</style>
      {cells.map((cell, index) => {
        const landed = tick >= flipsBefore(index) || cell === " ";
        const shown = landed ? cell : charset[(tick * 3 + index * 5) % charset.length];
        return (
          <span
            key={index}
            className="relative grid h-11 w-8 place-items-center overflow-hidden rounded-md bg-slate-900 text-xl font-bold text-slate-50 [perspective:120px]"
          >
            <span key={shown} className="block motion-safe:animate-[split-flap-drop_70ms_ease-out]">
              {shown}
            </span>
            <span className="absolute inset-x-0 top-1/2 h-px bg-slate-950/70" />
          </span>
        );
      })}
    </span>
  );
}
`;export{e as default};