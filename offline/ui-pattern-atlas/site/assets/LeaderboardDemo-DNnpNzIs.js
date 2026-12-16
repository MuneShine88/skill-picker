var e=`import { useState } from "react";

import { Leaderboard } from "@/shared/ui/patterns/leaderboard/Leaderboard";

const BOARDS = {
  week: [
    { rank: 1, name: "박서준", score: 68200 },
    { rank: 2, name: "김하늘", score: 61950 },
    { rank: 3, name: "이도윤", score: 58400 },
    { rank: 12, name: "정민호", score: 42100, me: true },
  ],
  month: [
    { rank: 1, name: "김하늘", score: 251300 },
    { rank: 2, name: "최유나", score: 240800 },
    { rank: 3, name: "박서준", score: 233100 },
    { rank: 7, name: "정민호", score: 198600, me: true },
  ],
};

export function LeaderboardDemo() {
  const [period, setPeriod] = useState<keyof typeof BOARDS>("week");

  return (
    <div className="w-full max-w-80 space-y-3">
      <div className="flex rounded-lg bg-slate-100 p-1">
        {(["week", "month"] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={period === option}
            onClick={() => setPeriod(option)}
            className="h-8 flex-1 rounded-md text-sm text-slate-600 aria-pressed:bg-white aria-pressed:font-medium aria-pressed:text-slate-900 aria-pressed:shadow-sm"
          >
            {option === "week" ? "이번 주" : "이번 달"}
          </button>
        ))}
      </div>
      <Leaderboard
        label={period === "week" ? "이번 주 걸음 수 순위" : "이번 달 걸음 수 순위"}
        entries={BOARDS[period]}
        formatScore={(score) => \`\${score.toLocaleString("ko-KR")}걸음\`}
        formatRank={(rank) => \`\${rank}위\`}
        meLabel="(나)"
      />
    </div>
  );
}
`;export{e as default};