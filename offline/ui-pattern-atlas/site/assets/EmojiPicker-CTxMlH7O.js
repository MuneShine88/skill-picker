var e=`import { useState } from "react";

export interface Emoji {
  readonly char: string;
  /** Spoken and searchable name, e.g. "해". */
  readonly name: string;
}

export interface EmojiCategory {
  readonly id: string;
  readonly label: string;
  readonly emojis: readonly Emoji[];
}

export interface EmojiPickerProps {
  readonly categories: readonly EmojiCategory[];
  readonly searchLabel: string;
  readonly categoryLabel: string;
  readonly emptyText: string;
  readonly onPick: (emoji: string) => void;
}

/**
 * A panel of emoji sorted into categories, with a search over their names. Each emoji is a
 * button named after what it shows, so screen readers do not read out the raw character.
 */
export function EmojiPicker({
  categories,
  searchLabel,
  categoryLabel,
  emptyText,
  onPick,
}: EmojiPickerProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(categories[0]?.id);
  const term = query.trim();
  const shown = term
    ? categories.flatMap((category) => category.emojis).filter((emoji) => emoji.name.includes(term))
    : (categories.find((category) => category.id === active)?.emojis ?? []);

  return (
    <div className="w-64 space-y-2 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
      <input
        type="search"
        aria-label={searchLabel}
        placeholder={searchLabel}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm outline-none focus:border-blue-600"
      />
      {term ? null : (
        <div role="group" aria-label={categoryLabel} className="flex gap-1">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={category.id === active}
              onClick={() => setActive(category.id)}
              className="rounded-md px-2 py-1 text-xs text-slate-600 aria-pressed:bg-slate-100 aria-pressed:font-semibold aria-pressed:text-slate-900"
            >
              {category.label}
            </button>
          ))}
        </div>
      )}
      {shown.length ? (
        <div className="grid grid-cols-6 gap-1">
          {shown.map((emoji) => (
            <button
              key={emoji.char}
              type="button"
              aria-label={emoji.name}
              onClick={() => onPick(emoji.char)}
              className="grid aspect-square place-items-center rounded-md text-xl hover:bg-slate-100"
            >
              {emoji.char}
            </button>
          ))}
        </div>
      ) : (
        <p className="py-4 text-center text-sm text-slate-500">{emptyText}</p>
      )}
    </div>
  );
}
`;export{e as default};