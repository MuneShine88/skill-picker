var e=`import { useState, type KeyboardEvent } from "react";

import { Kbd } from "@/shared/ui/patterns/kbd/Kbd";

const IS_MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent);

export function KbdDemo() {
  const [bold, setBold] = useState(false);
  const [pressed, setPressed] = useState(false);

  function handleKeyDown(event: KeyboardEvent) {
    const modifier = IS_MAC ? event.metaKey : event.ctrlKey;
    if (!modifier || event.key.toLowerCase() !== "b") return;
    event.preventDefault();
    setBold((current) => !current);
    setPressed(true);
  }

  return (
    <div className="w-full max-w-xs space-y-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-pressed={bold}
          aria-keyshortcuts={IS_MAC ? "Meta+B" : "Control+B"}
          onClick={() => setBold((current) => !current)}
          className="rounded-md border border-slate-300 px-2.5 py-1 text-sm font-bold text-slate-800 aria-pressed:bg-slate-100"
        >
          굵게
        </button>
        <Kbd keys={[IS_MAC ? "⌘" : "Ctrl", "B"]} pressed={pressed} />
      </div>
      <textarea
        aria-label="메모"
        defaultValue="회의는 오후 3시에 시작해요"
        onKeyDown={handleKeyDown}
        onKeyUp={() => setPressed(false)}
        rows={3}
        className={\`w-full resize-none rounded-xl border border-slate-300 p-3 text-sm text-slate-900 \${
          bold ? "font-bold" : ""
        }\`}
      />
    </div>
  );
}
`;export{e as default};