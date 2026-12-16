var e=`import { useState } from "react";

import { ClearableField } from "@/shared/ui/patterns/clear-button/ClearableField";

export function ClearableFieldDemo() {
  const [name, setName] = useState("린넨 셔츠");
  return (
    <div className="w-80 rounded-2xl border border-slate-200 bg-white p-5">
      <ClearableField
        label="상품 이름"
        value={name}
        onChange={setName}
        clearLabel="상품 이름 지우기"
        placeholder="예: 머그컵"
      />
    </div>
  );
}
`;export{e as default};