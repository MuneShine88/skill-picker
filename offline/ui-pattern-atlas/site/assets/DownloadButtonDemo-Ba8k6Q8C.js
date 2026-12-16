var e=`import { useState } from "react";

import { DownloadButton } from "@/shared/ui/patterns/download-button/DownloadButton";

const RECEIPT = \`data:text/plain;charset=utf-8,\${encodeURIComponent("주문 1024\\n머그컵 12,000원")}\`;

export function DownloadButtonDemo() {
  const [started, setStarted] = useState(false);
  return (
    <section className="grid w-72 gap-3 rounded-2xl border border-slate-200 bg-white p-5">
      <h3 className="text-base font-semibold text-slate-900">주문 1024 영수증</h3>
      <DownloadButton
        href={RECEIPT}
        fileName="영수증_1024.txt"
        label="다운로드"
        detail="TXT, 1KB 미만"
        onDownload={() => setStarted(true)}
      />
      <p role="status" className="min-h-4 text-xs text-slate-600">
        {started ? "영수증_1024.txt를 내려받기 시작했어요" : ""}
      </p>
    </section>
  );
}
`;export{e as default};