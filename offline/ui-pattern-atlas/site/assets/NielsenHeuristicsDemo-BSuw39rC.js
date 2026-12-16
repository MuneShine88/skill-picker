var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function NielsenHeuristicsServiceExample() {
  const [on, setOn] = useState(false);
  const [undone, setUndone] = useState(false);

  return (
    <ServiceExampleFrame
      service="지메일"
      labels={["바로 전송", "실행취소 제공"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setUndone(false);
      }}
      status={
        undone
          ? "원칙 3(사용자 통제와 자유) · 보내기를 취소해 메일이 나가지 않았어요"
          : on
            ? "원칙 3(사용자 통제와 자유) · 몇 초 동안 되돌릴 수 있어 실수해도 통제권이 남아요"
            : "잘못 보내도 되돌릴 방법이 없어요"
      }
    >
      <div className="space-y-2">
        <div className={TILE}>
          <p className="text-[11px] text-slate-500">받는 사람: 팀 전체</p>
          <p className="font-semibold text-slate-900">제목: 회의 자료</p>
        </div>
        <p className="flex items-center justify-between rounded-md bg-slate-800 px-2.5 py-2 text-[11px] text-white">
          {undone ? "보내기를 취소했어요" : "메일을 보냈어요"}
          {on && !undone ? (
            <button
              type="button"
              onClick={() => setUndone(true)}
              className="cursor-pointer font-semibold text-sky-300"
            >
              실행취소
            </button>
          ) : null}
        </p>
      </div>
    </ServiceExampleFrame>
  );
}

function NielsenHeuristicsCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "상태 안 보임",
        note: "눌렀는지, 올라가는 중인지 알 수 없어 또 눌러요",
        content: (
          <>
            <p className="text-sm font-bold">사진 3장 올리기</p>
            <DiffMark label="눌러도 아무 표시 없음" className="mt-2.5">
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full"
              >
                올리기
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "상태 보임 (원칙 1)",
        note: "원칙 1(시스템 상태 가시성)처럼 지금 무슨 일이 일어나는지 바로 보여 줘요",
        content: (
          <>
            <p className="text-sm font-bold">사진 3장 올리기</p>
            <DiffMark label="진행 상황을 바로 보여 줌" className="mt-2.5">
              <p className="text-xs text-slate-700">3장 중 2장 올리는 중</p>
              <div
                role="progressbar"
                aria-label="사진 업로드 진행률"
                aria-valuenow={2}
                aria-valuemin={0}
                aria-valuemax={3}
                className="mt-1.5 h-1.5 rounded-full bg-slate-200"
              >
                <div className="h-1.5 w-2/3 rounded-full bg-blue-600" />
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function NielsenHeuristicsDemo() {
  return (
    <ExampleCompareTabs
      name="nielsen-heuristics"
      serviceLabel="지메일 예시"
      serviceDemo={<NielsenHeuristicsServiceExample />}
      compareDemo={<NielsenHeuristicsCompare />}
    />
  );
}
`;export{e as default};