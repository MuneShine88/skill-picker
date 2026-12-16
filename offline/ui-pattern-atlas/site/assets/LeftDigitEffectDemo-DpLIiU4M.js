var e=`import { useState } from "react";

import { ExampleCompareTabs } from "@/entities/pattern/catalog/ConceptCompare";

function IkeaExample() {
  const [charm, setCharm] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">이케아</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-amber-300/90 p-3 text-slate-950">
          <div>
            <p className="text-xs font-black">LACK 보조 테이블</p>
            <p className="mt-1 text-2xl font-black tabular-nums">
              <span className="rounded bg-slate-950 px-1 text-amber-300">{charm ? "9" : "10"}</span>
              {charm ? ",900원" : ",000원"}
            </p>
            <p className="text-[11px] font-medium text-slate-800">
              실제 차이는 100원 · 앞자리 {charm ? "9천 원대" : "1만 원대"}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!charm}
              onClick={() => setCharm(false)}
              className={\`cursor-pointer rounded-md py-1 font-bold \${
                !charm ? "bg-slate-950 text-white" : "bg-white/80 text-slate-800"
              }\`}
            >
              10,000원
            </button>
            <button
              type="button"
              aria-pressed={charm}
              onClick={() => setCharm(true)}
              className={\`cursor-pointer rounded-md py-1 font-bold \${
                charm ? "bg-slate-950 text-white" : "bg-white/80 text-slate-800"
              }\`}
            >
              9,900원
            </button>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {charm
          ? "100원 차이인데도 앞자리가 9로 시작해 만 원 아래 가격대로 느껴져요"
          : "앞자리가 10으로 올라가면 같은 100원 차이도 한 단계 비싸게 느껴져요"}
      </p>
    </div>
  );
}

function DigitCompare() {
  const [different, setDifferent] = useState(false);
  const before = different ? "5,900원" : "5,800원";
  const after = different ? "6,000원" : "5,900원";
  return (
    <div className="grid w-full max-w-xs gap-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-800">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={different}
          onChange={(event) => setDifferent(event.currentTarget.checked)}
        />
        첫 자리 바꾸기
      </label>
      <div role="status">
        <p className="flex flex-wrap items-center gap-2 text-xl tabular-nums">
          <span>
            <b className="text-blue-800">{before[0]}</b>
            {before.slice(1)}
          </span>
          <span aria-hidden="true">→</span>
          <span>
            <b className="text-blue-800">{after[0]}</b>
            {after.slice(1)}
          </span>
        </p>
        <p className="mt-1 text-sm">
          가격 차이 100원 · {different ? "첫 자리가 달라요" : "첫 자리가 같아요"}
        </p>
      </div>
    </div>
  );
}

export function LeftDigitEffectDemo() {
  return (
    <ExampleCompareTabs
      name="left-digit-effect"
      serviceLabel="이케아 예시"
      serviceDemo={<IkeaExample />}
      compareDemo={<DigitCompare />}
    />
  );
}
`;export{e as default};