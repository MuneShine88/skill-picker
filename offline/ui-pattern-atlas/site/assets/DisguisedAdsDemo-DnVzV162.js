var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [outcome, setOutcome] = useState<"idle" | "ad" | "file">("idle");

  if (outcome !== "idle") {
    return (
      <>
        <p className="text-sm font-bold">회의록.pdf</p>
        <DiffMark label="광고가 진짜 버튼처럼 위장" className="mt-2.5">
          {outcome === "ad" ? (
            <p
              role="status"
              className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800"
            >
              광고 페이지로 이동했어요 · 파일은 받지 못했어요
            </p>
          ) : (
            <p
              role="status"
              className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              작은 링크를 찾아 회의록.pdf를 받았어요
            </p>
          )}
        </DiffMark>
        <button
          type="button"
          onClick={() => setOutcome("idle")}
          className="mt-2 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
        >
          다시 해 보기
        </button>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">회의록.pdf</p>
      <DiffMark label="광고가 진짜 버튼처럼 위장" className="mt-2.5">
        <button
          type="button"
          onClick={() => setOutcome("ad")}
          className="w-full cursor-pointer rounded-lg bg-emerald-600 py-2.5 text-sm font-bold text-white"
        >
          다운로드
        </button>
        <button
          type="button"
          onClick={() => setOutcome("file")}
          className="mt-1 block cursor-pointer text-[11px] text-slate-400 underline"
        >
          파일 받기 (2.1MB)
        </button>
      </DiffMark>
    </>
  );
}

function FairSide() {
  const [outcome, setOutcome] = useState<"idle" | "file" | "ad">("idle");

  return (
    <>
      <p className="text-sm font-bold">회의록.pdf</p>
      {outcome === "idle" ? (
        <button
          type="button"
          onClick={() => setOutcome("file")}
          className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
        >
          다운로드 (2.1MB)
        </button>
      ) : (
        <div className="mt-2.5">
          <p
            role="status"
            className={\`rounded-lg px-2.5 py-1.5 text-xs font-semibold \${
              outcome === "file" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-700"
            }\`}
          >
            {outcome === "file"
              ? "회의록.pdf를 받았어요"
              : "광고 표시를 보고 클라우드 광고를 열었어요"}
          </p>
          <button
            type="button"
            onClick={() => setOutcome("idle")}
            className="mt-1.5 cursor-pointer text-xs font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900"
          >
            다시 해 보기
          </button>
        </div>
      )}
      <DiffMark label="광고 라벨·영역 분리" className="mt-2">
        <aside aria-label="광고">
          <button
            type="button"
            onClick={() => setOutcome("ad")}
            className="w-full cursor-pointer text-left text-xs text-slate-600 hover:text-slate-900"
          >
            <span className="mr-1 rounded bg-slate-200 px-1 text-[10px] font-bold text-slate-700">
              광고
            </span>{" "}
            클라우드 저장 공간 100GB
          </button>
        </aside>
      </DiffMark>
    </>
  );
}

export function DisguisedAdsDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "광고가 진짜 다운로드 버튼처럼 보여요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "광고에는 광고라고 표시하고 따로 둬요",
        content: <FairSide />,
      }}
    />
  );
}
`;export{e as default};