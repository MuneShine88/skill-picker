var e=`import { ImageTrail } from "@/shared/ui/patterns/image-trail/ImageTrail";

const TONES = [
  "from-sky-300 to-cyan-600",
  "from-amber-200 to-orange-500",
  "from-rose-300 to-pink-600",
  "from-lime-200 to-emerald-600",
] as const;

const IMAGES = TONES.map((tone) => (
  <span key={tone} className={\`block h-20 w-16 rounded-lg bg-linear-to-br shadow-md \${tone}\`} />
));

export function ImageTrailDemo() {
  return (
    <ImageTrail
      images={IMAGES}
      className="grid h-64 w-full max-w-md place-items-center rounded-2xl bg-slate-100"
    >
      <div className="text-center">
        <h3 className="text-3xl font-bold text-slate-900">작업물 모음</h3>
        <p className="mt-1 text-sm text-slate-600">포인터를 움직여 보세요</p>
      </div>
    </ImageTrail>
  );
}
`;export{e as default};