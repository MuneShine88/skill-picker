var e=`import { useCallback, useState } from "react";

import { UpNext } from "@/shared/ui/patterns/autoplay-next/UpNext";

const NEXT = "망원 한강공원 산책";

export function AutoplayNextDemo() {
  const [stage, setStage] = useState<"ended" | "playing" | "stopped">("ended");
  const [autoplay, setAutoplay] = useState(true);
  const play = useCallback(() => setStage("playing"), []);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="relative grid aspect-video place-items-center overflow-hidden rounded-lg bg-linear-to-br from-slate-700 to-slate-900 text-sm text-white">
        {stage === "playing" ? (
          <p className="font-medium">재생 중: {NEXT}</p>
        ) : (
          <p className="absolute top-3 left-3 text-slate-300">성수동 골목 산책 · 끝</p>
        )}
        {stage === "ended" ? (
          <UpNext
            key={String(autoplay)}
            title={NEXT}
            autoplay={autoplay}
            onPlay={play}
            onCancel={() => setStage("stopped")}
            labels={{
              heading: "다음 동영상",
              countdown: (seconds) => \`\${seconds}초 후 재생\`,
              play: "지금 재생",
              cancel: "취소",
            }}
          />
        ) : null}
      </div>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-slate-700">
          <input
            type="checkbox"
            checked={autoplay}
            onChange={(event) => setAutoplay(event.target.checked)}
          />
          자동 재생
        </label>
        {stage === "ended" ? null : (
          <button
            type="button"
            onClick={() => setStage("ended")}
            className="text-slate-500 underline"
          >
            처음 영상 끝으로
          </button>
        )}
      </div>
    </div>
  );
}
`;export{e as default};