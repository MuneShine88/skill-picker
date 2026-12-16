var e=`import { useState } from "react";

import { InputGroup } from "@/shared/ui/patterns/input-group/InputGroup";

function withCommas(text: string) {
  const digits = text.replace(/\\D/g, "").replace(/^0+(?=\\d)/, "");
  return digits ? Number(digits).toLocaleString("ko-KR") : "";
}

export function InputGroupDemo() {
  const [price, setPrice] = useState("");

  return (
    <div className="w-full max-w-xs space-y-3">
      <InputGroup
        label="판매 가격"
        suffix="원"
        inputMode="numeric"
        placeholder="0"
        value={price}
        onChange={(event) => setPrice(withCommas(event.target.value))}
      />
      <InputGroup label="무게" suffix="kg" inputMode="decimal" defaultValue="1.5" />
      <InputGroup label="상품 링크" prefix="https://" placeholder="shop.example.com" />
    </div>
  );
}
`;export{e as default};