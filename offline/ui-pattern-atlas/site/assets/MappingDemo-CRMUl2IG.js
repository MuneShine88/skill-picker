var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

function MappingServiceExample() {
  const [on, setOn] = useState(false);
  const [volume, setVolume] = useState(60);

  return (
    <ServiceExampleFrame
      service="스포티파이"
      labels={["단계 숫자", "가로 막대"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setVolume(60);
      }}
      status={
        !on
          ? "단계 숫자만 보면 얼마나 커질지 그려지지 않아요"
          : volume > 60
            ? "오른쪽으로 끈 만큼 소리가 커졌어요"
            : volume < 60
              ? "왼쪽으로 끈 만큼 소리가 작아졌어요"
              : "오른쪽으로 끌수록 커져서 손 움직임과 결과가 바로 이어져요"
      }
    >
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="size-10 rounded bg-linear-to-br from-emerald-300 to-teal-500" />
          <div>
            <p className="font-semibold text-slate-900">출근길 플레이리스트</p>
            <p className="text-[11px] text-slate-500">재생 중</p>
          </div>
        </div>
        {on ? (
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <span>작게</span>
            <input
              type="range"
              aria-label="음량"
              min={0}
              max={100}
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              className="h-3 flex-1 cursor-pointer accent-emerald-600"
            />
            <span>크게</span>
          </div>
        ) : (
          <label className="flex items-center gap-2 rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
            음량 단계:
            <select
              value={Math.round(volume / 20)}
              onChange={(event) => setVolume(Number(event.target.value) * 20)}
              className="bg-transparent"
            >
              {[1, 2, 3, 4, 5].map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </label>
        )}
      </div>
    </ServiceExampleFrame>
  );
}

const ROOMS = ["창가", "소파", "주방", "현관"] as const;

function RoomFloorplan({ lit }: { readonly lit: number }) {
  return (
    <div className="grid grid-cols-2 gap-1 rounded-md border border-slate-200 bg-slate-50 p-1 text-[10px]">
      {ROOMS.map((room, index) => (
        <span
          key={room}
          className={\`flex items-center justify-center gap-0.5 rounded py-0.5 font-medium \${
            lit === index
              ? "bg-amber-100 text-amber-900 ring-1 ring-amber-300"
              : "bg-white text-slate-500"
          }\`}
        >
          <span
            aria-hidden="true"
            className={\`size-1.5 rounded-full \${lit === index ? "bg-amber-500" : "bg-slate-300"}\`}
          />
          {room}
        </span>
      ))}
    </div>
  );
}

function MappingCompare() {
  const [leftLit, setLeftLit] = useState(0);
  const [rightLit, setRightLit] = useState(0);

  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "일렬 배치 (1×4)",
        note: "방은 2×2인데 스위치가 한 줄이라 어느 조명인지 외워야 해요",
        content: (
          <div className="space-y-1.5">
            <RoomFloorplan lit={leftLit} />
            <DiffMark label="방 배치와 다른 일렬 스위치">
              <div className="grid grid-cols-4 gap-1">
                {ROOMS.map((room, index) => (
                  <button
                    key={room}
                    type="button"
                    aria-label={\`\${room} 조명\`}
                    aria-pressed={leftLit === index}
                    onClick={() => setLeftLit(index)}
                    className={\`cursor-pointer rounded border py-1 text-center text-[11px] font-medium \${
                      leftLit === index
                        ? "border-amber-400 bg-amber-50 text-amber-900"
                        : "border-slate-300 bg-white text-slate-700"
                    }\`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </DiffMark>
          </div>
        ),
      }}
      right={{
        label: "실제 위치대로 (2×2)",
        note: "방 배치와 똑같이 2×2로 놓으면 눌러 보지 않아도 위치가 대응돼요",
        content: (
          <div className="grid grid-cols-2 items-center gap-2">
            <RoomFloorplan lit={rightLit} />
            <DiffMark label="방과 같은 2×2 스위치">
              <div className="grid grid-cols-2 gap-1 rounded border border-dashed border-slate-300 p-1">
                {ROOMS.map((room, index) => (
                  <button
                    key={room}
                    type="button"
                    aria-label={\`\${room} 조명\`}
                    aria-pressed={rightLit === index}
                    onClick={() => setRightLit(index)}
                    className={\`cursor-pointer rounded border py-0.5 text-center text-[11px] font-medium \${
                      rightLit === index
                        ? "border-amber-400 bg-amber-50 text-amber-900"
                        : "border-slate-300 bg-white text-slate-700"
                    }\`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </DiffMark>
          </div>
        ),
      }}
    />
  );
}

export function MappingDemo() {
  return (
    <ExampleCompareTabs
      name="mapping"
      serviceLabel="스포티파이 예시"
      serviceDemo={<MappingServiceExample />}
      compareDemo={<MappingCompare />}
    />
  );
}
`;export{e as default};