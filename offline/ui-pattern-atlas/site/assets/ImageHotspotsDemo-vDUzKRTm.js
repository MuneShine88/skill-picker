var e=`import { ImageHotspots } from "@/shared/ui/patterns/image-hotspots/ImageHotspots";

const HOTSPOTS = [
  {
    id: "dial",
    label: "다이얼",
    description: "돌려서 자동, 인물, 야경 같은 촬영 모드를 바꿔요.",
    x: 27.5,
    y: 22,
  },
  {
    id: "lens",
    label: "렌즈",
    description: "35mm 단렌즈, 조리개 f/2. 어두운 실내에서도 밝게 찍혀요.",
    x: 70,
    y: 57,
  },
] as const;

function CameraPicture() {
  return (
    <svg viewBox="0 30 320 190" role="img" aria-label="정면에서 본 카메라" className="block w-full">
      <rect x="120" y="58" width="80" height="30" rx="6" className="fill-slate-700" />
      <rect x="70" y="62" width="36" height="20" rx="4" className="fill-slate-500" />
      {[76, 82, 88, 94, 100].map((ridge) => (
        <line key={ridge} x1={ridge} x2={ridge} y1="64" y2="80" className="stroke-slate-400" />
      ))}
      <rect x="220" y="66" width="24" height="16" rx="3" className="fill-slate-600" />
      <circle cx="232" cy="66" r="8" className="fill-slate-400" />
      <rect x="50" y="80" width="220" height="120" rx="16" className="fill-slate-800" />
      <rect x="50" y="80" width="34" height="120" rx="14" className="fill-slate-700" />
      <circle cx="160" cy="140" r="52" className="fill-slate-600" />
      <circle cx="160" cy="140" r="42" className="fill-slate-900" />
      <circle cx="160" cy="140" r="27" className="fill-sky-950" />
      <circle cx="150" cy="128" r="7" className="fill-white/30" />
    </svg>
  );
}

export function ImageHotspotsDemo() {
  return (
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-base font-semibold text-slate-900">카메라 살펴보기</h3>
      <ImageHotspots image={<CameraPicture />} hotspots={HOTSPOTS} closeLabel="설명 닫기" />
    </section>
  );
}
`;export{e as default};