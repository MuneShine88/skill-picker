var e=`import { Footer } from "@/shared/ui/patterns/footer/Footer";

const LINKS = [
  { label: "이용약관", href: "#terms" },
  { label: "개인정보처리방침", href: "#privacy", emphasis: true },
  { label: "고객센터", href: "#help" },
];

const BUSINESS_INFO = [
  { term: "상호", detail: "아틀라스 주식회사" },
  { term: "대표", detail: "김하늘" },
  { term: "사업자등록번호", detail: "000-00-00000" },
  { term: "주소", detail: "서울특별시 중구 예시로 12" },
];

export function FooterDemo() {
  return (
    <div
      className="w-full max-w-xs overflow-hidden rounded-xl border border-slate-200 bg-white"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a")) event.preventDefault();
      }}
    >
      <div className="space-y-2 p-5">
        <div className="h-3 w-2/3 rounded bg-slate-200" />
        <div className="h-3 w-1/2 rounded bg-slate-100" />
      </div>
      <Footer
        links={LINKS}
        infoLabel="사업자 정보"
        info={BUSINESS_INFO}
        copyright="© 2026 Atlas Inc."
      />
    </div>
  );
}
`;export{e as default};