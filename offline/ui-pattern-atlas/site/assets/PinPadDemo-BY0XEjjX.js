var e=`import { useState } from "react";

import { PinPad } from "@/shared/ui/patterns/pin-pad/PinPad";

export function PinPadDemo() {
  const [pin, setPin] = useState("");
  const done = pin.length === 6;

  return (
    <div className="w-full max-w-60 space-y-3">
      <PinPad
        label="간편 비밀번호 6자리를 눌러 주세요"
        value={pin}
        onChange={setPin}
        disabled={done}
      />
      <div className="flex h-7 items-center justify-center gap-2 text-sm">
        <p role="status" className="font-medium text-emerald-700">
          {done ? "확인됐어요" : ""}
        </p>
        {done ? (
          <button type="button" onClick={() => setPin("")} className="text-slate-500 underline">
            다시 입력
          </button>
        ) : null}
      </div>
    </div>
  );
}
`;export{e as default};