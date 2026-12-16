var e=`import { useState } from "react";

import { MaxLengthField } from "@/shared/ui/patterns/max-length/MaxLengthField";

export function MaxLengthFieldDemo() {
  const [nickname, setNickname] = useState("");
  return (
    <div className="w-80 rounded-2xl border border-slate-200 bg-white p-5">
      <MaxLengthField
        label="닉네임"
        maxLength={8}
        value={nickname}
        onChange={setNickname}
        placeholder="예: 동네가게단골손님"
        hint="8자까지 쓸 수 있어요"
        reachedHint="8자를 모두 썼어요"
      />
    </div>
  );
}
`;export{e as default};