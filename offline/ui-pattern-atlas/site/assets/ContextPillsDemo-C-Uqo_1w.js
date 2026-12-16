var e=`import { useState } from "react";

import { ContextPillBar, type ContextItem } from "@/shared/ui/patterns/context-pills/ContextPills";

const INITIAL_ITEMS: readonly ContextItem[] = [
  { id: "spec", label: "기획서.md", kind: "file" },
  { id: "rules", label: "디자인 규칙", kind: "file" },
  { id: "memory", label: "이전 대화 기억", kind: "memory" },
];

export function ContextPillsDemo() {
  const [items, setItems] = useState<readonly ContextItem[]>(INITIAL_ITEMS);
  const [status, setStatus] = useState("참조 중인 항목을 확인하고 뺄 수 있어요.");

  const handleRemove = (id: string) => {
    const target = items.find((item) => item.id === id);
    setItems((current) => current.filter((item) => item.id !== id));
    if (target) setStatus(\`\${target.label} 항목을 제외했어요.\`);
  };

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
      <ContextPillBar
        items={items}
        hasRemoved={items.length < INITIAL_ITEMS.length}
        onRemove={handleRemove}
        onRestore={() => {
          setItems(INITIAL_ITEMS);
          setStatus("참조 중 3개 항목을 되살렸어요.");
        }}
      />
      <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700">
        이 기준으로 화면 검토해 줘
      </p>
      <p role="status" className="text-xs text-slate-500">
        {status}
      </p>
    </div>
  );
}
`;export{e as default};