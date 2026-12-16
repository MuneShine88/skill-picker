var e=`import { useCallback, useState } from "react";

import { PrizeWheel } from "@/shared/ui/patterns/prize-wheel/PrizeWheel";

const SEGMENTS = ["10P", "50P", "100P", "다음 기회에", "500P", "1,000P"];
// Results the server would send, in order.
const RESULTS = [2, 4];

export function PrizeWheelDemo() {
  const [spins, setSpins] = useState(0);
  const [result, setResult] = useState<number | null>(null);
  const left = RESULTS.length - spins;
  const onResult = useCallback((index: number) => setResult(index), []);

  return (
    <div className="flex w-full max-w-80 flex-col items-center gap-3">
      <p className="text-sm text-slate-600">오늘 남은 기회 {left}번</p>
      <PrizeWheel
        label="오늘의 룰렛"
        segments={SEGMENTS}
        pick={() => {
          setSpins(spins + 1);
          setResult(null);
          return RESULTS[spins] ?? 3;
        }}
        onResult={onResult}
        spinLabel="돌리기"
        disabled={left === 0}
      />
      <p role="status" className="min-h-6 font-semibold text-slate-900">
        {result === null ? "" : result === 3 ? "아쉽지만 다음 기회에" : \`\${SEGMENTS[result]} 당첨!\`}
      </p>
    </div>
  );
}
`;export{e as default};