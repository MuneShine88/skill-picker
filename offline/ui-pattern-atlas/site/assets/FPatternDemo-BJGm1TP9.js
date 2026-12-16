var e=`import { useState } from "react";

import { FPattern, type FPatternItem } from "@/shared/ui/patterns/f-pattern/FPattern";

const GUIDE_ITEMS: readonly FPatternItem[] = [
  {
    id: "color",
    heading: "색상 토큰",
    summary: "역할 이름으로 라이트·다크 테마 대응",
    meta: "1장",
  },
  { id: "space", heading: "여백 규칙", summary: "4px 배수 간격으로 카드와 문단 정렬", meta: "2장" },
  { id: "a11y", heading: "접근성 기준", summary: "명도 대비와 키보드 초점 순서 점검", meta: "3장" },
];

export function FPatternDemo() {
  const [showPath, setShowPath] = useState(false);

  return (
    <div className="w-full max-w-sm space-y-2">
      <div className="relative h-56 rounded-xl border border-slate-200 bg-white">
        <FPattern
          headline={<h3 className="text-base font-bold text-slate-900">디자인 시스템 가이드</h3>}
          lead={
            <p className="text-xs text-slate-600">
              핵심 키워드를 왼쪽 앞에 두면 긴 글도 빠르게 훑어요.
            </p>
          }
          items={GUIDE_ITEMS}
        />
        {showPath ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <path
              d="M10 13 L88 13 M10 31 L70 31 M10 13 L10 88"
              fill="none"
              stroke="#f43f5e"
              strokeWidth="1.25"
              strokeDasharray="3 2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        ) : null}
      </div>
      <label className="flex items-center justify-end gap-2 text-xs text-slate-600">
        <input
          type="checkbox"
          checked={showPath}
          onChange={(event) => setShowPath(event.target.checked)}
        />
        시선 흐름 보기
      </label>
    </div>
  );
}
`;export{e as default};