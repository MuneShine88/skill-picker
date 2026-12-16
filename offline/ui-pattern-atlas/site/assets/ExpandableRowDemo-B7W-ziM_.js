var e=`import { ExpandableTable } from "@/shared/ui/patterns/expandable-row/ExpandableTable";

interface Order {
  readonly id: string;
  readonly date: string;
  readonly total: number;
  readonly items: readonly string[];
  readonly status: string;
}

const ORDERS: readonly Order[] = [
  {
    id: "2412-0381",
    date: "12월 1일",
    total: 38_000,
    items: ["무선 마우스 1개", "마우스 패드 1개"],
    status: "배송 완료",
  },
  {
    id: "2411-1290",
    date: "11월 24일",
    total: 12_500,
    items: ["USB-C 케이블 2개"],
    status: "배송 완료",
  },
  {
    id: "2411-0874",
    date: "11월 9일",
    total: 89_000,
    items: ["기계식 키보드 1개"],
    status: "교환 접수",
  },
];

export function ExpandableRowDemo() {
  return (
    <div className="w-full max-w-sm">
      <ExpandableTable
        caption="주문 내역"
        rows={ORDERS}
        rowId={(order) => order.id}
        toggleLabel={(order) => \`\${order.date} 주문 상세\`}
        columns={[
          { header: "주문일", cell: (order) => order.date },
          { header: "주문번호", cell: (order) => order.id },
          {
            header: "금액",
            cell: (order) => \`\${order.total.toLocaleString("ko-KR")}원\`,
            align: "right",
          },
        ]}
        renderDetail={(order) => (
          <div className="flex items-start justify-between gap-3">
            <span>{order.items.join(" · ")}</span>
            <span className="shrink-0 font-medium text-slate-900">{order.status}</span>
          </div>
        )}
      />
    </div>
  );
}
`;export{e as default};