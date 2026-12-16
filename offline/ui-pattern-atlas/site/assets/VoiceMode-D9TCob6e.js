var e=`export type VoiceModePhase = "idle" | "listening" | "thinking" | "speaking";

export interface VoiceModePanelProps {
  readonly phase: VoiceModePhase;
  readonly transcript?: string;
  readonly reply?: string;
  readonly onStart: () => void;
  readonly onStop: () => void;
}

const PHASE_LABELS: Readonly<Record<VoiceModePhase, string>> = {
  idle: "대기 중",
  listening: "듣는 중",
  thinking: "생각하는 중",
  speaking: "말하는 중",
};

const BAR_HEIGHTS = ["h-3", "h-6", "h-8", "h-5", "h-7", "h-4"] as const;

/**
 * Full-focus voice conversation panel that clearly communicates listening, thinking, and
 * speaking states alongside live captions so users can verify recognition and interrupt at
 * any time.
 */
export function VoiceModePanel({ phase, transcript, reply, onStart, onStop }: VoiceModePanelProps) {
  const active = phase !== "idle";

  return (
    <section
      aria-label="음성 대화"
      className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center"
    >
      <div aria-hidden="true" className="flex h-10 items-center justify-center gap-1.5">
        {BAR_HEIGHTS.map((height, index) => (
          <span
            key={index}
            className={\`w-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none \${
              phase === "listening"
                ? \`\${height} bg-blue-600\`
                : phase === "speaking"
                  ? \`\${height} bg-emerald-500\`
                  : phase === "thinking"
                    ? "h-3 bg-amber-400"
                    : "h-2 bg-slate-300"
            }\`}
          />
        ))}
      </div>

      <p role="status" className="text-xs font-semibold text-slate-700">
        {PHASE_LABELS[phase]}
      </p>

      <div className="min-h-10 w-full rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">
        {reply ?? transcript ?? "마이크를 눌러 질문해 보세요."}
      </div>

      {active ? (
        <button
          type="button"
          onClick={onStop}
          className="rounded-full bg-rose-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-rose-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          대화 멈추기
        </button>
      ) : (
        <button
          type="button"
          onClick={onStart}
          className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          말하기 시작
        </button>
      )}
    </section>
  );
}
`;export{e as default};