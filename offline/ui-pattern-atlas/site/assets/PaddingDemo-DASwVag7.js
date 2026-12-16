var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "좁게", note: "패딩 4px" },
  { size: "fit", label: "알맞게", note: "패딩 16px" },
  { size: "wide", label: "넓게", note: "패딩 36px" },
] as const;

const SIZES: Readonly<Record<SpacingSize, number>> = { tight: 4, fit: 16, wide: 36 };

export function PaddingDemo() {
  return (
    <SpacingCompare name="padding" legend="안쪽 여백" options={OPTIONS}>
      {(size) => (
        <div className="rounded-xl bg-blue-200" style={{ padding: SIZES[size] }}>
          <div className="rounded-md bg-white">
            <p className="text-base font-semibold">도착 알림</p>
            <p className="text-sm text-slate-600">오늘 오후 3시에 도착해요</p>
          </div>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};