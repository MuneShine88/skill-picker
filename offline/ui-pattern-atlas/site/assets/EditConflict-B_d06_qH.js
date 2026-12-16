var e=`import { useId, useState } from "react";

export interface ConflictField {
  readonly id: string;
  readonly label: string;
}

type Values = Readonly<Record<string, string>>;

export interface EditConflictLabels {
  readonly save: string;
  readonly saveResolved: string;
  /** Why saving stopped, e.g. (author) => \`\${author}님이 먼저 저장했어요\`. */
  readonly conflict: (author: string) => string;
  readonly mine: string;
  readonly theirs: (author: string) => string;
  /** Fields taken from the other person without asking. */
  readonly merged: (fieldLabels: readonly string[], author: string) => string;
  readonly saved: (version: number) => string;
}

export interface EditConflictProps {
  readonly fields: readonly ConflictField[];
  /** The version this person started editing from. */
  readonly base: Values;
  /** Values already typed when the form opens; defaults to \`base\`. */
  readonly initialDraft?: Values;
  /** What someone else saved in the meantime. */
  readonly theirs: Values;
  readonly theirAuthor: string;
  readonly theirVersion: number;
  readonly labels: EditConflictLabels;
  readonly onSave?: (values: Values) => void;
}

/** Fields both sides changed differently, and fields only the other side changed. */
export function splitChanges(
  fields: readonly ConflictField[],
  base: Values,
  mine: Values,
  theirs: Values,
) {
  const conflicts = fields.filter(
    ({ id }) => mine[id] !== base[id] && theirs[id] !== base[id] && mine[id] !== theirs[id],
  );
  const merged = fields.filter(({ id }) => mine[id] === base[id] && theirs[id] !== base[id]);
  return { conflicts, merged };
}

/**
 * Three-way merge of a form: compares the version the edit started from with this person's
 * draft and with what someone else saved since. Fields only one side changed merge on their
 * own; fields both changed differently stop the save and ask which to keep, showing both
 * values side by side in place of the form. The draft is never thrown away.
 */
export function EditConflict({
  fields,
  base,
  initialDraft = base,
  theirs,
  theirAuthor,
  theirVersion,
  labels,
  onSave,
}: EditConflictProps) {
  const id = useId();
  const [draft, setDraft] = useState<Values>(initialDraft);
  const [remote, setRemote] = useState({ base, theirs, version: theirVersion });
  const [choices, setChoices] = useState<Record<string, "mine" | "theirs">>({});
  const [phase, setPhase] = useState<"edit" | "conflict">("edit");
  const [message, setMessage] = useState("");
  const { conflicts, merged } = splitChanges(fields, remote.base, draft, remote.theirs);
  const ready = conflicts.every(({ id: field }) => choices[field]);

  function commit() {
    const result = Object.fromEntries(
      fields.map(({ id: field }) => {
        const taken = merged.some((item) => item.id === field) || choices[field] === "theirs";
        return [field, taken ? (remote.theirs[field] ?? "") : (draft[field] ?? "")];
      }),
    );
    const version = remote.version + 1;
    setDraft(result);
    setRemote({ base: result, theirs: result, version });
    setChoices({});
    setPhase("edit");
    setMessage(labels.saved(version));
    onSave?.(result);
  }

  return (
    <form
      className="space-y-3 text-sm"
      onSubmit={(event) => {
        event.preventDefault();
        if (phase === "edit" && conflicts.length) {
          setPhase("conflict");
          setMessage("");
        } else if (ready) commit();
      }}
    >
      {phase === "edit"
        ? fields.map((field) => (
            <label key={field.id} className="grid gap-1 text-xs text-slate-500">
              {field.label}
              <input
                value={draft[field.id] ?? ""}
                onChange={(event) => {
                  setDraft({ ...draft, [field.id]: event.target.value });
                  setMessage("");
                }}
                className="rounded-md border border-slate-300 px-2 py-1.5 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              />
            </label>
          ))
        : null}

      {phase === "conflict" ? (
        <div className="space-y-2 rounded-lg border border-amber-300 bg-amber-50 p-2.5">
          <p className="text-xs font-medium text-amber-900">{labels.conflict(theirAuthor)}</p>
          {conflicts.map((field) => (
            <fieldset key={field.id}>
              <legend className="mb-1 text-xs text-slate-600">{field.label}</legend>
              <div className="grid grid-cols-2 gap-1.5">
                {(["mine", "theirs"] as const).map((side) => (
                  <label
                    key={side}
                    className="cursor-pointer rounded-md border border-amber-200 bg-white p-1.5 has-checked:border-slate-900 has-checked:ring-1 has-checked:ring-slate-900 has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
                  >
                    <input
                      type="radio"
                      name={\`\${id}-\${field.id}\`}
                      checked={choices[field.id] === side}
                      onChange={() => setChoices({ ...choices, [field.id]: side })}
                      className="sr-only"
                    />
                    <span className="block text-[11px] text-slate-500">
                      {side === "mine" ? labels.mine : labels.theirs(theirAuthor)}
                    </span>
                    <span className="block font-medium text-slate-900">
                      {side === "mine" ? draft[field.id] : remote.theirs[field.id]}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          {merged.length ? (
            <p className="text-xs text-slate-600">
              {labels.merged(
                merged.map((field) => field.label),
                theirAuthor,
              )}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <p role="status" className="text-xs text-emerald-700">
          {message}
        </p>
        <button
          type="submit"
          disabled={phase === "conflict" && !ready}
          className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"
        >
          {phase === "conflict" ? labels.saveResolved : labels.save}
        </button>
      </div>
    </form>
  );
}
`;export{e as default};