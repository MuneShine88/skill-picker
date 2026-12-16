var e=`export type ViewMode = "grid" | "list";

export interface ViewToggleProps {
  readonly label: string;
  readonly gridLabel: string;
  readonly listLabel: string;
  readonly value: ViewMode;
  readonly onChange: (value: ViewMode) => void;
}

function GridIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="currentColor">
      <rect x="2" y="2" width="5" height="5" rx="1" />
      <rect x="9" y="2" width="5" height="5" rx="1" />
      <rect x="2" y="9" width="5" height="5" rx="1" />
      <rect x="9" y="9" width="5" height="5" rx="1" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="currentColor">
      <rect x="2" y="3" width="12" height="2" rx="1" />
      <rect x="2" y="7" width="12" height="2" rx="1" />
      <rect x="2" y="11" width="12" height="2" rx="1" />
    </svg>
  );
}

/**
 * Two icon buttons that switch the same items between a grid of cards and a list of rows. They
 * are toggle buttons with aria-pressed, each named in words, so the icons never have to speak
 * for themselves.
 */
export function ViewToggle({ label, gridLabel, listLabel, value, onChange }: ViewToggleProps) {
  const options = [
    { mode: "grid", name: gridLabel, icon: <GridIcon /> },
    { mode: "list", name: listLabel, icon: <ListIcon /> },
  ] as const;

  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg bg-slate-100 p-0.5">
      {options.map((option) => (
        <button
          key={option.mode}
          type="button"
          aria-label={option.name}
          aria-pressed={value === option.mode}
          onClick={() => onChange(option.mode)}
          className="grid size-8 place-items-center rounded-md text-slate-500 aria-pressed:bg-white aria-pressed:text-slate-900 aria-pressed:shadow-sm"
        >
          {option.icon}
        </button>
      ))}
    </div>
  );
}
`;export{e as default};