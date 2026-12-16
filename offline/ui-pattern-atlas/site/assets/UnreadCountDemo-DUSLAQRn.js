var e=`import { useState } from "react";

import { UnreadCount, countUnread } from "@/shared/ui/patterns/unread-count/UnreadCount";

const MEMBERS = ["나", "김하늘", "박서준", "이도윤"];
const MESSAGES = [
  { id: "u1", text: "회의 2시로 옮겨요", time: "오후 1:10" },
  { id: "u2", text: "자료는 드라이브에 올렸어요", time: "오후 1:10" },
];

export function UnreadCountDemo() {
  const [readers, setReaders] = useState<string[]>([]);

  return (
    <div className="w-full max-w-80 space-y-5">
      <ul aria-label="디자인팀 대화" className="flex flex-col items-end gap-1">
        {MESSAGES.map((message) => (
          <li key={message.id} className="flex items-end gap-1.5">
            <span className="flex flex-col items-end leading-tight">
              <UnreadCount
                count={countUnread(MEMBERS, "나", readers)}
                label={(count) => \`\${count}명 안 읽음\`}
              />
              <span className="text-[11px] text-slate-400">{message.time}</span>
            </span>
            <p className="rounded-2xl bg-blue-600 px-3 py-1.5 text-sm text-white">{message.text}</p>
          </li>
        ))}
      </ul>
      <div>
        <p className="text-xs text-slate-500">대화방에 들어온 사람</p>
        <div className="mt-2 flex gap-1.5">
          {MEMBERS.slice(1).map((member) => (
            <button
              key={member}
              type="button"
              aria-pressed={readers.includes(member)}
              disabled={readers.includes(member)}
              onClick={() => setReaders([...readers, member])}
              className="h-8 rounded-full border border-slate-300 px-3 text-sm text-slate-700 disabled:border-slate-900 disabled:bg-slate-900 disabled:text-white"
            >
              {member}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
`;export{e as default};