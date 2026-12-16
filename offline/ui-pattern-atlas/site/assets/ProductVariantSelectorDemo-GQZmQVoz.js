var e=`import { useState } from "react";

import { ProductVariantSelector } from "@/shared/ui/patterns/product-variant-selector/ProductVariantSelector";

const COLORS = [
  { id: "white", label: "흰색", swatch: "bg-white" },
  { id: "black", label: "검정", swatch: "bg-slate-900" },
  { id: "gray", label: "회색", swatch: "bg-slate-400" },
];
const SIZES = ["250", "260", "270", "280"];
const SOLD_OUT = ["black-260", "gray-280"];

export function ProductVariantSelectorDemo() {
  const [bought, setBought] = useState("");

  return (
    <section className="w-full max-w-xs space-y-2 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="size-11 rounded-lg bg-linear-to-br from-slate-100 to-slate-300"
        />
        <div>
          <h3 className="font-semibold text-slate-900">러닝화</h3>
          <p className="text-sm text-slate-600 tabular-nums">89,000원</p>
        </div>
      </div>
      <ProductVariantSelector
        colors={COLORS}
        sizes={SIZES}
        isAvailable={(color, size) => !SOLD_OUT.includes(\`\${color}-\${size}\`)}
        initialColorId="white"
        onBuy={({ colorId, size }) =>
          setBought(\`\${COLORS.find((color) => color.id === colorId)?.label} \${size}을 담았어요\`)
        }
        labels={{
          color: "색상",
          size: "사이즈",
          soldOut: "품절",
          buy: "구매하기",
          chooseSize: "사이즈를 고르세요",
          sizeCleared: (color, size) => \`\${color} \${size}은 품절이라 사이즈 선택을 풀었어요\`,
        }}
      />
      {bought && <p className="text-xs text-slate-600">{bought}</p>}
    </section>
  );
}
`;export{e as default};