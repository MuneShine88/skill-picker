var e=`import { useState } from "react";

const MODES = [
  ["example", "스포티파이 예시"],
  ["a", "모두 같게"],
  ["b", "하나만 다르게"],
] as const;

type Mode = (typeof MODES)[number][0];

const TRACKS = ["1. 새벽 커피", "2. 빗소리 로파이", "3. 조용한 서재"] as const;

export function VonRestorffDemo() {
  const [mode, setMode] = useState<Mode>("example");
  const [playing, setPlaying] = useState(false);

  const statusText =
    mode === "a"
      ? "세 요금제가 똑같아 보여 기억에 남지 않아요"
      : mode === "b"
        ? "하나만 다르게 하면 눈에 띄고 기억돼요"
        : playing
          ? "재생 중 · 주변을 무채색으로 낮춰 초록색 재생 버튼 하나만 바로 눈에 띄어요"
          : "무채색 목록 속에서 색으로 고립된 초록색 재생 버튼을 눌러 보세요";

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
              name="von-restorff-effect-mode"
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
              <span className="font-semibold text-slate-700">스포티파이</span>
              <span>공식 동작을 바탕으로 재구성한 예시</span>
            </div>
            <div className="flex h-36 flex-col justify-between rounded-2xl bg-slate-900 p-3 text-white">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold">집중할 때 듣는 음악</p>
                  <p className="text-[11px] text-slate-400">
                    {playing ? "재생 중 · 셔플 꺼짐" : "트랙 3곡 · 셔플"}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={playing ? "일시정지" : "재생"}
                  aria-pressed={playing}
                  onClick={() => setPlaying((current) => !current)}
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-500 text-slate-950 hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {playing ? (
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="size-4"
                    >
                      <path d="M5.5 4h3v12h-3V4Zm6 0h3v12h-3V4Z" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                      className="size-4"
                    >
                      <path d="M6.5 4.5 15.5 10l-9 5.5v-11Z" />
                    </svg>
                  )}
                </button>
              </div>
              <ul className="space-y-1 text-[11px]">
                {TRACKS.map((track, index) => (
                  <li
                    key={track}
                    className={\`flex items-center justify-between rounded px-2 py-0.5 \${
                      playing && index === 0
                        ? "bg-white/10 font-semibold text-emerald-400"
                        : "text-slate-300"
                    }\`}
                  >
                    <span>{track}</span>
                    <span className="text-[10px] text-slate-500">
                      {playing && index === 0 ? "재생 중" : "3:12"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : mode === "a" ? (
          <div className="grid gap-2 text-sm">
            {["베이직 4,900원", "스탠더드 9,900원", "프리미엄 14,900원"].map((plan) => (
              <p key={plan} className="rounded-lg border border-slate-200 px-3 py-2">
                {plan}
              </p>
            ))}
          </div>
        ) : (
          <div className="grid gap-2 text-sm">
            <p className="rounded-lg border border-slate-200 px-3 py-2">베이직 4,900원</p>
            <p className="rounded-lg border-2 border-blue-600 bg-blue-50 px-3 py-2 font-semibold">
              스탠더드 9,900원 · 추천
            </p>
            <p className="rounded-lg border border-slate-200 px-3 py-2">프리미엄 14,900원</p>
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