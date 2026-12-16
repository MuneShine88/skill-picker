var e=`export interface ChatMessage {
  readonly id: string;
  readonly author: string;
  readonly mine: boolean;
  readonly text: string;
  /** Day heading, e.g. "12월 3일 수요일". */
  readonly date: string;
  /** Minute shown beside the bubble, e.g. "오후 12:03". */
  readonly time: string;
}

export interface MessageGroup {
  readonly author: string;
  readonly mine: boolean;
  readonly time: string;
  readonly messages: readonly ChatMessage[];
}

export interface MessageDay {
  readonly date: string;
  readonly groups: readonly MessageGroup[];
}

/**
 * Splits messages by day, then joins runs from the same person in the same minute into one
 * group: the name shows once above it and the time once beside its last bubble.
 */
export function groupMessages(messages: readonly ChatMessage[]): MessageDay[] {
  const days: {
    date: string;
    groups: { author: string; mine: boolean; time: string; messages: ChatMessage[] }[];
  }[] = [];
  for (const message of messages) {
    let day = days.at(-1);
    if (day?.date !== message.date) {
      day = { date: message.date, groups: [] };
      days.push(day);
    }
    const group = day.groups.at(-1);
    if (group && group.author === message.author && group.time === message.time) {
      group.messages.push(message);
    } else {
      day.groups.push({
        author: message.author,
        mine: message.mine,
        time: message.time,
        messages: [message],
      });
    }
  }
  return days;
}

export interface MessageThreadProps {
  readonly messages: readonly ChatMessage[];
  readonly label: string;
}

/**
 * A chat thread with day dividers and grouped bubbles. Each bubble still carries its author and
 * time for screen readers, since the visible name and time are shown only once per group.
 */
export function MessageThread({ messages, label }: MessageThreadProps) {
  return (
    <div role="log" aria-label={label} className="space-y-3">
      {groupMessages(messages).map((day) => (
        <section key={day.date} aria-label={day.date} className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-500" aria-hidden="true">
            <span className="h-px flex-1 bg-slate-200" />
            {day.date}
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          {day.groups.map((group) => (
            <div
              key={group.messages[0]?.id}
              className={\`flex flex-col \${group.mine ? "items-end" : "items-start"}\`}
            >
              {group.mine ? null : (
                <p className="mb-1 text-xs font-medium text-slate-600" aria-hidden="true">
                  {group.author}
                </p>
              )}
              <ul className={\`flex flex-col gap-0.5 \${group.mine ? "items-end" : "items-start"}\`}>
                {group.messages.map((message, index) => {
                  const last = index === group.messages.length - 1;
                  return (
                    <li
                      key={message.id}
                      className={\`flex items-end gap-1.5 \${group.mine ? "flex-row-reverse" : ""}\`}
                    >
                      <p
                        className={\`max-w-56 rounded-2xl px-3 py-1.5 text-sm \${
                          group.mine ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-900"
                        } \${index > 0 ? (group.mine ? "rounded-tr-md" : "rounded-tl-md") : ""} \${
                          last ? "" : group.mine ? "rounded-br-md" : "rounded-bl-md"
                        }\`}
                      >
                        <span className="sr-only">
                          {message.author}, {message.time}:{" "}
                        </span>
                        {message.text}
                      </p>
                      {last ? (
                        <span className="shrink-0 text-[11px] text-slate-400" aria-hidden="true">
                          {group.time}
                        </span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
`;export{e as default};