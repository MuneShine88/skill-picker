var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "좁게", note: "줄 간격 1.1" },
  { size: "fit", label: "알맞게", note: "줄 간격 1.6" },
  { size: "wide", label: "넓게", note: "줄 간격 2.4" },
] as const;

const SIZES: Readonly<Record<SpacingSize, number>> = { tight: 1.1, fit: 1.6, wide: 2.4 };
const LINES = ["오래 걸은 날에는", "따뜻한 차 한 잔과", "조용한 음악이 좋아요"];

export function LineHeightDemo() {
  return (
    <SpacingCompare name="line-height" legend="줄 간격" options={OPTIONS}>
      {(size) => (
        <p className="bg-blue-100 px-4 text-base" style={{ lineHeight: SIZES[size] }}>
          {LINES.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};