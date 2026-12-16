var e=`import { useId, useState } from "react";

export interface WaitlistSession {
  readonly id: string;
  readonly label: string;
  /** Seats still on sale; 0 means sold out and open to the waitlist. */
  readonly seatsLeft: number;
  /** People already waiting. */
  readonly waiting: number;
}

export interface WaitlistLabels {
  readonly session: string;
  readonly soldOut: (waiting: number) => string;
  /** Points to a session that still has seats, e.g. (session, seats) => \`\${session}은 \${seats}석 남았어요\`. */
  readonly openInstead: (session: string, seats: number) => string;
  readonly book: string;
  readonly seats: string;
  readonly fewer: string;
  readonly more: string;
  readonly join: string;
  readonly joined: (position: number, session: string, seats: number) => string;
  readonly terms: string;
  readonly leave: string;
  readonly left: string;
}

export interface WaitlistProps {
  readonly sessions: readonly WaitlistSession[];
  readonly maxSeats: number;
  readonly labels: WaitlistLabels;
  readonly onBook?: (sessionId: string) => void;
}

/**
 * Waitlist for a sold-out session. A session that still has seats is offered first; joining
 * shows the place in the queue and the rule for when a seat frees up (how long there is to
 * pay), and leaving takes one press. Seat count is part of the request because two seats
 * free up less often than one.
 */
export function Waitlist({ sessions, maxSeats, labels, onBook }: WaitlistProps) {
  const id = useId();
  const soldOut = sessions.filter((session) => session.seatsLeft === 0);
  const open = sessions.find((session) => session.seatsLeft > 0);
  const [sessionId, setSessionId] = useState(soldOut[0]?.id ?? "");
  const [seats, setSeats] = useState(1);
  const [entry, setEntry] = useState<{ sessionId: string; position: number; seats: number } | null>(
    null,
  );
  const [message, setMessage] = useState("");
  const session = sessions.find((candidate) => candidate.id === sessionId);
  const joinedSession = entry && sessions.find((candidate) => candidate.id === entry.sessionId);

  return (
    <div className="space-y-2 text-sm">
      {open ? (
        <p className="flex items-center justify-between gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs text-emerald-900">
          {labels.openInstead(open.label, open.seatsLeft)}
          <button
            type="button"
            onClick={() => onBook?.(open.id)}
            className="shrink-0 rounded-md bg-emerald-700 px-2 py-1 font-semibold text-white hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            {labels.book}
          </button>
        </p>
      ) : null}

      {entry && joinedSession ? (
        <div className="space-y-2 rounded-lg border border-slate-200 p-3">
          <p role="status" className="font-semibold text-slate-900">
            {labels.joined(entry.position, joinedSession.label, entry.seats)}
          </p>
          <p className="text-xs text-slate-600">{labels.terms}</p>
          <button
            type="button"
            onClick={() => {
              setEntry(null);
              setMessage(labels.left);
            }}
            className="rounded-md border border-slate-300 px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            {labels.leave}
          </button>
        </div>
      ) : (
        <>
          <fieldset>
            <legend className="mb-1 text-xs text-slate-500">{labels.session}</legend>
            <div className="space-y-1">
              {soldOut.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-300 px-3 py-1 has-checked:border-slate-900 has-checked:ring-1 has-checked:ring-slate-900 has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
                >
                  <input
                    type="radio"
                    name={\`\${id}-session\`}
                    checked={option.id === sessionId}
                    onChange={() => setSessionId(option.id)}
                    className="sr-only"
                  />
                  <span className="text-slate-900">{option.label}</span>
                  <span className="text-xs text-slate-500">{labels.soldOut(option.waiting)}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex items-center justify-between">
            <span id={\`\${id}-seats\`} className="text-xs text-slate-500">
              {labels.seats}
            </span>
            <div role="group" aria-labelledby={\`\${id}-seats\`} className="flex items-center gap-2">
              <button
                type="button"
                aria-label={labels.fewer}
                disabled={seats <= 1}
                onClick={() => setSeats(seats - 1)}
                className="grid size-7 place-items-center rounded-md border border-slate-300 disabled:text-slate-300 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              >
                −
              </button>
              <span className="w-4 text-center tabular-nums">{seats}</span>
              <button
                type="button"
                aria-label={labels.more}
                disabled={seats >= maxSeats}
                onClick={() => setSeats(seats + 1)}
                className="grid size-7 place-items-center rounded-md border border-slate-300 disabled:text-slate-300 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              >
                +
              </button>
            </div>
          </div>
          <button
            type="button"
            disabled={!session}
            onClick={() => {
              if (!session) return;
              setEntry({ sessionId: session.id, position: session.waiting + 1, seats });
              setMessage("");
            }}
            className="w-full rounded-lg bg-slate-900 py-2 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"
          >
            {labels.join}
          </button>
        </>
      )}
      {entry ? null : (
        <p role="status" className="min-h-4 text-xs text-slate-600">
          {message}
        </p>
      )}
    </div>
  );
}
`;export{e as default};