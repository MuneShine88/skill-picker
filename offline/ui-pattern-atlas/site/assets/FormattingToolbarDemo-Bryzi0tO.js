var e=`import { useState } from "react";

import {
  FormattingToolbar,
  type FormatKey,
} from "@/shared/ui/patterns/formatting-toolbar/FormattingToolbar";

export function FormattingToolbarDemo() {
  const [selected, setSelected] = useState(true);
  const [active, setActive] = useState<Record<FormatKey, boolean>>({
    bold: false,
    italic: false,
    code: false,
  });

  const toggleFormat = (key: FormatKey) => {
    setActive((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="min-h-8">
        {selected ? (
          <FormattingToolbar active={active} onToggle={toggleFormat} />
        ) : (
          <p className="text-xs text-slate-400">강조할 단어를 누르면 서식 툴바가 열려요.</p>
        )}
      </div>

      <p className="text-sm leading-relaxed text-slate-700">
        출시 공지의{" "}
        <button
          type="button"
          onClick={() => setSelected((value) => !value)}
          className={\`rounded px-1 transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none \${
            selected ? "bg-blue-100 text-blue-950" : "hover:bg-slate-100"
          } \${active.bold ? "font-bold" : ""} \${active.italic ? "italic" : ""} \${
            active.code ? "font-mono text-xs" : ""
          }\`}
        >
          핵심 일정
        </button>
        을 다시 확인해 주세요.
      </p>
    </div>
  );
}
`;export{e as default};