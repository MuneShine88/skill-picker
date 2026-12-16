var e=`import { useRef, useState } from "react";

import { PinnedBanner } from "@/shared/ui/patterns/pinned-message/PinnedBanner";

const MESSAGES = [
  { id: "p1", author: "이도윤", text: "토요일 10시 망원 한강공원 집합이에요" },
  { id: "p2", author: "박서준", text: "돗자리는 제가 챙길게요" },
  { id: "p3", author: "김하늘", text: "간식 사 갈게요" },
];

export function PinnedMessageDemo() {
  const [pinned, setPinned] = useState<string | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const rows = useRef(new Map<string, HTMLLIElement>());
  const pin = MESSAGES.find((message) => message.id === pinned);

  function jump(id: string) {
    rows.current.get(id)?.scrollIntoView?.({ block: "center", behavior: "smooth" });
    setHighlight(id);
    setTimeout(() => setHighlight((current) => (current === id ? null : current)), 1500);
  }

  return (
    <div className="w-full max-w-80 space-y-2">
      <div className="min-h-11">
        {pin ? (
          <PinnedBanner
            label="공지"
            author={pin.author}
            text={pin.text}
            onJump={() => jump(pin.id)}
            onUnpin={() => setPinned(null)}
            jumpLabel="고정된 메시지로 이동"
            unpinLabel="고정 해제"
          />
        ) : null}
      </div>
      <ul aria-label="소풍 단체방" className="space-y-3">
        {MESSAGES.map((message) => (
          <li
            key={message.id}
            ref={(element) => {
              if (element) rows.current.set(message.id, element);
            }}
          >
            <p className="text-xs font-medium text-slate-600">{message.author}</p>
            <div className="mt-1 flex items-center gap-2">
              <p
                className={\`rounded-2xl bg-slate-100 px-3 py-1.5 text-sm text-slate-900 \${
                  highlight === message.id ? "ring-2 ring-amber-400" : ""
                }\`}
              >
                {message.text}
              </p>
              <button
                type="button"
                aria-label={\`\${message.author}의 메시지 고정\`}
                aria-pressed={pinned === message.id}
                onClick={() => setPinned(message.id)}
                className="shrink-0 text-xs text-slate-500 hover:text-slate-900 aria-pressed:font-medium aria-pressed:text-amber-700"
              >
                고정
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
`;export{e as default};