var e=`import { useState } from "react";

import { ExportPanel } from "@/shared/ui/patterns/export/ExportPanel";

export function ExportPanelDemo() {
  const [fileName, setFileName] = useState("");
  return (
    <div className="grid w-72 gap-3 rounded-2xl border border-slate-200 bg-white p-5">
      <ExportPanel
        title="11월 주문 내역"
        formats={["CSV", "PDF"]}
        formatLabel="파일 형식"
        exportLabel="내보내기"
        onExport={(format) => setFileName(\`주문내역_11월.\${format.toLowerCase()}\`)}
      />
      <p role="status" className="min-h-4 text-xs text-slate-600">
        {fileName ? \`\${fileName} 파일을 만들었어요\` : ""}
      </p>
    </div>
  );
}
`;export{e as default};