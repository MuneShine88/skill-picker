var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const AMOUNTS = ["5,000원", "10,000원", "30,000원"] as const;

function AppleIosExample() {
  const [optimized, setOptimized] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 iOS</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2.5 shadow-xs">
            <div>
              <p className="text-xs font-bold text-slate-900">최적화된 배터리 충전</p>
              <p className="text-[10px] text-slate-500">
                {optimized ? "기본 켜짐 · 80% 이후 속도 조절" : "직접 끔 · 항상 100%까지 충전"}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={optimized}
              aria-label="최적화된 배터리 충전"
              onClick={() => setOptimized((current) => !current)}
              className={\`relative h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors \${
                optimized ? "bg-emerald-500" : "bg-slate-300"
              }\`}
            >
              <span
                className={\`block size-4 rounded-full bg-white shadow transition-transform \${
                  optimized ? "translate-x-4.5" : "translate-x-0.5"
                }\`}
              />
            </button>
          </div>
          <p className="text-[11px] leading-snug text-slate-600">
            배터리 노화를 줄이도록 충전 패턴을 학습해 80% 이후 충전을 천천히 마쳐요.
          </p>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {optimized
          ? "배터리 보호에 이로운 값을 기본으로 켜 두어 대부분 그대로 써요"
          : "기본값을 직접 껐어요 · 원하면 언제든 쉽게 바꿀 수 있어야 해요"}
      </p>
    </div>
  );
}

export function DefaultEffectDemo() {
  return (
    <ExampleCompareTabs
      name="default-effect"
      serviceLabel="애플 iOS 예시"
      serviceDemo={<AppleIosExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "기본값 없음",
            note: "아무것도 골라져 있지 않으면 직접 정해야 해요",
            content: (
              <>
                <p className="text-sm font-bold">기부 금액</p>
                <DiffMark label="초기 선택 없음" className="mt-2">
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    {AMOUNTS.map((amount) => (
                      <label
                        key={amount}
                        className="cursor-pointer rounded-lg border border-slate-200 bg-white py-2 text-center has-checked:border-slate-900 has-checked:bg-slate-100"
                      >
                        <input type="radio" name="donate-a" className="sr-only" />
                        {amount}
                      </label>
                    ))}
                  </div>
                </DiffMark>
              </>
            ),
          }}
          right={{
            label: "기본값 있음",
            note: "미리 정한 값을 그대로 고르는 사람이 많아요. 사용자에게 이로운 값을 기본으로 두세요",
            content: (
              <>
                <p className="text-sm font-bold">기부 금액</p>
                <DiffMark label="10,000원 기본 선택" className="mt-2">
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    {AMOUNTS.map((amount) => (
                      <label
                        key={amount}
                        className="cursor-pointer rounded-lg border border-slate-200 bg-white py-2 text-center has-checked:border-blue-600 has-checked:bg-blue-50 has-checked:font-semibold"
                      >
                        <input
                          type="radio"
                          name="donate-b"
                          defaultChecked={amount === "10,000원"}
                          className="sr-only"
                        />
                        {amount}
                      </label>
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    기본 선택값 · 다른 금액으로 바로 바꿀 수 있어요
                  </p>
                </DiffMark>
              </>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};