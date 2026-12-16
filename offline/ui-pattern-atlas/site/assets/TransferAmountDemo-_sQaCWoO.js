var e=`import { useState } from "react";

import { AmountInput, formatKoreanAmount } from "@/shared/ui/patterns/transfer-amount/AmountInput";

const BALANCE = 200000;

export function TransferAmountDemo() {
  const [amount, setAmount] = useState(0);
  const [sent, setSent] = useState(false);

  return (
    <div className="w-full max-w-80 space-y-4">
      <AmountInput
        label="보낼 금액"
        value={amount}
        onChange={(next) => {
          setAmount(next);
          setSent(false);
        }}
        balance={BALANCE}
        quickAmounts={[
          { label: "+1만", add: 10000 },
          { label: "+5만", add: 50000 },
          { label: "+10만", add: 100000 },
        ]}
        allLabel="전액"
        balanceLabel={(balance) => \`잔액 \${balance}원\`}
        overLabel="잔액보다 많아요"
      />
      <button
        type="button"
        disabled={amount === 0 || amount > BALANCE}
        onClick={() => setSent(true)}
        className="h-11 w-full rounded-lg bg-blue-600 font-medium text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400"
      >
        보내기
      </button>
      <p role="status" className="min-h-5 text-center text-sm text-emerald-700">
        {sent ? \`보낼 금액 \${formatKoreanAmount(amount)}\` : ""}
      </p>
    </div>
  );
}
`;export{e as default};