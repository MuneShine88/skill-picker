var e=`import { ComparisonTable } from "@/shared/ui/patterns/comparison-table/ComparisonTable";

const ROWS = [
  { label: "가격", values: ["59,000원", "89,000원", "129,000원"] },
  { label: "무게", values: ["4.5g", "4.5g", "4.5g"] },
  { label: "배터리", values: ["6시간", "8시간", "8시간"] },
  { label: "방수", values: ["IPX4", "IPX4", "IPX4"] },
  { label: "노이즈 캔슬링", values: ["없음", "있음", "있음"] },
  { label: "충전 단자", values: ["USB-C", "USB-C", "USB-C"] },
];

export function ComparisonTableDemo() {
  return (
    <div className="w-full max-w-sm">
      <ComparisonTable
        caption="무선 이어폰 비교"
        products={["베이직", "플러스", "프로"]}
        rows={ROWS}
        differencesLabel="차이점만 보기"
      />
    </div>
  );
}
`;export{e as default};