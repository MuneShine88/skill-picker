var e=`import { useState } from "react";

import { Meter } from "@/shared/ui/patterns/meter/Meter";

const MAX = 20;
const PHOTOS = 4;

export function MeterDemo() {
  const [used, setUsed] = useState(14);
  const almostFull = used / MAX >= 0.9;

  return (
    <div className="w-full max-w-xs space-y-3">
      <Meter label="저장 공간" value={used} max={MAX} valueText={\`\${MAX}GB 중 \${used}GB 사용\`} />
      <p role="status" className="min-h-5 text-sm text-rose-700">
        {almostFull ? "공간이 거의 찼어요" : ""}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={used + PHOTOS > MAX}
          onClick={() => setUsed((current) => current + PHOTOS)}
          className="rounded-md border border-slate-300 px-2.5 py-1 text-sm disabled:opacity-40"
        >
          사진 올리기
        </button>
        <button
          type="button"
          disabled={used - PHOTOS < 0}
          onClick={() => setUsed((current) => current - PHOTOS)}
          className="rounded-md border border-slate-300 px-2.5 py-1 text-sm disabled:opacity-40"
        >
          휴지통 비우기
        </button>
      </div>
    </div>
  );
}
`;export{e as default};