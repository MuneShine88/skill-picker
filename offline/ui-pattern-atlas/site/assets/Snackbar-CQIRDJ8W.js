var e=`import { useEffect, useState } from "react";

export interface SnackbarProps {
  readonly open: boolean;
  readonly message: string;
  readonly actionLabel: string;
  readonly onAction: () => void;
  /** Called after the action and when the time runs out. */
  readonly onClose: () => void;
  readonly durationMs?: number;
}

/**
 * Result message with one optional action. It is laid out where it is rendered, so put it in a
 * positioned container at the bottom of the screen. The live region stays mounted, so screen
 * readers announce each message.
 */
export function Snackbar({ open, ...bar }: SnackbarProps) {
  return <div aria-live="polite">{open ? <SnackbarBar {...bar} /> : null}</div>;
}

function SnackbarBar({
  message,
  actionLabel,
  onAction,
  onClose,
  durationMs = 8000,
}: Omit<SnackbarProps, "open">) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timer);
  }, [paused, message, durationMs, onClose]);

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="flex w-full max-w-sm items-center gap-3 rounded-xl bg-slate-900 px-4 py-2 text-sm text-white shadow-lg"
    >
      <p className="flex-1">{message}</p>
      <button
        type="button"
        onClick={() => {
          onAction();
          onClose();
        }}
        className="shrink-0 rounded-md px-2 py-1.5 font-semibold text-sky-300 hover:bg-white/10"
      >
        {actionLabel}
      </button>
    </div>
  );
}
`;export{e as default};