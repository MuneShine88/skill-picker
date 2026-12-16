var e=`export interface TypingIndicatorProps {
  /** Who is typing; nothing is shown when empty. */
  readonly names: readonly string[];
  /** Spoken and visible text, e.g. ["김하늘"] → "김하늘 님이 입력 중". */
  readonly label: (names: readonly string[]) => string;
}

/**
 * Three pulsing dots in a bubble while the other person writes a reply. The text is announced
 * once through a polite live region; with reduced motion the dots hold still.
 */
export function TypingIndicator({ names, label }: TypingIndicatorProps) {
  return (
    <div role="status" className="min-h-9">
      {names.length > 0 ? (
        <div className="flex items-center gap-2">
          <span className="flex gap-1 rounded-2xl bg-slate-100 px-3 py-2.5" aria-hidden="true">
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                style={{ animationDelay: \`\${delay}ms\` }}
                className="size-1.5 rounded-full bg-slate-400 motion-safe:animate-bounce"
              />
            ))}
          </span>
          <span className="text-xs text-slate-500">{label(names)}</span>
        </div>
      ) : null}
    </div>
  );
}
`;export{e as default};