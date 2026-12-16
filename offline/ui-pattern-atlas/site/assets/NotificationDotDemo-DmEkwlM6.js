var e=`import { useState } from "react";

import { NotificationDot } from "@/shared/ui/patterns/notification-dot/NotificationDot";

export function NotificationDotDemo() {
  const [hasNew, setHasNew] = useState(true);

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        aria-label={hasNew ? "알림, 새 알림 있음" : "알림"}
        onClick={() => setHasNew(false)}
        className="relative grid size-12 place-items-center rounded-full border border-slate-300 bg-white text-slate-700"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
          className="size-6"
        >
          <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15Z" strokeLinejoin="round" />
          <path d="M10 20.5a2 2 0 0 0 4 0" strokeLinecap="round" />
        </svg>
        <NotificationDot show={hasNew} className="absolute top-2 right-2.5" />
      </button>
      <button
        type="button"
        onClick={() => setHasNew(true)}
        className="rounded-md border border-slate-300 px-2.5 py-1 text-sm"
      >
        새 알림 오기
      </button>
    </div>
  );
}
`;export{e as default};