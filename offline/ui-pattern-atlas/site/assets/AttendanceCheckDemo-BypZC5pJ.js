var e=`import { useState } from "react";

import { AttendanceBoard } from "@/shared/ui/patterns/attendance-check/AttendanceBoard";

const DAYS = [
  { label: "1일", reward: "10P" },
  { label: "2일", reward: "10P" },
  { label: "3일", reward: "20P" },
  { label: "4일", reward: "10P" },
  { label: "5일", reward: "10P" },
  { label: "6일", reward: "20P" },
  { label: "7일", reward: "100P" },
];

export function AttendanceCheckDemo() {
  const [checkedCount, setCheckedCount] = useState(2);
  const checkedToday = checkedCount === 3;

  return (
    <div className="w-full max-w-96 space-y-2">
      <AttendanceBoard
        days={DAYS}
        checkedCount={checkedCount}
        checkedToday={checkedToday}
        onCheck={() => setCheckedCount(3)}
        labels={{
          heading: "출석 체크",
          check: "출석하기",
          checked: "내일 또 만나요",
          streak: (days) => \`\${days}일째 출석\`,
          stamped: "출석함",
        }}
      />
      <p role="status" className="min-h-5 text-center text-sm font-medium text-blue-700">
        {checkedToday ? "20P를 받았어요" : ""}
      </p>
    </div>
  );
}
`;export{e as default};