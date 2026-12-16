var e=`import { ColumnMapping } from "@/shared/ui/patterns/column-mapping/ColumnMapping";

const COLUMNS = [
  { name: "이름", sample: "김서연" },
  { name: "연락처", sample: "010-2481-3579" },
  { name: "가입일", sample: "2026-03-14" },
] as const;

const FIELDS = [
  { id: "name", label: "고객 이름" },
  { id: "phone", label: "휴대전화 번호" },
] as const;

export function ColumnMappingDemo() {
  return (
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <header className="flex items-baseline justify-between">
        <h3 className="text-base font-semibold text-slate-900">고객.csv</h3>
        <p className="text-xs text-slate-500">열 3개 · 248행</p>
      </header>
      <ColumnMapping
        columns={COLUMNS}
        fields={FIELDS}
        initialMapping={{ name: "이름" }}
        placeholder="열 선택"
        previewLabel="첫 행 미리보기"
        unmappedLabel="연결 안 됨"
        progressLabel={(mapped, total) => \`\${total}개 중 \${mapped}개 연결\`}
      />
    </section>
  );
}
`;export{e as default};