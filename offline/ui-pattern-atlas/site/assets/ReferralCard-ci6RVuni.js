var e=`import { useState } from "react";

export interface ReferralCardLabels {
  readonly heading: string;
  readonly code: string;
  readonly copy: string;
  readonly copied: string;
  readonly share: string;
  /** e.g. (2, 3) → "초대한 친구 2/3명". */
  readonly progress: (joined: number, goal: number) => string;
  /** What the next friend unlocks, e.g. "1명 더 초대하면 5,000P를 받아요". */
  readonly next: string;
}

export interface ReferralCardProps {
  readonly code: string;
  readonly joined: number;
  readonly goal: number;
  readonly onCopy: (code: string) => void;
  readonly onShare: () => void;
  readonly labels: ReferralCardLabels;
}

/**
 * An invite card: the personal code with a copy button, a share button, and how many friends
 * have joined toward the reward, so people see both what to do and what it earns.
 */
export function ReferralCard({ code, joined, goal, onCopy, onShare, labels }: ReferralCardProps) {
  const [copied, setCopied] = useState(false);

  return (
    <section
      aria-label={labels.heading}
      className="space-y-4 rounded-xl border border-slate-200 p-4"
    >
      <h3 className="font-semibold text-slate-900">{labels.heading}</h3>
      <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-2 pl-3">
        <span className="text-xs text-slate-500">{labels.code}</span>
        <span className="flex-1 font-mono text-base font-semibold tracking-wider text-slate-900">
          {code}
        </span>
        <button
          type="button"
          onClick={() => {
            onCopy(code);
            setCopied(true);
          }}
          className="h-8 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-800 hover:bg-slate-50"
        >
          {copied ? labels.copied : labels.copy}
        </button>
      </div>
      <div className="space-y-1.5">
        <p className="text-sm text-slate-700">{labels.progress(joined, goal)}</p>
        <ol className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: goal }, (_, index) => (
            <li
              key={index}
              className={\`h-2 flex-1 rounded-full \${index < joined ? "bg-violet-600" : "bg-slate-200"}\`}
            />
          ))}
        </ol>
        {joined < goal ? (
          <p className="text-sm font-medium text-violet-700">{labels.next}</p>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onShare}
        className="h-10 w-full rounded-lg bg-violet-600 text-sm font-medium text-white hover:bg-violet-700"
      >
        {labels.share}
      </button>
      <p role="status" className="sr-only">
        {copied ? labels.copied : ""}
      </p>
    </section>
  );
}
`;export{e as default};