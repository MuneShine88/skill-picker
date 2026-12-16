var e=`import { useState } from "react";

import { CloseButton } from "@/shared/ui/patterns/close-button/CloseButton";

export function CloseButtonDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="grid h-28 w-72 items-center">
      {open ? (
        <section className="flex items-start justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-md">
          <div>
            <h3 className="text-base font-semibold text-slate-900">쿠폰을 받았어요</h3>
            <p className="mt-1 text-sm text-slate-600">일요일까지 쓸 수 있어요</p>
          </div>
          <CloseButton label="쿠폰 안내 닫기" onClick={() => setOpen(false)} />
        </section>
      ) : (
        <button
          type="button"
          autoFocus
          onClick={() => setOpen(true)}
          className="justify-self-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800"
        >
          안내 다시 보기
        </button>
      )}
    </div>
  );
}
`;export{e as default};