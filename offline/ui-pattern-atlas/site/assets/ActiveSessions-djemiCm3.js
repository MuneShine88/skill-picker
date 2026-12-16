var e=`export interface DeviceSession {
  readonly id: string;
  readonly device: string;
  readonly location: string;
  readonly lastActive: string;
  readonly current?: boolean;
}

export interface ActiveSessionListProps {
  readonly sessions: readonly DeviceSession[];
  readonly onSignOut: (id: string) => void;
  readonly onSignOutOthers?: () => void;
}

/**
 * Security management list showing every device signed into an account. Marks the current
 * device clearly so users can revoke unfamiliar sessions without locking themselves out.
 */
export function ActiveSessionList({
  sessions,
  onSignOut,
  onSignOutOthers,
}: ActiveSessionListProps) {
  const hasOthers = sessions.some((session) => !session.current);

  return (
    <section
      aria-label="로그인된 기기"
      className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white"
    >
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
        <h3 className="text-xs font-semibold text-slate-900">로그인된 기기 ({sessions.length})</h3>
        {hasOthers && onSignOutOthers ? (
          <button
            type="button"
            onClick={onSignOutOthers}
            className="text-xs font-medium text-rose-700 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            다른 기기 모두 해제
          </button>
        ) : null}
      </header>

      <ul className="divide-y divide-slate-100">
        {sessions.map((session) => (
          <li key={session.id} className="flex items-center justify-between gap-2 px-4 py-2.5">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-900">
                <span className="truncate">{session.device}</span>
                {session.current ? (
                  <span className="shrink-0 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                    현재 기기
                  </span>
                ) : null}
              </p>
              <p className="text-[11px] text-slate-500">
                {session.location} · {session.lastActive}
              </p>
            </div>
            {session.current ? null : (
              <button
                type="button"
                aria-label={\`\${session.device} 로그아웃\`}
                onClick={() => onSignOut(session.id)}
                className="shrink-0 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              >
                로그아웃
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
`;export{e as default};