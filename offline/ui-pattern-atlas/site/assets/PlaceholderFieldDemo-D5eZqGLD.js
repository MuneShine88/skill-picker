var e=`import { PlaceholderField } from "@/shared/ui/patterns/placeholder/PlaceholderField";

export function PlaceholderFieldDemo() {
  return (
    <div className="w-80 rounded-2xl border border-slate-200 bg-white p-5">
      <PlaceholderField
        label="휴대폰 번호"
        example="예: 010-1234-5678"
        type="tel"
        autoComplete="off"
      />
    </div>
  );
}
`;export{e as default};