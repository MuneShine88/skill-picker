var e=`import { useId } from "react";

export type CaptionSize = "small" | "medium" | "large";

export interface CaptionPreferences {
  readonly on: boolean;
  readonly language: string;
  readonly size: CaptionSize;
}

export interface CaptionSettingsLabels {
  readonly captions: string;
  readonly language: string;
  readonly size: string;
  readonly sizes: Readonly<Record<CaptionSize, string>>;
}

export interface CaptionSettingsProps {
  readonly value: CaptionPreferences;
  readonly onChange: (value: CaptionPreferences) => void;
  readonly languages: readonly { readonly id: string; readonly label: string }[];
  readonly labels: CaptionSettingsLabels;
}

const SIZES: readonly CaptionSize[] = ["small", "medium", "large"];

/**
 * Caption preferences: a switch to show captions, the caption language and the text size. With
 * captions off, the language and size stay visible but disabled, so people see what turning
 * them on would give.
 */
export function CaptionSettings({ value, onChange, languages, labels }: CaptionSettingsProps) {
  const id = useId();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span id={\`\${id}-captions\`} className="text-sm font-medium text-slate-800">
          {labels.captions}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={value.on}
          aria-labelledby={\`\${id}-captions\`}
          onClick={() => onChange({ ...value, on: !value.on })}
          className={\`relative h-6 w-11 rounded-full transition-colors \${value.on ? "bg-blue-600" : "bg-slate-300"}\`}
        >
          <span
            className={\`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform \${value.on ? "translate-x-5" : ""}\`}
          />
        </button>
      </div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={\`\${id}-language\`} className="text-sm text-slate-700">
          {labels.language}
        </label>
        <select
          id={\`\${id}-language\`}
          value={value.language}
          disabled={!value.on}
          onChange={(event) => onChange({ ...value, language: event.target.value })}
          className="h-9 rounded-md border border-slate-300 px-2 text-sm disabled:opacity-50"
        >
          {languages.map((language) => (
            <option key={language.id} value={language.id}>
              {language.label}
            </option>
          ))}
        </select>
      </div>
      <fieldset
        disabled={!value.on}
        className="flex items-center justify-between gap-3 disabled:opacity-50"
      >
        <legend className="float-left text-sm text-slate-700">{labels.size}</legend>
        <div className="flex rounded-md border border-slate-300 p-0.5">
          {SIZES.map((size) => (
            <label
              key={size}
              className="cursor-pointer rounded px-2.5 py-1 text-sm text-slate-700 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-blue-600"
            >
              <input
                type="radio"
                name={\`\${id}-size\`}
                value={size}
                checked={value.size === size}
                onChange={() => onChange({ ...value, size })}
                className="sr-only"
              />
              {labels.sizes[size]}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
`;export{e as default};