var e=`import { useId, useRef, useState, type ReactNode } from "react";

export interface Rule<T> {
  readonly id: string;
  readonly label: string;
  readonly test: (item: T) => boolean;
}

export type MatchMode = "all" | "any";

export interface RuleBuilderProps<T> {
  readonly items: readonly T[];
  readonly rules: readonly Rule<T>[];
  readonly initialRuleIds?: readonly string[];
  readonly initialMode?: MatchMode;
  /** Legend of the match switch, e.g. "조건 충족 방식". */
  readonly modeLabel: string;
  /** Labels of the two match modes, e.g. { all: "모두 충족", any: "하나 이상 충족" }. */
  readonly modeLabels: Readonly<Record<MatchMode, string>>;
  /** Word shown between added rules for each mode, e.g. { all: "그리고", any: "또는" }. */
  readonly joinLabels: Readonly<Record<MatchMode, string>>;
  /** Text of the button that lists the rules not added yet, e.g. "조건 추가". */
  readonly addLabel: string;
  /** Accessible name of a rule's remove button, e.g. (label) => \`\${label} 조건 삭제\`. */
  readonly removeLabel: (ruleLabel: string) => string;
  /** Announced result line, e.g. the audience size. */
  readonly renderResult: (matches: readonly T[]) => ReactNode;
}

function applyRules<T>(items: readonly T[], rules: readonly Rule<T>[], mode: MatchMode) {
  if (rules.length === 0) return items;
  return items.filter((item) =>
    mode === "all" ? rules.every((rule) => rule.test(item)) : rules.some((rule) => rule.test(item)),
  );
}

/**
 * Builds an audience from conditions. People add rules from a list, remove them one by one,
 * and switch between matching every rule (intersection) and matching at least one (union).
 * The result is recalculated on every change and announced through a status line.
 */
export function RuleBuilder<T>({
  items,
  rules,
  initialRuleIds = [],
  initialMode = "all",
  modeLabel,
  modeLabels,
  joinLabels,
  addLabel,
  removeLabel,
  renderResult,
}: RuleBuilderProps<T>) {
  const id = useId();
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const [activeIds, setActiveIds] = useState<readonly string[]>(initialRuleIds);
  const [mode, setMode] = useState<MatchMode>(initialMode);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeRules = activeIds
    .map((ruleId) => rules.find((rule) => rule.id === ruleId))
    .filter((rule): rule is Rule<T> => rule !== undefined);
  const remaining = rules.filter((rule) => !activeIds.includes(rule.id));
  const matches = applyRules(items, activeRules, mode);

  function add(ruleId: string) {
    setActiveIds((current) => [...current, ruleId]);
    setMenuOpen(false);
    addButtonRef.current?.focus();
  }

  function remove(ruleId: string) {
    setActiveIds((current) => current.filter((active) => active !== ruleId));
    addButtonRef.current?.focus();
  }

  return (
    <div className="space-y-3 text-sm">
      <fieldset>
        <legend className="mb-1.5 text-xs font-medium text-slate-500">{modeLabel}</legend>
        <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
          {(["all", "any"] as const).map((value) => (
            <label
              key={value}
              className="cursor-pointer rounded-md px-3 py-1 text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
            >
              <input
                type="radio"
                name={\`\${id}-mode\`}
                value={value}
                checked={mode === value}
                onChange={() => setMode(value)}
                className="sr-only"
              />
              {modeLabels[value]}
            </label>
          ))}
        </div>
      </fieldset>

      {activeRules.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {activeRules.map((rule, index) => (
            <li key={rule.id} className="flex items-center gap-1.5">
              {index > 0 && (
                <span aria-hidden="true" className="text-xs text-slate-400">
                  {joinLabels[mode]}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 py-0.5 pr-1 pl-2.5 text-blue-900">
                {rule.label}
                <button
                  type="button"
                  aria-label={removeLabel(rule.label)}
                  onClick={() => remove(rule.id)}
                  className="grid size-5 place-items-center rounded-full text-blue-700 hover:bg-blue-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div
        className="relative"
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !menuOpen) return;
          setMenuOpen(false);
          addButtonRef.current?.focus();
        }}
      >
        <button
          ref={addButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls={\`\${id}-menu\`}
          disabled={remaining.length === 0}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex items-center gap-1 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:text-slate-400"
        >
          <span aria-hidden="true">+</span>
          {addLabel}
        </button>
        {menuOpen && (
          <ul
            id={\`\${id}-menu\`}
            className="absolute top-full left-0 z-10 mt-1 w-44 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
          >
            {remaining.map((rule) => (
              <li key={rule.id}>
                <button
                  type="button"
                  onClick={() => add(rule.id)}
                  className="w-full px-3 py-1.5 text-left text-slate-700 hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"
                >
                  {rule.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p role="status" className="rounded-lg bg-slate-50 px-3 py-2 text-slate-700">
        {renderResult(matches)}
      </p>
    </div>
  );
}
`;export{e as default};