var e=`import { useState } from "react";

import { Menubar } from "@/shared/ui/patterns/menubar/Menubar";

export function MenubarDemo() {
  const [message, setMessage] = useState("");
  const [zoom, setZoom] = useState(100);

  return (
    <div className="h-72 w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <Menubar
        label="문서 메뉴"
        menus={[
          {
            label: "파일",
            items: [
              { label: "새 문서", onSelect: () => setMessage("새 문서를 열었어요") },
              { label: "저장", shortcut: "⌘S", onSelect: () => setMessage("저장했어요") },
            ],
          },
          {
            label: "편집",
            items: [
              { label: "실행 취소", shortcut: "⌘Z", onSelect: () => setMessage("되돌렸어요") },
              { label: "복사", shortcut: "⌘C", onSelect: () => setMessage("복사했어요") },
              { label: "붙여넣기", shortcut: "⌘V", onSelect: () => setMessage("붙여 넣었어요") },
            ],
          },
          {
            label: "보기",
            items: [
              { label: "확대", onSelect: () => setZoom((value) => Math.min(value + 10, 150)) },
              { label: "축소", onSelect: () => setZoom((value) => Math.max(value - 10, 70)) },
            ],
          },
        ]}
      />
      <div className="space-y-2 p-4">
        <p className="text-slate-800" style={{ fontSize: \`\${(14 * zoom) / 100}px\` }}>
          주간 회의록
        </p>
        <p className="text-xs text-slate-500">배율 {zoom}%</p>
        <p role="status" className="text-sm text-blue-700">
          {message}
        </p>
      </div>
    </div>
  );
}
`;export{e as default};