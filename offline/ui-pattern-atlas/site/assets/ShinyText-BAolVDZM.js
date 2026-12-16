var e=`import type { CSSProperties, ReactNode } from "react";

export interface ShinyTextProps {
  readonly children: ReactNode;
  /** Seconds one sweep takes. */
  readonly duration?: number;
  /** Number of sweeps. Keep the total under five seconds, or add a way to stop it. */
  readonly repeat?: number;
  readonly className?: string;
}

/**
 * Text with a band of light passing over it. The band is a gradient clipped to the letters, so
 * the text stays real and selectable. It sweeps a few times and rests on the plain colour;
 * remount to replay. Reduced motion shows the plain colour from the start.
 */
export function ShinyText({
  children,
  duration = 1.6,
  repeat = 3,
  className = "",
}: ShinyTextProps) {
  return (
    <>
      <style>
        {
          "@keyframes shiny-text-sweep { from { background-position: 100% 0 } to { background-position: 0 0 } }"
        }
      </style>
      <span
        style={{ "--shiny-duration": \`\${duration}s\`, "--shiny-repeat": repeat } as CSSProperties}
        className={\`bg-[linear-gradient(110deg,var(--color-indigo-700)_40%,var(--color-sky-300)_50%,var(--color-indigo-700)_60%)] bg-size-[250%_100%] bg-clip-text bg-position-[100%_0] text-transparent motion-safe:animate-[shiny-text-sweep_var(--shiny-duration)_ease-in-out_var(--shiny-repeat)] \${className}\`}
      >
        {children}
      </span>
    </>
  );
}
`;export{e as default};