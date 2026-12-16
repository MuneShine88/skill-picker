var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const ACCENTS = [
  { id: "indigo", label: "인디고", className: "bg-indigo-600" },
  { id: "emerald", label: "에메랄드", className: "bg-emerald-600" },
  { id: "amber", label: "앰버", className: "bg-amber-500" },
] as const;

function FigmaExample() {
  const [accent, setAccent] = useState<(typeof ACCENTS)[number]>(ACCENTS[0]);
  const [rounded, setRounded] = useState(false);
  const [placed, setPlaced] = useState(false);
  const isCustomized = accent.id !== "indigo" || rounded || placed;

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">피그마</span>
          {isCustomized ? (
            <button
              type="button"
              onClick={() => {
                setAccent(ACCENTS[0]);
                setRounded(false);
                setPlaced(false);
              }}
              className="cursor-pointer text-[11px] font-medium text-blue-700 underline"
            >
              기본값으로 되돌리기
            </button>
          ) : (
            <span>공식 동작을 바탕으로 재구성한 예시</span>
          )}
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="overflow-hidden rounded-md border border-zinc-300 bg-zinc-100">
            <div className="flex items-center justify-between bg-zinc-800 px-2 py-1 text-[10px] font-semibold text-white">
              <span>Drafts / UI Kit</span>
              <span>내 버튼 컴포넌트</span>
            </div>
            <div className="grid grid-cols-2 gap-2 p-2">
              {["◇ Button", "Frame 02"].map((label, i) => (
                <div key={label} className="min-w-0">
                  <p className="mb-0.5 text-[10px] font-semibold text-violet-700">{label}</p>
                  <div
                    className={
                      i === 0
                        ? "grid h-9 place-items-center border border-violet-500 bg-white"
                        : "grid h-9 place-items-center border border-zinc-300 bg-white"
                    }
                  >
                    {i === 0 || placed ? (
                      <span
                        className={\`px-2 py-0.5 text-[11px] font-semibold text-white \${accent.className} \${rounded ? "rounded-full" : "rounded-sm"}\`}
                      >
                        저장
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlaced(true)}
                        className="cursor-pointer rounded px-1.5 py-1 text-[10px] font-bold text-violet-700 hover:bg-violet-50"
                      >
                        인스턴스 추가
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1">
              {ACCENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={accent.id === item.id}
                  onClick={() => setAccent(item)}
                  className={\`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-medium \${
                    accent.id === item.id
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700"
                  }\`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-pressed={rounded}
              onClick={() => setRounded((current) => !current)}
              className={\`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-medium \${
                rounded
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }\`}
            >
              둥글게
            </button>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {placed
          ? \`Frame 02에 내 버튼을 놓았어요. 원본을 바꾸면 인스턴스에도 반영돼요.\`
          : \`\${accent.label} · \${rounded ? "둥근 모서리" : "기본 모서리"} — 직접 고른 조합일수록 애착이 생겨요\`}
      </p>
    </div>
  );
}

export function IkeaEffectDemo() {
  return (
    <ExampleCompareTabs
      name="ikea-effect"
      serviceLabel="피그마 예시"
      serviceDemo={<FigmaExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "고정된 기본 화면",
            note: "손댈 여지가 없으면 남의 화면처럼 느껴져 금방 떠나요",
            content: (
              <DiffMark label="참여 단계 없음">
                <p className="text-sm font-bold">기본 대시보드</p>
                <p className="mt-1 text-xs text-slate-500">모두에게 똑같은 고정 배치</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "직접 골라 완성한 화면",
            note: "색·위젯을 몇 가지만 직접 골라도 ‘내 공간’으로 애착이 생겨요",
            content: (
              <DiffMark label="간단한 직접 참여">
                <p className="text-sm font-bold text-blue-800">내 워크스페이스</p>
                <p className="mt-1 text-xs text-slate-600">직접 고른 테마와 즐겨찾기 위젯 배치</p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};