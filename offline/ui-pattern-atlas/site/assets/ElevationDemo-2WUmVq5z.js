var e=`import { SpacingCompare, type SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";

const OPTIONS = [
  { size: "tight", label: "없음", note: "그림자 없음" },
  { size: "fit", label: "알맞게", note: "흐림 24px, 진하기 18%" },
  { size: "wide", label: "진하게", note: "흐림 24px, 진하기 70%" },
] as const;

const SHADOWS: Readonly<Record<SpacingSize, string>> = {
  tight: "none",
  fit: "0 8px 24px rgb(15 23 42 / 0.18)",
  wide: "0 8px 24px rgb(15 23 42 / 0.7)",
};

export function ElevationDemo() {
  return (
    <SpacingCompare name="elevation" legend="메뉴의 그림자" options={OPTIONS}>
      {(size) => (
        <div className="relative h-40 w-72 rounded-xl bg-white p-4 text-base text-slate-500">
          <p>서울숲 산책 모임</p>
          <p className="mt-3">토요일 오전 10시</p>
          <p className="mt-3">참가자 8명</p>
          <div
            className="absolute top-10 right-6 w-32 rounded-lg bg-white py-1 text-slate-900"
            style={{ boxShadow: SHADOWS[size] }}
          >
            <p className="px-3 py-2">수정하기</p>
            <p className="px-3 py-2">공유하기</p>
          </div>
        </div>
      )}
    </SpacingCompare>
  );
}
`;export{e as default};