var e=`import { useState } from "react";

import { CanvasSplitView } from "@/shared/ui/patterns/canvas-split-view/CanvasSplitView";

const INITIAL_DRAFT = "금요일 오후 3시에 정기 점검이 예정되어 있습니다.";
const REVISED_DRAFT = "금요일 15시 정기 점검 안내";

export function CanvasSplitViewDemo() {
  const [content, setContent] = useState(INITIAL_DRAFT);
  const [version, setVersion] = useState("v1");

  const applyRevision = () => {
    setContent(REVISED_DRAFT);
    setVersion("v2");
  };

  return (
    <CanvasSplitView
      title="공지 초안"
      version={version}
      content={content}
      onChange={(next) => {
        setContent(next);
        setVersion("편집됨");
      }}
      chat={
        <div className="flex h-full flex-col justify-between gap-2">
          <p className="rounded-xl rounded-br-sm bg-slate-900 px-2.5 py-2 text-xs text-white">
            공지 초안을 더 간결하게 줄여 줘
          </p>
          <div className="space-y-1.5">
            <p className="text-xs text-slate-600">핵심 시간만 남긴 문구로 바꿨어요.</p>
            <button
              type="button"
              onClick={applyRevision}
              className="w-full rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
            >
              초안에 반영
            </button>
          </div>
        </div>
      }
    />
  );
}
`;export{e as default};