var e=`import { useId, useState } from "react";

import { OverflowTabs } from "@/shared/ui/patterns/overflow-tabs/OverflowTabs";

const TABS = [
  { id: "overview", label: "개요" },
  { id: "comments", label: "댓글" },
  { id: "files", label: "파일" },
  { id: "activity", label: "활동 기록" },
  { id: "settings", label: "설정" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const CONTENT: Readonly<Record<TabId, string>> = {
  overview: "출시 일정과 담당자를 정리한 문서예요.",
  comments: "새 댓글 2개가 있어요.",
  files: "첨부 파일 4개",
  activity: "오늘 오전 10시, 김서연 님이 일정을 수정했어요.",
  settings: "공유 범위: 팀원만",
};

export function OverflowTabsDemo() {
  const widthId = useId();
  const [width, setWidth] = useState(340);
  const [selected, setSelected] = useState<TabId>("overview");

  return (
    <div className="w-full max-w-sm space-y-4">
      <div className="flex items-center gap-3 text-sm text-slate-600">
        <label htmlFor={widthId} className="shrink-0">
          패널 폭
        </label>
        <input
          id={widthId}
          type="range"
          min={240}
          max={340}
          step={10}
          value={width}
          onChange={(event) => setWidth(Number(event.target.value))}
          className="w-full accent-slate-900"
        />
        <output htmlFor={widthId} className="w-12 shrink-0 text-right tabular-nums">
          {width}px
        </output>
      </div>

      <section style={{ width }} className="rounded-xl border border-slate-200 bg-white px-3 pt-2">
        <h3 className="px-1 pb-1 text-base font-semibold text-slate-900">출시 일정</h3>
        <OverflowTabs
          label="문서 메뉴"
          tabs={TABS}
          selected={selected}
          onSelect={(id) => setSelected(id as TabId)}
          moreLabel="더 보기"
          moreSelectedLabel={(tab) => \`더 보기, \${tab} 선택됨\`}
        >
          <p className="px-1 text-sm text-slate-700">{CONTENT[selected]}</p>
        </OverflowTabs>
      </section>
    </div>
  );
}
`;export{e as default};