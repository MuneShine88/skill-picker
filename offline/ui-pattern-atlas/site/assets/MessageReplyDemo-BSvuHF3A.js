var e=`import { useRef, useState, type FormEvent } from "react";

import { QuotedMessage, ReplyBar } from "@/shared/ui/patterns/message-reply/MessageReply";

interface Message {
  readonly id: string;
  readonly author: string;
  readonly mine: boolean;
  readonly text: string;
  readonly replyTo?: string;
}

const START: Message[] = [
  { id: "r1", author: "김하늘", mine: false, text: "토요일에 망원 한강공원 갈래요?" },
  { id: "r2", author: "김하늘", mine: false, text: "자전거도 빌릴 수 있대요" },
  { id: "r3", author: "나", mine: true, text: "몇 시에 만나요?" },
];

export function MessageReplyDemo() {
  const [messages, setMessages] = useState(START);
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const [draft, setDraft] = useState("좋아요, 10시 어때요?");
  const [highlight, setHighlight] = useState<string | null>(null);
  const field = useRef<HTMLInputElement>(null);
  const bubbles = useRef(new Map<string, HTMLLIElement>());

  function send(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    setMessages([
      ...messages,
      {
        id: \`r\${messages.length + 1}\`,
        author: "나",
        mine: true,
        text: draft.trim(),
        replyTo: replyTo?.id,
      },
    ]);
    setDraft("");
    setReplyTo(null);
  }

  function jump(id: string) {
    bubbles.current.get(id)?.scrollIntoView?.({ block: "center", behavior: "smooth" });
    setHighlight(id);
    setTimeout(() => setHighlight((current) => (current === id ? null : current)), 1500);
  }

  return (
    <div className="w-full max-w-80 space-y-3">
      <ul aria-label="김하늘과의 대화" className="flex flex-col gap-2">
        {messages.map((message) => {
          const quoted = messages.find((item) => item.id === message.replyTo);
          return (
            <li
              key={message.id}
              ref={(element) => {
                if (element) bubbles.current.set(message.id, element);
              }}
              className={\`flex items-center gap-2 \${message.mine ? "flex-row-reverse" : ""}\`}
            >
              <div
                className={\`max-w-56 rounded-2xl px-3 py-1.5 text-sm transition-shadow \${
                  message.mine ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-900"
                } \${highlight === message.id ? "ring-2 ring-amber-400" : ""}\`}
              >
                {quoted ? (
                  <QuotedMessage
                    mine={message.mine}
                    author={quoted.author}
                    text={quoted.text}
                    onJump={() => jump(quoted.id)}
                    jumpLabel="원래 메시지로 이동"
                  />
                ) : null}
                {message.text}
              </div>
              <button
                type="button"
                aria-label={\`\${message.author}의 메시지에 답장\`}
                onClick={() => {
                  setReplyTo(message);
                  field.current?.focus();
                }}
                className="shrink-0 text-xs text-slate-500 hover:text-slate-900"
              >
                답장
              </button>
            </li>
          );
        })}
      </ul>
      <form onSubmit={send} className="space-y-2">
        {replyTo ? (
          <ReplyBar
            heading={\`\${replyTo.author} 님에게 답장\`}
            text={replyTo.text}
            onCancel={() => setReplyTo(null)}
            cancelLabel="답장 취소"
          />
        ) : null}
        <div className="flex gap-2">
          <input
            ref={field}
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
        </div>
      </form>
    </div>
  );
}
`;export{e as default};