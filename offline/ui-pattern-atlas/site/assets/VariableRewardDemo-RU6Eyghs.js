var e=`import { useRef, useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const FEED_ITEMS = [
  { handle: "@one.pan", tag: "요리 팁", title: "1분 계란말이 뒤집기", likes: 128 },
  { handle: "@type.lab", tag: "디자인", title: "버튼 여백 4px 규칙", likes: 86 },
  { handle: "@kyoto.walk", tag: "여행", title: "교토 아침 산책 코스", likes: 240 },
  { handle: "@work.notes", tag: "생산성", title: "회의록 3줄 요약법", likes: 74 },
  { handle: "@home.cafe", tag: "커피", title: "집에서 아이스 라떼 비율", likes: 182 },
] as const;

function TikTokExample() {
  const [index, setIndex] = useState(0);
  const current = FEED_ITEMS[index] ?? FEED_ITEMS[0];

  const startY = useRef<number | null>(null);
  function nextPost() {
    setIndex((previous) => (previous + 1) % FEED_ITEMS.length);
  }

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">틱톡</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div
          className="relative mt-2.5 flex h-36 w-full touch-pan-x touch-pinch-zoom select-none flex-col overflow-hidden rounded-xl bg-zinc-950 text-white"
          onPointerDown={(event) => {
            if (
              !event.isPrimary ||
              event.button !== 0 ||
              (event.target instanceof Element && event.target.closest("button"))
            )
              return;
            startY.current = event.clientY;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerCancel={() => {
            startY.current = null;
          }}
          onPointerUp={(event) => {
            if (event.isPrimary && startY.current !== null && startY.current - event.clientY >= 24)
              nextPost();
            startY.current = null;
          }}
        >
          <div className="flex justify-center gap-3 pt-3 text-[10px] font-bold">
            <span className="text-zinc-400">팔로잉</span>
            <span className="border-b-2 border-rose-400 pb-1">추천</span>
          </div>
          <div key={current.handle} className="feed-post-enter mt-auto px-3 pb-3">
            <p className="text-[10px] font-bold text-cyan-300">{current.handle}</p>
            <div className="flex items-center justify-between gap-2">
              <p className="mt-1 text-sm font-bold">{current.title}</p>
              <span aria-label={\`좋아요 \${current.likes}개\`} className="text-[11px] text-rose-300">
                ♥ {current.likes}
              </span>
            </div>
            <p className="mt-1 text-[10px] text-zinc-300">#{current.tag}</p>
          </div>
          <button
            type="button"
            onClick={nextPost}
            className="border-t border-white/20 py-2 text-[10px] font-semibold hover:bg-white/10"
          >
            ↑ 다음 추천 보기
          </button>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {current.tag} · ‘{current.title}’ — 예상 못 한 새 주제가 기대감을 만들어요
      </p>
    </div>
  );
}

export function VariableRewardDemo() {
  return (
    <ExampleCompareTabs
      name="variable-reward"
      serviceLabel="틱톡 예시"
      serviceDemo={<TikTokExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "매번 같은 고정 보상",
            note: "결과가 완전히 예측되면 몇 번 만에 흥미가 식어요",
            content: (
              <DiffMark label="동일한 반복 결과">
                <p className="text-sm font-bold">출석 +10P</p>
                <p className="mt-1 text-xs text-slate-500">매일 같은 문구와 같은 결과</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "예측 어려운 새 발견",
            note: "매번 다른 콘텐츠나 발견이 이어지면 다시 열어 보게 돼요. 멈춤 지점도 함께 두세요",
            content: (
              <DiffMark label="다양한 추천·새 발견">
                <p className="text-sm font-bold text-blue-800">오늘의 새로운 추천 도착</p>
                <p className="mt-1 text-xs text-slate-600">
                  요리 · 디자인 · 여행이 매번 다르게 등장
                </p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};