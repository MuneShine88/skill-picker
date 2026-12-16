var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";
import {
  PricingPlanComparison,
  type PricingPlan,
} from "@/shared/ui/patterns/pricing-plan-comparison/PricingPlanComparison";

export const SUBSCRIPTIONS: readonly PricingPlan[] = [
  { id: "digital", name: "디지털", price: "8,900원", cadence: "매월", benefits: ["온라인 기사"] },
  { id: "print", name: "종이", price: "12,900원", cadence: "매월", benefits: ["종이 잡지"] },
  {
    id: "combined",
    name: "종이와 디지털",
    price: "12,900원",
    cadence: "매월",
    benefits: ["온라인 기사", "종이 잡지"],
  },
];

function EconomistExample() {
  const [includePrint, setIncludePrint] = useState(false);
  const [selectedId, setSelectedId] = useState<string>();

  return (
    <div className="w-full max-w-md">
      <div className="mb-2 flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <span className="font-semibold text-slate-800">이코노미스트</span>
        <span>공식 동작을 바탕으로 재구성한 예시</span>
      </div>
      <label className="mb-3 flex items-center gap-2 text-sm text-slate-800">
        <input
          type="checkbox"
          checked={includePrint}
          onChange={(event) => {
            setIncludePrint(event.currentTarget.checked);
            if (!event.currentTarget.checked && selectedId === "print") setSelectedId(undefined);
          }}
        />
        종이 전용 옵션 추가
      </label>
      <PricingPlanComparison
        plans={SUBSCRIPTIONS.filter((plan) => includePrint || plan.id !== "print")}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <p role="status" className="mt-3 text-xs text-slate-700">
        {includePrint ? "같은 가격에 포함 혜택이 달라요" : "가격과 포함 혜택을 비교해 보세요"}
      </p>
    </div>
  );
}

export function DecoyEffectDemo() {
  return (
    <ExampleCompareTabs
      name="decoy-effect"
      serviceLabel="이코노미스트 예시"
      serviceDemo={<EconomistExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "미끼 없는 2안",
            note: "소(4,000원)와 대(7,000원)만 비교하면 가격 차이 3,000원이 크게 느껴져요",
            content: (
              <DiffMark label="두 옵션의 직접 가격 비교">
                <div className="space-y-1.5 text-xs">
                  <p className="font-medium text-slate-800">팝콘 소 · 4,000원</p>
                  <p className="font-medium text-slate-800">팝콘 대 · 7,000원</p>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "미끼 포함 3안",
            note: "중(6,500원)이 들어가면 500원만 더 내는 대(7,000원)가 압도적으로 유리해 보여요",
            content: (
              <DiffMark label="대보다 500원 싼 미끼(중 6,500원) 추가">
                <div className="space-y-1.5 text-xs">
                  <p className="text-slate-600">팝콘 소 · 4,000원</p>
                  <p className="text-slate-500">팝콘 중 · 6,500원 (미끼)</p>
                  <p className="font-bold text-blue-800">팝콘 대 · 7,000원 (+500원)</p>
                </div>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};