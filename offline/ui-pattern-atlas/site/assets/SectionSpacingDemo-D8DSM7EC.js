var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "좁게", note: "섹션 간격 4px" },
  { size: "fit", label: "알맞게", note: "섹션 간격 32px" },
  { size: "wide", label: "넓게", note: "섹션 간격 64px" },
] as const;

const SIZES: Readonly<Record<SpacingSize, number>> = { tight: 4, fit: 32, wide: 64 };

export function SectionSpacingDemo() {
  return (
    <SpacingCompare name="section-spacing" legend="섹션 사이 간격" options={OPTIONS}>
      {(size) => (
        <div className="w-60 text-sm">
          <section>
            <h3 className="font-semibold">오늘 할 일</h3>
            <p className="mt-1 text-slate-600">빨래 널기</p>
          </section>
          <div aria-hidden="true" className="bg-blue-200" style={{ height: SIZES[size] }} />
          <section>
            <h3 className="font-semibold">내일 할 일</h3>
            <p className="mt-1 text-slate-600">장보기</p>
          </section>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};