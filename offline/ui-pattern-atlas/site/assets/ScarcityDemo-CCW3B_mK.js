var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  DiffMissing,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function BookingExample() {
  const [roomsLeft, setRoomsLeft] = useState(2);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">부킹닷컴</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div>
            <p className="text-xs font-bold text-slate-900">오션뷰 더블룸</p>
            <p className="text-[11px] text-slate-600 tabular-nums">11월 29일 · 1박 180,000원</p>
            <p className="mt-1.5 inline-block rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900 tabular-nums">
              {roomsLeft > 0 ? \`남은 객실 \${roomsLeft}개\` : "선택한 날짜 매진"}
            </p>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              disabled={roomsLeft === 0}
              onClick={() => setRoomsLeft((count) => Math.max(0, count - 1))}
              className="flex-1 cursor-pointer rounded-lg bg-blue-700 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              객실 예약
            </button>
            {roomsLeft < 2 ? (
              <button
                type="button"
                onClick={() => setRoomsLeft(2)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100"
              >
                초기화
              </button>
            ) : null}
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {roomsLeft === 2
          ? "실제 잔여 객실이 적을 때 담담하게 알려 일정 결정을 도와요"
          : roomsLeft === 1
            ? "예약이 반영돼 실제 남은 객실이 1개로 줄었어요"
            : "실제 재고와 연동된 수치라 모두 예약되면 매진으로 바뀌어요"}
      </p>
    </div>
  );
}

export function ScarcityDemo() {
  return (
    <ExampleCompareTabs
      name="scarcity"
      serviceLabel="부킹닷컴 예시"
      serviceDemo={<BookingExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "제약 없음",
            note: "남은 좌석을 모르면 나중에 예매하려다 놓칠 수 있어요",
            content: (
              <>
                <p className="text-sm font-bold">토요일 저녁 공연</p>
                <p className="text-sm tabular-nums">11월 29일 19:00</p>
                <DiffMissing label="잔여 좌석 수 표시 없음" className="mt-2.5" />
              </>
            ),
          }}
          right={{
            label: "실제 제약 알리기",
            note: "실제 남은 수를 담담하게 알리면 결정을 도와요",
            content: (
              <>
                <p className="text-sm font-bold">토요일 저녁 공연</p>
                <p className="text-sm tabular-nums">11월 29일 19:00</p>
                <DiffMark label="실제 남은 수량 안내" className="mt-2.5">
                  <p className="text-xs font-medium text-slate-800">남은 좌석 12석</p>
                </DiffMark>
              </>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};