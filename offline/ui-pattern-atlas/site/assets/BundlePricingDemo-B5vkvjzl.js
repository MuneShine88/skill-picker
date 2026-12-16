var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

function BundlePricingServiceExample() {
  const [on, setOn] = useState(false);
  const [added, setAdded] = useState(false);

  return (
    <ServiceExampleFrame
      service="맥도날드"
      labels={["단품만", "세트 묶음"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setAdded(false);
      }}
      status={
        !on
          ? "단품을 하나씩 고르면 합계가 커 보여요"
          : added
            ? "세트를 담아 사이드와 음료까지 함께 샀어요"
            : "묶음 가격 하나로 보면 따로 살 때보다 싸다는 게 바로 보여요"
      }
    >
      {on ? (
        <div className="space-y-1.5">
          <p className="font-semibold text-slate-900">버거 세트</p>
          <p className="text-[11px] text-slate-500">버거 + 감자튀김 + 콜라</p>
          <p className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-slate-900">7,900원</span>
            <span className="text-[11px] text-slate-400 line-through">10,000원</span>
          </p>
          {added ? (
            <p className="rounded-md bg-emerald-50 px-2 py-1.5 text-emerald-800">
              단품보다 2,100원 아꼈어요
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setAdded(true)}
              className="w-full cursor-pointer rounded-md bg-amber-400 py-1.5 font-semibold text-slate-900"
            >
              세트로 담기
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-1">
          <p className="flex justify-between">
            <span>버거</span>
            <span>5,500원</span>
          </p>
          <p className="flex justify-between">
            <span>감자튀김</span>
            <span>2,500원</span>
          </p>
          <p className="flex justify-between">
            <span>콜라</span>
            <span>2,000원</span>
          </p>
          <p className="flex justify-between border-t border-slate-200 pt-1 font-semibold">
            <span>합계</span>
            <span>10,000원</span>
          </p>
        </div>
      )}
    </ServiceExampleFrame>
  );
}

function BundlePricingCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "따로 사기",
        note: "필요한 것을 하나씩 따로 계산해야 해요",
        content: (
          <>
            <ul className="space-y-1 text-xs text-slate-700">
              <li className="flex justify-between">
                <span>스탠드 조명</span>
                <span>39,000원</span>
              </li>
              <li className="flex justify-between">
                <span>전구 2개</span>
                <span>8,000원</span>
              </li>
            </ul>
            <DiffMark label="하나씩 계산" className="mt-2.5">
              <p className="text-sm font-bold">합계 47,000원</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "묶음 할인",
        note: "함께 쓰는 물건을 묶고 아끼는 금액을 바로 보여 줘요",
        content: (
          <>
            <ul className="space-y-1 text-xs text-slate-700">
              <li className="flex justify-between">
                <span>스탠드 조명</span>
                <span>39,000원</span>
              </li>
              <li className="flex justify-between">
                <span>전구 2개</span>
                <span>8,000원</span>
              </li>
            </ul>
            <DiffMark label="묶음가와 아끼는 금액" className="mt-2.5">
              <p className="text-sm font-bold">
                함께 사면 42,000원{" "}
                <span className="text-xs font-medium text-blue-700">5,000원 아껴요</span>
              </p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function BundlePricingDemo() {
  return (
    <ExampleCompareTabs
      name="bundle-pricing"
      serviceLabel="맥도날드 예시"
      serviceDemo={<BundlePricingServiceExample />}
      compareDemo={<BundlePricingCompare />}
    />
  );
}
`;export{e as default};