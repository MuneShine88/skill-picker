var e=`import { useState } from "react";

import {
  RepeatableFields,
  type RowValues,
} from "@/shared/ui/patterns/repeatable-fields/RepeatableFields";

const FIELDS = [
  { key: "name", label: "품명", placeholder: "예: 노트" },
  { key: "quantity", label: "수량", type: "number", widthClass: "w-16" },
] as const;

const INITIAL_ROWS: readonly RowValues[] = [
  { name: "A4 복사용지", quantity: "2" },
  { name: "볼펜", quantity: "10" },
];

export function RepeatableFieldsDemo() {
  const [rows, setRows] = useState<readonly RowValues[]>(INITIAL_ROWS);
  const totalQuantity = rows.reduce((sum, row) => sum + (Number(row.quantity) || 0), 0);

  return (
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-base font-semibold text-slate-900">견적서</h3>
      <RepeatableFields
        fields={FIELDS}
        initialRows={INITIAL_ROWS}
        emptyRow={{ name: "", quantity: "1" }}
        maxRows={5}
        onChange={setRows}
        addLabel="품목 추가"
        removeText="삭제"
        rowLabel={(position) => \`품목 \${position}\`}
      />
      <p role="status" className="border-t border-slate-100 pt-2 text-sm text-slate-600">
        품목 {rows.length}개 · 총 수량 {totalQuantity}
      </p>
    </section>
  );
}
`;export{e as default};