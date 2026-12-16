var e=`import { useId, useState } from "react";

export interface VariantColor {
  readonly id: string;
  readonly label: string;
  /** Tailwind background class of the swatch, e.g. "bg-white". */
  readonly swatch: string;
}

export interface VariantLabels {
  readonly color: string;
  readonly size: string;
  readonly soldOut: string;
  readonly buy: string;
  readonly chooseSize: string;
  /** Notice when a colour change frees the size, e.g. (color, size) => \`\${color} \${size}은 품절…\`. */
  readonly sizeCleared: (color: string, size: string) => string;
}

export interface ProductVariantSelectorProps {
  readonly colors: readonly VariantColor[];
  readonly sizes: readonly string[];
  readonly isAvailable: (colorId: string, size: string) => boolean;
  readonly initialColorId: string;
  readonly labels: VariantLabels;
  readonly onBuy?: (variant: { colorId: string; size: string }) => void;
}

/**
 * Colour and size pickers that respect the stock of each combination. Sizes sold out in the
 * chosen colour are disabled and marked in text. When a new colour makes the chosen size
 * unavailable, the size is released (never silently swapped) and a notice says why; the buy
 * button waits until a size is chosen again.
 */
export function ProductVariantSelector({
  colors,
  sizes,
  isAvailable,
  initialColorId,
  labels,
  onBuy,
}: ProductVariantSelectorProps) {
  const id = useId();
  const [colorId, setColorId] = useState(initialColorId);
  const [size, setSize] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const color = colors.find((candidate) => candidate.id === colorId)!;

  function chooseColor(next: VariantColor) {
    setColorId(next.id);
    if (size && !isAvailable(next.id, size)) {
      setNotice(labels.sizeCleared(next.label, size));
      setSize(null);
    } else {
      setNotice("");
    }
  }

  return (
    <div className="space-y-3 text-sm">
      <fieldset>
        <legend className="mb-1.5 text-xs text-slate-500">
          {labels.color} · <span className="font-medium text-slate-900">{color.label}</span>
        </legend>
        <div className="flex gap-2">
          {colors.map((option) => (
            <label
              key={option.id}
              className="cursor-pointer rounded-full p-0.5 ring-2 ring-transparent has-checked:ring-slate-900 has-focus-visible:ring-blue-600"
            >
              <input
                type="radio"
                name={\`\${id}-color\`}
                checked={option.id === colorId}
                onChange={() => chooseColor(option)}
                className="sr-only"
              />
              <span className="sr-only">{option.label}</span>
              <span
                aria-hidden="true"
                className={\`block size-6 rounded-full border border-slate-300 \${option.swatch}\`}
              />
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-1.5 text-xs text-slate-500">{labels.size}</legend>
        <div className="grid grid-cols-4 gap-1.5">
          {sizes.map((option) => {
            const available = isAvailable(colorId, option);
            return (
              <label
                key={option}
                className={\`relative flex h-9 flex-col items-center justify-center rounded-lg border text-sm tabular-nums \${available ? "cursor-pointer border-slate-300 has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600" : "cursor-not-allowed border-slate-100 text-slate-300"}\`}
              >
                <input
                  type="radio"
                  name={\`\${id}-size\`}
                  disabled={!available}
                  checked={option === size}
                  onChange={() => {
                    setSize(option);
                    setNotice("");
                  }}
                  className="sr-only"
                />
                <span className={available ? "" : "line-through"}>{option}</span>
                {!available && <span className="text-[10px] leading-3">{labels.soldOut}</span>}
              </label>
            );
          })}
        </div>
      </fieldset>

      <p role="status" className="min-h-4 text-xs text-amber-700">
        {notice}
      </p>

      <button
        type="button"
        disabled={!size}
        onClick={() => size && onBuy?.({ colorId, size })}
        className="w-full rounded-lg bg-slate-900 py-2.5 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"
      >
        {size ? labels.buy : labels.chooseSize}
      </button>
    </div>
  );
}
`;export{e as default};