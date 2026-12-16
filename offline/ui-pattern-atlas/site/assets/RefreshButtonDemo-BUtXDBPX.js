var e=`import { useEffect, useRef, useState } from "react";

import { RefreshButton } from "@/shared/ui/patterns/refresh-button/RefreshButton";

export function RefreshButtonDemo() {
  const [orders, setOrders] = useState(3);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState("10분 전 업데이트");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <section className="w-72 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-lg font-semibold text-slate-900">새 주문 {orders}건</p>
        <RefreshButton
          label="주문 새로고침"
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            setMessage("불러오는 중");
            timer.current = setTimeout(() => {
              setOrders((count) => count + 2);
              setRefreshing(false);
              setMessage("방금 업데이트");
            }, 900);
          }}
        />
      </div>
      <p role="status" className="mt-1 text-sm text-slate-600">
        {message}
      </p>
    </section>
  );
}
`;export{e as default};