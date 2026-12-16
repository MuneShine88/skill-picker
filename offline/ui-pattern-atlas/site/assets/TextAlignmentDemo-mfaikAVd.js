var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "가운데", note: "가운데 정렬" },
  { size: "fit", label: "왼쪽", note: "왼쪽 정렬" },
  { size: "wide", label: "양쪽", note: "양쪽 맞춤" },
] as const;

const ALIGN = { tight: "center", fit: "left", wide: "justify" } as const satisfies Readonly<
  Record<SpacingSize, string>
>;

export function TextAlignmentDemo() {
  return (
    <SpacingCompare name="text-alignment" legend="글자 정렬" options={OPTIONS}>
      {(size) => (
        <p
          className="w-56 rounded-xl bg-white p-4 text-base leading-7 break-keep"
          style={{ textAlign: ALIGN[size] }}
        >
          서울숲은 계절마다 다른 길을 걷는 공원입니다. 주말에는 나무 그늘에서 작은 장터가 열립니다.
        </p>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};