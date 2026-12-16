var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";
const STEPS = [
  ["누구에게 보낼까요?", "계좌번호 입력"],
  ["얼마를 보낼까요?", "금액 입력"],
  ["이대로 보낼까요?", "받는 분과 금액 확인"],
] as const;

function CognitiveLoadServiceExample() {
  const [on, setOn] = useState(false);
  const [step, setStep] = useState(0);
  const [question, field] = STEPS[step] ?? STEPS[0];

  return (
    <ServiceExampleFrame
      service="토스"
      labels={["한 화면에 전부", "하나씩 묻기"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setStep(0);
      }}
      status={
        on
          ? \`\${step + 1}단계, 지금 답할 것 하나만 보여요\`
          : "네 가지를 한꺼번에 채워야 해서 무엇부터 할지 고민돼요"
      }
    >
      {on ? (
        <div className="space-y-2">
          <p className="text-[11px] text-slate-500">{step + 1} / 3</p>
          <p className="text-base font-bold text-slate-900">{question}</p>
          <p className={TILE}>{field}</p>
          <button
            type="button"
            disabled={step === STEPS.length - 1}
            onClick={() => setStep(step + 1)}
            className="w-full cursor-pointer rounded-md bg-blue-600 py-1.5 font-semibold text-white disabled:cursor-default disabled:opacity-50"
          >
            다음
          </button>
        </div>
      ) : (
        <div className="space-y-1">
          <p className={TILE}>받는 분 은행</p>
          <p className={TILE}>계좌번호</p>
          <p className={TILE}>보낼 금액</p>
          <p className={TILE}>받는 분에게 표시</p>
        </div>
      )}
    </ServiceExampleFrame>
  );
}

function CognitiveLoadCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "한 문단에",
        note: "조건을 한 문단에 몰아 써서 비교하기 어려워요",
        content: (
          <>
            <p className="text-sm font-bold">배송 방법</p>
            <DiffMark label="조건을 한 문단에 몰아 씀" className="mt-2.5">
              <p className="text-xs leading-relaxed text-slate-700">
                일반 배송은 2~3일 걸리고 3,000원이며 산간 지역은 3,000원이 더 붙고, 내일 도착은
                5,000원으로 오후 2시 전 주문만 되며, 새벽 도착은 7,000원이에요
              </p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "한 줄씩",
        note: "선택지마다 한 줄로 나눠 바로 비교해요",
        content: (
          <>
            <p className="text-sm font-bold">배송 방법</p>
            <DiffMark label="선택지마다 한 줄로 나눔" className="mt-2.5">
              <ul className="space-y-1 text-xs text-slate-700">
                <li className="flex justify-between">
                  <span>일반 배송 · 2~3일</span>
                  <span>3,000원</span>
                </li>
                <li className="flex justify-between">
                  <span>내일 도착 · 오후 2시 전 주문</span>
                  <span>5,000원</span>
                </li>
                <li className="flex justify-between">
                  <span>새벽 도착</span>
                  <span>7,000원</span>
                </li>
              </ul>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function CognitiveLoadDemo() {
  return (
    <ExampleCompareTabs
      name="cognitive-load"
      serviceLabel="토스 예시"
      serviceDemo={<CognitiveLoadServiceExample />}
      compareDemo={<CognitiveLoadCompare />}
    />
  );
}
`;export{e as default};