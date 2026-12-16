var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function KakaoBankPasteExample() {
  const [pasted, setPasted] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">카카오뱅크</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="space-y-1">
            <p className="text-[11px] text-slate-500">받는 계좌번호</p>
            <p
              className={\`rounded-lg border px-2.5 py-2 font-mono \${
                pasted
                  ? "border-emerald-300 bg-white text-slate-900"
                  : "border-slate-200 bg-white text-slate-400"
              }\`}
            >
              {pasted ? "3333012345678" : "계좌번호 입력"}
            </p>
            {pasted ? (
              <p className="text-[11px] font-medium text-emerald-700">
                하이픈과 문자를 빼고 계좌번호만 인식했어요
              </p>
            ) : (
              <p className="text-[11px] text-slate-500">복사한 문구: 카카오 3333-01-2345678</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setPasted((value) => !value)}
            className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-[11px] font-medium text-white hover:bg-slate-800"
          >
            {pasted ? "입력 칸 비우기" : "계좌번호 붙여넣기"}
          </button>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {pasted
          ? "복사한 문구에 하이픈·공백이 섞여 있어도 오류 없이 계좌번호만 자동으로 정리해요"
          : "계좌번호 붙여넣기를 눌러 유연한 입력 정리를 확인해 보세요"}
      </p>
    </div>
  );
}

export function PostelsLawDemo() {
  return (
    <ExampleCompareTabs
      name="postels-law"
      serviceLabel="카카오뱅크 예시"
      serviceDemo={<KakaoBankPasteExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "엄격한 입력 거절",
            note: "하이픈이나 공백만 넣어도 오류를 띄워 사용자가 다시 고쳐야 해요",
            content: (
              <DiffMark label="형식이 조금만 달라도 오류">
                <div className="space-y-1 text-xs">
                  <p className="rounded border border-rose-300 bg-white px-2 py-1 font-mono text-slate-800">
                    010-1234-5678
                  </p>
                  <p className="text-[11px] text-rose-700">숫자만 입력해 주세요 (하이픈 불가)</p>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "유연하게 받아 정규화",
            note: "다양한 입력을 너그럽게 받고 시스템이 표준 형식으로 정리해요",
            content: (
              <DiffMark label="하이픈·공백 자동 정리">
                <div className="space-y-1 text-xs">
                  <p className="rounded border border-emerald-300 bg-white px-2 py-1 font-mono text-slate-800">
                    010-1234-5678
                  </p>
                  <p className="text-[11px] text-emerald-700">저장 형식: 01012345678 (자동 정리)</p>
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