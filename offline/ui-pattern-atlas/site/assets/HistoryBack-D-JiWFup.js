var e=`import { useCallback, useState } from "react";

/**
 * Tracks screens in the chronological order the user visited them, like a browser history
 * stack. Call \`push\` when moving forward to a screen and \`back\` to pop back to the exact
 * screen the user just came from.
 */
export function useHistoryStack<T>(initialStack: readonly [T, ...T[]]) {
  const [stack, setStack] = useState<readonly [T, ...T[]]>(initialStack);

  const push = useCallback((next: T) => {
    setStack((current) => {
      if (current[current.length - 1] === next) return current;
      return [...current, next];
    });
  }, []);

  const back = useCallback(() => {
    setStack((current) => {
      if (current.length <= 1) return current;
      return current.slice(0, -1) as [T, ...T[]];
    });
  }, []);

  const reset = useCallback(() => {
    setStack(initialStack);
  }, [initialStack]);

  const current = stack[stack.length - 1] as T;
  const previous = stack.length > 1 ? stack[stack.length - 2] : undefined;

  return {
    stack,
    current,
    previous,
    canGoBack: stack.length > 1,
    push,
    back,
    reset,
  };
}

export interface HistoryBackButtonProps {
  /** Name of the previously visited screen (e.g. "검색", "무선 이어폰"). */
  readonly previousLabel?: string;
  readonly onBack: () => void;
  readonly disabled?: boolean;
}

/**
 * Back button that returns along the user's chronological visit history.
 * Naming the previous screen makes the destination predictable when users arrive
 * from search, notifications, or cross-linked items.
 */
export function HistoryBackButton({
  previousLabel,
  onBack,
  disabled = false,
}: HistoryBackButtonProps) {
  const isDisabled = disabled || !previousLabel;
  const accessibleLabel = previousLabel
    ? \`\${previousLabel} 화면으로 뒤로 가기\`
    : "이전 방문 화면 없음";

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-label={accessibleLabel}
      onClick={onBack}
      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent"
    >
      <span aria-hidden="true">←</span>
      <span>{previousLabel ?? "이전"}</span>
    </button>
  );
}
`;export{e as default};