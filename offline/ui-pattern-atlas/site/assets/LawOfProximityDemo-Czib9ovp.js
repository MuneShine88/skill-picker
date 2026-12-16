var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function TossAccountExample() {
  const [grouped, setGrouped] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">토스</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!grouped}
              onClick={() => setGrouped(false)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                !grouped ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              균일 간격
            </button>
            <button
              type="button"
              aria-pressed={grouped}
              onClick={() => setGrouped(true)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                grouped ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              여백 묶기
            </button>
          </div>
          <div className={grouped ? "space-y-3" : "space-y-1.5"}>
            <div className="flex items-center justify-between">
              <div className={grouped ? "space-y-0" : "space-y-1.5"}>
                <p className="text-[11px] text-slate-500">토스뱅크 통장</p>
                <p className="font-bold text-slate-900">1,240,000원</p>
              </div>
              <span className="rounded-md bg-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700">
                송금
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className={grouped ? "space-y-0" : "space-y-1.5"}>
                <p className="text-[11px] text-slate-500">모으기 통장</p>
                <p className="font-bold text-slate-900">350,000원</p>
              </div>
              <span className="rounded-md bg-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700">
                채우기
              </span>
            </div>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {grouped
          ? "계좌명과 잔액을 가깝게 두고 계좌 사이를 띄우면 선 없이도 짝이 바로 보여요"
          : "모든 줄 간격이 비슷하면 계좌와 잔액의 경계가 흐려져요"}
      </p>
    </div>
  );
}

export function LawOfProximityDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-proximity"
      serviceLabel="토스 예시"
      serviceDemo={<TossAccountExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "간격이 균일한 배치",
            note: "라벨과 입력칸 사이가 항목 간격과 같아 어느 짝인지 헷갈려요",
            content: (
              <DiffMark label="모든 세로 간격이 동일">
                <div className="space-y-2 text-xs">
                  <p className="text-slate-600">이름</p>
                  <div className="h-6 rounded border border-slate-300 bg-white px-2 leading-6 text-slate-700">
                    김하늘
                  </div>
                  <p className="text-slate-600">이메일</p>
                  <div className="h-6 rounded border border-slate-300 bg-white px-2 leading-6 text-slate-700">
                    sky@example.com
                  </div>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "가까이 묶은 배치",
            note: "관련 요소는 가깝게 두고 다른 항목은 넓게 띄워 그룹이 바로 보여요",
            content: (
              <DiffMark label="짝은 좁게, 항목 사이는 넓게">
                <div className="space-y-3.5 text-xs">
                  <div className="space-y-0.5">
                    <p className="font-medium text-slate-700">이름</p>
                    <div className="h-6 rounded border border-slate-300 bg-white px-2 leading-6 text-slate-800">
                      김하늘
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-medium text-slate-700">이메일</p>
                    <div className="h-6 rounded border border-slate-300 bg-white px-2 leading-6 text-slate-800">
                      sky@example.com
                    </div>
                  </div>
                </div>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};