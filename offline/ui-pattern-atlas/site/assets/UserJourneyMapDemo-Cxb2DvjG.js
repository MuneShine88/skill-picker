var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">장보기 여정</p>
        <DiffMark label="화면 순서만 적음" className="mt-2.5">
          <p className="flex items-center gap-1 text-xs text-slate-700">
            홈 → 검색 → 상품 상세 →<span className="font-semibold text-slate-900">결제</span>
          </p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
          결제에서 무슨 일이 있었는지는 알 수 없어요
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">장보기 여정</p>
      <DiffMark label="화면 순서만 적음" className="mt-2.5">
        <p className="flex items-center gap-1 text-xs text-slate-700">
          홈 → 검색 → 상품 상세 →
          <button
            type="button"
            onClick={() => setStep(1)}
            className="cursor-pointer rounded border border-slate-300 bg-white px-1.5 text-xs"
          >
            결제
          </button>
        </p>
      </DiffMark>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">장보기 여정</p>
        <DiffMark label="단계마다 느낌과 불편을 적음" className="mt-2.5">
          <div className="grid grid-cols-[32px_1fr_1fr_1fr] gap-x-1.5 gap-y-1 text-xs text-slate-700">
            <span className="text-slate-500">단계</span>
            <span className="font-semibold">찾기</span>
            <span className="font-semibold">고르기</span>
            <span className="rounded bg-rose-100 font-semibold">결제</span>
            <span className="text-slate-500">느낌</span>
            <span>기대</span>
            <span>헷갈림</span>
            <span className="text-rose-700 rounded bg-rose-100">불안</span>
            <span className="text-slate-500">불편</span>
            <span>-</span>
            <span>-</span>
            <span className="rounded bg-rose-100">배송비 추가</span>
          </div>
        </DiffMark>
        <p className="mt-2 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-800">
          결제에서 배송비가 갑자기 붙어 불안해져요
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">장보기 여정</p>
      <DiffMark label="단계마다 느낌과 불편을 적음" className="mt-2.5">
        <div className="grid grid-cols-[32px_1fr_1fr_1fr] gap-x-1.5 gap-y-1 text-xs text-slate-700">
          <span className="text-slate-500">단계</span>
          <span className="font-semibold">찾기</span>
          <span className="font-semibold">고르기</span>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="cursor-pointer rounded border border-slate-300 bg-white text-left font-semibold"
          >
            결제
          </button>
          <span className="text-slate-500">느낌</span>
          <span>기대</span>
          <span>헷갈림</span>
          <span className="text-rose-700">불안</span>
          <span className="text-slate-500">불편</span>
          <span>-</span>
          <span>-</span>
          <span className="text-slate-700">배송비 추가</span>
        </div>
      </DiffMark>
    </>
  );
}

export function UserJourneyMapDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "화면 순서만",
        note: "어디서 왜 막히는지는 알 수 없어요",
        content: <DarkSide />,
      }}
      right={{
        label: "느낌과 불편",
        note: "결제 단계에서 불안해지는 이유가 보여요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};