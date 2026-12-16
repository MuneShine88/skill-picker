var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "세로 3:4", note: "양옆이 많이 잘립니다" },
  { size: "fit", label: "정사각 1:1", note: "가운데가 남습니다" },
  { size: "wide", label: "가로 16:9", note: "거의 잘리지 않습니다" },
] as const;

const RATIOS: Readonly<Record<SpacingSize, string>> = { tight: "3 / 4", fit: "1", wide: "16 / 9" };

export function AspectRatioDemo() {
  return (
    <SpacingCompare name="aspect-ratio" legend="사진 비율" options={OPTIONS}>
      {(size) => (
        <div
          className="h-40 overflow-hidden rounded-xl bg-sky-100"
          style={{ aspectRatio: RATIOS[size] }}
        >
          <svg
            viewBox="0 0 320 180"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label="강가의 산과 해"
            className="block size-full"
          >
            <rect width="320" height="180" className="fill-sky-100" />
            <circle cx="246" cy="48" r="22" className="fill-amber-300" />
            <path d="M0 130 80 60l70 60 60-44 110 60v44H0Z" className="fill-emerald-600" />
            <rect y="140" width="320" height="40" className="fill-sky-500" />
            <path d="M34 142h40l-8 14H42Z" className="fill-white" />
          </svg>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};