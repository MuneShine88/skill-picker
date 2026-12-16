var e=`import { HelperTextField } from "@/shared/ui/patterns/helper-text/HelperTextField";

export function HelperTextFieldDemo() {
  return (
    <div className="w-80 rounded-2xl border border-slate-200 bg-white p-5">
      <HelperTextField
        label="새 비밀번호"
        helper="8자 이상, 숫자를 하나 이상 넣어 주세요"
        type="password"
        autoComplete="new-password"
      />
    </div>
  );
}
`;export{e as default};