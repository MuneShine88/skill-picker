var e=`import { useState } from "react";
import {
  RecurringEventScope,
  type Occurrence,
} from "@/shared/ui/patterns/recurring-event-scope/RecurringEventScope";
const dates = ["6/1", "6/8", "6/15", "6/22", "6/29"].map((date) => ({ date, time: "10:00" }));
export function RecurringEventScopeDemo() {
  const [meetings, setMeetings] = useState<readonly Occurrence[]>(dates);
  return (
    <RecurringEventScope
      title="6월 월요 회의"
      dates={meetings}
      onChange={setMeetings}
      initialIndex={2}
      times={["10:00", "11:00", "14:00"]}
      labels={{
        time: "변경할 시간",
        scope: { one: "이번 일정만", following: "이번 및 이후 일정", all: "모든 일정" },
        apply: "저장",
        cancel: "취소",
        preview: (n) => n + "회 변경 예정",
        saved: (n) => n + "회 변경 완료",
      }}
    />
  );
}
`;export{e as default};