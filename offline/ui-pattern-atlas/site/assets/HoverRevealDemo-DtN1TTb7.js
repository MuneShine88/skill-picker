var e=`import { useState } from "react";

import { HoverReveal } from "@/shared/ui/patterns/hover-reveal/HoverReveal";

const tile = (tone: string) => <span className={\`block h-24 w-32 bg-linear-to-br \${tone}\`} />;

const WORKS = [
  { id: "brand", label: "브랜딩", image: tile("from-amber-200 to-rose-500") },
  { id: "web", label: "웹사이트", image: tile("from-sky-200 to-indigo-600") },
  { id: "photo", label: "사진", image: tile("from-lime-200 to-emerald-600") },
];

export function HoverRevealDemo() {
  const [selected, setSelected] = useState<string | null>(null);
  const name = WORKS.find(({ id }) => id === selected)?.label;
  return (
    <section className="w-full max-w-sm">
      <HoverReveal items={WORKS} onSelect={setSelected} />
      <p role="status" className="mt-3 min-h-5 text-sm text-slate-600">
        {name ? \`\${name} 작업을 열었어요.\` : ""}
      </p>
    </section>
  );
}
`;export{e as default};