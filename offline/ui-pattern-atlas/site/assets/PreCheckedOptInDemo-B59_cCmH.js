var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);
  const [requiredAgreed, setRequiredAgreed] = useState(true);
  const [marketing, setMarketing] = useState(true);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">회원가입</p>
        <DiffMark label="선택 표시 없이 미리 체크" className="mt-2.5">
          <p
            role="status"
            className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800"
          >
            {marketing
              ? "마케팅 문자 수신에 동의한 채로 가입됐어요"
              : "체크를 직접 풀고 가입했어요"}
          </p>
        </DiffMark>
        <button
          type="button"
          onClick={() => {
            setStep(0);
            setRequiredAgreed(true);
            setMarketing(true);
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
      <p className="text-sm font-bold">회원가입</p>
      <label className="mt-2.5 flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={requiredAgreed}
          onChange={(event) => setRequiredAgreed(event.target.checked)}
        />{" "}
        [필수] 이용약관 동의
      </label>
      <DiffMark label="선택 표시 없이 미리 체크" className="mt-1.5">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={marketing}
            onChange={(event) => setMarketing(event.target.checked)}
          />{" "}
          마케팅 문자 받기
        </label>
      </DiffMark>
      <button
        type="button"
        disabled={!requiredAgreed}
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        가입하기
      </button>
    </>
  );
}

function FairSide() {
  const [requiredAgreed, setRequiredAgreed] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <>
        <p className="text-sm font-bold">회원가입</p>
        <DiffMark label="[선택] 표기·체크 해제" className="mt-2.5">
          <p
            role="status"
            className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800"
          >
            {marketing ? "마케팅 문자도 직접 골라 가입했어요" : "필요한 동의만 하고 가입했어요"}
          </p>
        </DiffMark>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setRequiredAgreed(false);
            setMarketing(false);
            setShowTerms(false);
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
      <p className="text-sm font-bold">회원가입</p>
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={requiredAgreed}
            onChange={(event) => setRequiredAgreed(event.target.checked)}
          />{" "}
          [필수] 이용약관 동의
        </label>
        <button
          type="button"
          aria-expanded={showTerms}
          onClick={() => setShowTerms((open) => !open)}
          className="shrink-0 cursor-pointer text-[11px] text-slate-500 underline underline-offset-2 hover:text-slate-800"
        >
          {showTerms ? "약관 닫기" : "약관 보기"}
        </button>
      </div>
      {showTerms ? (
        <p className="mt-1 rounded-lg bg-slate-50 px-2 py-1 text-[11px] text-slate-600">
          서비스 이용과 계정 관리에 필요한 최소 조건만 담았어요.
        </p>
      ) : null}
      <DiffMark label="[선택] 표기·체크 해제" className="mt-1.5">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={marketing}
            onChange={(event) => setMarketing(event.target.checked)}
          />{" "}
          [선택] 마케팅 문자 받기
        </label>
      </DiffMark>
      <button
        type="button"
        disabled={!requiredAgreed}
        onClick={() => setSubmitted(true)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        가입하기
      </button>
    </>
  );
}

export function PreCheckedOptInDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{ label: "다크 패턴", note: "마케팅 동의가 미리 켜져 있어요", content: <DarkSide /> }}
      right={{ label: "바른 방법", note: "선택 동의는 직접 켜게 해요", content: <FairSide /> }}
    />
  );
}
`;export{e as default};