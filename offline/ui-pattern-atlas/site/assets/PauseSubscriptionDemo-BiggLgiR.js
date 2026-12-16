var e=`import { useState } from "react";

import {
  PauseSubscription,
  type PauseOption,
} from "@/shared/ui/patterns/pause-subscription/PauseSubscription";

const OPTIONS: PauseOption[] = [
  { id: "1", label: "1개월", resume: "1월 10일에 다시 시작" },
  { id: "2", label: "2개월", resume: "2월 10일에 다시 시작" },
  { id: "3", label: "3개월", resume: "3월 10일에 다시 시작" },
];

export function PauseSubscriptionDemo() {
  const [selected, setSelected] = useState("1");
  const [paused, setPaused] = useState<PauseOption | null>(null);
  const [status, setStatus] = useState("");

  return (
    <div className="w-full max-w-72 space-y-2">
      {paused ? (
        <div className="space-y-3 rounded-lg border border-slate-200 p-4">
          <p className="text-sm font-semibold text-slate-900">구독을 멈췄어요</p>
          <p className="text-sm text-slate-600">{paused.resume}</p>
          <button
            type="button"
            onClick={() => {
              setPaused(null);
              setStatus("구독을 다시 시작했어요");
            }}
            className="w-full rounded-lg border border-slate-300 py-2 text-sm font-medium hover:border-slate-900"
          >
            지금 다시 시작
          </button>
        </div>
      ) : (
        <PauseSubscription
          options={OPTIONS}
          selected={selected}
          onSelect={setSelected}
          onConfirm={(option) => {
            setPaused(option);
            setStatus("");
          }}
          labels={{
            legend: "얼마 동안 멈출까요?",
            note: "멈추는 동안 결제되지 않고, 저장한 목록은 그대로 남아요",
            confirm: (label) => \`\${label} 멈추기\`,
          }}
        />
      )}
      <p role="status" className="min-h-5 text-sm text-slate-600">
        {status}
      </p>
    </div>
  );
}
`;export{e as default};