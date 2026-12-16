var e=`import { useState } from "react";

import { RadioCards } from "@/shared/ui/patterns/radio-card/RadioCards";

const PLANS = [
  { value: "monthly", title: "월간", description: "월 9,900원", charge: "9,900원" },
  {
    value: "yearly",
    title: "연간",
    description: "월 8,250원",
    badge: "2개월 무료",
    charge: "99,000원",
  },
] as const;

export function RadioCardDemo() {
  const [plan, setPlan] = useState<string>("monthly");
  const charge = PLANS.find((option) => option.value === plan)?.charge;

  return (
    <div className="w-full max-w-xs space-y-3">
      <RadioCards legend="결제 주기" options={PLANS} value={plan} onChange={setPlan} />
      <p className="text-right text-sm font-semibold text-slate-900">다음 결제 {charge}</p>
    </div>
  );
}
`;export{e as default};