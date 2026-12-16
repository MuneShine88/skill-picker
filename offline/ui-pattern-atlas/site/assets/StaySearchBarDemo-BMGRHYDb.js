var e=`import { useState } from "react";

import { StaySearchBar } from "@/shared/ui/patterns/stay-search-bar/StaySearchBar";

const OPTIONS: Record<string, readonly string[]> = {
  place: ["성수", "망원", "북촌"],
  dates: ["12월 20일–22일", "12월 27일–29일"],
  guests: ["1명", "2명", "3명", "4명"],
};
const ORDER = ["place", "dates", "guests"] as const;

export function StaySearchBarDemo() {
  const [values, setValues] = useState<Record<string, string>>({
    place: "",
    dates: "",
    guests: "",
  });
  const [active, setActive] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const choose = (id: string, option: string) => {
    const next = { ...values, [id]: option };
    setValues(next);
    setStatus("");
    // Move on to the next empty segment so the bar fills in one pass.
    setActive(ORDER.find((segment) => !next[segment]) ?? null);
  };

  const search = () => {
    const missing = ORDER.find((segment) => !values[segment]);
    if (missing) {
      setActive(missing);
      return;
    }
    setActive(null);
    setStatus("숙소 12곳을 찾았어요");
  };

  return (
    <div className="w-full max-w-md space-y-2">
      <StaySearchBar
        segments={[
          { id: "place", label: "여행지", value: values.place ?? "", placeholder: "어디로 갈까요" },
          { id: "dates", label: "날짜", value: values.dates ?? "", placeholder: "날짜 추가" },
          { id: "guests", label: "인원", value: values.guests ?? "", placeholder: "인원 추가" },
        ]}
        active={active}
        onActivate={setActive}
        onSearch={search}
        searchLabel="검색"
      >
        {active ? (
          <div className="flex flex-wrap gap-2">
            {(OPTIONS[active] ?? []).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={values[active] === option}
                onClick={() => choose(active, option)}
                className="rounded-full border border-slate-300 px-3 py-1 text-sm hover:border-slate-900 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white"
              >
                {option}
              </button>
            ))}
          </div>
        ) : null}
      </StaySearchBar>
      <p role="status" className="min-h-5 px-2 text-sm text-slate-700">
        {status}
      </p>
    </div>
  );
}
`;export{e as default};