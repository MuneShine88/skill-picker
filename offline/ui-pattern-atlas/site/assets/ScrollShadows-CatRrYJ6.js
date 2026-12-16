var e=`import { useEffect, useRef, useState, type ReactNode } from "react";

export interface ScrollShadowsProps {
  /** Accessible name of the scroll region, e.g. "이번 주 공지". */
  readonly label: string;
  /** Tailwind height of the scroll area, e.g. "h-48". */
  readonly heightClass?: string;
  readonly children: ReactNode;
}

/**
 * Scroll area that shades the edges where more content is hidden: only the bottom at the
 * start, both edges in the middle, only the top at the end. The region is focusable so
 * keyboard users can scroll it with the arrow keys, and the shades are purely decorative.
 */
export function ScrollShadows({ label, heightClass = "h-48", children }: ScrollShadowsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ above: false, below: false });

  function update() {
    const area = scrollRef.current;
    if (!area) return;
    const above = area.scrollTop > 1;
    const below = area.scrollTop + area.clientHeight < area.scrollHeight - 1;
    setEdges((current) =>
      current.above === above && current.below === below ? current : { above, below },
    );
  }

  useEffect(() => {
    update();
    const area = scrollRef.current;
    if (!area || typeof ResizeObserver === "undefined") return;
    // Content or container size changes can add or remove hidden content.
    const observer = new ResizeObserver(update);
    observer.observe(area);
    for (const child of area.children) observer.observe(child);
    return () => observer.disconnect();
  }, []);

  const shade =
    "pointer-events-none absolute inset-x-0 h-4 transition-opacity duration-200 motion-reduce:transition-none";

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div
        ref={scrollRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        className={\`\${heightClass} overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600\`}
      >
        {children}
      </div>
      <span
        aria-hidden="true"
        className={\`\${shade} top-0 bg-linear-to-b from-slate-900/15 to-transparent \${edges.above ? "opacity-100" : "opacity-0"}\`}
      />
      <span
        aria-hidden="true"
        className={\`\${shade} bottom-0 bg-linear-to-t from-slate-900/15 to-transparent \${edges.below ? "opacity-100" : "opacity-0"}\`}
      />
    </div>
  );
}
`;export{e as default};