var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "좁게", note: "거터 4px" },
  { size: "fit", label: "알맞게", note: "거터 16px" },
  { size: "wide", label: "넓게", note: "거터 40px" },
] as const;

const SIZES: Readonly<Record<SpacingSize, number>> = { tight: 4, fit: 16, wide: 40 };
const PRODUCTS = ["머그컵", "접시", "그릇"];

export function GutterDemo() {
  return (
    <SpacingCompare name="gutter" legend="열 사이 간격" options={OPTIONS}>
      {(size) => (
        <ul
          className="grid w-full max-w-xs grid-cols-3 bg-blue-200"
          style={{ columnGap: SIZES[size] }}
        >
          {PRODUCTS.map((product) => (
            <li key={product} className="bg-white text-center">
              <span className="block h-24 bg-slate-200" />
              <span className="block py-2 text-sm">{product}</span>
            </li>
          ))}
        </ul>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};