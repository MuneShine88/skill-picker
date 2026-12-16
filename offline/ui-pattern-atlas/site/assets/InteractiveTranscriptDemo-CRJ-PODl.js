var e=`import { InteractiveTranscript } from "@/shared/ui/patterns/interactive-transcript/InteractiveTranscript";

const CUES = [
  { start: 0, text: "안녕하세요, 오늘은 화면 설계 이야기를 나눠 볼게요." },
  { start: 6, text: "처음 맡았던 프로젝트는 예약 앱이었어요." },
  { start: 12, text: "사람들이 날짜를 고르다 자꾸 멈추더라고요." },
  { start: 18, text: "그래서 가격을 달력에 바로 보여 주기로 했죠." },
  { start: 25, text: "빈 시간이 없을 때의 화면도 다시 만들었어요." },
  { start: 32, text: "문구 하나가 문의를 절반으로 줄였어요." },
  { start: 40, text: "접근성 검토는 꼭 하라고 말하고 싶어요." },
];

export function InteractiveTranscriptDemo() {
  return (
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-base font-semibold text-slate-900">디자이너 인터뷰</h3>
      <InteractiveTranscript
        cues={CUES}
        duration={48}
        labels={{
          play: "재생",
          pause: "일시정지",
          transcript: "스크립트",
          follow: "현재 문장으로",
        }}
      />
    </section>
  );
}
`;export{e as default};