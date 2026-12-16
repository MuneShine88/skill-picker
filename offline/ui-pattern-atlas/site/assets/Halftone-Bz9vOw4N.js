var e=`import type { ReactNode } from "react";

export interface HalftoneProps {
  /** The picture. Strong light and dark areas work best. */
  readonly children: ReactNode;
  /** Distance between dots in px. */
  readonly dot?: number;
}

/**
 * Picture drawn with printing dots: big dots in the dark areas and small ones in the light.
 * A grid of soft dots lies under the grey picture, hard-light mixes the two, and raising the
 * contrast leaves only black and white. It is CSS only, so the picture keeps its own alt text.
 */
export function Halftone({ children, dot = 6 }: HalftoneProps) {
  return (
    <div
      style={{
        backgroundImage: "radial-gradient(circle, #000, #fff)",
        backgroundSize: \`\${dot}px \${dot}px\`,
      }}
      className="isolate overflow-hidden rounded-xl [filter:contrast(16)]"
    >
      <div className="mix-blend-hard-light [filter:grayscale(1)]">{children}</div>
    </div>
  );
}
`;export{e as default};