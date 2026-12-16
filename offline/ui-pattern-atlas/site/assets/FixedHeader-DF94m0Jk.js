var e=`import { useEffect, useState, type ReactNode, type RefObject } from "react";

/** True once the scroll container (or the page if omitted) has scrolled past \`offset\` px. */
export function useFixedHeaderScroll(scrollRef?: RefObject<HTMLElement | null>, offset = 4) {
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

export interface FixedHeaderProps {
  readonly title: string;
  readonly action?: ReactNode;
  /** Adds a subtle divider and shadow once content passes underneath. */
  readonly scrolled: boolean;
  /** Keep inside a local scroll box in embedded previews instead of pinning to the viewport. */
  readonly contained?: boolean;
}

/**
 * Header pinned to the top edge from the start (\`position: fixed\`). Because fixed positioning
 * removes the bar from document flow, leave top spacing on the content underneath so nothing
 * starts hidden behind it.
 */
export function FixedHeader({ title, action, scrolled, contained = false }: FixedHeaderProps) {
  return (
    <header
      className={\`\${
        contained ? "sticky top-0" : "fixed inset-x-0 top-0"
      } z-10 flex h-12 items-center justify-between bg-white/95 px-4 backdrop-blur transition-shadow duration-200 motion-reduce:transition-none \${
        scrolled ? "border-b border-slate-200 shadow-sm" : "border-b border-transparent"
      }\`}
    >
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {action}
    </header>
  );
}
`;export{e as default};