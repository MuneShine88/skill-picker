var e=`import {
  Fragment,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** Space between a marker and its note, and between a note and the frame edge, in px. */
const GAP = 20;
const EDGE = 8;

export interface Hotspot {
  readonly id: string;
  /** Name of the part, used as the marker's accessible name and the note's heading. */
  readonly label: string;
  readonly description: string;
  /** Marker position over the image, in percent of its width and height. */
  readonly x: number;
  readonly y: number;
}

export interface ImageHotspotsProps {
  /** The picture: an <img>, <svg> or any element that fills the frame. */
  readonly image: ReactNode;
  readonly hotspots: readonly Hotspot[];
  /** Accessible name of the close button inside the note, e.g. "설명 닫기". */
  readonly closeLabel: string;
}

/**
 * Picture with markers on the parts worth explaining. Pressing a marker opens a short note
 * beside it, on the side with more room; pressing another marker swaps the note, and pressing the same marker, the close
 * button or Escape closes it. Markers stay above the note so every one remains pressable.
 * Markers are plain buttons in reading order, so keyboard and screen reader users reach every
 * note without seeing the image.
 */
export function ImageHotspots({ image, hotspots, closeLabel }: ImageHotspotsProps) {
  const id = useId();
  const frameRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [notePosition, setNotePosition] = useState<{ left: number; top: number } | null>(null);
  const open = hotspots.find((hotspot) => hotspot.id === openId);

  useEffect(() => {
    if (!openId) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenId(null);
      document.getElementById(\`\${id}-marker-\${openId}\`)?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [id, openId]);

  // Place the note beside its marker, on the side with more room, vertically centred on the
  // marker and clamped inside the frame. Measured after render because the note's height
  // depends on its text.
  useLayoutEffect(() => {
    const frame = frameRef.current;
    const note = noteRef.current;
    if (!open || !frame || !note) return;
    const width = frame.clientWidth;
    const height = frame.clientHeight;
    const markerX = (open.x / 100) * width;
    const markerY = (open.y / 100) * height;
    const clamp = (value: number, max: number) => Math.max(EDGE, Math.min(value, max - EDGE));
    const left = open.x >= 50 ? markerX - GAP - note.offsetWidth : markerX + GAP;
    setNotePosition({
      left: clamp(left, width - note.offsetWidth),
      top: clamp(markerY - note.offsetHeight / 2, height - note.offsetHeight),
    });
  }, [open]);

  return (
    <div ref={frameRef} className="relative overflow-hidden rounded-xl bg-slate-100">
      {image}
      {hotspots.map((hotspot) => {
        const isOpen = hotspot.id === openId;
        return (
          // The note follows its marker in the DOM, so Tab moves from a marker into its note.
          <Fragment key={hotspot.id}>
            <button
              id={\`\${id}-marker-\${hotspot.id}\`}
              type="button"
              aria-label={hotspot.label}
              aria-expanded={isOpen}
              aria-controls={isOpen ? \`\${id}-note\` : undefined}
              onClick={() => {
                setNotePosition(null);
                setOpenId(isOpen ? null : hotspot.id);
              }}
              style={{ left: \`\${hotspot.x}%\`, top: \`\${hotspot.y}%\` }}
              className="absolute z-20 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-slate-900/80 text-white shadow-md transition hover:bg-slate-900 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none aria-expanded:bg-blue-600"
            >
              <span
                aria-hidden="true"
                className={\`text-base leading-none transition-transform \${isOpen ? "rotate-45" : ""}\`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <section
                ref={noteRef}
                id={\`\${id}-note\`}
                aria-labelledby={\`\${id}-note-title\`}
                style={notePosition ?? { left: 0, top: 0, visibility: "hidden" }}
                className="absolute z-10 w-44 rounded-lg bg-white p-2.5 shadow-lg ring-1 ring-slate-200"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 id={\`\${id}-note-title\`} className="text-sm font-semibold text-slate-900">
                    {hotspot.label}
                  </h4>
                  <button
                    type="button"
                    aria-label={closeLabel}
                    onClick={() => {
                      setOpenId(null);
                      document.getElementById(\`\${id}-marker-\${hotspot.id}\`)?.focus();
                    }}
                    className="-mt-1 -mr-1 grid size-6 place-items-center rounded text-slate-500 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <p className="mt-0.5 text-xs leading-5 text-slate-600">{hotspot.description}</p>
              </section>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
`;export{e as default};