var e=`import { useState } from "react";

import { ButtonGroup } from "@/shared/ui/patterns/button-group/ButtonGroup";

/** The demo's "today" is fixed so it reads the same every day: 2026년 12월. */
const TODAY = { year: 2026, month: 12 };

function shift({ year, month }: typeof TODAY, by: number) {
  const index = year * 12 + (month - 1) + by;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

export function ButtonGroupDemo() {
  const [shown, setShown] = useState(TODAY);

  return (
    <div className="flex w-full max-w-xs items-center justify-between gap-3">
      <h3 aria-live="polite" className="text-base font-semibold text-slate-900">
        {\`\${shown.year}년 \${shown.month}월\`}
      </h3>
      <ButtonGroup label="달 이동">
        <button type="button" aria-label="이전 달" onClick={() => setShown(shift(shown, -1))}>
          ‹
        </button>
        <button type="button" onClick={() => setShown(TODAY)}>
          오늘
        </button>
        <button type="button" aria-label="다음 달" onClick={() => setShown(shift(shown, 1))}>
          ›
        </button>
      </ButtonGroup>
    </div>
  );
}
`;export{e as default};