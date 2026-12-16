var e=`import { ServiceBooking } from "@/shared/ui/patterns/service-booking/ServiceBooking";

const SERVICES = [
  { id: "cut", label: "커트", minutes: 30 },
  { id: "color", label: "염색", minutes: 90 },
  { id: "perm", label: "펌", minutes: 120 },
];

// 지수 is booked 15:00–16:00; 민호 13:00–14:00.
const STAFF = [
  { id: "jisu", name: "지수", serviceIds: ["cut", "color"], busy: [[900, 960]] as const },
  { id: "minho", name: "민호", serviceIds: ["cut", "perm"], busy: [[780, 840]] as const },
];

const SLOTS = ["13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];

export function ServiceBookingDemo() {
  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">
      <h3 className="font-semibold text-slate-900">성수 헤어 · 12월 12일 (토)</h3>
      <ServiceBooking
        services={SERVICES}
        staff={STAFF}
        slots={SLOTS}
        closesAt={19 * 60}
        initial={{ serviceId: "cut", staffId: "jisu", time: "14:00" }}
        labels={{
          service: "시술",
          serviceOption: (service) => \`\${service.label} \${service.minutes}분\`,
          staff: "담당자",
          time: "시작 시간",
          next: "다음 가능",
          book: "예약하기",
          chooseTime: "시간을 고르세요",
          timeCleared: (time, minutes, nextTime) =>
            \`\${time}부터 \${minutes}분이 비어 있지 않아 시간을 풀었어요\${nextTime ? \`. 다음 가능 시간은 \${nextTime}예요\` : ""}\`,
          staffCleared: (name, service) => \`\${name} 님은 \${service}를 하지 않아 담당자를 풀었어요\`,
        }}
      />
    </section>
  );
}
`;export{e as default};