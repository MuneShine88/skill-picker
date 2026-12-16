var e=`import { useState } from "react";

export interface DocumentPage {
  readonly heading: string;
  readonly text: string;
}
interface Props {
  readonly title: string;
  readonly pages: readonly DocumentPage[];
  readonly initialQuery?: string;
  readonly labels: {
    readonly search: string;
    readonly prev: string;
    readonly next: string;
    readonly empty: string;
    readonly page: (index: number, total: number) => string;
    readonly results: (position: number, total: number) => string;
  };
}
// Store offsets in the original text; matching is literal, including punctuation.
function findMatches(pages: readonly DocumentPage[], query: string) {
  const matches: { page: number; field: keyof DocumentPage; offset: number; length: number }[] = [];
  if (!query.trim()) return matches;
  const literal = new RegExp(query.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&"), "giu");
  pages.forEach((page, index) => {
    for (const field of ["heading", "text"] as const) {
      for (const match of page[field].matchAll(literal))
        matches.push({ page: index, field, offset: match.index, length: match[0].length });
    }
  });
  return matches;
}
export function FindInDocument({ title, pages, initialQuery = "", labels }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [index, setIndex] = useState(0);
  const [manualPage, setManualPage] = useState(0);
  const matches = findMatches(pages, query);
  const activeIndex = matches.length ? index % matches.length : -1;
  const active = matches[activeIndex];
  const number = active?.page ?? Math.min(manualPage, Math.max(0, pages.length - 1));
  const page = pages[number];
  function renderField(field: keyof DocumentPage) {
    if (!page) return null;
    let end = 0;
    const parts = [];
    for (const match of matches) {
      if (match.page !== number || match.field !== field) continue;
      parts.push(
        page[field].slice(end, match.offset),
        <mark
          key={match.offset}
          aria-current={match === active ? true : undefined}
          className="rounded-sm bg-yellow-100 aria-current:bg-amber-400 aria-current:font-bold"
        >
          {page[field].slice(match.offset, match.offset + match.length)}
        </mark>,
      );
      end = match.offset + match.length;
    }
    parts.push(page[field].slice(end));
    return parts;
  }
  function move(delta: number) {
    if (active) {
      setIndex((activeIndex + delta + matches.length) % matches.length);
      return;
    }
    const nearest =
      delta > 0
        ? matches.findIndex((match) => match.page > number)
        : matches.findLastIndex((match) => match.page < number);
    setIndex(nearest >= 0 ? nearest : delta > 0 ? 0 : matches.length - 1);
  }
  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="flex flex-wrap items-center gap-1">
        <input
          type="search"
          value={query}
          placeholder={labels.search}
          aria-label={labels.search}
          onKeyDown={(e) => {
            if (e.key === "Enter" && matches.length) {
              e.preventDefault();
              move(e.shiftKey ? -1 : 1);
            }
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
            setManualPage(number);
          }}
          className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-2 py-1"
        />
        <span role="status">
          {matches.length
            ? labels.results(activeIndex + 1, matches.length)
            : query.trim()
              ? labels.empty
              : ""}
        </span>
        {[-1, 1].map((delta) => (
          <button
            key={delta}
            type="button"
            disabled={matches.length === 0 || (matches.length === 1 && Boolean(active))}
            className="rounded border border-slate-300 bg-white px-2 py-1 disabled:opacity-40"
            onClick={() => move(delta)}
          >
            {delta < 0 ? labels.prev : labels.next}
          </button>
        ))}
      </div>
      {page && (
        <article className="min-h-24 space-y-2 rounded-lg border border-slate-200 bg-white p-3">
          <p className="text-slate-500">{labels.page(number + 1, pages.length)}</p>
          <h4 className="font-semibold">{renderField("heading")}</h4>
          <p>{renderField("text")}</p>
        </article>
      )}
      {pages.length > 1 && (
        <nav aria-label={title} className="flex justify-center gap-1">
          {pages.map((_, i) => (
            <button
              key={i}
              aria-label={labels.page(i + 1, pages.length)}
              aria-current={i === number ? "page" : undefined}
              className="rounded border border-slate-200 px-2 py-0.5 aria-current:bg-slate-800 aria-current:text-white"
              type="button"
              onClick={() => {
                setManualPage(i);
                setIndex(matches.findIndex((match) => match.page === i));
              }}
            >
              {i + 1}
            </button>
          ))}
        </nav>
      )}
    </section>
  );
}
`;export{e as default};