var e=`import { useState } from "react";

import { CandlestickChart } from "@/shared/ui/patterns/candlestick-chart/CandlestickChart";

const CANDLES = [
  { label: "12/1", open: 51200, high: 52400, low: 50800, close: 52100 },
  { label: "12/2", open: 52100, high: 52600, low: 51300, close: 51500 },
  { label: "12/3", open: 51500, high: 53200, low: 51400, close: 53000 },
  { label: "12/4", open: 53000, high: 53800, low: 52500, close: 52700 },
  { label: "12/7", open: 52700, high: 54500, low: 52600, close: 54200 },
  { label: "12/8", open: 54200, high: 54400, low: 53100, close: 53300 },
  { label: "12/9", open: 53300, high: 53600, low: 52200, close: 52400 },
  { label: "12/10", open: 52400, high: 53900, low: 52300, close: 53700 },
  { label: "12/11", open: 53700, high: 55200, low: 53500, close: 55000 },
  { label: "12/14", open: 55000, high: 55600, low: 54300, close: 54600 },
];

export function CandlestickChartDemo() {
  const [global, setGlobal] = useState(false);
  return (
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-4">
      <CandlestickChart
        candles={CANDLES}
        colors={global ? "global" : "kr"}
        labels={{
          title: "한강전자 일봉",
          keyboardHint: "좌우 화살표로 날짜 보기",
          rise: "상승",
          fall: "하락",
          open: "시가",
          high: "고가",
          low: "저가",
          close: "종가",
          table: "표로 보기",
        }}
      />
      <label className="flex items-center gap-2 text-xs text-slate-700">
        <input
          type="checkbox"
          checked={global}
          onChange={(event) => setGlobal(event.target.checked)}
        />
        해외 색 기준 (상승 초록)
      </label>
    </section>
  );
}
`;export{e as default};