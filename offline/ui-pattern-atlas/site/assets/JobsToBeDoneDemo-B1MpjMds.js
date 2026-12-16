var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">고객 요청</p>
        <DiffMark label="기능 요청만 받아 적음" className="mt-2.5">
          <p className="text-xs text-slate-700">엑셀 내보내기 버튼을 만들어 주세요</p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
          후보: 엑셀 내보내기
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">고객 요청</p>
      <DiffMark label="기능 요청만 받아 적음" className="mt-2.5">
        <p className="text-xs text-slate-700">엑셀 내보내기 버튼을 만들어 주세요</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        해결책 후보 찾기
      </button>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">해결할 일</p>
        <DiffMark label="상황, 동기, 결과로 적음" className="mt-2.5">
          <p className="text-xs text-slate-700">
            월요일 회의 전에 지난주 매출을 팀장에게 보여 주고 싶어요. 회의 준비를 10분 안에
            끝내려고요.
          </p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-800">
          후보: 공유 링크, 메일 요약, 엑셀 내보내기
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">해결할 일</p>
      <DiffMark label="상황, 동기, 결과로 적음" className="mt-2.5">
        <p className="text-xs text-slate-700">
          월요일 회의 전에 지난주 매출을 팀장에게 보여 주고 싶어요. 회의 준비를 10분 안에
          끝내려고요.
        </p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        해결책 후보 찾기
      </button>
    </>
  );
}

export function JobsToBeDoneDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "기능 요청",
        note: "요청한 기능만 보면 다른 해결책을 놓쳐요",
        content: <DarkSide />,
      }}
      right={{
        label: "해결할 일",
        note: "상황과 이유를 적으면 더 나은 해결책을 고를 수 있어요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};