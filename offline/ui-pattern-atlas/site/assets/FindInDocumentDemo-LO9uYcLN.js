var e=`import { FindInDocument } from "@/shared/ui/patterns/find-in-document/FindInDocument";
const pages = [
  { heading: "공급 조건", text: "납기는 발주 후 7일입니다." },
  { heading: "변경 절차", text: "납기 변경은 서면으로 요청합니다. 최종 납기는 양측이 확인합니다." },
  { heading: "결제 조건", text: "대금은 검수 후 지급합니다." },
];
export function FindInDocumentDemo() {
  return (
    <FindInDocument
      title="공급 견적서"
      pages={pages}
      labels={{
        search: "문서 안에서 찾기",
        prev: "이전",
        next: "다음",
        empty: "결과 없음",
        results: (i, n) => (i ? i + "/" + n : "이 쪽에 일치 없음 · 전체 " + n + "건"),
        page: (i, n) => i + " / " + n + "쪽",
      }}
    />
  );
}
`;export{e as default};