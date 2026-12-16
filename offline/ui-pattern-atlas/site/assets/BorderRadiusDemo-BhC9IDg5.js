var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "각지게", note: "바깥 0px, 안쪽 0px" },
  { size: "fit", label: "알맞게", note: "바깥 16px, 안쪽 8px" },
  { size: "wide", label: "둥글게", note: "바깥 40px, 안쪽 32px" },
] as const;

const RADII: Readonly<Record<SpacingSize, readonly [outer: number, inner: number]>> = {
  tight: [0, 0],
  fit: [16, 8],
  wide: [40, 32],
};

export function BorderRadiusDemo() {
  return (
    <SpacingCompare name="border-radius" legend="모서리 둥글기" options={OPTIONS}>
      {(size) => (
        <div
          className="grid w-56 gap-2 border border-slate-200 bg-white p-2"
          style={{ borderRadius: RADII[size][0] }}
        >
          <div
            className="h-24 bg-linear-to-br from-amber-200 to-orange-400"
            style={{ borderRadius: RADII[size][1] }}
          />
          <p
            className="bg-blue-600 py-2 text-center font-semibold text-white"
            style={{ borderRadius: RADII[size][1] }}
          >
            예약하기
          </p>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};