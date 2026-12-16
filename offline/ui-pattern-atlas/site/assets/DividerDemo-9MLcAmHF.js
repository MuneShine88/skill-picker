var e=`import { Fragment, useState } from "react";

import { Divider } from "@/shared/ui/patterns/divider/Divider";

const GROUPS = [["주문 내역", "찜한 상품"], ["알림 설정", "고객센터"], ["로그아웃"]] as const;

export function DividerDemo() {
  const [showLines, setShowLines] = useState(true);

  return (
    <div className="w-full max-w-xs space-y-3">
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={showLines}
          onChange={(event) => setShowLines(event.target.checked)}
          className="size-4 accent-blue-600"
        />
        구분선 보기
      </label>
      <nav aria-label="내 메뉴" className="rounded-xl border border-slate-200 bg-white">
        {GROUPS.map((group, index) => (
          <Fragment key={group[0]}>
            {index > 0 && showLines ? <Divider /> : null}
            <ul className="py-1">
              {group.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="w-full px-4 py-2 text-left text-sm text-slate-800 hover:bg-slate-50"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </Fragment>
        ))}
      </nav>
    </div>
  );
}
`;export{e as default};