var e=`import { useState } from "react";

import { LevelProgress } from "@/shared/ui/patterns/level-progress/LevelProgress";

const LEVELS = [
  { level: 3, name: "새싹", goal: 500 },
  { level: 4, name: "나무", goal: 600 },
  { level: 5, name: "숲", goal: 800 },
];
const ACTIONS = [
  { label: "리뷰 쓰기", xp: 50 },
  { label: "사진 올리기", xp: 100 },
];

export function LevelProgressDemo() {
  const [step, setStep] = useState(0);
  const [xp, setXp] = useState(320);
  const [levelUp, setLevelUp] = useState(false);
  const current = LEVELS[step]!;
  const next = LEVELS[step + 1];

  function earn(amount: number) {
    const total = xp + amount;
    if (next && total >= current.goal) {
      setStep(step + 1);
      setXp(total - current.goal);
      setLevelUp(true);
    } else {
      setXp(Math.min(total, current.goal));
      setLevelUp(false);
    }
  }

  return (
    <div className="w-full max-w-80 space-y-4">
      <LevelProgress
        title={\`Lv.\${current.level} \${current.name}\`}
        xp={xp}
        goal={current.goal}
        label="다음 레벨까지 진행"
        remainingLabel={(remaining) =>
          next
            ? \`다음 Lv.\${next.level} \${next.name} · \${remaining} XP 남음\`
            : \`최고 레벨 · \${remaining} XP 남음\`
        }
      />
      <div className="grid grid-cols-2 gap-2">
        {ACTIONS.map((action) => (
          <button
            key={action.label}
            type="button"
            onClick={() => earn(action.xp)}
            className="h-10 rounded-lg border border-slate-300 text-sm text-slate-800 hover:bg-slate-50"
          >
            {action.label} +{action.xp} XP
          </button>
        ))}
      </div>
      <p role="status" className="min-h-5 text-center text-sm font-semibold text-emerald-700">
        {levelUp ? \`레벨이 올랐어요: Lv.\${current.level} \${current.name}\` : ""}
      </p>
    </div>
  );
}
`;export{e as default};