var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const LENGTH = 220;

function clock(seconds: number) {
  return \`\${Math.floor(seconds / 60)}:\${String(seconds % 60).padStart(2, "0")}\`;
}

const KEY_STEP = 5;

function seekByKey(key: string, position: number): number | null {
  switch (key) {
    case "ArrowRight":
    case "ArrowUp":
      return Math.min(LENGTH, position + KEY_STEP);
    case "ArrowLeft":
    case "ArrowDown":
      return Math.max(0, position - KEY_STEP);
    case "Home":
      return 0;
    case "End":
      return LENGTH;
    default:
      return null;
  }
}

function AffordanceServiceExample() {
  const [on, setOn] = useState(false);
  const [position, setPosition] = useState(84);

  return (
    <ServiceExampleFrame
      service="유튜브"
      labels={["선만 있음", "둥근 손잡이"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setPosition(84);
      }}
      status={
        !on
          ? position !== 84
            ? \`막대를 눌러 \${clock(position)}로 옮겼지만, 선만 있어선 끌 수 있다는 걸 알기 어려워요\`
            : "가는 선만 있으면 읽기 전용 막대처럼 보여 끌어서 옮길 수 있는지 알기 어려워요"
          : position !== 84
            ? \`손잡이를 끌어 \${clock(position)}로 옮겼어요\`
            : "둥근 손잡이가 보이면 잡아서 끌 수 있다는 걸 바로 알아요"
      }
    >
      <div className="space-y-2">
        <div className="grid h-20 place-items-center rounded-lg bg-slate-800 text-sm text-white">
          ▶
        </div>
        {on ? (
          <input
            type="range"
            aria-label="재생 위치"
            min={0}
            max={LENGTH}
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            className="block h-3.5 w-full cursor-pointer accent-red-600"
          />
        ) : (
          <div
            role="slider"
            tabIndex={0}
            aria-label="재생 위치"
            aria-valuemin={0}
            aria-valuemax={LENGTH}
            aria-valuenow={position}
            aria-valuetext={clock(position)}
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
              setPosition(Math.round(ratio * LENGTH));
            }}
            onKeyDown={(event) => {
              const next = seekByKey(event.key, position);
              if (next === null) return;
              event.preventDefault();
              setPosition(next);
            }}
            className="relative h-1.5 cursor-pointer rounded-full bg-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-red-600"
              style={{ width: \`\${(position / LENGTH) * 100}%\` }}
            />
          </div>
        )}
        <p className="text-[11px] text-slate-500">{clock(position)} / 3:40</p>
      </div>
    </ServiceExampleFrame>
  );
}

function AffordanceCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "글자만 있음",
        note: "글자만 있어 누를 수 있는지 알기 어려워요",
        content: (
          <>
            <p className="text-sm font-bold">무선 이어폰 89,000원</p>
            <DiffMark label="누를 수 있어 보이지 않음" className="mt-2.5">
              <p className="text-sm text-slate-700">장바구니에 담기</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "버튼 모양",
        note: "도톰한 버튼 모양이 누를 수 있다고 알려 줘요",
        content: (
          <>
            <p className="text-sm font-bold">무선 이어폰 89,000원</p>
            <DiffMark label="눌러 보고 싶은 모양" className="mt-2.5">
              <button
                type="button"
                className="w-full rounded-lg bg-blue-600 py-2 text-center text-xs font-semibold text-white shadow-md"
              >
                장바구니에 담기
              </button>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function AffordanceDemo() {
  return (
    <ExampleCompareTabs
      name="affordance"
      serviceLabel="유튜브 예시"
      serviceDemo={<AffordanceServiceExample />}
      compareDemo={<AffordanceCompare />}
    />
  );
}
`;export{e as default};