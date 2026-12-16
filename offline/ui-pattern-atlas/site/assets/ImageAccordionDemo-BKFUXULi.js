var e=`import { ImageAccordion } from "@/shared/ui/patterns/image-accordion/ImageAccordion";

const fill = (tone: string) => <span className={\`block size-full bg-linear-to-b \${tone}\`} />;

const WALKS = [
  { id: "river", label: "한강", image: fill("from-sky-200 via-sky-400 to-cyan-700") },
  { id: "forest", label: "서울숲", image: fill("from-lime-100 via-lime-400 to-green-800") },
  { id: "tower", label: "남산", image: fill("from-amber-200 via-orange-400 to-rose-600") },
  { id: "village", label: "북촌", image: fill("from-stone-200 via-stone-400 to-stone-700") },
];

export function ImageAccordionDemo() {
  return (
    <section className="w-full max-w-sm space-y-3">
      <h3 className="text-base font-semibold text-slate-900">서울 산책 코스</h3>
      <ImageAccordion label="서울 산책 코스" items={WALKS} />
    </section>
  );
}
`;export{e as default};