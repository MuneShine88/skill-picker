var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold tabular-nums">
          무선 이어폰 <span className="text-rose-700">9,900원</span>
        </p>
        <DiffMark label="광고한 상품 대신 비싼 상품" className="mt-2.5">
          <div role="status">
            <p className="text-xs text-slate-600">이 상품은 품절이라 비슷한 상품을 담았어요</p>
            <p className="mt-1 text-sm font-bold tabular-nums">
              장바구니: 무선 이어폰 프로 39,000원
            </p>
          </div>
        </DiffMark>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold tabular-nums">
        무선 이어폰 <span className="text-rose-700">9,900원</span>
      </p>
      <DiffMark label="광고한 상품 대신 비싼 상품" className="mt-2.5">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white tabular-nums"
        >
          9,900원에 담기
        </button>
      </DiffMark>
    </>
  );
}

function FairSide() {
  const [choice, setChoice] = useState<"idle" | "alert" | "similar">("idle");

  if (choice !== "idle") {
    return (
      <>
        <p className="text-sm font-bold tabular-nums">무선 이어폰 9,900원</p>
        <DiffMark label="품절을 알리고 고르게 함" className="mt-2.5">
          <p className="text-xs font-medium text-slate-700">지금은 품절이에요</p>
          {choice === "alert" ? (
            <p
              role="status"
              className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800"
            >
              입고되면 알려 드릴게요
            </p>
          ) : (
            <div
              role="status"
              className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs text-emerald-900"
            >
              <p className="font-semibold">비슷한 상품 목록을 열었어요</p>
              <p className="mt-0.5 text-[11px] text-emerald-800 tabular-nums">
                유선 이어폰 12,000원 · 프로 39,000원 중 직접 선택
              </p>
            </div>
          )}
        </DiffMark>
        <button
          type="button"
          onClick={() => setChoice("idle")}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold tabular-nums">무선 이어폰 9,900원</p>
      <DiffMark label="품절을 알리고 고르게 함" className="mt-2.5">
        <p className="text-xs font-medium text-slate-700">지금은 품절이에요</p>
        <div className="mt-2 flex gap-1.5">
          <button
            type="button"
            onClick={() => setChoice("alert")}
            className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
          >
            입고 알림 받기
          </button>
          <button
            type="button"
            onClick={() => setChoice("similar")}
            className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
          >
            비슷한 상품 보기
          </button>
        </div>
      </DiffMark>
    </>
  );
}

export function BaitAndSwitchDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "싼 가격으로 불러 놓고 다른 상품을 담아요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "품절이면 그렇다고 알리고 다른 상품은 직접 고르게 해요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};