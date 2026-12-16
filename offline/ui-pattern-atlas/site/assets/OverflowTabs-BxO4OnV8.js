var e=`import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export interface OverflowTab {
  readonly id: string;
  readonly label: string;
}

export interface OverflowTabsProps {
  readonly label: string;
  readonly tabs: readonly OverflowTab[];
  readonly selected: string;
  readonly onSelect: (id: string) => void;
  /** Text of the overflow button while the selected tab is still in the row, e.g. "더 보기". */
  readonly moreLabel: string;
  /**
   * Accessible name of the overflow button while it stands in for the selected tab,
   * e.g. (tab) => \`더 보기, \${tab} 선택됨\`.
   */
  readonly moreSelectedLabel: (tabLabel: string) => string;
  /** Content of the selected tab. */
  readonly children: ReactNode;
}

const TAB_CLASS =
  "relative shrink-0 px-3 py-2.5 text-sm whitespace-nowrap text-slate-500 hover:text-slate-900 focus-visible:bg-slate-100 focus-visible:outline-none";
const SELECTED_CLASS =
  "font-semibold text-slate-900 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-slate-900";

/**
 * Tab row that keeps as many leading tabs as fit and moves the rest into a "more" button.
 * When the selected tab lives in the overflow list, the button takes its name and the
 * selected underline, so people can still see where they are. Widths are measured from an
 * invisible copy of the row, so the split follows the real text length in any language.
 */
export function OverflowTabs({
  label,
  tabs,
  selected,
  onSelect,
  moreLabel,
  moreSelectedLabel,
  children,
}: OverflowTabsProps) {
  const id = useId();
  const rowRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [visibleCount, setVisibleCount] = useState(tabs.length);
  const [menuOpen, setMenuOpen] = useState(false);

  function measure() {
    const row = rowRef.current;
    const ruler = measureRef.current;
    if (!row || !ruler) return;
    const available = row.clientWidth;
    const items = [...ruler.children] as HTMLElement[];
    const widths = items.map((item) => item.offsetWidth);
    const tabWidths = widths.slice(0, tabs.length);
    const total = tabWidths.reduce((sum, width) => sum + width, 0);
    // How many leading tabs fit beside a more button of the given width.
    const fitBeside = (moreWidth: number) => {
      let count = 0;
      let used = moreWidth;
      while (count < tabs.length && used + (tabWidths[count] ?? 0) <= available) {
        used += tabWidths[count] ?? 0;
        count += 1;
      }
      return count;
    };
    let count = tabs.length;
    if (total > available) {
      // The button shows "more" unless the selected tab ends up behind it; then it shows
      // the tab's name, which may be wider.
      count = fitBeside(widths[tabs.length] ?? 0);
      const selectedIndex = tabs.findIndex((tab) => tab.id === selected);
      if (selectedIndex >= count) {
        count = Math.min(count, fitBeside(widths[tabs.length + 1 + selectedIndex] ?? 0));
      }
    }
    setVisibleCount((current) => (current === count ? current : count));
  }

  // Re-measure after every render (text or width props may change) and on container resize.
  useLayoutEffect(measure);
  useEffect(() => {
    const row = rowRef.current;
    if (!row || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(row);
    return () => observer.disconnect();
  });

  const visible = tabs.slice(0, visibleCount);
  const overflow = tabs.slice(visibleCount);
  const selectedTab = tabs.find((tab) => tab.id === selected);
  const selectedInOverflow = overflow.some((tab) => tab.id === selected);
  const open = menuOpen && overflow.length > 0;

  useEffect(() => {
    if (!open) return;
    function close(event: PointerEvent) {
      if (!rowRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  function selectVisible(index: number) {
    const tab = visible[(index + visible.length) % visible.length];
    if (!tab) return;
    onSelect(tab.id);
    tabRefs.current[tabs.indexOf(tab)]?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = visible.findIndex((tab) => tab.id === selected);
    const moves: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowLeft: current < 0 ? visible.length - 1 : current - 1,
      Home: 0,
      End: visible.length - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectVisible(next);
  }

  function pick(tabId: string) {
    onSelect(tabId);
    setMenuOpen(false);
    moreRef.current?.focus();
  }

  return (
    <div>
      {/* Invisible copy of every tab and every label the more button can take, for widths. */}
      <div aria-hidden="true" className="pointer-events-none invisible h-0 overflow-hidden">
        <div ref={measureRef} className="flex w-max">
          {tabs.map((tab) => (
            <span key={tab.id} className={\`\${TAB_CLASS} \${SELECTED_CLASS}\`}>
              {tab.label}
            </span>
          ))}
          {[moreLabel, ...tabs.map((tab) => tab.label)].map((text, index) => (
            <span key={index} className={\`\${TAB_CLASS} \${SELECTED_CLASS} pr-7\`}>
              {text}
            </span>
          ))}
        </div>
      </div>

      <div ref={rowRef} className="flex border-b border-slate-200">
        <div role="tablist" aria-label={label} onKeyDown={handleTabKeyDown} className="flex">
          {visible.map((tab) => {
            const isSelected = tab.id === selected;
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[tabs.indexOf(tab)] = element;
                }}
                type="button"
                role="tab"
                id={\`\${id}-tab-\${tab.id}\`}
                aria-selected={isSelected}
                aria-controls={\`\${id}-panel\`}
                tabIndex={isSelected || (selectedInOverflow && tab === visible[0]) ? 0 : -1}
                onClick={() => onSelect(tab.id)}
                className={isSelected ? \`\${TAB_CLASS} \${SELECTED_CLASS}\` : TAB_CLASS}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {overflow.length > 0 && (
          <div
            className="relative"
            onKeyDown={(event) => {
              if (event.key !== "Escape" || !open) return;
              setMenuOpen(false);
              moreRef.current?.focus();
            }}
          >
            <button
              ref={moreRef}
              type="button"
              aria-expanded={open}
              aria-controls={\`\${id}-more\`}
              aria-label={
                selectedInOverflow && selectedTab ? moreSelectedLabel(selectedTab.label) : undefined
              }
              onClick={() => setMenuOpen((current) => !current)}
              className={\`\${selectedInOverflow ? \`\${TAB_CLASS} \${SELECTED_CLASS}\` : TAB_CLASS} pr-7\`}
            >
              {selectedInOverflow ? selectedTab?.label : moreLabel}
              <span
                aria-hidden="true"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-xs"
              >
                ▾
              </span>
            </button>
            {open && (
              <ul
                id={\`\${id}-more\`}
                className="absolute top-full right-0 z-10 mt-1 w-36 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
              >
                {overflow.map((tab) => (
                  <li key={tab.id}>
                    <button
                      type="button"
                      aria-current={tab.id === selected ? "page" : undefined}
                      onClick={() => pick(tab.id)}
                      className="flex w-full items-center justify-between px-3 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none aria-[current]:font-semibold aria-[current]:text-slate-900"
                    >
                      {tab.label}
                      {tab.id === selected && <span aria-hidden="true">✓</span>}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div
        role="tabpanel"
        id={\`\${id}-panel\`}
        tabIndex={0}
        {...(selectedInOverflow
          ? { "aria-label": selectedTab?.label }
          : { "aria-labelledby": \`\${id}-tab-\${selected}\` })}
        className="py-3 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
      >
        {children}
      </div>
    </div>
  );
}
`;export{e as default};