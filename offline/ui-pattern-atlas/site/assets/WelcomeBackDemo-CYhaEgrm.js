var e=`import { useState } from "react";

import { WelcomeBack } from "@/shared/ui/patterns/welcome-back/WelcomeBack";

const RESUME = { title: "강의 3. 색과 대비", detail: "4:12부터" };

export function WelcomeBackDemo() {
  const [view, setView] = useState<"card" | "playing" | "closed">("card");

  if (view === "playing") {
    return (
      <div className="w-full max-w-80 space-y-2 rounded-2xl bg-slate-900 p-5 text-white">
        <p className="text-sm font-medium">{RESUME.title}</p>
        <p className="text-xs text-slate-300">{RESUME.detail} 재생 중</p>
        <div className="h-1 rounded-full bg-slate-700">
          <div className="h-1 w-1/3 rounded-full bg-white" />
        </div>
      </div>
    );
  }

  if (view === "closed") {
    return (
      <button
        type="button"
        onClick={() => setView("card")}
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:border-slate-900"
      >
        안내 다시 보기
      </button>
    );
  }

  return (
    <div className="w-full max-w-80">
      <WelcomeBack
        greeting="다시 오셨네요, 김하늘 님"
        subtitle="지난 방문 뒤로 달라진 점이에요"
        changes={["새 강의 2개가 올라왔어요", "남긴 질문에 답변이 달렸어요"]}
        resume={RESUME}
        labels={{ resume: "이어 보기", dismiss: "닫기" }}
        onResume={() => setView("playing")}
        onDismiss={() => setView("closed")}
      />
    </div>
  );
}
`;export{e as default};