var e=`import { useState } from "react";

import { MarqueeSelection } from "@/shared/ui/patterns/marquee-selection/MarqueeSelection";

const PHOTOS = [
  { id: "cafe", label: "성수 카페.jpg", tone: "from-amber-200 to-orange-300" },
  { id: "forest", label: "서울숲.jpg", tone: "from-lime-200 to-emerald-400" },
  { id: "river", label: "한강.jpg", tone: "from-sky-200 to-blue-400" },
  { id: "alley", label: "골목.jpg", tone: "from-stone-200 to-stone-400" },
  { id: "gallery", label: "전시.jpg", tone: "from-rose-200 to-pink-400" },
  { id: "night", label: "야경.jpg", tone: "from-indigo-300 to-slate-700" },
];

export function MarqueeSelectionDemo() {
  const [count, setCount] = useState(0);

  return (
    <section className="w-full max-w-sm space-y-2">
      <h3 className="text-base font-semibold text-slate-900">파일 보관함</h3>
      <MarqueeSelection
        label="사진"
        items={PHOTOS.map((photo) => ({
          id: photo.id,
          label: photo.label,
          preview: <span className={\`block h-12 bg-linear-to-br \${photo.tone}\`} />,
        }))}
        onChange={(ids) => setCount(ids.length)}
      />
      <p role="status" className="text-sm text-slate-600">
        {count === 0 ? "빈 곳에서 끌어 여러 장을 고르세요" : \`사진 \${count}장 선택됨\`}
      </p>
    </section>
  );
}
`;export{e as default};