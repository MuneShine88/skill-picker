var e=`import { useId } from "react";

export interface WelcomeBackProps {
  readonly greeting: string;
  readonly subtitle: string;
  /** What changed since the last visit, newest first. Keep it to two or three lines. */
  readonly changes: readonly string[];
  /** Where the person left off. */
  readonly resume: { readonly title: string; readonly detail: string };
  readonly labels: { readonly resume: string; readonly dismiss: string };
  readonly onResume: () => void;
  readonly onDismiss: () => void;
}

/**
 * A short card for someone back after a while: what changed while they were away and the one
 * thing they were in the middle of, with a way to pick it up and a way to close the card.
 */
export function WelcomeBack({
  greeting,
  subtitle,
  changes,
  resume,
  labels,
  onResume,
  onDismiss,
}: WelcomeBackProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="space-y-3 rounded-2xl border border-slate-200 p-5"
    >
      <div>
        <h3 id={titleId} className="text-base font-semibold text-slate-900">
          {greeting}
        </h3>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
        {changes.map((change) => (
          <li key={change}>{change}</li>
        ))}
      </ul>
      <div className="rounded-lg bg-slate-50 px-3 py-2">
        <p className="text-sm font-medium text-slate-900">{resume.title}</p>
        <p className="text-xs text-slate-500">{resume.detail}</p>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onResume}
          className="flex-1 rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          {labels.resume}
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg px-4 py-2 text-sm text-slate-600 hover:bg-slate-100"
        >
          {labels.dismiss}
        </button>
      </div>
    </section>
  );
}
`;export{e as default};