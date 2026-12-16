var e=`import { useRef, useState } from "react";

import { MiniPlayer } from "@/shared/ui/patterns/mini-player/MiniPlayer";

const TITLE = "성수동 골목 산책";
const COMMENTS = [
  { name: "김하늘", text: "골목 사진 너무 좋아요" },
  { name: "박서준", text: "다음엔 망원동도 가 주세요" },
  { name: "이도윤", text: "카페 이름이 궁금해요" },
  { name: "최유나", text: "주말에 가 봐야겠어요" },
  { name: "정민호", text: "걷는 속도가 딱 좋네요" },
];

export function MiniPlayerDemo() {
  const scroller = useRef<HTMLDivElement>(null);
  const [docked, setDocked] = useState(false);
  const [closed, setClosed] = useState(false);
  const [playing, setPlaying] = useState(true);

  return (
    <div className="relative h-80 w-full max-w-sm overflow-hidden rounded-lg border border-slate-200">
      <div
        ref={scroller}
        onScroll={(event) => {
          const past = event.currentTarget.scrollTop > 150;
          setDocked(past);
          if (!past) setClosed(false);
        }}
        className="h-full overflow-y-auto"
      >
        <div className="grid aspect-video place-items-center bg-linear-to-br from-slate-700 to-slate-900 text-sm text-white">
          {playing ? "재생 중" : "일시정지됨"}
        </div>
        <div className="space-y-4 p-4">
          <h3 className="font-semibold text-slate-900">{TITLE}</h3>
          <ul className="space-y-3">
            {COMMENTS.map((comment) => (
              <li key={comment.name} className="text-sm">
                <p className="font-medium text-slate-900">{comment.name}</p>
                <p className="text-slate-600">{comment.text}</p>
              </li>
            ))}
          </ul>
          <div className="h-40" />
        </div>
      </div>
      {docked && !closed ? (
        <div className="absolute right-2 bottom-2">
          <MiniPlayer
            title={TITLE}
            playing={playing}
            onPlayingChange={setPlaying}
            onExpand={() => scroller.current?.scrollTo?.({ top: 0, behavior: "smooth" })}
            onClose={() => {
              setClosed(true);
              setPlaying(false);
            }}
            progress={0.4}
            labels={{ play: "재생", pause: "일시정지", expand: "크게 보기", close: "닫기" }}
          />
        </div>
      ) : null}
    </div>
  );
}
`;export{e as default};