var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState<0 | 1 | 2>(0);

  if (step === 2) {
    return (
      <>
        <p className="text-sm font-bold">주변 맛집 12곳</p>
        <DiffMark label="설치해야만 볼 수 있음" className="mt-2.5">
          <p
            role="status"
            className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800"
          >
            앱 스토어로 이동했어요 · 목록은 아직 못 봤어요
          </p>
        </DiffMark>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">주변 맛집 12곳</p>
        <DiffMark label="설치해야만 볼 수 있음" className="mt-2.5">
          <p role="status" className="text-xs text-slate-600">
            목록을 보려면 앱을 설치해 주세요
          </p>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-2 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
          >
            앱 설치하기
          </button>
        </DiffMark>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">주변 맛집 12곳</p>
      <DiffMark label="설치해야만 볼 수 있음" className="mt-2.5">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
        >
          목록 보기
        </button>
      </DiffMark>
    </>
  );
}

function FairSide() {
  const [selected, setSelected] = useState<string | null>(null);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [appOpened, setAppOpened] = useState(false);

  return (
    <>
      <p className="text-sm font-bold">주변 맛집 12곳</p>
      {selected ? (
        <div className="mt-1.5">
          <p
            role="status"
            className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800"
          >
            {selected} 정보를 열었어요
          </p>
          <button
            type="button"
            onClick={() => {
              setSelected(null);
              setAppOpened(false);
              setBannerOpen(true);
            }}
            className="mt-1.5 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
          >
            다시 해 보기
          </button>
        </div>
      ) : (
        <div className="mt-1.5 text-sm">
          <button
            type="button"
            onClick={() => setSelected("성수 칼국수")}
            className="block w-full cursor-pointer rounded-md px-1 py-1 text-left hover:bg-slate-50"
          >
            성수 칼국수 · 도보 4분
          </button>
          <button
            type="button"
            onClick={() => setSelected("망원 덮밥집")}
            className="block w-full cursor-pointer rounded-md px-1 py-1 text-left hover:bg-slate-50"
          >
            망원 덮밥집 · 도보 9분
          </button>
        </div>
      )}
      {bannerOpen ? (
        <DiffMark label="목록은 그대로, 앱은 권유만" className="mt-2">
          {appOpened ? (
            <p role="status" className="text-xs font-medium text-emerald-800">
              앱으로 길 안내를 열었어요
            </p>
          ) : (
            <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
              <span>앱에서 길 안내도 받아 보세요</span>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => setAppOpened(true)}
                  className="cursor-pointer rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700"
                >
                  앱 열기
                </button>
                <button
                  type="button"
                  onClick={() => setBannerOpen(false)}
                  className="cursor-pointer rounded-md px-1.5 py-1 text-xs text-slate-500 hover:text-slate-800"
                >
                  닫기
                </button>
              </div>
            </div>
          )}
        </DiffMark>
      ) : (
        <div className="mt-2 flex items-center justify-between gap-2">
          <p role="status" className="text-xs text-slate-500">
            앱 권유 배너를 닫았어요
          </p>
          <button
            type="button"
            onClick={() => {
              setBannerOpen(true);
              setAppOpened(false);
            }}
            className="cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
          >
            다시 해 보기
          </button>
        </div>
      )}
    </>
  );
}

export function ForcedActionDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "목록을 보려면 앱부터 설치해야 해요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "보려던 목록을 먼저 보여 주고 앱은 고를 수 있게 권해요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};