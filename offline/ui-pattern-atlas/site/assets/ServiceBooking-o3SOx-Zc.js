var e=`import { useId, useState } from "react";

export interface BookingService {
  readonly id: string;
  readonly label: string;
  readonly minutes: number;
}

export interface BookingStaff {
  readonly id: string;
  readonly name: string;
  readonly serviceIds: readonly string[];
  /** Booked blocks as [start, end) in minutes from midnight, e.g. [[900, 960]] for 15:00–16:00. */
  readonly busy: readonly (readonly [number, number])[];
}

export interface ServiceBookingLabels {
  readonly service: string;
  /** Text of a service option, e.g. (service) => \`\${service.label} \${service.minutes}분\`. */
  readonly serviceOption: (service: BookingService) => string;
  readonly staff: string;
  readonly time: string;
  readonly next: string;
  readonly book: string;
  readonly chooseTime: string;
  /** Notice when a service change frees the time, e.g. (time, minutes) => \`\${time}부터 \${minutes}분이…\`. */
  readonly timeCleared: (time: string, minutes: number, nextTime: string | null) => string;
  /** Notice when a service change frees the staff member. */
  readonly staffCleared: (name: string, service: string) => string;
}

export interface ServiceBookingProps {
  readonly services: readonly BookingService[];
  readonly staff: readonly BookingStaff[];
  /** Start times offered, e.g. ["13:00", "13:30"]. */
  readonly slots: readonly string[];
  /** Closing time in minutes from midnight. */
  readonly closesAt: number;
  readonly initial: { readonly serviceId: string; readonly staffId: string; readonly time: string };
  readonly labels: ServiceBookingLabels;
}

const toMinutes = (time: string) => {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

/**
 * Booking form where service, staff member and start time depend on one another. Changing the
 * service keeps every choice that still works: the staff member stays if they offer it, the
 * time stays if the longer block is still free. Anything that no longer fits is released
 * with a notice, and the next start time that does fit is pointed out.
 */
export function ServiceBooking({
  services,
  staff,
  slots,
  closesAt,
  initial,
  labels,
}: ServiceBookingProps) {
  const id = useId();
  const [serviceId, setServiceId] = useState(initial.serviceId);
  const [staffId, setStaffId] = useState<string | null>(initial.staffId);
  const [time, setTime] = useState<string | null>(initial.time);
  const [notice, setNotice] = useState("");
  const [suggested, setSuggested] = useState<string | null>(null);
  const service = services.find((candidate) => candidate.id === serviceId)!;
  const member = staff.find((candidate) => candidate.id === staffId);

  function fits(person: BookingStaff | undefined, minutes: number, start: string) {
    if (!person) return false;
    const from = toMinutes(start);
    const to = from + minutes;
    return (
      to <= closesAt && person.busy.every(([busyFrom, busyTo]) => to <= busyFrom || from >= busyTo)
    );
  }

  function chooseService(next: BookingService) {
    setServiceId(next.id);
    setSuggested(null);
    if (member && !member.serviceIds.includes(next.id)) {
      setStaffId(null);
      setTime(null);
      setNotice(labels.staffCleared(member.name, next.label));
      return;
    }
    if (time && !fits(member, next.minutes, time)) {
      const after = slots.find(
        (slot) => toMinutes(slot) > toMinutes(time) && fits(member, next.minutes, slot),
      );
      setTime(null);
      setSuggested(after ?? null);
      setNotice(labels.timeCleared(time, next.minutes, after ?? null));
      return;
    }
    setNotice("");
  }

  const chip =
    "rounded-full border px-2.5 py-0.5 text-sm has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600 has-disabled:cursor-not-allowed has-disabled:border-slate-100 has-disabled:text-slate-300";

  return (
    <div className="space-y-2 text-sm">
      <fieldset>
        <legend className="float-left w-14 pt-1 text-xs text-slate-500">{labels.service}</legend>
        <div className="flex flex-wrap gap-1.5">
          {services.map((option) => (
            <label key={option.id} className={\`cursor-pointer border-slate-300 \${chip}\`}>
              <input
                type="radio"
                name={\`\${id}-service\`}
                checked={option.id === serviceId}
                onChange={() => chooseService(option)}
                className="sr-only"
              />
              {labels.serviceOption(option)}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="float-left w-14 pt-1 text-xs text-slate-500">{labels.staff}</legend>
        <div className="flex flex-wrap gap-1.5">
          {staff.map((person) => (
            <label key={person.id} className={\`cursor-pointer border-slate-300 \${chip}\`}>
              <input
                type="radio"
                name={\`\${id}-staff\`}
                checked={person.id === staffId}
                disabled={!person.serviceIds.includes(serviceId)}
                onChange={() => {
                  setStaffId(person.id);
                  setTime(null);
                  setSuggested(null);
                  setNotice("");
                }}
                className="sr-only"
              />
              {person.name}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="float-left w-14 pt-1 text-xs text-slate-500">{labels.time}</legend>
        <div className="grid grid-cols-4 gap-1.5">
          {slots.map((slot) => (
            <label
              key={slot}
              className={\`relative cursor-pointer rounded-md border py-1 text-center tabular-nums \${slot === suggested ? "border-blue-500" : "border-slate-300"} has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600 has-disabled:cursor-not-allowed has-disabled:border-slate-100 has-disabled:text-slate-300\`}
            >
              <input
                type="radio"
                name={\`\${id}-time\`}
                checked={slot === time}
                disabled={!fits(member, service.minutes, slot)}
                onChange={() => {
                  setTime(slot);
                  setSuggested(null);
                  setNotice("");
                }}
                className="sr-only"
              />
              {slot}
              {slot === suggested && (
                <span className="absolute top-0 left-1/2 -translate-1/2 rounded-sm bg-blue-600 px-1 text-[9px] leading-3 whitespace-nowrap text-white">
                  {labels.next}
                </span>
              )}
            </label>
          ))}
        </div>
      </fieldset>

      <p role="status" className="min-h-8 text-xs leading-4 text-amber-700">
        {notice}
      </p>

      <button
        type="button"
        disabled={!member || !time}
        className="w-full rounded-lg bg-slate-900 py-2 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"
      >
        {member && time
          ? \`\${labels.book} · \${service.label} · \${member.name} · \${time}\`
          : labels.chooseTime}
      </button>
    </div>
  );
}
`;export{e as default};