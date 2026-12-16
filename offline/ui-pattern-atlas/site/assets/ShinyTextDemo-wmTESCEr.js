var e=`import { useState } from "react";

import { ShinyText } from "@/shared/ui/patterns/shiny-text/ShinyText";

export function ShinyTextDemo() {
  const [run, setRun] = useState(0);
  return (
    <section className="grid w-full max-w-xs gap-4">
      <div className="rounded-2xl bg-indigo-50 p-6 text-center">
        <p className="text-3xl font-bold">
          <ShinyText key={run}>연간 이용권 반값</ShinyText>
        </p>
        <p className="mt-1 text-sm text-slate-600">12월 31일까지</p>
      </div>
      <div>
        <button
          type="button"
          onClick={() => setRun((value) => value + 1)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
        >
          다시 보기
        </button>
      </div>
    </section>
  );
}
`;export{e as default};