var e=`import { useState } from "react";

const MODES = [
  ["example", "넷플릭스 예시"],
  ["a", "잼 24가지"],
  ["b", "6가지와 추천"],
] as const;

type Mode = (typeof MODES)[number][0];
type CatalogView = "all" | "top10";

const TOP_TITLES = [
  { rank: 1, title: "서울 느와르", genre: "스릴러" },
  { rank: 2, title: "겨울 정원", genre: "드라마" },
  { rank: 3, title: "궤도 여행", genre: "SF" },
] as const;

const SIX_JAMS = ["딸기", "블루베리", "살구", "무화과", "유자", "라즈베리"] as const;

export function ChoiceOverloadDemo() {
  const [mode, setMode] = useState<Mode>("example");
  const [view, setView] = useState<CatalogView>("top10");
  const [playingTitle, setPlayingTitle] = useState<string | null>(null);

  const statusText =
    mode === "a"
      ? "종류가 너무 많아 비교하다 그냥 지나쳐요"
      : mode === "b"
        ? "고를 수를 줄이고 처음 고를 것을 추천하면 결정하기 쉬워요"
        : view === "all"
          ? "전체 24편이 한 번에 보이면 비교하다 결정을 미루기 쉬워요"
          : playingTitle
            ? \`\${playingTitle} 재생 중 · 오늘의 TOP 10으로 후보를 좁혀 빠르게 골랐어요\`
            : "오늘의 TOP 10으로 후보를 좁히면 바로 재생할 작품을 고르기 쉬워요";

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
              name="choice-overload-mode"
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
              <span className="font-semibold text-slate-700">넷플릭스</span>
              <span>공식 동작을 바탕으로 재구성한 예시</span>
            </div>
            <div className="flex h-36 flex-col justify-between rounded-2xl bg-slate-950 p-2.5 text-white">
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-white/10 p-0.5 text-[11px]">
                <button
                  type="button"
                  aria-pressed={view === "all"}
                  onClick={() => {
                    setView("all");
                    setPlayingTitle(null);
                  }}
                  className={\`rounded-md py-1 font-semibold \${
                    view === "all" ? "bg-white text-slate-950" : "text-slate-300 hover:text-white"
                  }\`}
                >
                  전체 24편
                </button>
                <button
                  type="button"
                  aria-pressed={view === "top10"}
                  onClick={() => setView("top10")}
                  className={\`rounded-md py-1 font-semibold \${
                    view === "top10" ? "bg-red-600 text-white" : "text-slate-300 hover:text-white"
                  }\`}
                >
                  오늘의 TOP 10
                </button>
              </div>
              {view === "all" ? (
                <div className="grid grid-cols-6 gap-1">
                  {Array.from({ length: 24 }, (_, index) => (
                    <span
                      key={index}
                      className="h-5 rounded bg-slate-800/90 text-center text-[9px] leading-5 text-slate-400"
                    >
                      {index + 1}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-400">오늘의 TOP 10 중 1~3위</p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {TOP_TITLES.map((item) => {
                      const selected = playingTitle === item.title;
                      return (
                        <button
                          key={item.title}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setPlayingTitle(item.title)}
                          className={\`flex h-17 flex-col justify-between rounded-xl border p-1.5 text-left \${
                            selected
                              ? "border-red-500 bg-red-950/60"
                              : "border-white/15 bg-slate-900 hover:border-white/40"
                          }\`}
                        >
                          <span className="text-xs font-black text-red-500">{item.rank}</span>
                          <span>
                            <span className="block text-[11px] leading-tight font-bold">
                              {item.title}
                            </span>
                            <span className="block text-[10px] text-slate-400">
                              {selected ? "재생 중" : item.genre}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : mode === "a" ? (
          <>
            <p className="mb-2 text-sm font-bold">잼 고르기 (24가지)</p>
            <div className="grid grid-cols-6 gap-1">
              {Array.from({ length: 24 }, (_, index) => (
                <span
                  key={index}
                  className="grid size-8 place-items-center rounded-full text-[9px] font-semibold text-slate-900"
                  style={{ background: \`hsl(\${index * 15} 70% 78%)\` }}
                >
                  맛{index + 1}
                </span>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="mb-2 text-sm font-bold">잼 고르기 (6가지)</p>
            <div className="grid grid-cols-3 gap-1.5">
              {SIX_JAMS.map((flavor, index) => (
                <span
                  key={flavor}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-medium text-slate-800"
                >
                  <span
                    aria-hidden="true"
                    className="size-3.5 shrink-0 rounded-full"
                    style={{ background: \`hsl(\${index * 60} 70% 70%)\` }}
                  />
                  {flavor}
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-600">처음이라면 딸기잼을 추천해요</p>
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