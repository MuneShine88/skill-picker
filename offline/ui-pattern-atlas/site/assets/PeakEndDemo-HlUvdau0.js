var e=`import { useState } from "react";

const MODES = [
  ["example", "듀오링고 예시"],
  ["a", "밋밋한 끝"],
  ["b", "좋은 끝"],
] as const;

type Mode = (typeof MODES)[number][0];

export function PeakEndDemo() {
  const [mode, setMode] = useState<Mode>("example");
  const [completed, setCompleted] = useState(false);

  const statusText =
    mode === "a"
      ? "배송은 잘 됐지만 끝이 밋밋해 기억에 남지 않아요"
      : mode === "b"
        ? "마지막 순간을 챙기면 전체 경험이 좋게 기억돼요"
        : completed
          ? "레슨 완료 · 획득 XP와 연속 학습 축하로 끝 순간을 강하게 남겨요"
          : "마지막 문제를 제출해 레슨 완료 축하 화면을 확인해 보세요";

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
              name="peak-end-rule-mode"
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
              <span className="font-semibold text-slate-700">듀오링고</span>
              <span>공식 동작을 바탕으로 재구성한 예시</span>
            </div>
            {!completed ? (
              <div className="flex h-36 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                    <span className="block h-full w-11/12 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">마지막 문제</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500">‘고마워요’를 영어로?</p>
                  <p className="mt-1 rounded-lg border border-emerald-500 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900">
                    Thank you
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCompleted(true)}
                  className="w-full rounded-xl bg-emerald-500 py-2 text-xs font-bold text-white hover:bg-emerald-600"
                >
                  제출
                </button>
              </div>
            ) : (
              <div className="flex h-36 flex-col items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-center">
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  레슨 완료!
                </span>
                <div className="flex gap-2 text-xs font-bold">
                  <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-amber-800">+20 XP</span>
                  <span className="rounded-lg bg-white px-2.5 py-1 text-emerald-700">
                    7일 연속 학습
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCompleted(false)}
                  className="rounded-lg border border-emerald-300 bg-white px-3 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  다시 풀기
                </button>
              </div>
            )}
          </div>
        ) : mode === "a" ? (
          <>
            <p className="text-base font-bold">배송 완료</p>
            <p className="mt-1 text-sm text-slate-500">주문 #2481</p>
          </>
        ) : (
          <>
            <p className="text-base font-bold">배송 완료</p>
            <span className="mt-2 block h-16 rounded-lg bg-linear-to-br from-amber-100 to-amber-300" />
            <p className="mt-2 text-sm">문 앞에 두었어요. 맛있게 드세요</p>
            <p className="text-xs text-slate-500">도착 사진을 함께 보내 드렸어요</p>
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