var e=`import { useState } from "react";

import { Halftone } from "@/shared/ui/patterns/halftone/Halftone";

const MODES = [
  ["halftone", "하프톤"],
  ["original", "원본"],
] as const;

function Hills() {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label="겹겹이 이어진 산" className="block w-full">
      <rect width="320" height="180" className="fill-slate-100" />
      <circle cx="232" cy="56" r="26" className="fill-white" />
      <path d="M0 110 70 64l60 34 66-52 64 46 60-24v112H0Z" className="fill-slate-400" />
      <path d="M0 146 84 100l70 36 72-30 94 34v40H0Z" className="fill-slate-500" />
      <path d="M0 168 110 138l96 22 114-20v40H0Z" className="fill-slate-700" />
    </svg>
  );
}

export function HalftoneDemo() {
  const [mode, setMode] = useState<"halftone" | "original">("halftone");
  return (
    <section className="grid w-full max-w-sm gap-3">
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">
        <legend className="sr-only">사진 보기</legend>
        {MODES.map(([value, label]) => (
          <label
            key={value}
            className="flex-1 cursor-pointer rounded-md py-1.5 text-center has-checked:bg-white has-checked:font-semibold has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
          >
            <input
              type="radio"
              name="halftone-mode"
              className="sr-only"
              checked={mode === value}
              onChange={() => setMode(value)}
            />
            {label}
          </label>
        ))}
      </fieldset>
      {mode === "halftone" ? (
        <Halftone>
          <Hills />
        </Halftone>
      ) : (
        <div className="overflow-hidden rounded-xl">
          <Hills />
        </div>
      )}
    </section>
  );
}
`;export{e as default};