var e=`export interface LevelProgressProps {
  /** e.g. "Lv.3 새싹". */
  readonly title: string;
  readonly xp: number;
  /** XP the current level needs. */
  readonly goal: number;
  /** e.g. 180 → "다음 Lv.4 나무 · 180 XP 남음". */
  readonly remainingLabel: (remaining: number) => string;
  readonly label: string;
}

/**
 * The current level with a bar toward the next one, the XP in numbers, and how much is left.
 * The bar is a progressbar with its value in words, so the remainder is read too.
 */
export function LevelProgress({ title, xp, goal, remainingLabel, label }: LevelProgressProps) {
  const percent = Math.min(xp / goal, 1) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="text-lg font-bold text-slate-900">{title}</span>
        <span className="text-sm text-slate-500 tabular-nums">
          {xp} / {goal} XP
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={xp}
        aria-valuetext={\`\${xp} / \${goal} XP, \${remainingLabel(goal - xp)}\`}
        className="h-3 overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-emerald-500 to-emerald-600 transition-[width] duration-500"
          style={{ width: \`\${percent}%\` }}
        />
      </div>
      <p className="text-sm text-slate-600">{remainingLabel(goal - xp)}</p>
    </div>
  );
}
`;export{e as default};