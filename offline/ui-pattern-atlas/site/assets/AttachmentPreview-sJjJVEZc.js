var e=`import { useState, type ReactNode } from "react";

export interface PreviewDocument {
  readonly id: string;
  readonly name: string;
  readonly firstPage: ReactNode;
}
interface Props {
  readonly files: readonly [PreviewDocument, ...PreviewDocument[]];
  readonly label: string;
  readonly previewLabel: string;
  readonly sendLabel: string;
  readonly confirmation: (name: string) => string;
  readonly onSend: (file: PreviewDocument) => void | Promise<void>;
  readonly sendErrorLabel: string;
  readonly initialId?: string;
}

export function AttachmentPreview({
  files,
  label,
  previewLabel,
  sendLabel,
  confirmation,
  onSend,
  sendErrorLabel,
  initialId,
}: Props) {
  const [selected, setSelected] = useState(initialId ?? files[0].id);
  const [sent, setSent] = useState<string>();
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const file = files.find((item) => item.id === selected) ?? files[0];
  return (
    <div className="w-full max-w-sm space-y-2 text-sm text-slate-800">
      <label className="flex items-center justify-between gap-2 font-medium">
        {label}
        <select
          className="min-w-0 rounded-md border border-slate-300 bg-white p-1.5"
          disabled={sending}
          value={file.id}
          onChange={(e) => {
            setSelected(e.target.value);
            setSent(undefined);
            setFailed(false);
          }}
        >
          {files.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <section
        aria-label={previewLabel}
        className="rounded-md border border-slate-200 bg-slate-50 p-2"
      >
        <p className="mb-1 text-xs text-slate-600">{previewLabel}</p>
        <div className="rounded border border-slate-200 bg-white px-4 py-3">{file.firstPage}</div>
      </section>
      <div className="flex items-center justify-between gap-2">
        <span role="status" className="text-xs text-slate-600">
          {failed ? sendErrorLabel : sent === file.id && confirmation(file.name)}
        </span>
        <button
          type="button"
          disabled={sending || sent === file.id}
          className="shrink-0 rounded-md bg-indigo-700 px-3 py-1.5 text-white disabled:bg-slate-500"
          onClick={async () => {
            setSending(true);
            setFailed(false);
            try {
              await onSend(file);
              setSent(file.id);
            } catch {
              setFailed(true);
            } finally {
              setSending(false);
            }
          }}
        >
          {sendLabel}
        </button>
      </div>
    </div>
  );
}
`;export{e as default};