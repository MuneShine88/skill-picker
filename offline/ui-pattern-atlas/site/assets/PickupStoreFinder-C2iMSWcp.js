var e=`import { useId, useState } from "react";

export interface PickupItem {
  readonly id: string;
  readonly name: string;
  readonly quantity: number;
}

export interface PickupStore {
  readonly id: string;
  readonly name: string;
  /** Pin position on the map, in percent. */
  readonly x: number;
  readonly y: number;
  /** Units in stock per item id. */
  readonly stock: Readonly<Record<string, number>>;
}

export interface PickupStoreFinderLabels {
  readonly cart: string;
  readonly map: string;
  readonly stores: string;
  readonly allAvailable: string;
  /** Reason a store cannot fill the cart, e.g. (item, missing) => \`\${item} \${missing}개 부족\`. */
  readonly shortage: (itemName: string, missing: number) => string;
  readonly increase: (itemName: string) => string;
  readonly decrease: (itemName: string) => string;
  /** Status for the chosen store; \`reasons\` is empty when it has everything. */
  readonly status: (storeName: string, reasons: readonly string[]) => string;
}

export interface PickupStoreFinderProps {
  readonly items: readonly PickupItem[];
  readonly stores: readonly PickupStore[];
  readonly initialStoreId: string;
  readonly maxQuantity?: number;
  readonly labels: PickupStoreFinderLabels;
}

/**
 * Pickup chooser that checks the whole cart against each store. Changing a quantity
 * re-checks every store at once; a store that falls short shows the same reason on its map
 * pin and its card. The chosen store is never switched for the person: it stays chosen,
 * marked as short, until they pick another one.
 */
export function PickupStoreFinder({
  items: initialItems,
  stores,
  initialStoreId,
  maxQuantity = 9,
  labels,
}: PickupStoreFinderProps) {
  const id = useId();
  const [items, setItems] = useState(initialItems);
  const [storeId, setStoreId] = useState(initialStoreId);

  const reasonsFor = (store: PickupStore) =>
    items.flatMap((item) => {
      const missing = item.quantity - (store.stock[item.id] ?? 0);
      return missing > 0 ? [labels.shortage(item.name, missing)] : [];
    });
  const chosen = stores.find((store) => store.id === storeId)!;

  function changeQuantity(itemId: string, delta: number) {
    setItems((current) =>
      current.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.min(maxQuantity, Math.max(1, item.quantity + delta)) }
          : item,
      ),
    );
  }

  const stepper =
    "grid size-6 place-items-center rounded border border-slate-300 text-slate-600 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300";

  return (
    <div className="space-y-2 text-sm">
      <ul aria-label={labels.cart} className="space-y-1">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-2">
            <span className="text-slate-800">{item.name}</span>
            <span className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={labels.decrease(item.name)}
                disabled={item.quantity <= 1}
                onClick={() => changeQuantity(item.id, -1)}
                className={stepper}
              >
                −
              </button>
              <span className="w-4 text-center tabular-nums">{item.quantity}</span>
              <button
                type="button"
                aria-label={labels.increase(item.name)}
                disabled={item.quantity >= maxQuantity}
                onClick={() => changeQuantity(item.id, 1)}
                className={stepper}
              >
                +
              </button>
            </span>
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <div
          role="img"
          aria-label={labels.map}
          className="relative h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-emerald-50"
        >
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-0 h-3 w-full -rotate-12 bg-sky-200"
          />
          {stores.map((store) => {
            const short = reasonsFor(store).length > 0;
            return (
              <span
                key={store.id}
                aria-hidden="true"
                className={\`absolute grid -translate-1/2 place-items-center rounded-full font-semibold text-white \${store.id === storeId ? "size-6 bg-slate-900 ring-2 ring-white" : "size-4 bg-slate-500"} \${short ? "text-[11px]" : "text-[8px]"}\`}
                style={{ left: \`\${store.x}%\`, top: \`\${store.y}%\` }}
              >
                {short ? "!" : ""}
                {short && <span className="absolute inset-0 rounded-full ring-2 ring-amber-400" />}
              </span>
            );
          })}
        </div>

        <fieldset className="min-w-0 flex-1">
          <legend className="sr-only">{labels.stores}</legend>
          <div className="space-y-1">
            {stores.map((store) => {
              const reasons = reasonsFor(store);
              return (
                <label
                  key={store.id}
                  className="flex cursor-pointer items-baseline justify-between gap-2 rounded-lg border border-slate-200 px-2.5 py-1 has-checked:border-slate-900 has-checked:bg-slate-50 has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
                >
                  <input
                    type="radio"
                    name={\`\${id}-store\`}
                    checked={store.id === storeId}
                    onChange={() => setStoreId(store.id)}
                    className="sr-only"
                  />
                  <span className="shrink-0 font-medium text-slate-900">{store.name}</span>
                  <span
                    className={\`truncate text-xs \${reasons.length ? "text-amber-700" : "text-emerald-700"}\`}
                  >
                    <span aria-hidden="true">{reasons.length ? "! " : "✓ "}</span>
                    {reasons.length ? reasons.join(", ") : labels.allAvailable}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <p role="status" className="border-t border-slate-100 pt-1.5 text-slate-700">
        {labels.status(chosen.name, reasonsFor(chosen))}
      </p>
    </div>
  );
}
`;export{e as default};