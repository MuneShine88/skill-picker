var e=`/** How many people besides the sender have not read a message yet. */
export function countUnread(
  members: readonly string[],
  sender: string,
  readers: readonly string[],
): number {
  return members.filter((member) => member !== sender && !readers.includes(member)).length;
}

export interface UnreadCountProps {
  readonly count: number;
  /** Spoken text, e.g. 2 → "2명 안 읽음". */
  readonly label: (count: number) => string;
}

/**
 * The small number beside a message in a group chat: how many people have not read it yet. It
 * counts down as people read and disappears once everyone has.
 */
export function UnreadCount({ count, label }: UnreadCountProps) {
  if (count <= 0) return null;
  return (
    <span className="text-[11px] font-semibold text-amber-600 tabular-nums">
      <span aria-hidden="true">{count}</span>
      <span className="sr-only">{label(count)}</span>
    </span>
  );
}
`;export{e as default};