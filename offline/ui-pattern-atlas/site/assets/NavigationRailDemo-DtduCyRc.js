var e=`import { useState } from "react";

import { NavigationRail } from "@/shared/ui/patterns/navigation-rail/NavigationRail";

const ITEMS = [
  { id: "home", label: "홈" },
  { id: "inbox", label: "받은함", badge: 2 },
  { id: "files", label: "문서" },
] as const;

const COPY: Readonly<Record<string, string>> = {
  home: "최근 활동과 요약 대시보드예요.",
  inbox: "읽지 않은 메시지 2건이 있어요.",
  files: "공유된 문서를 모아 볼 수 있어요.",
};

export function NavigationRailDemo() {
  const [activeId, setActiveId] = useState("home");
  const active = ITEMS.find((item) => item.id === activeId) ?? ITEMS[0];

  return (
    <div className="flex h-52 w-full max-w-xs overflow-hidden rounded-xl border border-slate-200 bg-white">
      <NavigationRail items={ITEMS} activeId={activeId} onSelect={setActiveId} />
      <main className="flex-1 space-y-1.5 p-4">
        <h3 className="text-sm font-semibold text-slate-900">{active.label}</h3>
        <p className="text-xs leading-relaxed text-slate-600">{COPY[active.id]}</p>
      </main>
    </div>
  );
}
`;export{e as default};