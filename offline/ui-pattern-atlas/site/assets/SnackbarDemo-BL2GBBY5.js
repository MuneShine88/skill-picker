var e=`import { useState } from "react";

import { Snackbar } from "@/shared/ui/patterns/snackbar/Snackbar";

export function SnackbarDemo() {
  const [screen, setScreen] = useState<"product" | "cart">("product");
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  return (
    <section className="relative h-52 w-80 rounded-2xl border border-slate-200 bg-white p-5">
      {screen === "product" ? (
        <>
          <h3 className="text-base font-semibold text-slate-900">머그컵 12,000원</h3>
          <button
            type="button"
            onClick={() => {
              setCount((value) => value + 1);
              setOpen(true);
            }}
            className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            장바구니에 담기
          </button>
        </>
      ) : (
        <>
          <h3 className="text-base font-semibold text-slate-900">장바구니</h3>
          <p className="mt-1 text-sm text-slate-600">머그컵 {count}개</p>
          <button
            type="button"
            autoFocus
            onClick={() => setScreen("product")}
            className="mt-3 text-sm text-slate-700 underline"
          >
            상품으로 돌아가기
          </button>
        </>
      )}
      <div className="absolute inset-x-3 bottom-3">
        <Snackbar
          open={open}
          message="머그컵을 담았어요"
          actionLabel="보러 가기"
          onAction={() => setScreen("cart")}
          onClose={() => setOpen(false)}
        />
      </div>
    </section>
  );
}
`;export{e as default};