var e=`import { Fragment, useRef, useState } from "react";

export interface MapPlace {
  readonly id: string;
  readonly name: string;
  readonly x: number;
  readonly y: number;
}
interface Props {
  readonly places: readonly MapPlace[];
  readonly label: string;
  readonly overviewLabel: string;
  readonly countLabel: (count: number, expanded: boolean) => string;
  readonly initialExpanded?: boolean;
}

// Coordinates in the local map's 300 × 150 drawing space.
function clusters(places: readonly MapPlace[]) {
  const remaining = new Set(places);
  const groups: MapPlace[][] = [];
  for (const place of remaining) {
    const group = [place];
    remaining.delete(place);
    for (const member of group) {
      for (const other of remaining) {
        if (Math.hypot(member.x - other.x, member.y - other.y) <= 22) {
          remaining.delete(other);
          group.push(other);
        }
      }
    }
    groups.push(group);
  }
  return groups;
}

export function MapMarkerClustering({
  places,
  label,
  overviewLabel,
  countLabel,
  initialExpanded = false,
}: Props) {
  const groups = clusters(places);
  const [groupId, setGroupId] = useState<string | null>(
    initialExpanded ? (groups.find((group) => group.length > 1)?.[0]?.id ?? null) : null,
  );
  const [selected, setSelected] = useState<string | null>(null);
  const active = groups.find((group) => group[0]?.id === groupId);
  const back = useRef<HTMLButtonElement>(null);
  const pins = useRef(new Map<string, HTMLButtonElement>());
  const xs = active?.map((place) => place.x) ?? [];
  const ys = active?.map((place) => place.y) ?? [];
  const scale = active
    ? Math.min(
        5,
        216 / Math.max(1, Math.max(...xs) - Math.min(...xs)),
        94 / Math.max(1, Math.max(...ys) - Math.min(...ys)),
      )
    : 1;
  const centerX = active ? (Math.min(...xs) + Math.max(...xs)) / 2 : 150;
  const centerY = active ? (Math.min(...ys) + Math.max(...ys)) / 2 : 75;
  const selectedPlace = places.find((place) => place.id === selected);
  function position(x: number, y: number) {
    return {
      left: \`\${50 + ((x - centerX) * scale) / 3}%\`,
      top: \`\${50 + ((y - centerY) * scale) / 1.5}%\`,
    };
  }

  const pinStyle =
    "absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white font-bold text-white shadow focus-visible:outline-2 focus-visible:outline-indigo-700 disabled:pointer-events-none disabled:opacity-0 motion-safe:transition-[left,top,opacity] motion-safe:duration-[650ms] motion-safe:ease-in-out";

  return (
    <section className="w-full max-w-sm space-y-2 text-sm text-slate-800">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{label}</h3>
        <button
          ref={back}
          type="button"
          disabled={!active}
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs disabled:opacity-40"
          onClick={() => {
            setGroupId(null);
            setSelected(null);
            requestAnimationFrame(() => groupId && pins.current.get(groupId)?.focus());
          }}
        >
          {overviewLabel}
        </button>
      </div>
      <div
        role="group"
        aria-label={label}
        className="relative aspect-[2/1] overflow-hidden rounded-xl border border-emerald-200 bg-stone-100"
      >
        <svg
          viewBox="0 0 300 150"
          style={{
            transform: \`translate(\${((150 - centerX) * scale) / 3}%, \${((75 - centerY) * scale) / 1.5}%) scale(\${scale})\`,
          }}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full motion-safe:transition-transform motion-safe:duration-[650ms] motion-safe:ease-in-out"
        >
          <rect x="75" y="30" width="60" height="72" rx="5" fill="#c9e4cd" />
          <path d="M-20 165 320 10" stroke="#abd7e4" strokeWidth="10" />
          <path
            d="M0 37H300 M0 65H300 M0 91H300 M0 120H300 M87 0V150 M132 0V150 M155 0V150 M181 0V150 M212 0V150"
            fill="none"
            stroke="white"
            strokeWidth="3"
          />
          <path d="M-5 88 120 80 310 42" fill="none" stroke="#ead2a3" strokeWidth="5" />
        </svg>
        {groups.map((group) => {
          const anchor = group[0]!;
          const grouped = group.length > 1;
          const expanded = group === active;
          const x = group.reduce((sum, place) => sum + place.x, 0) / group.length;
          const y = group.reduce((sum, place) => sum + place.y, 0) / group.length;
          const showPlaces = expanded || (!grouped && !active);
          return (
            <Fragment key={anchor.id}>
              {grouped && (
                <button
                  type="button"
                  disabled={Boolean(active)}
                  aria-hidden={Boolean(active)}
                  ref={(el) => {
                    if (el) pins.current.set(anchor.id, el);
                    else pins.current.delete(anchor.id);
                  }}
                  aria-label={countLabel(group.length, false) + " 확대"}
                  style={position(x, y)}
                  className={pinStyle + " z-10 size-10 bg-emerald-800 ring-4 ring-emerald-700/20"}
                  onClick={() => {
                    setGroupId(anchor.id);
                    setSelected(null);
                    requestAnimationFrame(() => back.current?.focus());
                  }}
                >
                  {group.length}
                </button>
              )}
              {group.map((place) => (
                <button
                  key={place.id}
                  type="button"
                  disabled={!showPlaces}
                  aria-hidden={!showPlaces}
                  aria-pressed={selected === place.id}
                  aria-label={place.name}
                  style={showPlaces ? position(place.x, place.y) : position(x, y)}
                  className={pinStyle + " size-7 bg-emerald-700 text-xs aria-pressed:bg-indigo-700"}
                  onClick={() => setSelected(place.id)}
                >
                  {places.indexOf(place) + 1}
                </button>
              ))}
            </Fragment>
          );
        })}
      </div>
      <p role="status" className="text-xs text-slate-600">
        {selectedPlace?.name ?? countLabel(active?.length ?? places.length, Boolean(active))}
      </p>
    </section>
  );
}
`;export{e as default};