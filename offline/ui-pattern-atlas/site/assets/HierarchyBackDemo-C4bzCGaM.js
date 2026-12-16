var e=`import { useState } from "react";

import {
  getHierarchyPath,
  getParentNode,
  HierarchyBackButton,
  type HierarchyNode,
} from "@/shared/ui/patterns/hierarchy-back/HierarchyBack";

const HIERARCHY: readonly HierarchyNode[] = [
  { id: "home", label: "홈", parentId: null },
  { id: "audio", label: "음향", parentId: "home" },
  { id: "earbuds", label: "이어폰", parentId: "audio" },
  { id: "wireless", label: "무선 이어폰", parentId: "earbuds" },
];

export function HierarchyBackDemo() {
  const [currentId, setCurrentId] = useState("wireless");
  const [viaDeepLink, setViaDeepLink] = useState(true);

  const current = HIERARCHY.find((node) => node.id === currentId) ?? HIERARCHY[0]!;
  const parent = getParentNode(HIERARCHY, current.id);
  const path = getHierarchyPath(HIERARCHY, current.id);
  const children = HIERARCHY.filter((node) => node.parentId === current.id);

  return (
    <div className="flex h-64 w-full max-w-xs flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <header className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
        <HierarchyBackButton
          parentLabel={parent?.label}
          disabled={!parent}
          onNavigateUp={() => {
            if (!parent) return;
            setViaDeepLink(false);
            setCurrentId(parent.id);
          }}
        />
        <span className="text-xs text-slate-500">{path.length}단계</span>
      </header>

      <div className="flex-1 space-y-2.5 p-4">
        {viaDeepLink && current.id === "wireless" ? (
          <span className="inline-block rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
            알림으로 바로 열림
          </span>
        ) : null}

        <h3 className="text-base font-semibold text-slate-900">{current.label}</h3>

        {children.length > 0 ? (
          <div className="space-y-1.5">
            {children.map((child) => (
              <button
                key={child.id}
                type="button"
                onClick={() => {
                  setViaDeepLink(false);
                  setCurrentId(child.id);
                }}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              >
                <span>{child.label}</span>
                <span aria-hidden="true" className="text-slate-400">
                  ›
                </span>
              </button>
            ))}
            {current.id === "home" ? (
              <button
                type="button"
                onClick={() => {
                  setViaDeepLink(true);
                  setCurrentId("wireless");
                }}
                className="w-full rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              >
                알림으로 무선 이어폰 바로 열기
              </button>
            ) : (
              <p className="text-xs text-slate-500">상위 계층으로 한 단계 올라왔어요.</p>
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-600">진입 경로와 무관하게 상위 목록으로 이동해요.</p>
        )}
      </div>

      <p
        aria-label="계층 경로"
        className="truncate border-t border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-500"
      >
        계층: {path.map((node) => node.label).join(" › ")}
      </p>
    </div>
  );
}
`;export{e as default};