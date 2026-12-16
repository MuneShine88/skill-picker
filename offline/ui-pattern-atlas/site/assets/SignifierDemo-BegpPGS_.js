var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const PHOTOS = [
  "from-amber-200 to-rose-300",
  "from-sky-200 to-indigo-300",
  "from-emerald-200 to-teal-300",
] as const;

function SignifierServiceExample() {
  const [on, setOn] = useState(false);
  const [photo, setPhoto] = useState(0);

  return (
    <ServiceExampleFrame
      service="인스타그램"
      labels={["표시 없음", "점 표시"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setPhoto(0);
      }}
      status={
        !on
          ? "사진이 더 있는지 몰라 옆으로 넘겨 보지 않아요"
          : photo > 0
            ? \`점을 보고 \${photo + 1}번째 사진으로 넘겼어요\`
            : "사진 아래 점 세 개가 넘겨 볼 사진이 더 있다고 알려 줘요"
      }
    >
      <div className="space-y-2">
        <p className="font-semibold text-slate-900">seongsu.cafe</p>
        <button
          type="button"
          aria-label="다음 사진"
          onClick={() => setPhoto((photo + 1) % PHOTOS.length)}
          className={\`relative block h-20 w-full cursor-pointer rounded-lg bg-linear-to-br \${PHOTOS[photo]}\`}
        >
          {on ? (
            <span className="absolute top-1.5 right-1.5 rounded-full bg-slate-900/60 px-1.5 text-[10px] text-white">
              {photo + 1}/3
            </span>
          ) : null}
        </button>
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>좋아요 128개</span>
          {on ? (
            <span className="flex gap-1">
              {PHOTOS.map((colors, index) => (
                <span
                  key={colors}
                  className={\`size-1.5 rounded-full \${index === photo ? "bg-blue-500" : "bg-slate-300"}\`}
                />
              ))}
            </span>
          ) : null}
        </div>
      </div>
    </ServiceExampleFrame>
  );
}

function SignifierCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "표시 없음",
        note: "순서를 바꿀 수 있는지 알 수 없어요",
        content: (
          <>
            <p className="text-sm font-bold">즐겨찾기 순서</p>
            <DiffMark label="끌 수 있다는 단서가 없음" className="mt-2.5">
              <ul className="space-y-1.5 text-xs text-slate-800">
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span>회사</span>
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span>집</span>
                </li>
              </ul>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "그립(⠿) 기호 표시",
        note: "그립 기호와 안내 글이 끌어서 순서를 바꿀 수 있다고 알려 줘요",
        content: (
          <>
            <p className="text-sm font-bold">즐겨찾기 순서</p>
            <DiffMark label="⠿ 기호로 끌기 가능 표시" className="mt-2.5">
              <ul className="space-y-1.5 text-xs text-slate-800">
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span aria-hidden="true" className="text-slate-400">
                    ⠿
                  </span>
                  <span>회사</span>
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span aria-hidden="true" className="text-slate-400">
                    ⠿
                  </span>
                  <span>집</span>
                </li>
              </ul>
            </DiffMark>
            <p className="mt-1.5 text-xs text-slate-500">⠿ 기호를 끌어 순서를 바꿔요</p>
          </>
        ),
      }}
    />
  );
}

export function SignifierDemo() {
  return (
    <ExampleCompareTabs
      name="signifier"
      serviceLabel="인스타그램 예시"
      serviceDemo={<SignifierServiceExample />}
      compareDemo={<SignifierCompare />}
    />
  );
}
`;export{e as default};