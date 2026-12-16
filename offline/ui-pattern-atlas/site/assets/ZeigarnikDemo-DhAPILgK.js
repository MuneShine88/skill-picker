var e=`import { useState } from "react";

const MODES = [
  ["example", "링크드인 예시"],
  ["a", "진행률 없음"],
  ["b", "남은 일 보이기"],
] as const;

type Mode = (typeof MODES)[number][0];

export function ZeigarnikDemo() {
  const [mode, setMode] = useState<Mode>("example");
  const [resumed, setResumed] = useState(false);

  const completedSteps = resumed ? 3 : 2;
  const statusText =
    mode === "a"
      ? "무엇이 남았는지 몰라 중간에 멈춘 일을 잊기 쉬워요"
      : mode === "b"
        ? "중간에 멈춘 미완성 항목이 보이면 다시 이어서 마무리하고 싶어져요"
        : resumed
          ? "3 / 5 진행 중 · 중간에 멈췄던 경력 소개를 이어서 마쳤어요"
          : "5단계 중 중간에 멈춘 경력 소개가 눈에 띄어 바로 이어 쓰고 싶어져요";

  return (
    <section className="grid w-80 gap-3 text-slate-900">
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">
        <legend className="sr-only">비교</legend>
        {MODES.map(([value, label]) => (
          <label
            key={value}
            className="flex-1 cursor-pointer rounded-md py-1.5 text-center has-checked:bg-white has-checked:font-semibold has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
          >
            <input
              type="radio"
              name="zeigarnik-effect-mode"
              className="sr-only"
              checked={mode === value}
              onChange={() => setMode(value)}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="min-h-48 rounded-3xl border border-slate-200 bg-white p-4">
        {mode === "example" ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="font-semibold text-slate-700">링크드인</span>
              <span>공식 동작을 바탕으로 재구성한 예시</span>
            </div>
            <div className="flex h-36 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">프로필 작성 중</span>
                  <span className="font-semibold tabular-nums text-blue-700">
                    {completedSteps} / 5
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="프로필 작성 중"
                  aria-valuenow={completedSteps}
                  aria-valuemin={0}
                  aria-valuemax={5}
                  className="mt-2 grid grid-cols-5 gap-1"
                >
                  {[1, 2, 3, 4, 5].map((step) => (
                    <span
                      key={step}
                      className={\`h-2 rounded-full \${
                        step <= completedSteps
                          ? resumed && step === 3
                            ? "bg-emerald-500"
                            : "bg-blue-600"
                          : "bg-slate-200"
                      }\`}
                    />
                  ))}
                </div>
              </div>
              {!resumed ? (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-800">경력 소개 미완료</p>
                    <p className="text-[11px] text-slate-500">멈춘 항목을 이어서 쓰세요</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResumed(true)}
                    className="shrink-0 cursor-pointer rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    이어 쓰기
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2">
                  <p className="text-xs font-semibold text-emerald-800">경력 저장 완료</p>
                  <button
                    type="button"
                    onClick={() => setResumed(false)}
                    className="cursor-pointer rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    되돌리기
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : mode === "a" ? (
          <>
            <p className="text-base font-bold">내 프로필</p>
            <p className="mt-1 text-sm text-slate-500">하늘</p>
          </>
        ) : (
          <>
            <p className="text-base font-bold">내 프로필</p>
            <p className="mt-1 text-sm text-slate-500">하늘</p>
            <p className="mt-3 text-xs text-slate-700">프로필 2 / 5 작성 중 · 멈춘 일: 경력 소개</p>
            <span className="mt-1 block h-2 overflow-hidden rounded-full bg-slate-100">
              <span className="block h-full w-2/5 bg-blue-600" />
            </span>
          </>
        )}
      </div>
      <p role="status" className="text-xs text-slate-600">
        {statusText}
      </p>
    </section>
  );
}
`;export{e as default};