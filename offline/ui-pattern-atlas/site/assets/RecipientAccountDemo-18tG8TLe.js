var e=`import { useState } from "react";

import {
  RecipientAccount,
  type BankAccount,
} from "@/shared/ui/patterns/recipient-account/RecipientAccount";

const BANKS = ["가람은행", "누리은행", "새솔은행"];
const RECENT: BankAccount[] = [
  { bank: "가람은행", number: "3021178845", holder: "박서준" },
  { bank: "새솔은행", number: "52003318420", holder: "이도윤" },
];

// A stand-in for the bank's holder lookup: numbers starting with 000 do not exist.
function lookup(bank: string, number: string) {
  if (number.startsWith("000")) return null;
  return (
    RECENT.find((account) => account.bank === bank && account.number === number)?.holder ?? "김하늘"
  );
}

export function RecipientAccountDemo() {
  const [picked, setPicked] = useState<BankAccount | null>(null);

  return (
    <div className="w-full max-w-80 space-y-3">
      <RecipientAccount
        banks={BANKS}
        recent={RECENT}
        lookup={lookup}
        onSelect={setPicked}
        labels={{
          number: "계좌번호",
          bank: "은행",
          holder: (name) => \`받는 분 \${name}\`,
          notFound: "계좌를 찾을 수 없어요",
          recent: "최근 보낸 계좌",
          next: "다음",
        }}
      />
      <p role="status" className="min-h-5 text-sm text-emerald-700">
        {picked ? \`보낼 계좌: \${picked.bank} \${picked.number}\` : ""}
      </p>
    </div>
  );
}
`;export{e as default};