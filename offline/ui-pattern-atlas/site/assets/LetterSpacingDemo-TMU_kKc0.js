var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "좁게", note: "자간 -0.12em" },
  { size: "fit", label: "알맞게", note: "자간 -0.02em" },
  { size: "wide", label: "넓게", note: "자간 0.4em" },
] as const;

const SIZES: Readonly<Record<SpacingSize, number>> = { tight: -0.12, fit: -0.02, wide: 0.4 };

export function LetterSpacingDemo() {
  return (
    <SpacingCompare name="letter-spacing" legend="글자 사이 간격" options={OPTIONS}>
      {(size) => (
        <div className="text-center">
          <p className="text-4xl font-bold" style={{ letterSpacing: \`\${SIZES[size]}em\` }}>
            주말 마켓
          </p>
          <p className="mt-3 text-base" style={{ letterSpacing: \`\${SIZES[size]}em\` }}>
            서울숲에서 만나요
          </p>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};