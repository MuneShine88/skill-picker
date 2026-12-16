var e=`import { useId, useState } from "react";

import { GuestSelector, summarizeGuests } from "@/shared/ui/patterns/guest-selector/GuestSelector";

const TYPES = [
  { id: "adult", label: "성인", hint: "13세 이상", min: 1 },
  { id: "child", label: "어린이", hint: "2~12세", min: 0 },
  { id: "infant", label: "유아", hint: "2세 미만", min: 0 },
];

export function GuestSelectorDemo() {
  const panel = useId();
  const [open, setOpen] = useState(false);
  const [guests, setGuests] = useState<Record<string, number>>({ adult: 2, child: 0, infant: 0 });

  return (
    <div className="w-full max-w-72 space-y-2">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-lg border border-slate-300 px-3 py-2 text-left"
      >
        <span>
          <span className="block text-xs text-slate-500">인원</span>
          <span className="block text-sm font-medium text-slate-900">
            {summarizeGuests(TYPES, guests)}
          </span>
        </span>
        <span aria-hidden="true" className="text-slate-400">
          {open ? "▴" : "▾"}
        </span>
      </button>
      {open ? (
        <div id={panel} className="rounded-lg border border-slate-200 px-3 shadow-sm">
          <GuestSelector
            types={TYPES}
            value={guests}
            onChange={setGuests}
            maxTotal={4}
            labels={{
              decrease: (label) => \`\${label} 줄이기\`,
              increase: (label) => \`\${label} 늘리기\`,
              limit: "이 숙소는 최대 4명까지 묵을 수 있어요",
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
`;export{e as default};