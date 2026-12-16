var e=`import { useState } from "react";

import { PlaybackSpeedMenu } from "@/shared/ui/patterns/playback-speed/PlaybackSpeedMenu";

const LENGTH = 480;

function formatSpeed(speed: number) {
  return speed === 1 ? "보통" : \`\${speed}배\`;
}

function formatLeft(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = Math.round(seconds % 60);
  return rest === 0 ? \`\${minutes}분\` : \`\${minutes}분 \${rest}초\`;
}

export function PlaybackSpeedDemo() {
  const [speed, setSpeed] = useState(1);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="grid aspect-video place-items-center rounded-lg bg-linear-to-br from-slate-700 to-slate-900 text-sm font-medium text-white">
        강의 3. 색과 대비
      </div>
      <div className="flex items-center justify-between gap-3">
        <p role="status" className="text-sm text-slate-600">
          {formatSpeed(speed)} 속도로 {formatLeft(LENGTH / speed)} 남음
        </p>
        <PlaybackSpeedMenu
          label="속도"
          value={speed}
          onChange={setSpeed}
          formatSpeed={formatSpeed}
        />
      </div>
    </div>
  );
}
`;export{e as default};