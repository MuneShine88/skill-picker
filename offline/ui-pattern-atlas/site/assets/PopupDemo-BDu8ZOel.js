var e=`import { useState } from "react";

import { Popup } from "@/shared/ui/patterns/popup/Popup";

export function PopupDemo() {
  const [open, setOpen] = useState(true);
  const [count, setCount] = useState(0);
  return (
    <section className="relative h-56 w-80 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-900">머그컵 12,000원</p>
        <button
          type="button"
          onClick={() => setCount((value) => value + 1)}
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white"
        >
          담기
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-slate-600">
        장바구니 {count}개
      </p>
      {open ? null : (
        <button
          type="button"
          autoFocus
          onClick={() => setOpen(true)}
          className="mt-3 text-sm text-slate-700 underline"
        >
          팝업 다시 보기
        </button>
      )}
      <Popup open={open} title="주말 쿠폰" onClose={() => setOpen(false)}>
        <p className="text-sm text-slate-600">모든 상품 10% 할인</p>
        <div className="flex justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="py-1 text-slate-600 underline"
          >
            오늘 그만 보기
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md border border-slate-300 px-3 py-1 font-semibold"
          >
            닫기
          </button>
        </div>
      </Popup>
    </section>
  );
}
`;export{e as default};