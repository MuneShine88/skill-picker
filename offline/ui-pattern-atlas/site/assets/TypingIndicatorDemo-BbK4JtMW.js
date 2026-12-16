var e=`import { useEffect, useState, type FormEvent } from "react";

import { TypingIndicator } from "@/shared/ui/patterns/typing-indicator/TypingIndicator";

interface Line {
  readonly id: number;
  readonly mine: boolean;
  readonly text: string;
}

// After each message of yours, 김하늘 starts typing in a second and answers two seconds later.
export function TypingIndicatorDemo() {
  const [lines, setLines] = useState<Line[]>([]);
  const [draft, setDraft] = useState("6시 어때요?");
  const [phase, setPhase] = useState<"idle" | "waiting" | "typing">("idle");

  useEffect(() => {
    if (phase === "idle") return;
    const timer = setTimeout(
      () => {
        if (phase === "waiting") {
          setPhase("typing");
        } else {
          setLines((current) => [
            ...current,
            { id: current.length, mine: false, text: "좋아요, 거기서 봬요" },
          ]);
          setPhase("idle");
        }
      },
      phase === "waiting" ? 1000 : 2000,
    );
    return () => clearTimeout(timer);
  }, [phase]);

  function send(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    setLines([...lines, { id: lines.length, mine: true, text: draft.trim() }]);
    setDraft("");
    setPhase("waiting");
  }

  return (
    <div className="w-full max-w-80 space-y-3">
      <ul aria-label="김하늘과의 대화" className="flex min-h-24 flex-col gap-1.5">
        {lines.map((line) => (
          <li
            key={line.id}
            className={\`max-w-56 rounded-2xl px-3 py-1.5 text-sm \${
              line.mine
                ? "self-end bg-blue-600 text-white"
                : "self-start bg-slate-100 text-slate-900"
            }\`}
          >
            {line.text}
          </li>
        ))}
      </ul>
      <TypingIndicator
        names={phase === "typing" ? ["김하늘"] : []}
        label={(names) => \`\${names[0]} 님이 입력 중\`}
      />
      <form onSubmit={send} className="flex gap-2">
        <input
          aria-label="메시지"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="h-9 min-w-0 flex-1 rounded-full border border-slate-300 px-3 text-sm outline-none focus:border-blue-600"
        />
        <button
          type="submit"
          className="h-9 rounded-full bg-blue-600 px-3 text-sm font-medium text-white"
        >
          보내기
        </button>
      </form>
    </div>
  );
}
`;export{e as default};