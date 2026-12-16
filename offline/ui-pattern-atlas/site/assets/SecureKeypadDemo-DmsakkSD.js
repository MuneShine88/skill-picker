var e=`import { useState } from "react";

import { SecureKeypad, shuffleKeys } from "@/shared/ui/patterns/secure-keypad/SecureKeypad";

export function SecureKeypadDemo() {
  const [seed, setSeed] = useState(1);
  const [pin, setPin] = useState("");
  const done = pin.length === 4;

  return (
    <div className="w-full max-w-64 space-y-3">
      <SecureKeypad
        label="계좌 비밀번호 4자리"
        keys={shuffleKeys(seed)}
        value={pin}
        onChange={setPin}
        onShuffle={() => setSeed((current) => current + 1)}
        shuffleLabel="재배열"
        disabled={done}
      />
      <div className="flex h-7 items-center justify-center gap-2 text-sm">
        <p role="status" className="font-medium text-emerald-700">
          {done ? "입력됐어요" : ""}
        </p>
        {done ? (
          <button
            type="button"
            onClick={() => {
              setPin("");
              setSeed((current) => current + 1);
            }}
            className="text-slate-500 underline"
          >
            다시 입력
          </button>
        ) : null}
      </div>
    </div>
  );
}
`;export{e as default};