var e=`import { useState } from "react";

import { ScratchCard } from "@/shared/ui/patterns/scratch-card/ScratchCard";

export function ScratchCardDemo() {
  const [won, setWon] = useState(false);

  return (
    <div className="w-full max-w-72 space-y-3">
      <ScratchCard
        coverLabel="여기를 긁어 보세요"
        revealLabel="한 번에 열기"
        onReveal={() => setWon(true)}
      >
        <p className="text-2xl font-bold text-amber-600">500P</p>
      </ScratchCard>
      <p role="status" className="min-h-5 text-center text-sm font-medium text-slate-900">
        {won ? "500P 당첨! 포인트함에 넣었어요" : ""}
      </p>
    </div>
  );
}
`;export{e as default};