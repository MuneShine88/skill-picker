var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [insurance, setInsurance] = useState(true);
  const [paid, setPaid] = useState(false);
  const total = insurance ? "42,000원" : "39,000원";

  if (paid) {
    return (
      <>
        <p className="text-sm font-bold tabular-nums">린넨 셔츠 39,000원</p>
        <DiffMark label="동의 없이 자동 포함" className="mt-2">
          {insurance ? (
            <p className="text-sm tabular-nums">
              배송 보험 3,000원 <span className="text-xs text-slate-500">(자동 추가)</span>
            </p>
          ) : null}
          <p className="mt-1 text-sm font-bold tabular-nums">합계 {total}</p>
        </DiffMark>
        <p
          role="status"
          className={\`mt-2.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold tabular-nums \${
            insurance ? "bg-rose-50 text-rose-800" : "bg-slate-100 text-slate-700"
          }\`}
        >
          {insurance
            ? "고르지 않은 보험까지 42,000원을 결제했어요"
            : "직접 찾아 뺀 뒤 39,000원을 결제했어요"}
        </p>
        <button
          type="button"
          onClick={() => {
            setPaid(false);
            setInsurance(true);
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
      <p className="text-sm font-bold tabular-nums">린넨 셔츠 39,000원</p>
      <DiffMark label="동의 없이 자동 포함" className="mt-2">
        {insurance ? (
          <div className="flex items-center justify-between gap-2 text-sm tabular-nums">
            <span>
              배송 보험 3,000원 <span className="text-xs text-slate-500">(자동 추가)</span>
            </span>
            <button
              type="button"
              onClick={() => setInsurance(false)}
              className="shrink-0 cursor-pointer text-[11px] text-slate-400 underline"
            >
              빼기
            </button>
          </div>
        ) : (
          <p className="text-xs text-slate-500">자동 추가된 배송 보험을 뺐어요</p>
        )}
        <p aria-live="polite" className="mt-1 text-sm font-bold tabular-nums">
          합계 {total}
        </p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setPaid(true)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        결제하기
      </button>
    </>
  );
}

function FairSide() {
  const [insurance, setInsurance] = useState(false);
  const [paid, setPaid] = useState(false);
  const total = insurance ? "42,000원" : "39,000원";

  if (paid) {
    return (
      <>
        <p className="text-sm font-bold tabular-nums">린넨 셔츠 39,000원</p>
        <DiffMark label="체크할 때만 합계 반영" className="mt-2">
          <p className="text-sm font-bold tabular-nums">합계 {total}</p>
        </DiffMark>
        <p
          role="status"
          className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 tabular-nums"
        >
          {total}을 결제했어요
        </p>
        <button
          type="button"
          onClick={() => {
            setPaid(false);
            setInsurance(false);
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
      <p className="text-sm font-bold tabular-nums">린넨 셔츠 39,000원</p>
      <DiffMark label="체크할 때만 합계 반영" className="mt-2">
        <label className="flex items-center gap-2 text-sm tabular-nums">
          <input
            type="checkbox"
            checked={insurance}
            onChange={(event) => setInsurance(event.target.checked)}
          />{" "}
          배송 보험 3,000원 추가
        </label>
        <p aria-live="polite" className="mt-1 text-sm font-bold tabular-nums">
          합계 {total}
        </p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setPaid(true)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        결제하기
      </button>
    </>
  );
}

export function SneakIntoBasketDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "고르지 않은 배송 보험이 자동으로 담겼어요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "추가 상품은 직접 고를 때만 담아요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};