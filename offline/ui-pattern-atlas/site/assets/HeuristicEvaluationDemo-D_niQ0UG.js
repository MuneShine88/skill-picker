var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 2) {
    return (
      <>
        <p className="text-sm font-bold">리뷰 메모</p>
        <DiffMark label="근거 없는 감상" className="mt-2.5">
          <ul className="space-y-1 text-xs text-slate-700">
            <li>버튼이 좀 별로예요</li>
            <li>색이 어색한 것 같아요</li>
          </ul>
        </DiffMark>
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">리뷰 메모</p>
        <DiffMark label="근거 없는 감상" className="mt-2.5">
          <ul className="space-y-1 text-xs text-slate-700">
            <li>버튼이 좀 별로예요</li>
          </ul>
        </DiffMark>
        <button
          type="button"
          onClick={() => setStep(2)}
          className="mt-2 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
        >
          메모 추가
        </button>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">리뷰 메모</p>
      <DiffMark label="근거 없는 감상" className="mt-2.5">
        <p className="text-xs text-slate-600">사진 업로드 화면을 살펴봐요</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
      >
        메모 추가
      </button>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 2) {
    return (
      <>
        <p className="text-sm font-bold">리뷰 메모</p>
        <DiffMark label="원칙, 위치, 심각도" className="mt-2.5">
          <ul className="space-y-1 text-xs text-slate-700">
            <li className="flex items-center justify-between gap-2">
              <span>시스템 상태 · 업로드 진행이 안 보여요</span>
              <span className="shrink-0 rounded bg-rose-100 px-1.5 text-[10px] font-semibold text-rose-800">
                심각도 3
              </span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>오류 예방 · 지난 날짜도 골라져요</span>
              <span className="shrink-0 rounded bg-amber-100 px-1.5 text-[10px] font-semibold text-amber-800">
                심각도 2
              </span>
            </li>
          </ul>
        </DiffMark>
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">리뷰 메모</p>
        <DiffMark label="원칙, 위치, 심각도" className="mt-2.5">
          <ul className="space-y-1 text-xs text-slate-700">
            <li className="flex items-center justify-between gap-2">
              <span>시스템 상태 · 업로드 진행이 안 보여요</span>
              <span className="shrink-0 rounded bg-rose-100 px-1.5 text-[10px] font-semibold text-rose-800">
                심각도 3
              </span>
            </li>
          </ul>
        </DiffMark>
        <button
          type="button"
          onClick={() => setStep(2)}
          className="mt-2 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
        >
          메모 추가
        </button>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">리뷰 메모</p>
      <DiffMark label="원칙, 위치, 심각도" className="mt-2.5">
        <p className="text-xs text-slate-600">사진 업로드 화면을 살펴봐요</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
      >
        메모 추가
      </button>
    </>
  );
}

export function HeuristicEvaluationDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "느낌으로",
        note: "느낌만 적어 무엇을 먼저 고칠지 정하기 어려워요",
        content: <DarkSide />,
      }}
      right={{
        label: "원칙과 심각도",
        note: "원칙, 위치, 심각도를 적어 바로 우선순위를 정해요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};