var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "차이 작게", note: "비율 1.1" },
  { size: "fit", label: "알맞게", note: "비율 1.25" },
  { size: "wide", label: "차이 크게", note: "비율 1.6" },
] as const;

const RATIOS: Readonly<Record<SpacingSize, number>> = { tight: 1.1, fit: 1.25, wide: 1.6 };

export function TypeScaleDemo() {
  return (
    <SpacingCompare name="type-scale" legend="글자 크기 차이" options={OPTIONS}>
      {(size) => (
        <div className="grid w-80 gap-2">
          <p className="font-bold" style={{ fontSize: 16 * RATIOS[size] ** 2, lineHeight: 1.3 }}>
            주말 마켓
          </p>
          <p className="font-semibold" style={{ fontSize: 16 * RATIOS[size], lineHeight: 1.3 }}>
            서울숲에서 만나요
          </p>
          <p className="text-base text-slate-600">토요일 오전 10시에 문을 엽니다.</p>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};