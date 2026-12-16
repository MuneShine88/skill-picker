var e=`import { ImageMagnifier } from "@/shared/ui/patterns/image-magnifier/ImageMagnifier";

function CoffeeBag() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" className="block w-full">
      <rect width="320" height="200" className="fill-stone-200" />
      <path d="M100 30h120l8 160H92Z" className="fill-amber-900" />
      <rect x="100" y="22" width="120" height="16" rx="3" className="fill-amber-950" />
      <rect x="116" y="72" width="88" height="84" rx="4" className="fill-amber-50" />
      <text x="160" y="94" textAnchor="middle" className="fill-amber-950 text-[15px] font-bold">
        아침 원두
      </text>
      <path d="M126 102h68" className="stroke-amber-900" />
      <text x="160" y="119" textAnchor="middle" className="fill-amber-900 text-[9px]">
        자두, 카카오, 꿀
      </text>
      <text x="160" y="134" textAnchor="middle" className="fill-amber-900 text-[9px]">
        볶은 날 12월 1일
      </text>
      <text x="160" y="148" textAnchor="middle" className="fill-amber-900 text-[9px]">
        200g
      </text>
    </svg>
  );
}

export function ImageMagnifierDemo() {
  return (
    <div className="w-full max-w-sm">
      <ImageMagnifier label="아침 원두 라벨 확대">
        <CoffeeBag />
      </ImageMagnifier>
    </div>
  );
}
`;export{e as default};