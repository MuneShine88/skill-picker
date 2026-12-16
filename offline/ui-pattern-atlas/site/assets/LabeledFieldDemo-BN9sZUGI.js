var e=`import { LabeledField } from "@/shared/ui/patterns/label/LabeledField";

export function LabeledFieldDemo() {
  return (
    <div className="grid w-80 gap-3 rounded-2xl border border-slate-200 bg-white p-5">
      <LabeledField label="휴대폰 번호" type="tel" autoComplete="off" />
      <LabeledField label="문자로 배송 알림 받기" type="checkbox" />
    </div>
  );
}
`;export{e as default};