var e=`import { useState } from "react";

import {
  ToolApprovalCard,
  type ToolApprovalStatus,
} from "@/shared/ui/patterns/tool-approval/ToolApproval";

export function ToolApprovalDemo() {
  const [status, setStatus] = useState<ToolApprovalStatus>("pending");

  return (
    <div className="grid w-full max-w-xs gap-2">
      <ToolApprovalCard
        actionName="메일 보내기"
        target="팀 전체 (12명)"
        summary="주간 회의록 초안 발송"
        status={status}
        onApprove={() => setStatus("approved")}
        onReject={() => setStatus("rejected")}
        onReset={() => setStatus("pending")}
      />
      <p className="text-xs text-slate-500">
        {status === "pending"
          ? "승인하면 메일을 보내고 거절하면 멈춰요."
          : status === "approved"
            ? "메일 발송을 승인했어요."
            : "메일 발송을 거절했어요."}
      </p>
    </div>
  );
}
`;export{e as default};