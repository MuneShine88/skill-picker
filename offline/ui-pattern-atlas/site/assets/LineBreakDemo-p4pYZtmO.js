var e=`import type { CSSProperties } from "react";

import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "글자 단위", note: "word-break: break-all" },
  { size: "fit", label: "단어 단위", note: "word-break: keep-all" },
  { size: "wide", label: "고르게", note: "keep-all, text-wrap: balance" },
] as const;

const BREAKS = {
  tight: { wordBreak: "break-all", textWrap: "wrap" },
  fit: { wordBreak: "keep-all", textWrap: "wrap" },
  wide: { wordBreak: "keep-all", textWrap: "balance" },
} as const satisfies Readonly<Record<SpacingSize, CSSProperties>>;

export function LineBreakDemo() {
  return (
    <SpacingCompare name="line-break" legend="줄을 끊는 자리" options={OPTIONS}>
      {(size) => (
        <p
          className="w-62 rounded-xl bg-white p-4 text-xl leading-8 font-bold"
          style={BREAKS[size]}
        >
          이번 주말 작은 장터에서 만나요
        </p>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};