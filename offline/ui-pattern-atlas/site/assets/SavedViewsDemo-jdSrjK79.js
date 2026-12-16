var e=`import { useState } from "react";
import { SavedViews } from "@/shared/ui/patterns/saved-views/SavedViews";

const OPTIONS = [
  { key: "unpaid", label: "미결제" },
  { key: "mine", label: "내 담당" },
  { key: "oldest", label: "오래된 순" },
] as const;
const ORDERS = [
  { code: "A-18", unpaid: false, mine: true },
  { code: "A-17", unpaid: true, mine: false },
  { code: "A-16", unpaid: true, mine: true },
];

export function SavedViewsDemo() {
  const [filters, setFilters] = useState<readonly string[]>([]);
  const matches = ORDERS.filter(
    (row) => (!filters.includes("unpaid") || row.unpaid) && (!filters.includes("mine") || row.mine),
  );
  if (filters.includes("oldest")) matches.reverse();
  return (
    <div className="w-full max-w-sm space-y-3 text-sm text-slate-800">
      <fieldset>
        <legend className="mb-1 font-semibold">주문 보기</legend>
        <div className="flex gap-3">
          {OPTIONS.map(({ key, label }) => (
            <label key={key} className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={filters.includes(key)}
                onChange={(e) =>
                  setFilters(
                    e.target.checked ? [...filters, key] : filters.filter((id) => id !== key),
                  )
                }
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <p role="status" className="rounded-md bg-slate-100 px-3 py-2 tabular-nums">
        {matches.map((row) => row.code).join(" · ")}
      </p>
      <SavedViews
        storageKey="atlas.saved-views.orders.v1"
        filters={filters}
        onApply={setFilters}
        nameLabel="보기 이름"
        saveLabel="저장"
        listLabel="저장한 보기"
        storageWarning="이 브라우저에서는 현재 화면에서만 보기를 저장합니다."
      />
    </div>
  );
}
`;export{e as default};