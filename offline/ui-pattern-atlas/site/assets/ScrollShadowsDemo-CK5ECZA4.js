var e=`import { ScrollShadows } from "@/shared/ui/patterns/scroll-shadows/ScrollShadows";

const NOTICES = [
  { date: "11월 24일", title: "연말 휴무 일정 안내" },
  { date: "11월 25일", title: "사내 카페 메뉴 변경" },
  { date: "11월 26일", title: "보안 교육 신청 마감" },
  { date: "11월 27일", title: "주차장 도색 공사" },
  { date: "11월 27일", title: "복지 포인트 지급" },
  { date: "11월 28일", title: "엘리베이터 점검" },
  { date: "11월 28일", title: "송년회 장소 투표" },
  { date: "11월 29일", title: "새 회의실 예약 방법" },
] as const;

export function ScrollShadowsDemo() {
  return (
    <section className="w-full max-w-xs space-y-2">
      <h3 className="text-base font-semibold text-slate-900">이번 주 공지</h3>
      <ScrollShadows label="이번 주 공지" heightClass="h-44">
        <ul className="divide-y divide-slate-100">
          {NOTICES.map((notice) => (
            <li key={notice.title} className="flex justify-between gap-3 px-4 py-3 text-sm">
              <span className="text-slate-800">{notice.title}</span>
              <span className="shrink-0 text-slate-400">{notice.date}</span>
            </li>
          ))}
        </ul>
      </ScrollShadows>
    </section>
  );
}
`;export{e as default};