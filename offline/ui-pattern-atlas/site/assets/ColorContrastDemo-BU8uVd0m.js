var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "약하게", note: "대비 1.48:1" },
  { size: "fit", label: "알맞게", note: "대비 7.58:1" },
  { size: "wide", label: "강하게", note: "대비 21:1" },
] as const;

const COLORS: Readonly<Record<SpacingSize, string>> = {
  tight: "#cbd5e1",
  fit: "#475569",
  wide: "#000000",
};

export function ColorContrastDemo() {
  return (
    <SpacingCompare name="color-contrast" legend="글자색의 진하기" options={OPTIONS}>
      {(size) => (
        <div className="grid w-72 gap-2 rounded-xl bg-white p-5" style={{ color: COLORS[size] }}>
          <p className="text-lg font-semibold">예약이 확정됐어요</p>
          <p className="text-base">12월 10일 오후 2시, 성수점</p>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};