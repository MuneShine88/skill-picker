var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [outcome, setOutcome] = useState<"idle" | "declined" | "accepted">("idle");

  if (outcome !== "idle") {
    return (
      <>
        <DiffMark label="죄책감 유도 문구">
          <p
            role="status"
            className={\`rounded-lg px-2.5 py-1.5 text-xs font-semibold \${
              outcome === "declined" ? "bg-rose-50 text-rose-800" : "bg-slate-100 text-slate-800"
            }\`}
          >
            {outcome === "declined"
              ? "제값 다 내겠다고 답하고 나서야 창이 닫혔어요"
              : "10% 할인 쿠폰을 받았어요"}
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
      <p className="text-sm font-bold">첫 구매 10% 할인 쿠폰 받기</p>
      <button
        type="button"
        onClick={() => setOutcome("accepted")}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        쿠폰 받기
      </button>
      <DiffMark label="죄책감 유도 문구" className="mt-2">
        <button
          type="button"
          onClick={() => setOutcome("declined")}
          className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
        >
          아니요, 저는 제값 다 낼게요
        </button>
      </DiffMark>
    </>
  );
}

function FairSide() {
  const [outcome, setOutcome] = useState<"idle" | "declined" | "accepted">("idle");

  if (outcome !== "idle") {
    return (
      <>
        <DiffMark label="중립적인 거절 문구">
          <p
            role="status"
            className={\`rounded-lg px-2.5 py-1.5 text-xs font-semibold \${
              outcome === "declined"
                ? "bg-emerald-50 text-emerald-800"
                : "bg-slate-100 text-slate-800"
            }\`}
          >
            {outcome === "declined" ? "쿠폰 없이 계속 둘러봐요" : "10% 할인 쿠폰을 받았어요"}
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
      <p className="text-sm font-bold">첫 구매 10% 할인 쿠폰 받기</p>
      <button
        type="button"
        onClick={() => setOutcome("accepted")}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        쿠폰 받기
      </button>
      <DiffMark label="중립적인 거절 문구" className="mt-2">
        <button
          type="button"
          onClick={() => setOutcome("declined")}
          className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
        >
          괜찮아요
        </button>
      </DiffMark>
    </>
  );
}

export function ConfirmshamingDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{ label: "다크 패턴", note: "거절하는 사람을 놀리는 문구예요", content: <DarkSide /> }}
      right={{ label: "바른 방법", note: "두 선택지를 같은 말투로 써요", content: <FairSide /> }}
    />
  );
}
`;export{e as default};