var e=`import { useState } from "react";

import { SpeedDial } from "@/shared/ui/patterns/speed-dial/SpeedDial";

export function SpeedDialDemo() {
  const [last, setLast] = useState("");

  return (
    <div className="relative h-72 w-full max-w-xs rounded-xl border border-slate-200 bg-slate-50">
      <p role="status" className="p-4 text-sm text-slate-700">
        {last ? \`\${last}를 열었어요\` : ""}
      </p>
      <div className="absolute right-4 bottom-4">
        <SpeedDial
          label="만들기"
          actions={[
            { label: "글쓰기", icon: "✎", onSelect: () => setLast("글쓰기") },
            { label: "사진 올리기", icon: "▣", onSelect: () => setLast("사진 올리기") },
            { label: "일정 만들기", icon: "▦", onSelect: () => setLast("일정 만들기") },
          ]}
        />
      </div>
    </div>
  );
}
`;export{e as default};