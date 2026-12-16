var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "좁게", note: "마진 4px" },
  { size: "fit", label: "알맞게", note: "마진 16px" },
  { size: "wide", label: "넓게", note: "마진 48px" },
] as const;

const SIZES: Readonly<Record<SpacingSize, number>> = { tight: 4, fit: 16, wide: 48 };

export function MarginDemo() {
  return (
    <SpacingCompare name="margin" legend="바깥 여백" options={OPTIONS}>
      {(size) => (
        <div className="w-56">
          <p className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm">한강 산책</p>
          <div aria-hidden="true" className="bg-blue-200" style={{ height: SIZES[size] }} />
          <p className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm">
            서울숲 피크닉
          </p>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};