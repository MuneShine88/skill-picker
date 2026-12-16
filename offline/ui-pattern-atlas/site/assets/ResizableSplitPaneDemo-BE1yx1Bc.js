var e=`import { useState } from "react";

import { ResizableSplitPane } from "@/shared/ui/patterns/resizable-split-pane/ResizableSplitPane";

export function ResizableSplitPaneDemo() {
  const [ratio, setRatio] = useState(38);

  return (
    <div className="grid w-full max-w-sm gap-2">
      <ResizableSplitPane
        ratio={ratio}
        onChange={setRatio}
        left={
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">목록 ({ratio}%)</p>
            <p className="rounded bg-white px-2 py-1 text-xs text-slate-700 ring-1 ring-slate-200">
              디자인 가이드
            </p>
            <p className="rounded px-2 py-1 text-xs text-slate-500">출시 일정</p>
          </div>
        }
        right={
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">본문 ({100 - ratio}%)</p>
            <p className="text-xs leading-relaxed text-slate-600">
              가운데 구분선을 끌거나 방향키로 좌우 폭을 조절해 보세요.
            </p>
          </div>
        }
      />
      <p role="status" className="text-xs text-slate-500">
        좌우 비율 {ratio}% : {100 - ratio}%
      </p>
    </div>
  );
}
`;export{e as default};