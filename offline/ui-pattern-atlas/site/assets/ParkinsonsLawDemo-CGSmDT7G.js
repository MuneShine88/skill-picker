var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

function ParkinsonsLawServiceExample() {
  const [on, setOn] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <ServiceExampleFrame
      service="구글 캘린더"
      labels={["기본 60분", "기본 30분"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setSaved(false);
      }}
      status={
        !on
          ? "일정 기본 길이가 60분이면 안건 2개짜리 회의도 60분을 다 채워요"
          : saved
            ? "같은 안건 2개를 30분 일정으로 예약했어요"
            : "기본 길이를 30분으로 줄이면 같은 안건 2개도 30분 안에 결정하고 마쳐요"
      }
    >
      <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-slate-900">주간 디자인 리뷰</span>
          <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
            {on ? "30분 슬롯" : "60분 슬롯"}
          </span>
        </div>
        {!on ? (
          <>
            <p className="text-[11px] font-medium text-slate-700">오후 2:00 – 3:00 (60분)</p>
            <p className="text-[11px] text-slate-500">안건 2개 · 시안 검토, 출시 일정</p>
          </>
        ) : saved ? (
          <p className="rounded-md bg-blue-50 px-2 py-1.5 text-[11px] font-semibold text-blue-800">
            오후 2:00 – 2:30 · 예약 완료
          </p>
        ) : (
          <>
            <p className="text-[11px] font-medium text-slate-700">오후 2:00 – 2:30 (30분)</p>
            <button
              type="button"
              onClick={() => setSaved(true)}
              className="w-full cursor-pointer rounded bg-blue-600 px-2 py-1 text-[11px] font-semibold text-white"
            >
              30분 일정 저장
            </button>
          </>
        )}
      </div>
    </ServiceExampleFrame>
  );
}

export function ParkinsonsLawDemo() {
  return (
    <ExampleCompareTabs
      name="parkinsons-law"
      serviceLabel="구글 캘린더 예시"
      serviceDemo={<ParkinsonsLawServiceExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "시간 제한이 넉넉함",
            note: "여유 시간이 길면 잡담과 세부 수정으로 60분을 다 채워요",
            content: (
              <DiffMark label="60분 슬롯 · 안건 2개">
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-800">주간 디자인 리뷰</p>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                      60분 배정
                    </span>
                  </div>
                  <p>오후 2:00 – 3:00 · 안건 2개</p>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "짧은 타임박스 설정",
            note: "기본 시간을 30분으로 줄여 두면 핵심 안건만 빠르게 결정하고 마쳐요",
            content: (
              <DiffMark label="30분 슬롯 · 같은 안건 2개">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-900">주간 디자인 리뷰</p>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      30분 배정
                    </span>
                  </div>
                  <p className="text-slate-600">오후 2:00 – 2:30 · 안건 2개</p>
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