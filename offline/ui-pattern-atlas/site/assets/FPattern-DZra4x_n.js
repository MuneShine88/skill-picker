var e=`import type { ReactNode } from "react";

export interface FPatternItem {
  readonly id: string;
  readonly heading: string;
  readonly summary: string;
  readonly meta?: string;
}

export interface FPatternProps {
  /** Top horizontal bar: the main headline scanned across the full width. */
  readonly headline: ReactNode;
  /** Second horizontal bar: lead copy or key summary scanned slightly shorter. */
  readonly lead: ReactNode;
  /** Vertical left spine: scannable headings with keywords front-loaded on the left. */
  readonly items: readonly FPatternItem[];
}

/**
 * Text-heavy layout designed around the F-shaped scanning pattern: full-width headline on top,
 * shorter lead summary underneath, and front-loaded headings aligned down the left edge so
 * readers can scan vertically and dip in where needed.
 */
export function FPattern({ headline, lead, items }: FPatternProps) {
  return (
    <article className="grid h-full grid-rows-[auto_auto_1fr] gap-2.5 p-4 text-left">
      <div>{headline}</div>
      <div className="max-w-[82%]">{lead}</div>
      <ul className="divide-y divide-slate-100 border-t border-slate-100">
        {items.map((item) => (
          <li key={item.id} className="py-2">
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="text-xs font-bold text-slate-900">{item.heading}</h4>
              {item.meta ? <span className="text-[11px] text-slate-400">{item.meta}</span> : null}
            </div>
            <p className="mt-0.5 truncate text-xs text-slate-600">{item.summary}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
`;export{e as default};