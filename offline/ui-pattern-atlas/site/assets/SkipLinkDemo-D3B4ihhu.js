var e=`import { useRef, useState } from "react";

import { SkipLink } from "@/shared/ui/patterns/skip-link/SkipLink";

export function SkipLinkDemo() {
  const mainRef = useRef<HTMLHeadingElement>(null);
  const [skipped, setSkipped] = useState(false);

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <SkipLink
          href="#demo-main-heading"
          alwaysVisible
          onSkip={() => {
            setSkipped(true);
            mainRef.current?.focus();
          }}
        />
        <span className="text-[11px] text-slate-400">Tab 첫 번째 요소</span>
      </div>

      <nav
        aria-label="예시 상단 메뉴"
        className="flex gap-2 border-y border-slate-100 py-1.5 text-xs text-slate-500"
      >
        <span>홈</span>
        <span>소개</span>
        <span>문서</span>
        <span>문의</span>
      </nav>

      <div className="rounded-lg bg-slate-50 p-2.5">
        <h3
          id="demo-main-heading"
          ref={mainRef}
          tabIndex={-1}
          className="rounded text-sm font-semibold text-slate-900 focus:bg-blue-50 focus:ring-2 focus:ring-blue-600 focus:outline-none"
        >
          본문 시작 영역
        </h3>
        <p role="status" className="mt-1 text-xs text-slate-600">
          {skipped
            ? "상단 메뉴를 건너뛰고 본문으로 이동했어요."
            : "본문으로 건너뛰기를 누르면 초점이 본문으로 바로 옮겨가요."}
        </p>
      </div>
    </div>
  );
}
`;export{e as default};