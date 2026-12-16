var e=`import { useRef } from "react";
import { CsvRowRepair } from "@/shared/ui/patterns/csv-row-repair/CsvRowRepair";
const errors = new Map([
  [8, "010-1234"],
  [19, "010-12AB-3456"],
  [42, ""],
]);
const rows = Array.from({ length: 248 }, (_, index) => ({
  line: index + 2,
  value: errors.get(index + 2) ?? \`010-2000-\${String(index).padStart(4, "0")}\`,
}));
function validate(value: string) {
  return /^010-\\d{4}-\\d{4}$/.test(value) ? undefined : "010-0000-0000 형식";
}

export function CsvRowRepairDemo() {
  const imported = useRef(new Map<number, string>());
  return (
    <CsvRowRepair
      filename="고객.csv"
      field="연락처"
      labels={{
        start: "가져오기",
        retry: "남은 행 다시 적용",
        summary: (total, remaining, started) =>
          started ? \`완료 \${total - remaining}건 · 남은 행 \${remaining}건\` : \`가져올 행 \${total}건\`,
      }}
      rows={rows}
      validate={validate}
      onImport={(valid) => {
        for (const row of valid) imported.current.set(row.line, row.value);
      }}
    />
  );
}
`;export{e as default};