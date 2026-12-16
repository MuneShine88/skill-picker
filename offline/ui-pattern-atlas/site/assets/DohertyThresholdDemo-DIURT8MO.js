var e=`import { useEffect, useRef, useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function SlackExample() {
  const [fast, setFast] = useState(true);
  const [state, setState] = useState<"idle" | "waiting" | "sent">("idle");
  const timerRef = useRef<number | null>(null);

  function clearPendingTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, []);

  function selectMode(nextFast: boolean) {
    clearPendingTimer();
    setFast(nextFast);
    setState("idle");
  }

  function send() {
    clearPendingTimer();
    if (fast) {
      setState("sent");
      return;
    }
    setState("waiting");
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setState("sent");
    }, 900);
  }

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">슬랙</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col gap-2 justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!fast}
              onClick={() => selectMode(false)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                !fast ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              응답 대기 (0.9초)
            </button>
            <button
              type="button"
              aria-pressed={fast}
              onClick={() => selectMode(true)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                fast ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              즉시 반영 (0.1초)
            </button>
          </div>
          <div className="overflow-hidden rounded-lg border border-purple-200 bg-white text-[11px]">
            <div className="bg-purple-950 px-2 py-1.5 font-bold text-white"># 디자인-리뷰</div>
            <div className="space-y-1 px-2 py-2 text-slate-800">
              <p>
                <b className="mr-1 text-purple-900">지안</b> 내일 10시 어때요?
              </p>
              {state === "waiting" && <p className="text-amber-700">서버 응답 기다리는 중…</p>}
              {state === "sent" && (
                <p>
                  <b className="mr-1 text-teal-800">민수</b> 좋아요!{" "}
                  <span className="text-[9px] text-emerald-700">전송됨</span>
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={send}
            className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 hover:border-teal-600"
            aria-label="메시지 보내기"
          >
            <span>{state === "idle" ? "좋아요!" : "# 디자인-리뷰"}</span>
            <b className="rounded bg-teal-700 px-2 py-0.5 text-white">보내기</b>
          </button>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {state === "waiting"
          ? "0.4초를 넘기면 잠시 멈칫하며 대화 흐름이 끊겨요"
          : state === "sent" && fast
            ? "0.4초 안에 즉시 화면에 나타나 몰입이 이어져요"
            : state === "sent"
              ? "서버 응답이 끝난 뒤에야 메시지가 나타났어요"
              : "전송 버튼을 눌러 반응 차이를 느껴 보세요"}
      </p>
    </div>
  );
}

export function DohertyThresholdDemo() {
  return (
    <ExampleCompareTabs
      name="doherty-threshold"
      serviceLabel="슬랙 예시"
      serviceDemo={<SlackExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "0.4초 초과 대기",
            note: "응답 전까지 화면이 멈춰 있어 다시 눌러야 할지 망설여져요",
            content: (
              <DiffMark label="체감 지연 발생">
                <p className="text-sm font-bold">저장 요청 중…</p>
                <p className="mt-1 text-xs text-slate-500">응답 시간 1.2초 · 화면 정지</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "0.4초 이내 즉시 반응",
            note: "즉시 반영하거나 진행 표시를 바로 띄워 몰입을 유지해요",
            content: (
              <DiffMark label="임계 시간 내 피드백">
                <p className="text-sm font-bold text-emerald-800">저장됨</p>
                <p className="mt-1 text-xs text-slate-600">반응 시간 0.1초 · 백그라운드 동기화</p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};