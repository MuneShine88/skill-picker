var e=`import { useEffect, useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const APPS = [
  { name: "메모", color: "bg-amber-300", selected: true },
  { name: "사진", color: "bg-rose-400", selected: false },
  { name: "지도", color: "bg-emerald-400", selected: true },
  { name: "날씨", color: "bg-sky-400", selected: false },
] as const;

function LawOfCommonFateServiceExample() {
  const [on, setOn] = useState(false);
  const [moved, setMoved] = useState(false);

  return (
    <ServiceExampleFrame
      service="애플 iOS"
      labels={["하나만 이동", "묶음 동시 이동"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setMoved(false);
      }}
      status={
        !on
          ? "메모만 움직여 함께 고른 지도도 같이 옮겨지는지 알 수 없어요"
          : moved
            ? "메모·지도만 같은 방향으로 함께 움직여 표시 없이도 한 묶음으로 보여요"
            : "함께 옮기기를 누르면 고른 앱 2개만 같은 방향·속도로 움직여요"
      }
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-slate-900">선택 2개 · 메모, 지도</span>
          {on ? (
            <button
              type="button"
              onClick={() => setMoved((current) => !current)}
              className="cursor-pointer rounded bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white"
            >
              {moved ? "제자리로" : "함께 옮기기"}
            </button>
          ) : (
            <span className="text-slate-500">메모만 이동 중</span>
          )}
        </div>
        <div className="grid grid-cols-4 gap-2 pt-1.5">
          {APPS.map((app) => {
            const lifted = on ? app.selected && moved : app.name === "메모";
            return (
              <div
                key={app.name}
                className={\`grid justify-items-center gap-0.5 text-[10px] text-slate-700 transition-transform duration-500 \${
                  lifted ? "translate-x-3 -translate-y-3" : ""
                }\`}
              >
                <span className={\`size-9 rounded-lg \${app.color} \${lifted ? "shadow-md" : ""}\`} />
                <span>{app.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </ServiceExampleFrame>
  );
}

const PHOTOS_SELECTED = [true, false, true, false] as const;

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

/** Moves the picked photos out and back every 1.2s; with reduced motion they rest moved. */
function PhotoDrag({ follow }: { readonly follow: "one" | "both" }) {
  const [moved, setMoved] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = window.setInterval(() => setMoved((value) => !value), 1200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-4 gap-1.5 pt-3">
      {PHOTOS_SELECTED.map((selected, index) => {
        const moving = moved && selected && (follow === "both" || index === 0);
        return (
          <div
            key={index}
            className={\`h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 transition-transform duration-500 \${
              selected ? "ring-2 ring-blue-600" : ""
            } \${moving ? "translate-x-3 -translate-y-3 shadow-lg" : ""}\`}
          />
        );
      })}
    </div>
  );
}

function LawOfCommonFateCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "하나만 움직임",
        note: "고른 사진 중 하나만 따라와 나머지도 옮겨지는지 헷갈려요",
        content: (
          <>
            <p className="text-xs text-slate-500">사진 2장 선택</p>
            <DiffMark label="한 장만 움직임" className="mt-2.5">
              <PhotoDrag follow="one" />
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">1장만 따라 움직여요</p>
          </>
        ),
      }}
      right={{
        label: "함께 움직임",
        note: "고른 사진이 같은 방향·속도로 함께 움직여 한 묶음으로 보여요",
        content: (
          <>
            <p className="text-xs text-slate-500">사진 2장 선택</p>
            <DiffMark label="고른 사진이 함께 움직임" className="mt-2.5">
              <PhotoDrag follow="both" />
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">2장을 함께 옮기는 중</p>
          </>
        ),
      }}
    />
  );
}

export function LawOfCommonFateDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-common-fate"
      serviceLabel="애플 iOS 예시"
      serviceDemo={<LawOfCommonFateServiceExample />}
      compareDemo={<LawOfCommonFateCompare />}
    />
  );
}
`;export{e as default};