var e=`import { useState } from "react";

const MODES = [
  ["example", "유튜브 예시"],
  ["a", "작고 먼 버튼"],
  ["b", "크고 가까운 버튼"],
] as const;

type Mode = (typeof MODES)[number][0];
type ControlUsed = "idle" | "center-play" | "wide-skip" | "corner-play";

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return \`\${String(minutes).padStart(2, "0")}:\${String(seconds).padStart(2, "0")}\`;
}

export function FittsLawDemo() {
  const [mode, setMode] = useState<Mode>("example");
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(70);
  const [lastControl, setLastControl] = useState<ControlUsed>("idle");

  function skip(delta: number) {
    setSeconds((current) => Math.max(0, Math.min(520, current + delta)));
    setLastControl("wide-skip");
  }

  function toggleFromCenter() {
    setPlaying((current) => !current);
    setLastControl("center-play");
  }

  function toggleFromCorner() {
    setPlaying((current) => !current);
    setLastControl("corner-play");
  }

  const progress = Math.round((seconds / 520) * 100);
  const statusText =
    mode === "a"
      ? "작고 먼 버튼은 누르는 데 오래 걸려요"
      : mode === "b"
        ? "크고 엄지 가까이 있는 버튼은 빨리 눌러요"
        : lastControl === "center-play"
          ? "가운데 큰 재생 버튼으로 전환 · 영역이 넓어 대충 눌러도 바로 맞아요"
          : lastControl === "wide-skip"
            ? \`\${formatTime(seconds)}로 10초 이동 · 가는 막대를 조준하지 않고 넓은 영역으로 바로 넘겨요\`
            : lastControl === "corner-play"
              ? "구석 작은 재생 버튼으로 전환 · 크기가 작고 손이 닿는 가운데에서 멀어 정확히 찍어야 해요"
              : "구석의 작은 재생 버튼과 가운데 큰 재생·10초 영역을 번갈아 눌러 보세요";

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
              name="fitts-law-mode"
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
              <span className="font-semibold text-slate-700">유튜브</span>
              <span>공식 동작을 바탕으로 재구성한 예시</span>
            </div>
            <div className="flex h-36 flex-col justify-between rounded-2xl bg-slate-950 p-2.5 text-white">
              <div className="flex items-center justify-between text-[10px] text-slate-300">
                <span className="tabular-nums">{formatTime(seconds)} / 08:40</span>
                <span>{playing ? "재생 중" : "일시정지"}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => skip(-10)}
                  className="flex h-16 flex-1 items-center justify-center rounded-xl bg-white/10 text-xs font-semibold text-slate-100 hover:bg-white/20"
                >
                  -10초
                </button>
                <button
                  type="button"
                  aria-label="가운데 큰 재생 버튼"
                  aria-pressed={playing}
                  onClick={toggleFromCenter}
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-slate-950 hover:bg-slate-200"
                >
                  {playing ? (
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="size-5"
                    >
                      <path d="M5.5 4h3v12h-3V4Zm6 0h3v12h-3V4Z" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="size-5"
                    >
                      <path d="M6.5 4.5 15.5 10l-9 5.5v-11Z" />
                    </svg>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => skip(10)}
                  className="flex h-16 flex-1 items-center justify-center rounded-xl bg-white/10 text-xs font-semibold text-slate-100 hover:bg-white/20"
                >
                  +10초
                </button>
              </div>
              <div className="flex items-center gap-2 border-t border-white/10 pt-1.5">
                <button
                  type="button"
                  aria-label="구석 작은 재생 버튼"
                  aria-pressed={playing}
                  onClick={toggleFromCorner}
                  className="grid size-5 shrink-0 place-items-center rounded bg-white/15 text-white hover:bg-white/30"
                >
                  {playing ? (
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="size-3"
                    >
                      <path d="M5.5 4h3v12h-3V4Zm6 0h3v12h-3V4Z" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="size-3"
                    >
                      <path d="M6.5 4.5 15.5 10l-9 5.5v-11Z" />
                    </svg>
                  )}
                </button>
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                  <span
                    className="block h-full rounded-full bg-red-500"
                    style={{ width: \`\${progress}%\` }}
                  />
                </span>
                <span className="text-[10px] text-slate-400">구석</span>
              </div>
            </div>
          </div>
        ) : mode === "a" ? (
          <div className="relative h-40">
            <button
              type="button"
              className="absolute top-0 right-0 cursor-pointer text-[11px] text-blue-700 underline"
            >
              결제하기
            </button>
            <p className="pt-8 text-sm">무선 헤드폰 189,000원</p>
          </div>
        ) : (
          <div className="relative h-40">
            <p className="text-sm">무선 헤드폰 189,000원</p>
            <button
              type="button"
              className="absolute inset-x-0 bottom-0 h-12 cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              결제하기
            </button>
          </div>
        )}
      </div>
      <p role="status" className="text-xs text-slate-600">
        {statusText}
      </p>
    </section>
  );
}
`;export{e as default};