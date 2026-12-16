var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
        <DiffMark label="나이와 취미만 적음" className="mt-2.5">
          <p className="text-xs text-slate-700">서울 거주 · 취미는 요가 · 스마트폰으로 장보기</p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
          나이와 취미로는 고를 근거가 없어요
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
      <DiffMark label="나이와 취미만 적음" className="mt-2.5">
        <p className="text-xs text-slate-700">서울 거주 · 취미는 요가 · 스마트폰으로 장보기</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        다음 기능 고르기
      </button>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
        <DiffMark label="목표, 불편, 근거를 적음" className="mt-2.5">
          <ul className="space-y-1 text-xs text-slate-700">
            <li>목표: 퇴근 후 20분 안에 장보기 끝내기</li>
            <li>불편: 배송 시간을 고를 수 없어요</li>
          </ul>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-800">
          배송 시간 선택을 먼저 만들어요 · 인터뷰 8명 중 6명
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
      <DiffMark label="목표, 불편, 근거를 적음" className="mt-2.5">
        <ul className="space-y-1 text-xs text-slate-700">
          <li>목표: 퇴근 후 20분 안에 장보기 끝내기</li>
          <li>불편: 배송 시간을 고를 수 없어요</li>
        </ul>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        다음 기능 고르기
      </button>
    </>
  );
}

export function PersonaDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "인구통계만",
        note: "나이와 취미만 있어 디자인 결정에 쓸 데가 없어요",
        content: <DarkSide />,
      }}
      right={{
        label: "목표와 불편",
        note: "조사에서 나온 목표와 불편이 있어 기능을 고를 기준이 돼요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};