var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "모두 보통", note: "제목 400, 본문 400" },
  { size: "fit", label: "제목만 굵게", note: "제목 700, 본문 400" },
  { size: "wide", label: "모두 굵게", note: "제목 700, 본문 700" },
] as const;

const WEIGHTS: Readonly<Record<SpacingSize, readonly [title: number, body: number]>> = {
  tight: [400, 400],
  fit: [700, 400],
  wide: [700, 700],
};

export function FontWeightDemo() {
  return (
    <SpacingCompare name="font-weight" legend="굵게 쓸 글자" options={OPTIONS}>
      {(size) => (
        <div className="grid w-72 gap-2 rounded-xl bg-white p-5">
          <p className="text-lg" style={{ fontWeight: WEIGHTS[size][0] }}>
            배송이 시작됐어요
          </p>
          <p className="text-base text-slate-700" style={{ fontWeight: WEIGHTS[size][1] }}>
            머그컵 2개가 내일 오후에 도착합니다.
          </p>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};