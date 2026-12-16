var e=`import { useState } from "react";

import { SplitFlap } from "@/shared/ui/patterns/split-flap/SplitFlap";

const TRAINS = ["09:05 수원", "09:20 인천", "09:40 천안"] as const;

export function SplitFlapDemo() {
  const [index, setIndex] = useState(0);
  return (
    <section className="grid justify-items-start gap-3">
      <h3 className="text-base font-semibold text-slate-900">출발 안내</h3>
      <div className="rounded-xl bg-slate-950 p-3">
        <SplitFlap text={TRAINS[index] ?? TRAINS[0]} charset="0123456789가나다라마바사아자차" />
      </div>
      <button
        type="button"
        onClick={() => setIndex((value) => (value + 1) % TRAINS.length)}
        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
      >
        다음 열차
      </button>
    </section>
  );
}
`;export{e as default};