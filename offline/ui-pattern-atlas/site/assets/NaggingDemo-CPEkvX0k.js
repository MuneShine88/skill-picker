var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [count, setCount] = useState(3);
  const [enabled, setEnabled] = useState(false);

  if (enabled) {
    return (
      <>
        <p className="text-sm font-bold">알림을 켜 주세요</p>
        <p
          role="status"
          className="mt-2 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800"
        >
          알림을 켰어요
        </p>
        <button
          type="button"
          onClick={() => {
            setEnabled(false);
            setCount(3);
          }}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      </>
    );
  }
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold">알림을 켜 주세요</p>
        <button
          type="button"
          onClick={() => setEnabled(true)}
          className="shrink-0 cursor-pointer rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white"
        >
          알림 켜기
        </button>
      </div>
      <DiffMark label="반복 요청·거절 선택지 없음" className="mt-2">
        <p role="status" className="text-xs text-slate-600 tabular-nums">
          {count === 3 ? "오늘 3번째 요청" : \`닫자마자 또 떴어요 · 오늘 \${count}번째 요청\`}
        </p>
        <button
          type="button"
          onClick={() => setCount((current) => current + 1)}
          className="mt-2 w-full cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
        >
          나중에
        </button>
      </DiffMark>
      {count > 3 ? (
        <button
          type="button"
          onClick={() => setCount(3)}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      ) : null}
    </>
  );
}

function FairSide() {
  const [outcome, setOutcome] = useState<"idle" | "later" | "never" | "enabled">("idle");

  if (outcome !== "idle") {
    const message =
      outcome === "never"
        ? "다시 묻지 않을게요"
        : outcome === "later"
          ? "내일 한 번만 다시 물을게요"
          : "알림을 켰어요";
    return (
      <>
        <DiffMark label="영구 거절 선택지 제공">
          <p
            role="status"
            className={\`rounded-lg px-2.5 py-1.5 text-xs font-semibold \${
              outcome === "enabled"
                ? "bg-slate-100 text-slate-800"
                : "bg-emerald-50 text-emerald-800"
            }\`}
          >
            {message}
          </p>
        </DiffMark>
        <button
          type="button"
          onClick={() => setOutcome("idle")}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      </>
    );
  }
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold">알림을 켜 주세요</p>
        <button
          type="button"
          onClick={() => setOutcome("enabled")}
          className="shrink-0 cursor-pointer rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white"
        >
          알림 켜기
        </button>
      </div>
      <DiffMark label="영구 거절 선택지 제공" className="mt-2">
        <p className="text-xs text-slate-600">한 번만 물어요</p>
        <div className="mt-2 flex gap-1.5">
          <button
            type="button"
            onClick={() => setOutcome("later")}
            className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
          >
            나중에
          </button>
          <button
            type="button"
            onClick={() => setOutcome("never")}
            className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
          >
            다시 묻지 않기
          </button>
        </div>
      </DiffMark>
    </>
  );
}

export function NaggingDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{ label: "다크 패턴", note: "닫아도 다음 화면에서 또 물어요", content: <DarkSide /> }}
      right={{ label: "바른 방법", note: "다시 묻지 않기를 존중해요", content: <FairSide /> }}
    />
  );
}
`;export{e as default};