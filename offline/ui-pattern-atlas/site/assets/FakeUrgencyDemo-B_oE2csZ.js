var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [refreshes, setRefreshes] = useState(0);

  return (
    <>
      <DiffMark label="반복 초기화되는 카운트다운">
        <p className="text-sm font-bold text-rose-700 tabular-nums">
          특가 종료까지 {refreshes === 0 ? "01:42" : "10:00"}
        </p>
        {refreshes > 0 ? (
          <p role="status" className="text-xs text-slate-600 tabular-nums">
            {refreshes === 1
              ? "새로고침하면 다시 10:00부터"
              : \`새로고침 \${refreshes}번째 · 또 10:00부터 시작해요\`}
          </p>
        ) : null}
      </DiffMark>
      <button
        type="button"
        onClick={() => setRefreshes((count) => count + 1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
      >
        새로고침
      </button>
      {refreshes > 0 ? (
        <button
          type="button"
          onClick={() => setRefreshes(0)}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      ) : null}
    </>
  );
}

function FairSide() {
  const [refreshes, setRefreshes] = useState(0);

  return (
    <>
      <DiffMark label="고정된 실제 마감 일시">
        <p className="text-sm font-semibold tabular-nums">특가는 11월 30일 23:59에 끝나요</p>
        {refreshes > 0 ? (
          <p role="status" className="text-xs text-slate-600 tabular-nums">
            {refreshes === 1
              ? "새로고침해도 마감은 그대로예요"
              : \`새로고침 \${refreshes}번째 · 마감은 그대로예요\`}
          </p>
        ) : null}
      </DiffMark>
      <button
        type="button"
        onClick={() => setRefreshes((count) => count + 1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
      >
        새로고침
      </button>
      {refreshes > 0 ? (
        <button
          type="button"
          onClick={() => setRefreshes(0)}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      ) : null}
    </>
  );
}

export function FakeUrgencyDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "새로고침하면 시간이 다시 처음부터 시작돼요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "실제로 끝나는 날짜와 시간을 알려요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};