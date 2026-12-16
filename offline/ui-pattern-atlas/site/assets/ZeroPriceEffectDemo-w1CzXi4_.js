var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

function ZeroPriceEffectServiceExample() {
  const [on, setOn] = useState(false);
  const [socks, setSocks] = useState(false);

  return (
    <ServiceExampleFrame
      service="아마존"
      labels={["배송비 표시", "무료까지 안내"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setSocks(false);
      }}
      status={
        !on
          ? "배송비 $5.99는 작은 비용처럼 그냥 넘겨요"
          : socks
            ? "‘무료’를 맞추려고 배송비보다 큰 $7.00를 더 썼어요"
            : "‘무료’라는 말에 끌려 더 담을 물건을 찾게 돼요"
      }
    >
      <div className="space-y-1.5">
        <p className="font-semibold text-slate-900">장바구니</p>
        <p className="flex justify-between">
          <span>주문 합계</span>
          <span>{socks ? "$36.00" : "$29.00"}</span>
        </p>
        {!on ? (
          <p className="flex justify-between text-slate-600">
            <span>배송비</span>
            <span>$5.99</span>
          </p>
        ) : (
          <>
            <p className="rounded-md bg-emerald-50 px-2 py-1.5 text-emerald-800">
              {socks ? "무료 배송이 적용됐어요" : "$6.00 더 담으면 배송비 무료"}
            </p>
            <button
              type="button"
              disabled={socks}
              onClick={() => setSocks(true)}
              className="w-full cursor-pointer rounded-md bg-amber-400 py-1.5 font-semibold text-slate-900 disabled:cursor-default disabled:opacity-50"
            >
              양말 $7.00 담기
            </button>
          </>
        )}
      </div>
    </ServiceExampleFrame>
  );
}

function ZeroPriceEffectCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "배송비 500원",
        note: "총액이 같아도 배송비가 따로 붙으면 손해 보는 느낌이 들어요",
        content: (
          <>
            <p className="text-sm font-bold">핸드크림 12,000원</p>
            <DiffMark label="배송비가 따로 붙음" className="mt-2.5">
              <p className="text-xs font-medium text-slate-700">배송비 500원</p>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">결제 금액 12,500원</p>
          </>
        ),
      }}
      right={{
        label: "배송비 무료",
        note: "총액이 같아도 '무료'라는 말에 더 쉽게 결정해요",
        content: (
          <>
            <p className="text-sm font-bold">핸드크림 12,500원</p>
            <DiffMark label="배송비가 0원" className="mt-2.5">
              <p className="text-xs font-medium text-blue-700">배송비 무료</p>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">결제 금액 12,500원</p>
          </>
        ),
      }}
    />
  );
}

export function ZeroPriceEffectDemo() {
  return (
    <ExampleCompareTabs
      name="zero-price-effect"
      serviceLabel="아마존 예시"
      serviceDemo={<ZeroPriceEffectServiceExample />}
      compareDemo={<ZeroPriceEffectCompare />}
    />
  );
}
`;export{e as default};