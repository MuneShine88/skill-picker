var e=`import { useRef, type ReactNode } from "react";

export interface ResizableSplitPaneProps {
  /** Left pane percentage width between \`min\` and \`max\`. */
  readonly ratio: number;
  readonly min?: number;
  readonly max?: number;
  readonly onChange: (nextRatio: number) => void;
  readonly left: ReactNode;
  readonly right: ReactNode;
}

/**
 * Two-column split container with an accessible drag and keyboard separator so users can
 * adjust the width balance between navigation and workspace panes.
 */
export function ResizableSplitPane({
  ratio,
  min = 25,
  max = 75,
  onChange,
  left,
  right,
}: ResizableSplitPaneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const clamp = (value: number) => Math.min(max, Math.max(min, Math.round(value)));

  const handlePointerMove = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    onChange(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  return (
    <div
      ref={containerRef}
      className="flex h-44 w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white"
    >
      <div style={{ width: \`\${ratio}%\` }} className="shrink-0 overflow-hidden bg-slate-50 p-3">
        {left}
      </div>
      <div
        role="separator"
        tabIndex={0}
        aria-label="패널 크기 조절"
        aria-orientation="vertical"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={ratio}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            onChange(clamp(ratio - 5));
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            onChange(clamp(ratio + 5));
          }
        }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture?.(event.pointerId);
          handlePointerMove(event.clientX);
        }}
        onPointerMove={(event) => {
          if (event.buttons === 1) handlePointerMove(event.clientX);
        }}
        className="flex w-2.5 shrink-0 cursor-col-resize items-center justify-center border-x border-slate-200 bg-slate-100 hover:bg-blue-100 focus-visible:bg-blue-200 focus-visible:outline-none"
      >
        <span aria-hidden="true" className="h-6 w-0.5 rounded-full bg-slate-400" />
      </div>
      <div className="min-w-0 flex-1 overflow-hidden p-3">{right}</div>
    </div>
  );
}
`;export{e as default};