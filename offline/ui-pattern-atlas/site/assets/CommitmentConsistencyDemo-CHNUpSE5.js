var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function won(amount: number) {
  return \`\${amount.toLocaleString("ko-KR")}원\`;
}

function CommitmentConsistencyServiceExample() {
  const [on, setOn] = useState(false);
  const [weeks, setWeeks] = useState(3);

  return (
    <ServiceExampleFrame
      service="카카오뱅크"
      labels={["큰 목표부터", "작게 시작"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setWeeks(3);
      }}
      status={
        !on
          ? "처음부터 큰 금액을 약속하면 시작하기 어려워요"
          : weeks > 3
            ? \`\${weeks}주차까지 스스로 정한 약속을 일관되게 지켜 나가고 있어요\`
            : "스스로 시작한 소액 약속이라 다음 주차도 일관되게 지키고 싶어져요"
      }
    >
      {on ? (
        <div className="space-y-1.5">
          <p className="font-semibold text-slate-900">26주 적금 · {weeks}주째 성공</p>
          <div className="grid grid-cols-3 gap-1 text-center text-[11px]">
            {Array.from({ length: weeks }, (_, index) => (
              <span key={index} className="rounded bg-yellow-300 py-1">
                {index + 1}주 {won((index + 1) * 1000)}
              </span>
            ))}
          </div>
          <button
            type="button"
            disabled={weeks >= 6}
            onClick={() => setWeeks(weeks + 1)}
            className="w-full cursor-pointer rounded-md bg-slate-900 py-1.5 font-semibold text-white disabled:cursor-default disabled:opacity-50"
          >
            {weeks < 6 ? \`\${weeks + 1}주차 \${won((weeks + 1) * 1000)} 넣기\` : "6주째 이어 가는 중"}
          </button>
        </div>
      ) : (
        <div className="space-y-1.5">
          <p className="font-semibold text-slate-900">저축 목표</p>
          <p className={TILE}>매주 10만 원 저금하기</p>
          <p className="text-[11px] text-slate-500">1주차 0원</p>
        </div>
      )}
    </ServiceExampleFrame>
  );
}

function CommitmentConsistencyCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "사전 약속 없이 큰 요청",
        note: "스스로 정한 작은 약속이 없으면 큰 목표 요청을 미루기 쉬워요",
        content: (
          <>
            <p className="text-sm font-bold">운동 습관 만들기</p>
            <DiffMark label="선행 약속 없이 바로 큰 목표 요구" className="mt-2.5">
              <p className="text-xs text-slate-700">주 5회, 30분씩 운동 계획을 세워요</p>
              <button
                type="button"
                className="mt-2 w-full rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white"
              >
                주 5회 시작하기
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "작은 약속 후 일관성 확장",
        note: "사용자가 직접 선언한 작은 약속을 되짚어 주면 일관성을 지키려 다음 단계에 응해요",
        content: (
          <>
            <p className="text-sm font-bold">운동 습관 만들기</p>
            <DiffMark label="1단계 작은 선언 → 2단계 일관된 확장" className="mt-2.5">
              <p className="text-[11px] font-medium text-blue-800">
                1단계 완료 · “하루 5분 걷기” 직접 약속
              </p>
              <p className="mt-1 text-xs text-slate-700">
                지난 약속을 지키셨네요. 이번 주는 10분으로 이어 갈까요?
              </p>
              <button
                type="button"
                className="mt-2 w-full rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white"
              >
                10분으로 이어 가기
              </button>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function CommitmentConsistencyDemo() {
  return (
    <ExampleCompareTabs
      name="commitment-consistency"
      serviceLabel="카카오뱅크 예시"
      serviceDemo={<CommitmentConsistencyServiceExample />}
      compareDemo={<CommitmentConsistencyCompare />}
    />
  );
}
`;export{e as default};