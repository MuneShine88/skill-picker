var e=`import { useState } from "react";

import { Blur } from "@/shared/ui/patterns/blur/Blur";

export function BlurDemo() {
  const [open, setOpen] = useState(false);
  return (
    <section className="grid w-72 gap-3 rounded-2xl border border-slate-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-slate-900">주말 쿠폰</h3>
      <p className="text-sm text-slate-600">모든 상품 10% 할인</p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
      >
        쿠폰 받기
      </button>
      <Blur open={open} onClose={() => setOpen(false)} title="쿠폰을 받았어요">
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold"
        >
          닫기
        </button>
      </Blur>
    </section>
  );
}
`;export{e as default};