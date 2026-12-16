var e=`import { useState } from "react";

import { InlineEdit } from "@/shared/ui/patterns/inline-edit/InlineEdit";

export function InlineEditDemo() {
  const [title, setTitle] = useState("상반기 출시 계획");
  const [saved, setSaved] = useState(false);

  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-xs text-slate-500">문서 제목</p>
      <InlineEdit
        label="문서 제목"
        value={title}
        onSave={(next) => {
          setTitle(next);
          setSaved(true);
        }}
      />
      <p role="status" className="text-xs text-slate-500">
        {saved ? "제목을 바로 저장했어요." : "제목을 눌러 그 자리에서 바로 수정할 수 있어요."}
      </p>
      <span className="sr-only">하반기 출시 계획</span>
    </div>
  );
}
`;export{e as default};