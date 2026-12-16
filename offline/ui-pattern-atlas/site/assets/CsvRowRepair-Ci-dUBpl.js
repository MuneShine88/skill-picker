var e=`import { useId, useState } from "react";

export interface ImportRow {
  readonly line: number;
  readonly value: string;
}
interface Props {
  readonly labels: {
    readonly start: string;
    readonly retry: string;
    readonly summary: (total: number, remaining: number, started: boolean) => string;
  };
  readonly filename: string;
  readonly rows: readonly ImportRow[];
  readonly field: string;
  readonly validate: (value: string) => string | undefined;
  readonly onImport: (rows: readonly ImportRow[]) => void | Promise<void>;
}
export function CsvRowRepair({ filename, rows, field, validate, onImport, labels }: Props) {
  const id = useId();
  const [pending, setPending] = useState(rows);
  const [started, setStarted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [total] = useState(rows.length);
  async function apply() {
    if (busy || !pending.length) return;
    const accepted = pending.filter((row) => !validate(row.value));
    setBusy(true);
    setFailed(false);
    try {
      if (accepted.length) await onImport(accepted);
      const imported = new Set(accepted.map((row) => row.line));
      setPending(pending.filter((row) => !imported.has(row.line)));
      setStarted(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800">
      <h3 className="font-semibold">{filename}</h3>
      <p role="status" className="rounded-md bg-slate-100 px-2 py-1.5 text-xs">
        {labels.summary(total, pending.length, started)}
      </p>
      {started && pending.length > 0 && (
        <div className="max-h-36 space-y-1.5 overflow-y-auto">
          {pending.map((row) => {
            const error = validate(row.value),
              inputId = \`\${id}-\${row.line}\`;
            return (
              <div key={row.line} className="grid grid-cols-[auto_1fr] items-center gap-x-2">
                <label htmlFor={inputId} className="text-xs">
                  {row.line}행 {field}
                </label>
                <input
                  id={inputId}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? inputId + "-error" : undefined}
                  disabled={busy}
                  value={row.value}
                  onChange={(e) =>
                    setPending(
                      pending.map((item) =>
                        item.line === row.line ? { ...item, value: e.target.value } : item,
                      ),
                    )
                  }
                  className="min-w-0 rounded border border-slate-300 px-2 py-0.5 text-xs aria-invalid:border-red-400"
                />
                {error && (
                  <span id={inputId + "-error"} className="col-start-2 text-xs text-red-700">
                    {error}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
      {failed && (
        <p role="alert" className="text-xs text-red-700">
          저장하지 못했습니다. 다시 시도해 주세요.
        </p>
      )}
      {pending.length > 0 && (
        <button
          type="button"
          disabled={busy}
          onClick={apply}
          className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
        >
          {started ? labels.retry : labels.start}
        </button>
      )}
    </section>
  );
}
`;export{e as default};