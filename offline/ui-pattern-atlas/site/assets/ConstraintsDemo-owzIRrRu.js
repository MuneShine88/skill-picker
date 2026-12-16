var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const DAYS = Array.from({ length: 14 }, (_, index) => index + 1);
const BOOKED = [5, 6, 7, 12, 13];

function ConstraintsServiceExample() {
  const [on, setOn] = useState(false);
  const [day, setDay] = useState<number | null>(null);

  return (
    <ServiceExampleFrame
      service="에어비앤비"
      labels={["모두 열림", "불가 날짜 막기"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setDay(null);
      }}
      status={
        day === null
          ? on
            ? "이미 찬 날짜는 처음부터 고를 수 없어 실수가 생기지 않아요"
            : "다 고를 수 있어 보여 결제 직전에야 예약 불가를 알게 돼요"
          : BOOKED.includes(day)
            ? \`12월 \${day}일을 골랐지만 이미 예약이 찬 날이에요\`
            : \`12월 \${day}일 체크인을 골랐어요\`
      }
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-slate-900">12월 · 성수 스테이</p>
          {on ? <span className="text-[10px] text-slate-500">취소선: 예약 마감</span> : null}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
          {DAYS.map((date) => {
            const blocked = on && BOOKED.includes(date);
            return (
              <button
                key={date}
                type="button"
                disabled={blocked}
                title={blocked ? "예약 마감" : undefined}
                aria-pressed={day === date}
                onClick={() => setDay(date)}
                className={\`rounded py-1 \${
                  blocked
                    ? "bg-slate-100 text-slate-400 line-through"
                    : day === date
                      ? "bg-slate-900 text-white"
                      : "cursor-pointer ring-1 ring-slate-200"
                }\`}
              >
                {date}
              </button>
            );
          })}
        </div>
      </div>
    </ServiceExampleFrame>
  );
}

function ConstraintsCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "나중에 알림",
        note: "틀린 날짜를 받은 뒤에야 다시 고르라고 해요",
        content: (
          <>
            <p className="text-sm font-bold">체크아웃 날짜</p>
            <DiffMark label="틀린 값을 받고 나중에 알림" className="mt-2.5">
              <div className="rounded-lg border border-rose-400 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                12월 18일
              </div>
              <p className="mt-1 text-xs text-rose-700">체크인보다 빠른 날짜예요</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "미리 막기",
        note: "고를 수 없는 날짜는 처음부터 흐리게 막아요",
        content: (
          <>
            <p className="text-sm font-bold">체크아웃 날짜</p>
            <DiffMark label="고를 수 없는 날짜를 미리 막음" className="mt-2.5">
              <div className="flex justify-between text-xs">
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  17
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  18
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  19
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  20
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-blue-600 font-semibold text-white">
                  21
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-800">
                  22
                </span>
              </div>
            </DiffMark>
            <p className="text-xs mt-1.5 text-slate-500">체크인 12월 20일 이전은 고를 수 없어요</p>
          </>
        ),
      }}
    />
  );
}

export function ConstraintsDemo() {
  return (
    <ExampleCompareTabs
      name="constraints"
      serviceLabel="에어비앤비 예시"
      serviceDemo={<ConstraintsServiceExample />}
      compareDemo={<ConstraintsCompare />}
    />
  );
}
`;export{e as default};