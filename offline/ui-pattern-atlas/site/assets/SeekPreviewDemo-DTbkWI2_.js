var e=`import { useState } from "react";

import { SeekPreview, type Chapter } from "@/shared/ui/patterns/seek-preview/SeekPreview";

const CHAPTERS: Chapter[] = [
  { start: 0, title: "도입" },
  { start: 40, title: "재료 손질" },
  { start: 120, title: "볶기" },
  { start: 240, title: "담기" },
];
// Stand-ins for video stills: one colour per chapter.
const STILLS: Record<string, string> = {
  도입: "bg-slate-500",
  "재료 손질": "bg-emerald-600",
  볶기: "bg-orange-600",
  담기: "bg-sky-600",
};

export function SeekPreviewDemo() {
  const [time, setTime] = useState(0);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="grid aspect-video place-items-center rounded-lg bg-linear-to-br from-slate-700 to-slate-900 text-sm font-medium text-white">
        김치볶음밥 만들기
      </div>
      <SeekPreview
        label="재생 위치"
        value={time}
        onChange={setTime}
        duration={300}
        chapters={CHAPTERS}
        renderPreview={(_time, chapter) => (
          <div className={\`aspect-video w-full rounded-sm \${STILLS[chapter.title]}\`} />
        )}
      />
    </div>
  );
}
`;export{e as default};