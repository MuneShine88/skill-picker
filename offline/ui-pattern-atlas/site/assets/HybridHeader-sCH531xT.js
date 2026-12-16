var e=`import { useEffect, useState, type ReactNode, type RefObject } from "react";

/** Tracks scroll direction: hides on downward scroll and reveals immediately on upward scroll. */
export function useHybridHeaderScroll(
  scrollRef?: RefObject<HTMLElement | null>,
  offset = 4,
  threshold = 8,
) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const element = scrollRef?.current;
    const target: HTMLElement | Window = element ?? window;
    const readTop = () => (element ? element.scrollTop : window.scrollY);
    let turningPoint = Math.max(0, readTop());
    let movingDown = false;
    setScrolled(readTop() > offset);
    setHidden(false);

    function update() {
      const top = readTop();
      setScrolled(top > offset);
      const bottom = element
        ? element.scrollHeight - element.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(top, bottom));
      turningPoint = movingDown ? Math.max(y, turningPoint) : Math.min(y, turningPoint);
      if (y > 0 && Math.abs(y - turningPoint) < threshold) return;
      movingDown = y > turningPoint;
      turningPoint = y;
      setHidden(movingDown && y > offset);
    }

    target.addEventListener("scroll", update, { passive: true });
    return () => target.removeEventListener("scroll", update);
  }, [scrollRef, offset, threshold]);

  return { scrolled, hidden };
}

export interface HybridHeaderProps {
  readonly title: string;
  readonly action?: ReactNode;
  readonly scrolled: boolean;
  readonly hidden: boolean;
}

/**
 * Scroll-reactive header that gets out of the way while scrolling down and reappears as soon
 * as the reader scrolls back up. Keyboard focus or an open select control forces it visible.
 */
export function HybridHeader({ title, action, scrolled, hidden }: HybridHeaderProps) {
  return (
    <header
      className={\`sticky top-0 z-10 flex h-12 items-center justify-between bg-white/95 px-4 backdrop-blur transition-[translate,box-shadow] duration-200 has-focus-visible:translate-y-0 has-[select:open]:translate-y-0 motion-reduce:transition-none \${
        hidden ? "-translate-y-full shadow-none" : ""
      } \${
        scrolled && !hidden ? "border-b border-slate-200 shadow-sm" : "border-b border-transparent"
      }\`}
    >
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {action}
    </header>
  );
}
`;export{e as default};