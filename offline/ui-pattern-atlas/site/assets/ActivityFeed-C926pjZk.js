var e=`import { useEffect, useRef } from "react";

export interface Activity {
  readonly id: string;
  readonly actor: string;
  /** The rest of the sentence after the actor, e.g. "님이 '출시 일정'을 수정했어요". */
  readonly action: string;
  readonly time: string;
}

export interface ActivityFeedProps {
  readonly label: string;
  readonly activities: readonly Activity[];
  /** Activities that arrived but are not shown yet. */
  readonly pendingCount: number;
  readonly pendingLabel: (count: number) => string;
  readonly onShowPending: () => void;
}

/**
 * Who did what, newest first. New activity does not push the list around while someone reads
 * it; a button announces it and adds it on request, then focus moves to the newest item.
 */
export function ActivityFeed({
  label,
  activities,
  pendingCount,
  pendingLabel,
  onShowPending,
}: ActivityFeedProps) {
  const firstRef = useRef<HTMLLIElement>(null);
  const focusFirst = useRef(false);

  useEffect(() => {
    if (!focusFirst.current) return;
    focusFirst.current = false;
    firstRef.current?.focus();
  }, [activities]);

  return (
    <section aria-label={label} className="space-y-2">
      {pendingCount > 0 ? (
        <button
          type="button"
          onClick={() => {
            focusFirst.current = true;
            onShowPending();
          }}
          className="mx-auto block rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white shadow"
        >
          {pendingLabel(pendingCount)}
        </button>
      ) : null}
      <ol className="space-y-1">
        {activities.map((activity, index) => (
          <li
            key={activity.id}
            ref={index === 0 ? firstRef : undefined}
            tabIndex={index === 0 ? -1 : undefined}
            className="flex gap-3 rounded-lg p-2 outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700"
            >
              {activity.actor.slice(-2)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-slate-800">
                <strong className="font-semibold">{activity.actor}</strong>
                {activity.action}
              </span>
              <span className="block text-xs text-slate-500">{activity.time}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
`;export{e as default};