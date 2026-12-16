var e=`import { useState } from "react";

import { PhoneInput, toE164, type PhoneValue } from "@/shared/ui/patterns/phone-input/PhoneInput";

const COUNTRIES = [
  { code: "KR", name: "한국", dial: "82", groups: [3, 4, 4], trunkZero: true },
  { code: "JP", name: "일본", dial: "81", groups: [3, 4, 4], trunkZero: true },
  { code: "US", name: "미국", dial: "1", groups: [3, 3, 4] },
];

export function PhoneInputDemo() {
  const [phone, setPhone] = useState<PhoneValue>({ country: "KR", digits: "" });

  return (
    <div className="w-full max-w-xs space-y-3">
      <PhoneInput
        label="휴대폰 번호"
        countryLabel="국가 번호"
        countries={COUNTRIES}
        value={phone}
        onChange={setPhone}
      />
      <p className="text-xs text-slate-500">저장되는 값: {toE164(phone, COUNTRIES) || "-"}</p>
    </div>
  );
}
`;export{e as default};