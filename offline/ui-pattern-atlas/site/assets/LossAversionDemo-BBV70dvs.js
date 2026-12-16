var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffInline,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function AmazonPrimeExample() {
  const [step, setStep] = useState<"member" | "confirm" | "kept" | "cancelled">("member");

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">아마존 프라임</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        {step === "member" ? (
          <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div>
              <p className="text-xs font-bold text-slate-900">Prime 멤버십 이용 중</p>
              <p className="mt-1 text-[11px] text-slate-600">
                무료 익일 배송 · Prime Video 이용 중
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep("confirm")}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              멤버십 해지 진행
            </button>
          </div>
        ) : step === "confirm" ? (
          <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-amber-200 bg-amber-50/70 p-3">
            <div>
              <p className="text-xs font-bold text-slate-900">해지하면 아래 혜택이 사라져요</p>
              <ul className="mt-1 space-y-0.5 text-[11px] text-amber-900">
                <li>• 무료 익일 배송 혜택 종료</li>
                <li>• Prime Video 시청 권한 종료</li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setStep("kept")}
                className="cursor-pointer rounded-lg border border-amber-500 bg-amber-400 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-300"
              >
                혜택 유지하기
              </button>
              <button
                type="button"
                onClick={() => setStep("cancelled")}
                className="cursor-pointer rounded-lg border border-slate-400 bg-white py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                그래도 해지하기
              </button>
            </div>
          </div>
        ) : step === "cancelled" ? (
          <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div>
              <p className="text-xs font-bold text-slate-900">멤버십 해지가 예약됐어요</p>
              <p className="mt-1 text-[11px] text-slate-600">
                이번 결제 기간이 끝날 때까지는 혜택이 유지돼요
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep("member")}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              다시 보기
            </button>
          </div>
        ) : (
          <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-3">
            <div>
              <p className="text-xs font-bold text-emerald-900">멤버십 혜택을 계속 유지해요</p>
              <p className="mt-1 text-[11px] text-emerald-800">
                무료 익일 배송과 Prime Video가 그대로 유지돼요
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep("member")}
              className="w-full cursor-pointer rounded-lg border border-emerald-300 bg-white py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
            >
              다시 보기
            </button>
          </div>
        )}
      </div>
      <p role="status" className="text-xs text-slate-600">
        {step === "member"
          ? "해지 버튼을 눌러 잃게 되는 혜택 안내를 확인해 보세요"
          : step === "confirm"
            ? "사라지는 혜택을 먼저 보여 주면 해지를 다시 고민하게 돼요"
            : step === "cancelled"
              ? "사라지는 혜택을 확인한 뒤에도 같은 무게의 버튼으로 해지를 마칠 수 있어요"
              : "잃게 될 혜택을 확인한 뒤 멤버십을 유지했어요"}
      </p>
    </div>
  );
}

export function LossAversionDemo() {
  return (
    <ExampleCompareTabs
      name="loss-aversion"
      serviceLabel="아마존 프라임 예시"
      serviceDemo={<AmazonPrimeExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "이득으로 말하기",
            note: "받는 이득으로 말하면 부담 없이 읽혀요",
            content: (
              <DiffMark label="얻는 혜택 중심 표현">
                <p className="text-sm leading-relaxed font-semibold">
                  오늘 <DiffInline>가입하면</DiffInline> 5,000원 쿠폰을{" "}
                  <DiffInline>받아요</DiffInline>
                </p>
              </DiffMark>
            ),
          }}
          right={{
            label: "손실로 말하기",
            note: "같은 쿠폰도 잃는다고 하면 더 크게 느껴져요. 압박하지 않게 쓰세요",
            content: (
              <DiffMark label="놓치는 손실 중심 표현">
                <p className="text-sm leading-relaxed font-semibold">
                  오늘 <DiffInline>가입하지 않으면</DiffInline> 5,000원 쿠폰이{" "}
                  <DiffInline>사라져요</DiffInline>
                </p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};