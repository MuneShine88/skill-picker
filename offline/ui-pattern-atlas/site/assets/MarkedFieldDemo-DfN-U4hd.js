var e=`import { useRef, useState } from "react";

import { MarkedField } from "@/shared/ui/patterns/required-mark/MarkedField";

export function MarkedFieldDemo() {
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [missing, setMissing] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <form
      noValidate
      className="grid w-72 gap-2.5 rounded-2xl border border-slate-200 bg-white p-4"
      onSubmit={(event) => {
        event.preventDefault();
        const empty = name.trim() === "";
        setMissing(empty);
        setDone(!empty);
        if (empty) nameRef.current?.focus();
      }}
    >
      <MarkedField
        ref={nameRef}
        label="받는 분"
        required
        requiredLabel="필수"
        placeholder="예: 김하늘"
        value={name}
        onChange={(event) => {
          setName(event.target.value);
          setMissing(false);
          setDone(false);
        }}
        error={missing ? "받는 분을 입력해 주세요" : undefined}
      />
      <MarkedField label="배송 메모" optionalLabel="선택" />
      <button
        type="submit"
        className="rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white"
      >
        다음
      </button>
      <p role="status" className="min-h-4 text-xs text-slate-600">
        {done ? "다음 단계로 넘어갔어요" : ""}
      </p>
    </form>
  );
}
`;export{e as default};