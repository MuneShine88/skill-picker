var e=`import { useState } from "react";

import {
  CaptionSettings,
  type CaptionPreferences,
} from "@/shared/ui/patterns/caption-settings/CaptionSettings";

const LINES: Record<string, string> = {
  ko: "오늘은 성수동 골목을 걸어 볼게요",
  en: "Today we're walking the alleys of Seongsu",
};
const TEXT_SIZE = { small: "text-xs", medium: "text-sm", large: "text-lg" } as const;

export function CaptionSettingsDemo() {
  const [captions, setCaptions] = useState<CaptionPreferences>({
    on: false,
    language: "ko",
    size: "medium",
  });

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="relative flex aspect-video items-end justify-center rounded-lg bg-linear-to-br from-slate-700 to-slate-900 p-4">
        {captions.on ? (
          <p className={\`rounded bg-black/80 px-2 py-0.5 text-white \${TEXT_SIZE[captions.size]}\`}>
            {LINES[captions.language]}
          </p>
        ) : null}
      </div>
      <CaptionSettings
        value={captions}
        onChange={setCaptions}
        languages={[
          { id: "ko", label: "한국어" },
          { id: "en", label: "English" },
        ]}
        labels={{
          captions: "자막",
          language: "언어",
          size: "글자 크기",
          sizes: { small: "작게", medium: "보통", large: "크게" },
        }}
      />
    </div>
  );
}
`;export{e as default};