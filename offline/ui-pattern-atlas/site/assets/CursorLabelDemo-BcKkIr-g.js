var e=`import { useState } from "react";

import { CursorLabel } from "@/shared/ui/patterns/cursor-label/CursorLabel";

const VIDEOS = [
  { id: "bread", title: "식빵 굽기", tone: "from-amber-200 to-orange-500" },
  { id: "coffee", title: "커피 내리기", tone: "from-sky-300 to-indigo-600" },
] as const;

export function CursorLabelDemo() {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <section className="w-full max-w-sm">
      <ul className="grid grid-cols-2 gap-3">
        {VIDEOS.map((video) => (
          <li key={video.id}>
            <CursorLabel label="재생">
              <button
                type="button"
                aria-label={\`\${video.title} 영상 재생\`}
                onClick={() => setPlaying(video.title)}
                className={\`block h-36 w-full rounded-xl bg-linear-to-br focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none \${video.tone}\`}
              />
            </CursorLabel>
            <p className="mt-2 text-sm font-semibold text-slate-900">{video.title}</p>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 min-h-5 text-sm text-slate-600">
        {playing ? \`\${playing} 영상을 재생해요.\` : ""}
      </p>
    </section>
  );
}
`;export{e as default};