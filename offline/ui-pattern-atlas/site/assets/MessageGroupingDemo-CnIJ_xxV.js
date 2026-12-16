var e=`import { useState, type FormEvent } from "react";

import {
  MessageThread,
  type ChatMessage,
} from "@/shared/ui/patterns/message-grouping/MessageThread";

const DAY = "12월 3일 수요일";
// The demo's clock stands still, so new messages land in the same minute as 좋아요.
const NOW = "오후 12:03";
const START: ChatMessage[] = [
  { id: "m1", author: "김하늘", mine: false, text: "점심 어때요?", date: DAY, time: "오후 12:01" },
  {
    id: "m2",
    author: "김하늘",
    mine: false,
    text: "망원동도 괜찮아요",
    date: DAY,
    time: "오후 12:01",
  },
  { id: "m3", author: "나", mine: true, text: "좋아요", date: DAY, time: NOW },
];

export function MessageGroupingDemo() {
  const [messages, setMessages] = useState(START);
  const [draft, setDraft] = useState("그럼 1시에 봬요");

  function send(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    setMessages([
      ...messages,
      {
        id: \`m\${messages.length + 1}\`,
        author: "나",
        mine: true,
        text: draft.trim(),
        date: DAY,
        time: NOW,
      },
    ]);
    setDraft("");
  }

  return (
    <div className="w-full max-w-80 space-y-4">
      <MessageThread label="김하늘과의 대화" messages={messages} />
      <form onSubmit={send} className="flex gap-2">
        <input
          aria-label="메시지"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="h-9 min-w-0 flex-1 rounded-full border border-slate-300 px-3 text-sm outline-none focus:border-blue-600"
        />
        <button
          type="submit"
          className="h-9 rounded-full bg-blue-600 px-3 text-sm font-medium text-white"
        >
          보내기
        </button>
      </form>
    </div>
  );
}
`;export{e as default};