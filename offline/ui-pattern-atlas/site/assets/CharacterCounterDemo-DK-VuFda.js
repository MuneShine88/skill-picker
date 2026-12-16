var e=`import { useState } from "react";

import { CharacterCounter } from "@/shared/ui/patterns/character-counter/CharacterCounter";

export function CharacterCounterDemo() {
  const [review, setReview] = useState("");
  return (
    <div className="w-80 rounded-2xl border border-slate-200 bg-white p-5">
      <CharacterCounter
        label="한 줄 후기"
        limit={12}
        value={review}
        onChange={setReview}
        placeholder="예: 배송이 빠르고 포장도 좋아요"
        overMessage={(extra) => \`\${extra}자 줄여 주세요\`}
      />
    </div>
  );
}
`;export{e as default};