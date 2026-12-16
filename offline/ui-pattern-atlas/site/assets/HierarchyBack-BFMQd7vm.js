var e=`export interface HierarchyNode {
  readonly id: string;
  readonly label: string;
  readonly parentId: string | null;
}

/** Returns the structural parent node in the hierarchy, or null when already at the root. */
export function getParentNode<T extends HierarchyNode>(
  nodes: readonly T[],
  currentId: string,
): T | null {
  const current = nodes.find((node) => node.id === currentId);
  if (!current?.parentId) return null;
  return nodes.find((node) => node.id === current.parentId) ?? null;
}

/** Builds the ancestor chain from root down to \`currentId\`. */
export function getHierarchyPath<T extends HierarchyNode>(
  nodes: readonly T[],
  currentId: string,
): readonly T[] {
  const path: T[] = [];
  const visited = new Set<string>();
  let cursor = nodes.find((node) => node.id === currentId);

  while (cursor && !visited.has(cursor.id)) {
    visited.add(cursor.id);
    path.unshift(cursor);
    cursor = cursor.parentId ? nodes.find((node) => node.id === cursor?.parentId) : undefined;
  }

  return path;
}

export interface HierarchyBackButtonProps {
  /** Label of the structural parent screen (e.g. "이어폰", "음향"). */
  readonly parentLabel?: string;
  readonly onNavigateUp: () => void;
  readonly disabled?: boolean;
}

/**
 * Up / Hierarchy back button that always steps one level up the information architecture,
 * regardless of whether the user arrived via deep link, notification, or search.
 */
export function HierarchyBackButton({
  parentLabel,
  onNavigateUp,
  disabled = false,
}: HierarchyBackButtonProps) {
  const isDisabled = disabled || !parentLabel;
  const accessibleLabel = parentLabel ? \`상위 \${parentLabel} 화면으로 이동\` : "상위 화면 없음";

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-label={accessibleLabel}
      onClick={onNavigateUp}
      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent"
    >
      <span aria-hidden="true">←</span>
      <span>{parentLabel ?? "최상위"}</span>
    </button>
  );
}
`;export{e as default};