var e=`import { useState } from "react";

import { DiffViewer, type DiffLine } from "@/shared/ui/patterns/diff-viewer/DiffViewer";

const LINES: readonly DiffLine[] = [
  { id: "1", kind: "context", text: "배송비 기준 안내" },
  { id: "2", kind: "removed", text: "50,000원 이상 무료배송" },
  { id: "3", kind: "added", text: "30,000원 이상 무료배송" },
  { id: "4", kind: "context", text: "도서 산간 지역 별도 부과" },
];

export function DiffViewerDemo() {
  const [changedOnly, setChangedOnly] = useState(false);

  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">삭제 1줄 · 추가 1줄</span>
        <button
          type="button"
          aria-pressed={changedOnly}
          onClick={() => setChangedOnly((value) => !value)}
          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          {changedOnly ? "전체 줄 보기" : "바뀐 줄만 보기"}
        </button>
      </div>
      <DiffViewer fileName="shipping-policy.md" lines={LINES} changedOnly={changedOnly} />
    </div>
  );
}
`;export{e as default};