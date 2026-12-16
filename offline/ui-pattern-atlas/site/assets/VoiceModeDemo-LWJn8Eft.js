var e=`import { useEffect, useState } from "react";

import { VoiceModePanel, type VoiceModePhase } from "@/shared/ui/patterns/voice-mode/VoiceMode";

const TRANSCRIPT = "내일 서울 날씨 알려 줘";
const REPLY = "내일은 맑고 최고 18도예요.";

export function VoiceModeDemo() {
  const [phase, setPhase] = useState<VoiceModePhase>("idle");

  useEffect(() => {
    if (phase === "listening") {
      const timer = window.setTimeout(() => setPhase("thinking"), 1000);
      return () => window.clearTimeout(timer);
    }
    if (phase === "thinking") {
      const timer = window.setTimeout(() => setPhase("speaking"), 900);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [phase]);

  return (
    <div className="grid w-full max-w-xs gap-2">
      <VoiceModePanel
        phase={phase}
        transcript={phase === "listening" || phase === "thinking" ? TRANSCRIPT : undefined}
        reply={phase === "speaking" ? REPLY : undefined}
        onStart={() => setPhase("listening")}
        onStop={() => setPhase("idle")}
      />
      <p className="sr-only">말하기 시작을 누르면 듣는 중, 생각하는 중, 말하는 중으로 전환돼요.</p>
    </div>
  );
}
`;export{e as default};