var e=`export interface QuotedMessageProps {
  readonly author: string;
  readonly text: string;
  /** Jumps to the original message. */
  readonly onJump: () => void;
  readonly jumpLabel: string;
  readonly mine?: boolean;
}

/** The quote at the top of a reply bubble; pressing it jumps to the message it answers. */
export function QuotedMessage({
  author,
  text,
  onJump,
  jumpLabel,
  mine = false,
}: QuotedMessageProps) {
  return (
    <button
      type="button"
      onClick={onJump}
      aria-label={\`\${jumpLabel}: \${author}, \${text}\`}
      className={\`mb-1 block w-full rounded-lg border-l-2 px-2 py-1 text-left text-xs \${
        mine ? "border-white/70 bg-white/15 text-white" : "border-slate-400 bg-white text-slate-700"
      }\`}
    >
      <span className="block font-medium">{author}</span>
      <span className="block truncate opacity-80">{text}</span>
    </button>
  );
}

export interface ReplyBarProps {
  readonly heading: string;
  readonly text: string;
  readonly onCancel: () => void;
  readonly cancelLabel: string;
}

/** The strip above the message field while a reply is being written, with a way to drop it. */
export function ReplyBar({ heading, text, onCancel, cancelLabel }: ReplyBarProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2">
      <div className="min-w-0 flex-1 border-l-2 border-blue-600 pl-2">
        <p className="text-xs font-medium text-blue-700">{heading}</p>
        <p className="truncate text-xs text-slate-600">{text}</p>
      </div>
      <button
        type="button"
        aria-label={cancelLabel}
        onClick={onCancel}
        className="grid size-7 shrink-0 place-items-center rounded-md text-slate-500 hover:bg-slate-200"
      >
        <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
          <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
    </div>
  );
}
`;export{e as default};