var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function GitHubPreviewExample() {
  const [newUi, setNewUi] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">깃허브</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="overflow-hidden rounded-lg border border-slate-300 bg-white">
            <div className="flex items-center justify-between bg-slate-900 px-2 py-1.5 text-[11px] text-white">
              <b>atlas / web</b>
              <span>Issues</span>
            </div>
            <div className="px-2 py-1.5 text-[11px]">
              <b className="text-green-700">◉</b> <b>검색 개선</b>{" "}
              <span className="text-slate-500">#42</span>
            </div>
            <div
              className={
                newUi
                  ? "ml-4 border-l-2 border-slate-200 px-2 py-1 text-[10px]"
                  : "border-t border-slate-200 px-2 py-1 text-[11px]"
              }
            >
              <b className="text-green-700">◉</b> 키보드 탐색{" "}
              <span className="text-slate-500">#43</span>
            </div>
          </div>
          <button
            type="button"
            aria-pressed={newUi}
            onClick={() => setNewUi((value) => !value)}
            className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-[11px] font-medium text-white hover:bg-slate-800"
          >
            {newUi ? "이전 화면으로 돌아가기" : "새 화면 체험해 보기"}
          </button>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {newUi
          ? "언제든 이전 화면으로 돌아갈 수 있으면 사용자가 새 기능을 부담 없이 써 봐요"
          : "기존 데이터 유지와 되돌리기 경로를 함께 알려 주면 전환 저항이 줄어요"}
      </p>
    </div>
  );
}

export function StatusQuoBiasDemo() {
  return (
    <ExampleCompareTabs
      name="status-quo-bias"
      serviceLabel="깃허브 예시"
      serviceDemo={<GitHubPreviewExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "전환 부담만 큰 안내",
            note: "바꾸면 무엇이 달라지는지 몰라 지금 설정을 그대로 두게 돼요",
            content: (
              <DiffMark label="변경 영향·복귀 안내 부재">
                <div className="space-y-1 text-xs">
                  <p className="font-medium text-slate-900">새 요금제로 변경하시겠어요?</p>
                  <p className="text-slate-500">현재: 월 12,000원</p>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "차이와 되돌리기 명시",
            note: "절약 금액과 언제든 원래대로 돌아갈 수 있음을 알리면 전환 부담이 줄어요",
            content: (
              <DiffMark label="차이 비교 + 언제든 복귀 가능">
                <div className="space-y-1 text-xs">
                  <p className="font-medium text-slate-900">월 3,000원 절약 · 기능 동일</p>
                  <p className="text-blue-700">언제든 이전 요금제로 바로 복귀 가능</p>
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