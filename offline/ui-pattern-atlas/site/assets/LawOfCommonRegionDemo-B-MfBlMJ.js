var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function NaverMapCardExample() {
  const [boxed, setBoxed] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">네이버 지도</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!boxed}
              onClick={() => setBoxed(false)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                !boxed ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              경계 없음
            </button>
            <button
              type="button"
              aria-pressed={boxed}
              onClick={() => setBoxed(true)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                boxed ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              카드 영역 분리
            </button>
          </div>
          <div className="overflow-hidden rounded-lg bg-emerald-50 text-[11px]">
            <div className="relative flex h-7 items-center justify-center overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-9 w-2 -skew-x-12 bg-white"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-4 h-1.5 -rotate-3 bg-white"
              />
              <b className="relative rounded-full bg-emerald-700 px-2 text-white">
                ● 성수 로스터리
              </b>
            </div>
            <div className="rounded-t-lg border-t border-slate-200 bg-slate-100 px-2 py-1.5">
              <div className="mx-auto mb-1 h-0.5 w-6 rounded-full bg-slate-300" />
              <div
                className={
                  boxed
                    ? "rounded border border-slate-200 bg-white px-2 py-1"
                    : "border border-transparent px-2 py-1"
                }
              >
                <b>성수 로스터리</b>
                <span className="ml-2 text-[10px] text-emerald-700">영업 중 · 21:00 마감</span>
              </div>
              <div
                className={
                  boxed
                    ? "mt-1 rounded border border-slate-200 bg-white px-2 py-1"
                    : "mt-1 border border-transparent px-2 py-1"
                }
              >
                <p className="flex items-center justify-between">
                  <b>도보 길찾기</b>
                  <span className="text-emerald-700">6분</span>
                </p>
                <p className="mt-0.5 text-[10px] text-slate-600">
                  출발 · 성수역 3번 출구 → 도착 · 성수 로스터리
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {boxed
          ? "장소 정보와 길찾기를 각각 카드로 묶으면 밀도 높은 화면에서도 역할이 뚜렷해요"
          : "경계 없이 텍스트만 쌓으면 어느 설명이 어느 항목에 속하는지 읽기 어려워요"}
      </p>
    </div>
  );
}

export function LawOfCommonRegionDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-common-region"
      serviceLabel="네이버 지도 예시"
      serviceDemo={<NaverMapCardExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "영역 구분 없음",
            note: "배송지와 결제 금액이 한 덩어리로 섞여 경계가 불분명해요",
            content: (
              <DiffMark label="테두리·배경 경계 부재">
                <div className="space-y-1 text-xs text-slate-700">
                  <p className="font-medium text-slate-900">서울시 성동구</p>
                  <p className="text-slate-500">문 앞에 놓아주세요</p>
                  <p className="font-medium text-slate-900">결제 금액 32,000원</p>
                  <p className="text-slate-500">무료배송 적용</p>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "공통 영역으로 묶음",
            note: "같은 성격의 정보를 카드 경계 안에 담아 한눈에 분리해요",
            content: (
              <DiffMark label="배송과 결제를 별도 상자로 분리">
                <div className="space-y-2 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-white p-2">
                    <p className="font-medium text-slate-900">서울시 성동구</p>
                    <p className="text-[11px] text-slate-500">문 앞에 놓아주세요</p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-2">
                    <p className="font-medium text-slate-900">결제 금액 32,000원</p>
                    <p className="text-[11px] text-slate-500">무료배송 적용</p>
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