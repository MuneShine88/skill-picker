var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export interface MinimapNode {
  readonly id: string;
  readonly label: string;
  /** Position and size on the canvas, in canvas px. */
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface MinimapLabels {
  readonly canvas: string;
  readonly minimap: string;
  /** Name of the draggable rectangle, including the arrow-key hint. */
  readonly viewport: string;
  readonly zoomIn: string;
  readonly zoomOut: string;
}

export interface MinimapProps {
  readonly canvasSize: { readonly width: number; readonly height: number };
  readonly viewSize: { readonly width: number; readonly height: number };
  readonly nodes: readonly MinimapNode[];
  readonly edges: readonly (readonly [from: string, to: string])[];
  readonly initialZoom?: number;
  readonly labels: MinimapLabels;
  /** Width of the minimap in px; its height follows the canvas proportions. */
  readonly minimapWidth?: number;
}

const ZOOM_STEP = 0.2;
const MIN_ZOOM = 0.4;
const MAX_ZOOM = 1.2;
const KEY_STEP = 40;

/**
 * Large canvas seen through a window, with a minimap in the corner. The minimap shows the
 * whole canvas and a rectangle for the part in view: dragging it (or the canvas) pans,
 * zooming in shrinks it. The rectangle is focusable and moves with the arrow keys.
 */
export function Minimap({
  canvasSize,
  viewSize,
  nodes,
  edges,
  initialZoom = 0.6,
  labels,
  minimapWidth = 120,
}: MinimapProps) {
  const [zoom, setZoom] = useState(initialZoom);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; from: "canvas" | "minimap" } | null>(null);
  const scale = minimapWidth / canvasSize.width;
  const visible = { width: viewSize.width / zoom, height: viewSize.height / zoom };

  function clampPan(next: { x: number; y: number }, atZoom = zoom) {
    const maxX = Math.max(0, canvasSize.width - viewSize.width / atZoom);
    const maxY = Math.max(0, canvasSize.height - viewSize.height / atZoom);
    return {
      x: Math.min(maxX, Math.max(0, next.x)),
      y: Math.min(maxY, Math.max(0, next.y)),
    };
  }

  function zoomBy(delta: number) {
    const next = Math.round(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom + delta)) * 10) / 10;
    // Keep the centre of the view where it is.
    const centre = { x: pan.x + visible.width / 2, y: pan.y + visible.height / 2 };
    setZoom(next);
    setPan(
      clampPan(
        {
          x: centre.x - viewSize.width / next / 2,
          y: centre.y - viewSize.height / next / 2,
        },
        next,
      ),
    );
  }

  function startDrag(event: PointerEvent<HTMLElement>, from: "canvas" | "minimap") {
    event.stopPropagation();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, from };
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    const current = drag.current;
    if (!current) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    drag.current = { ...current, x: event.clientX, y: event.clientY };
    // Dragging the canvas moves it with the pointer; dragging the minimap moves the view.
    const factor = current.from === "canvas" ? -1 / zoom : 1 / scale;
    setPan((previous) => clampPan({ x: previous.x + dx * factor, y: previous.y + dy * factor }));
  }

  function handleViewportKey(event: KeyboardEvent<HTMLButtonElement>) {
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-KEY_STEP, 0],
      ArrowRight: [KEY_STEP, 0],
      ArrowUp: [0, -KEY_STEP],
      ArrowDown: [0, KEY_STEP],
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    setPan((previous) => clampPan({ x: previous.x + move[0], y: previous.y + move[1] }));
  }

  const centreOf = (id: string) => {
    const node = nodes.find((candidate) => candidate.id === id);
    return node ? { x: node.x + node.width / 2, y: node.y + node.height / 2 } : { x: 0, y: 0 };
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div
      role="region"
      aria-label={labels.canvas}
      className="relative cursor-grab touch-none overflow-hidden rounded-xl border border-slate-200 bg-slate-50 select-none active:cursor-grabbing"
      style={{ width: viewSize.width, height: viewSize.height }}
      onPointerDown={(event) => startDrag(event, "canvas")}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div
        data-testid="minimap-canvas"
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: canvasSize.width,
          height: canvasSize.height,
          transform: \`scale(\${zoom}) translate(\${-pan.x}px, \${-pan.y}px)\`,
        }}
      >
        <svg
          aria-hidden="true"
          className="absolute inset-0"
          width={canvasSize.width}
          height={canvasSize.height}
        >
          {edges.map(([from, to]) => {
            const a = centreOf(from);
            const b = centreOf(to);
            return (
              <line
                key={\`\${from}-\${to}\`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className="stroke-slate-300"
                strokeWidth={3}
              />
            );
          })}
        </svg>
        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute grid place-items-center rounded-lg border-2 border-slate-300 bg-white text-xl font-medium text-slate-800"
            style={{ left: node.x, top: node.y, width: node.width, height: node.height }}
          >
            {node.label}
          </div>
        ))}
      </div>

      <div className="absolute top-2 right-2 flex flex-col overflow-hidden rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm">
        <button
          type="button"
          aria-label={labels.zoomIn}
          disabled={zoom >= MAX_ZOOM}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => zoomBy(ZOOM_STEP)}
          className="size-7 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none focus-visible:ring-inset disabled:text-slate-300"
        >
          +
        </button>
        <button
          type="button"
          aria-label={labels.zoomOut}
          disabled={zoom <= MIN_ZOOM}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => zoomBy(-ZOOM_STEP)}
          className="size-7 border-t border-slate-200 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none focus-visible:ring-inset disabled:text-slate-300"
        >
          −
        </button>
      </div>

      <div
        role="group"
        aria-label={labels.minimap}
        className="absolute right-2 bottom-2 rounded-md border border-slate-300 bg-white/90 shadow-sm"
        style={{ width: minimapWidth, height: canvasSize.height * scale }}
        onPointerDown={(event) => event.stopPropagation()}
      >
        {nodes.map((node) => (
          <span
            key={node.id}
            className="absolute rounded-[2px] bg-slate-300"
            style={{
              left: node.x * scale,
              top: node.y * scale,
              width: node.width * scale,
              height: node.height * scale,
            }}
          />
        ))}
        <button
          type="button"
          aria-label={labels.viewport}
          onPointerDown={(event) => startDrag(event, "minimap")}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={handleViewportKey}
          className="absolute block cursor-move border-2 border-blue-600 bg-blue-500/10 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none"
          style={{
            left: pan.x * scale,
            top: pan.y * scale,
            width: Math.min(visible.width, canvasSize.width) * scale,
            height: Math.min(visible.height, canvasSize.height) * scale,
          }}
        />
      </div>
    </div>
  );
}
`;export{e as default};