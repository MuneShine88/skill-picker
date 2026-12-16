var e=`import { useEffect, useState, type ReactNode, type RefObject } from "react";

/** True once the element (or the page if omitted) has scrolled past \`offset\` px. */
export function useScrolled(scrollRef?: RefObject<HTMLElement | null>, offset = 4) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const element = scrollRef?.current;
    const target: HTMLElement | Window = element ?? window;
    const readTop = () => (element ? element.scrollTop : window.scrollY);
    const update = () => setScrolled(readTop() > offset);
    update();
    target.addEventListener("scroll", update, { passive: true });
    return () => target.removeEventListener("scroll", update);
  }, [scrollRef, offset]);

  return scrolled;
}

export interface StickyHeaderProps {
  readonly title: string;
  readonly action?: ReactNode;
  /** Adds a divider and shadow once the header docks at the top edge. */
  readonly scrolled: boolean;
}

/**
 * Header positioned in normal document flow (\`position: sticky; top: 0\`). It starts below
 * any leading banner or summary, then docks to the top edge once scrolled past it.
 */
export function StickyHeader({ title, action, scrolled }: StickyHeaderProps) {
  return (
    <header
      className={\`sticky top-0 z-10 flex h-12 items-center justify-between bg-white/95 px-4 backdrop-blur transition-shadow duration-200 motion-reduce:transition-none \${
        scrolled ? "border-b border-slate-200 shadow-sm" : "border-b border-slate-100"
      }\`}
    >
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {action}
    </header>
  );
}
`;export{e as default};