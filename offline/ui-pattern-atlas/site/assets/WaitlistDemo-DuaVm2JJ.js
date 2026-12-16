var e=`import { useState } from "react";

import { Waitlist } from "@/shared/ui/patterns/waitlist/Waitlist";

export function WaitlistDemo() {
  const [booked, setBooked] = useState(false);
  return (
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-3">
      <h3 className="text-sm font-semibold text-slate-900">한강 재즈 나이트 · 노들섬</h3>
      <Waitlist
        sessions={[
          { id: "sat", label: "12월 19일 (토) 19:00", seatsLeft: 0, waiting: 12 },
          { id: "sun-day", label: "12월 20일 (일) 15:00", seatsLeft: 0, waiting: 4 },
          { id: "sun-night", label: "12월 20일 (일) 19:00", seatsLeft: 3, waiting: 0 },
        ]}
        maxSeats={2}
        onBook={() => setBooked(true)}
        labels={{
          session: "매진된 회차",
          soldOut: (waiting) => \`매진 · 대기 \${waiting}명\`,
          openInstead: (session, seats) => \`\${session}은 \${seats}석 남았어요\`,
          book: "예매하기",
          seats: "좌석 수",
          fewer: "좌석 줄이기",
          more: "좌석 늘리기",
          join: "빈자리 알림 신청",
          joined: (position, session, seats) => \`\${session} · \${seats}석 · 대기 \${position}번째\`,
          terms:
            "빈자리가 나면 알림을 보내요. 알림을 받고 30분 안에 결제하지 않으면 다음 순서로 넘어가요",
          leave: "대기 취소",
          left: "대기를 취소했어요",
        }}
      />
      {booked ? <p className="text-xs text-emerald-700">예매 화면으로 이동해요</p> : null}
    </section>
  );
}
`;export{e as default};