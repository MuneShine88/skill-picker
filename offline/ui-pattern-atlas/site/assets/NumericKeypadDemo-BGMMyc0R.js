var e=`import { useState } from "react";

import { NumericKeypad } from "@/shared/ui/patterns/numeric-keypad/NumericKeypad";

export function NumericKeypadDemo() {
  const [digits, setDigits] = useState("");
  return (
    <div className="grid w-64 gap-2 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-baseline justify-between">
        <p className="text-sm text-slate-600">보낼 금액</p>
        <p role="status" className="text-xl font-semibold text-slate-900 tabular-nums">
          {Number(digits).toLocaleString("ko-KR")}원
        </p>
      </div>
      <NumericKeypad
        label="보낼 금액 키패드"
        value={digits}
        onChange={(next) => setDigits(next.replace(/^0+/, ""))}
        deleteLabel="한 자리 지우기"
      />
    </div>
  );
}
`;export{e as default};