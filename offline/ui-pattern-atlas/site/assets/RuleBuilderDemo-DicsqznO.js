var e=`import { RuleBuilder, type Rule } from "@/shared/ui/patterns/rule-builder/RuleBuilder";

interface Customer {
  readonly name: string;
  readonly city: string;
  readonly daysSincePurchase: number;
  readonly pushOptIn: boolean;
}

const CUSTOMERS: readonly Customer[] = [
  { name: "김서연", city: "서울", daysSincePurchase: 12, pushOptIn: true },
  { name: "이도윤", city: "서울", daysSincePurchase: 45, pushOptIn: false },
  { name: "박지우", city: "부산", daysSincePurchase: 8, pushOptIn: true },
  { name: "최하은", city: "서울", daysSincePurchase: 3, pushOptIn: false },
  { name: "정민준", city: "인천", daysSincePurchase: 90, pushOptIn: true },
  { name: "강서아", city: "서울", daysSincePurchase: 27, pushOptIn: true },
  { name: "조예준", city: "대전", daysSincePurchase: 15, pushOptIn: false },
  { name: "윤지아", city: "서울", daysSincePurchase: 60, pushOptIn: false },
  { name: "장시우", city: "광주", daysSincePurchase: 120, pushOptIn: true },
  { name: "임하린", city: "서울", daysSincePurchase: 200, pushOptIn: false },
  { name: "한주원", city: "대구", daysSincePurchase: 40, pushOptIn: true },
  { name: "오채원", city: "수원", daysSincePurchase: 75, pushOptIn: false },
];

const RULES: readonly Rule<Customer>[] = [
  { id: "seoul", label: "서울 거주", test: (customer) => customer.city === "서울" },
  { id: "recent", label: "최근 30일 구매", test: (customer) => customer.daysSincePurchase <= 30 },
  { id: "push", label: "알림 수신 동의", test: (customer) => customer.pushOptIn },
];

export function RuleBuilderDemo() {
  return (
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-base font-semibold text-slate-900">쿠폰 받을 고객</h3>
      <RuleBuilder
        items={CUSTOMERS}
        rules={RULES}
        modeLabel="조건 충족 방식"
        modeLabels={{ all: "모두 충족", any: "하나 이상 충족" }}
        joinLabels={{ all: "그리고", any: "또는" }}
        addLabel="조건 추가"
        removeLabel={(label) => \`\${label} 조건 삭제\`}
        renderResult={(matches) => (
          <>
            대상 고객 <strong className="text-slate-900 tabular-nums">{matches.length}명</strong>
            <span className="text-slate-500"> · 전체 {CUSTOMERS.length}명</span>
          </>
        )}
      />
    </section>
  );
}
`;export{e as default};