var e=`import { useState } from "react";

import { ExampleCompareTabs } from "@/entities/pattern/catalog/ConceptCompare";
import {
  PricingPlanComparison,
  type PricingPlan,
} from "@/shared/ui/patterns/pricing-plan-comparison/PricingPlanComparison";

export const PLAN_OPTIONS: readonly PricingPlan[] = [
  { id: "basic", name: "베이직", price: "5,900원", cadence: "매월", benefits: ["광고 없음"] },
  {
    id: "standard",
    name: "스탠다드",
    price: "9,900원",
    cadence: "매월",
    benefits: ["광고 없음", "고화질"],
  },
  {
    id: "premium",
    name: "프리미엄",
    price: "19,900원",
    cadence: "매월",
    benefits: ["광고 없음", "고화질", "동시 접속 4명"],
  },
];

const CUPS = [
  { id: "tall", name: "Tall", volume: "355ml", price: "4,500원" },
  { id: "grande", name: "Grande", volume: "473ml", price: "5,000원" },
  { id: "venti", name: "Venti", volume: "591ml", price: "5,500원" },
] as const;

function StarbucksExample() {
  const [showVenti, setShowVenti] = useState(true);
  const [picked, setPicked] = useState<string>("grande");
  const visible = CUPS.filter((cup) => showVenti || cup.id !== "venti");

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">스타벅스</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <label className="flex items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={showVenti}
              onChange={(event) => {
                setShowVenti(event.currentTarget.checked);
                if (!event.currentTarget.checked && picked === "venti") setPicked("grande");
              }}
            />
            Venti(큰 크기) 포함
          </label>
          <div className={\`grid gap-1.5 \${showVenti ? "grid-cols-3" : "grid-cols-2"}\`}>
            {visible.map((cup) => {
              const active = picked === cup.id;
              return (
                <button
                  key={cup.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPicked(cup.id)}
                  className={\`cursor-pointer rounded-lg border p-2 text-left transition-colors \${
                    active
                      ? "border-emerald-700 bg-emerald-50 text-emerald-950"
                      : "border-slate-200 bg-white text-slate-800"
                  }\`}
                >
                  <span className="block text-xs font-bold">{cup.name}</span>
                  <span className="block text-[10px] text-slate-500">{cup.volume}</span>
                  <span className="mt-1 block text-[11px] font-semibold tabular-nums">
                    {cup.price}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {showVenti
          ? "Venti가 더해지면 Grande가 양 끝 사이의 무난한 중간 크기로 느껴져요"
          : "두 크기만 있으면 Grande가 가장 큰 옵션으로 느껴져요"}
      </p>
    </div>
  );
}

function PlanCompare() {
  const [showPremium, setShowPremium] = useState(false);
  const [selectedId, setSelectedId] = useState<string>();
  const plans = PLAN_OPTIONS.filter((plan) => showPremium || plan.id !== "premium");

  return (
    <div className="w-full max-w-md">
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-800">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showPremium}
            onChange={(event) => {
              setShowPremium(event.currentTarget.checked);
              if (!event.currentTarget.checked && selectedId === "premium")
                setSelectedId(undefined);
            }}
          />
          상위 옵션 추가
        </label>
      </div>
      <PricingPlanComparison plans={plans} selectedId={selectedId} onSelect={setSelectedId} />
      <p role="status" className="mt-3 text-xs text-slate-700">
        {showPremium ? "스탠다드가 중간 옵션이 됐어요" : "스탠다드가 가장 높은 옵션이에요"}
      </p>
    </div>
  );
}

export function CompromiseEffectDemo() {
  return (
    <ExampleCompareTabs
      name="compromise-effect"
      serviceLabel="스타벅스 예시"
      serviceDemo={<StarbucksExample />}
      compareDemo={<PlanCompare />}
    />
  );
}
`;export{e as default};