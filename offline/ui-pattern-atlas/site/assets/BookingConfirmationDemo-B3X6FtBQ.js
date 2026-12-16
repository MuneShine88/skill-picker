var e=`import { useState } from "react";

import {
  BookingConfirmation,
  buildIcs,
} from "@/shared/ui/patterns/booking-confirmation/BookingConfirmation";

export function BookingConfirmationDemo() {
  const [status, setStatus] = useState("");

  const addToCalendar = () => {
    const ics = buildIcs({
      uid: "HS-4827@example.com",
      title: "성수 한옥 스테이",
      location: "서울 성동구",
      start: "20261220",
      end: "20261222",
    });
    // Browsers download the file; test environments without object URLs skip that step.
    if (typeof URL.createObjectURL === "function") {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
      link.download = "HS-4827.ics";
      link.click();
      URL.revokeObjectURL(link.href);
    }
    setStatus("캘린더 파일을 내려받았어요");
  };

  return (
    <div className="w-full max-w-80 space-y-2">
      <BookingConfirmation
        code="HS-4827"
        details={[
          { label: "숙소", value: "성수 한옥 스테이" },
          { label: "체크인", value: "12월 20일 (일) 15:00" },
          { label: "체크아웃", value: "12월 22일 (화) 11:00" },
          { label: "인원", value: "성인 2" },
        ]}
        policy="12월 17일까지 무료 취소"
        labels={{
          title: "예약이 확정됐어요",
          codeLabel: "예약 번호",
          copy: "복사",
          copied: "복사했어요",
          copyFailed: "복사하지 못했어요",
          addToCalendar: "캘린더에 추가",
        }}
        onAddToCalendar={addToCalendar}
      />
      <p role="status" className="min-h-5 text-center text-sm text-slate-600">
        {status}
      </p>
    </div>
  );
}
`;export{e as default};