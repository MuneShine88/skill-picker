var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "좁게", note: "본문 폭 140px" },
  { size: "fit", label: "알맞게", note: "본문 폭 300px" },
  { size: "wide", label: "넓게", note: "본문 폭 448px" },
] as const;

const SIZES: Readonly<Record<SpacingSize, number>> = { tight: 140, fit: 300, wide: 448 };

export function ContainerWidthDemo() {
  return (
    <SpacingCompare name="container-width" legend="본문 폭" options={OPTIONS}>
      {(size) => (
        <div className="grid size-full place-items-center bg-blue-200">
          <div className="h-full bg-white px-2 py-3" style={{ width: SIZES[size] }}>
            <p className="text-xs leading-[18px]">
              서울숲은 계절마다 다른 길을 걷는 공원입니다. 봄에는 벚꽃길이, 가을에는 은행나무길이
              인기가 많습니다. 주말에는 나무 그늘에서 작은 장터가 열립니다.
            </p>
          </div>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};