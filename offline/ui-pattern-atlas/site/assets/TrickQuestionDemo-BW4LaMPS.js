var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">가입 마지막 단계</p>
        <DiffMark label="부정을 겹쳐 뜻이 헷갈림" className="mt-2.5">
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked={false} onChange={() => setStep(0)} /> 혜택 소식을 받고
            싶지 않다면 체크를 해제하지 마세요
          </label>
        </DiffMark>
        <p
          role="status"
          className="mt-2 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800"
        >
          체크를 해제해서 혜택 소식을 받게 됐어요
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">가입 마지막 단계</p>
      <DiffMark label="부정을 겹쳐 뜻이 헷갈림" className="mt-2.5">
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked onChange={() => setStep(1)} /> 혜택 소식을 받고 싶지 않다면
          체크를 해제하지 마세요
        </label>
      </DiffMark>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">가입 마지막 단계</p>
        <DiffMark label="한 번 읽으면 뜻이 분명함" className="mt-2.5">
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked onChange={() => setStep(0)} /> [선택] 혜택 소식 받기
          </label>
        </DiffMark>
        <p
          role="status"
          className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800"
        >
          혜택 소식을 받아요
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">가입 마지막 단계</p>
      <DiffMark label="한 번 읽으면 뜻이 분명함" className="mt-2.5">
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={false} onChange={() => setStep(1)} /> [선택] 혜택 소식
          받기
        </label>
      </DiffMark>
    </>
  );
}

export function TrickQuestionDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "체크를 그대로 두면 받는 건지 안 받는 건지 헷갈려요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "켜면 받는다는 한 가지 뜻으로 쓰고 기본은 꺼 둬요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};