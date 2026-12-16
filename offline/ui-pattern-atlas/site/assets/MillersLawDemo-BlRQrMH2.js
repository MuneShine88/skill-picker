var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const CARD = "4242424242424242";

function cardNumber(digits: string, chunked: boolean) {
  return chunked ? (digits.match(/.{1,4}/g) ?? []).join(" ") : digits;
}

function MillersLawServiceExample() {
  const [on, setOn] = useState(false);
  const [digits, setDigits] = useState(CARD);

  return (
    <ServiceExampleFrame
      service="스트라이프"
      labels={["16자리 붙이기", "4자리씩 묶기"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        if (!digits) setDigits(CARD);
      }}
      status={
        !on
          ? "16자리를 붙이면 어디까지 읽었는지 시선이 쉽게 흔들려요"
          : digits.length === 16
            ? "4자리씩 4묶음으로 나누면 자릿수와 오타를 한눈에 확인해요"
            : "입력하는 대로 4자리마다 띄어 써 줘요"
      }
    >
      <div className="flex items-center justify-between rounded-lg bg-indigo-600 px-2.5 py-2 text-white">
        <div>
          <p className="text-[9px] font-semibold text-indigo-100">Stripe Checkout</p>
          <p className="text-xs font-bold">온라인 워크숍</p>
        </div>
        <b className="text-sm">₩24,000</b>
      </div>
      <label className="block space-y-1">
        <span className="text-[11px] font-medium text-slate-600">카드 번호</span>
        <input
          inputMode="numeric"
          value={cardNumber(digits, on)}
          placeholder="1234 1234 1234 1234"
          onChange={(event) => setDigits(event.target.value.replace(/\\D/g, "").slice(0, 16))}
          className="block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-sm font-semibold tracking-wide text-slate-900 tabular-nums placeholder:text-slate-400"
        />
      </label>
    </ServiceExampleFrame>
  );
}

export function MillersLawDemo() {
  return (
    <ExampleCompareTabs
      name="millers-law"
      serviceLabel="스트라이프 예시"
      serviceDemo={<MillersLawServiceExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "한꺼번에 나열",
            note: "긴 번호가 이어져 있으면 중간 자릿수를 놓치기 쉬워요",
            content: (
              <>
                <p className="text-xs text-slate-500">연락처 확인</p>
                <DiffMark label="구분 없는 11자리" className="mt-2">
                  <p className="font-mono text-sm font-bold tabular-nums">01048291034</p>
                </DiffMark>
              </>
            ),
          }}
          right={{
            label: "묶음으로 나누기",
            note: "3~4자리씩 끊어 보여 주면 단기 기억 부담이 확 줄어요",
            content: (
              <>
                <p className="text-xs text-slate-500">연락처 확인</p>
                <DiffMark label="3묶음 청킹" className="mt-2">
                  <p className="font-mono text-sm font-bold tabular-nums">010-4829-1034</p>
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