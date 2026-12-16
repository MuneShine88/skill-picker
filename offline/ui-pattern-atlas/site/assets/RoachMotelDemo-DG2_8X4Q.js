var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold tabular-nums">구독 중 · 월 9,900원</p>
        <p className="mt-0.5 text-[11px] text-slate-500">앱에서 1번 눌러 가입</p>
        <DiffMark label="전화 해지만 흐리게 안내" className="mt-2">
          <p role="status" className="text-[11px] text-slate-400">
            해지는 고객센터(평일 10~17시)로 전화해 주세요
          </p>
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
      <p className="text-sm font-bold tabular-nums">구독 중 · 월 9,900원</p>
      <p className="mt-0.5 text-[11px] text-slate-500">앱에서 1번 눌러 가입</p>
      <DiffMark label="전화 해지만 흐리게 안내" className="mt-2">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="block cursor-pointer text-[11px] text-slate-400 underline"
        >
          해지하기
        </button>
      </DiffMark>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold tabular-nums">구독 중 · 월 9,900원</p>
        <p className="mt-0.5 text-[11px] text-slate-500">앱에서 1번 눌러 가입</p>
        <DiffMark label="가입한 화면에서 바로 해지" className="mt-2">
          <p
            role="status"
            className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800"
          >
            해지했어요 · 12월 1일까지 이용할 수 있어요
          </p>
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
      <p className="text-sm font-bold tabular-nums">구독 중 · 월 9,900원</p>
      <p className="mt-0.5 text-[11px] text-slate-500">앱에서 1번 눌러 가입</p>
      <DiffMark label="가입한 화면에서 바로 해지" className="mt-2">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
        >
          구독 해지
        </button>
        <p className="mt-1.5 text-xs text-slate-600">다음 결제일 12월 1일까지 이용할 수 있어요</p>
      </DiffMark>
    </>
  );
}

export function RoachMotelDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "가입은 버튼 하나인데 해지는 전화로만 돼요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "가입한 곳에서 같은 방법으로 해지해요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};