var e=`import { useRef, useState, type FormEvent } from "react";

import {
  OutgoingMessage,
  type SendStatus,
} from "@/shared/ui/patterns/message-retry/OutgoingMessage";

interface Sent {
  readonly id: number;
  readonly text: string;
  readonly status: SendStatus;
}

// A stand-in for the network: a send settles after 0.6 seconds and fails while the connection is off.
export function MessageRetryDemo() {
  const [messages, setMessages] = useState<Sent[]>([]);
  const [draft, setDraft] = useState("지금 출발해요");
  const [online, setOnline] = useState(false);
  const onlineNow = useRef(online);
  const nextId = useRef(1);

  function deliver(id: number) {
    setMessages((current) =>
      current.map((item) => (item.id === id ? { ...item, status: "sending" } : item)),
    );
    setTimeout(() => {
      const status: SendStatus = onlineNow.current ? "sent" : "failed";
      setMessages((current) =>
        current.map((item) => (item.id === id ? { ...item, status } : item)),
      );
    }, 600);
  }

  function send(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    const id = nextId.current;
    nextId.current += 1;
    setMessages((current) => [...current, { id, text: draft.trim(), status: "sending" }]);
    setDraft("");
    deliver(id);
  }

  return (
    <div className="w-full max-w-80 space-y-4">
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={online}
          onChange={(event) => {
            onlineNow.current = event.target.checked;
            setOnline(event.target.checked);
          }}
        />
        인터넷 연결
      </label>
      <ul aria-label="박서준과의 대화" className="flex min-h-24 flex-col gap-3">
        {messages.map((message) => (
          <li key={message.id}>
            <OutgoingMessage
              text={message.text}
              status={message.status}
              time="오후 3:20"
              onRetry={() => deliver(message.id)}
              onRemove={() =>
                setMessages((current) => current.filter((item) => item.id !== message.id))
              }
              labels={{
                sending: "보내는 중",
                failed: "전송 실패",
                retry: "재전송",
                remove: "삭제",
              }}
            />
          </li>
        ))}
      </ul>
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