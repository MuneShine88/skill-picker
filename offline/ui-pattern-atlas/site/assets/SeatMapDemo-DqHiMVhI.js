var e=`import { useState } from "react";

import { SeatMap } from "@/shared/ui/patterns/seat-map/SeatMap";

const BOOKED = ["A1", "A2", "A7", "B4", "B5", "C1", "C2", "C8", "D5", "D6", "E4", "E5"];
const PRICE = 14000;

export function SeatMapDemo() {
  const [seats, setSeats] = useState<readonly string[]>([]);

  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">
      <h3 className="text-sm font-semibold text-slate-900">12월 12일 19:30 · 2관</h3>
      <SeatMap
        rows={["A", "B", "C", "D", "E"]}
        seatsPerRow={8}
        aisleAfter={4}
        booked={BOOKED}
        maxSelected={4}
        onChange={setSeats}
        labels={{
          map: "좌석 배치도",
          screen: "스크린",
          available: "선택 가능",
          selected: "선택함",
          booked: "예매됨",
        }}
      />
      <p
        role="status"
        className="flex justify-between border-t border-slate-100 pt-2 text-sm text-slate-700"
      >
        {seats.length === 0 ? (
          <span className="text-slate-500">좌석을 골라 주세요</span>
        ) : (
          <>
            <span>
              선택 좌석 <strong className="text-slate-900">{seats.join(", ")}</strong>
            </span>
            <span className="tabular-nums">
              {seats.length}명 · {(seats.length * PRICE).toLocaleString("ko-KR")}원
            </span>
          </>
        )}
      </p>
    </section>
  );
}
`;export{e as default};