var e=`import { useState } from "react";

const MODES = [
  ["example", "릴스 예시"],
  ["a", "낯선 배치"],
  ["b", "익숙한 배치"],
] as const;

type Mode = (typeof MODES)[number][0];

const SHORTS = [
  { title: "30초 파스타 레시피", channel: "@요리노트", likes: 420, comments: 34 },
  { title: "퇴근길 서울 노을", channel: "@서울기록", likes: 815, comments: 61 },
] as const;

export function JakobsLawDemo() {
  const [mode, setMode] = useState<Mode>("example");
  const [videoIndex, setVideoIndex] = useState(0);
  const [likedIds, setLikedIds] = useState<readonly number[]>([]);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const current = SHORTS[videoIndex] ?? SHORTS[0];
  const isLiked = likedIds.includes(videoIndex);

  function toggleLike() {
    setLikedIds((prev) =>
      prev.includes(videoIndex)
        ? prev.filter((item) => item !== videoIndex)
        : [...prev, videoIndex],
    );
    setLastAction(isLiked ? "좋아요 취소" : "오른쪽 버튼으로 좋아요");
  }

  function nextShort() {
    setVideoIndex((prev) => (prev + 1) % SHORTS.length);
    setCommentsOpen(false);
    setLastAction("세로 넘기기로 다음 릴스 이동");
  }

  const statusText =
    mode === "a"
      ? "장바구니와 검색 위치가 다른 서비스와 달라 헤매요"
      : mode === "b"
        ? "다른 서비스에서 익힌 자리에 둬요"
        : lastAction
          ? \`\${lastAction} · 익숙한 세로 넘기기와 오른쪽 버튼 덕분에 바로 조작해요\`
          : "다른 숏폼 앱과 같은 오른쪽 좋아요·댓글과 세로 넘기기를 눌러 보세요";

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
              name="jakobs-law-mode"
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
              <span className="font-semibold text-slate-700">인스타그램 릴스</span>
              <span>공식 동작을 바탕으로 재구성한 예시</span>
            </div>
            <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-fuchsia-950 via-slate-900 to-slate-950 p-3 pr-14 text-white">
              <span className="inline-flex w-fit rounded-full bg-white/15 px-2 py-0.5 text-[10px] text-slate-100">
                세로 넘기기 · {videoIndex + 1} / {SHORTS.length}
              </span>
              <div>
                <p className="text-xs font-bold">{current.title}</p>
                <p className="text-[11px] text-slate-300">{current.channel}</p>
                {commentsOpen ? (
                  <p className="mt-1 text-[10px] text-pink-300">댓글 {current.comments}개 열림</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={nextShort}
                className="w-fit rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
              >
                다음 릴스
              </button>
              <div className="absolute right-2.5 bottom-3 flex flex-col items-center gap-1.5">
                <button
                  type="button"
                  aria-label="좋아요"
                  aria-pressed={isLiked}
                  onClick={toggleLike}
                  className={\`flex w-10 flex-col items-center rounded-lg py-1 text-[10px] font-semibold \${
                    isLiked
                      ? "bg-rose-500 text-white"
                      : "bg-white/15 text-slate-100 hover:bg-white/25"
                  }\`}
                >
                  <span>좋아요</span>
                  <span className="tabular-nums">{current.likes + (isLiked ? 1 : 0)}</span>
                </button>
                <button
                  type="button"
                  aria-label="댓글"
                  aria-pressed={commentsOpen}
                  onClick={() => {
                    setCommentsOpen((open) => !open);
                    setLastAction("오른쪽 버튼으로 댓글 확인");
                  }}
                  className={\`flex w-10 flex-col items-center rounded-lg py-1 text-[10px] font-semibold \${
                    commentsOpen
                      ? "bg-white text-slate-900"
                      : "bg-white/15 text-slate-100 hover:bg-white/25"
                  }\`}
                >
                  <span>댓글</span>
                  <span className="tabular-nums">{current.comments}</span>
                </button>
              </div>
            </div>
          </div>
        ) : mode === "a" ? (
          <>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-sm">
              <span>장바구니</span>
              <b>동네가게</b>
            </div>
            <p className="py-6 text-center text-sm text-slate-500">오늘의 추천</p>
            <p className="rounded-lg bg-slate-100 py-2 text-center text-sm">검색</p>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2 text-sm">
              <b>동네가게</b>
              <span className="flex-1 rounded-lg bg-slate-100 px-2 py-1 text-slate-500">검색</span>
              <span>장바구니</span>
            </div>
            <p className="py-6 text-center text-sm text-slate-500">오늘의 추천</p>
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