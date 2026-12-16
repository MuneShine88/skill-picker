var e=`import { useState } from "react";

import { InlineAiCommand } from "@/shared/ui/patterns/inline-ai/InlineAi";

const ORIGINAL = "내일 회의는 자료 준비가 필요하므로 미리 공유 부탁드립니다.";
const SUGGESTIONS: Readonly<Record<string, string>> = {
  polish: "내일 회의 자료를 미리 공유해 주세요.",
  shorten: "내일 회의 자료 사전 공유 요청",
};

const ACTIONS = [
  { id: "polish", label: "문장 다듬기" },
  { id: "shorten", label: "한 줄 요약" },
] as const;

export function InlineAiDemo() {
  const [text, setText] = useState(ORIGINAL);
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const preview = selectedId ? SUGGESTIONS[selectedId] : undefined;

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-sm leading-relaxed text-slate-800">{text}</p>
      <InlineAiCommand
        open={open}
        actions={ACTIONS}
        preview={preview}
        onOpen={() => {
          setOpen(true);
          setSelectedId(null);
        }}
        onSelect={(id) => setSelectedId(id)}
        onApply={() => {
          if (preview) setText(preview);
          setOpen(false);
          setSelectedId(null);
        }}
        onCancel={() => {
          setOpen(false);
          setSelectedId(null);
        }}
      />
      <p className="sr-only">AI 요청으로 문장을 바로 적용하거나 취소할 수 있어요.</p>
    </div>
  );
}
`;export{e as default};