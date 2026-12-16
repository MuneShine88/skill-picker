var e=`import { useRef, useState } from "react";

import { EmojiPicker } from "@/shared/ui/patterns/emoji-picker/EmojiPicker";

const CATEGORIES = [
  {
    id: "face",
    label: "표정",
    emojis: [
      { char: "😀", name: "웃는 얼굴" },
      { char: "😂", name: "기쁨의 눈물" },
      { char: "😍", name: "하트 눈" },
      { char: "🥲", name: "웃으며 눈물" },
      { char: "😮", name: "놀람" },
      { char: "😴", name: "잠" },
    ],
  },
  {
    id: "animal",
    label: "동물",
    emojis: [
      { char: "🐶", name: "강아지" },
      { char: "🐱", name: "고양이" },
      { char: "🐻", name: "곰" },
      { char: "🐰", name: "토끼" },
      { char: "🐧", name: "펭귄" },
      { char: "🦊", name: "여우" },
    ],
  },
  {
    id: "weather",
    label: "날씨",
    emojis: [
      { char: "☀️", name: "해" },
      { char: "⛅", name: "구름과 해" },
      { char: "🌧️", name: "비" },
      { char: "⛄", name: "눈사람" },
      { char: "🌈", name: "무지개" },
      { char: "⚡", name: "번개" },
    ],
  },
];

export function EmojiPickerDemo() {
  const [text, setText] = useState("좋은 아침이에요");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className="relative h-64 w-full max-w-xs"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="flex gap-2">
        <input
          ref={inputRef}
          aria-label="댓글"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <button
          type="button"
          aria-label="이모지"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          className="grid size-10 place-items-center rounded-lg border border-slate-300 text-lg"
        >
          😊
        </button>
      </div>
      {open ? (
        <div role="dialog" aria-label="이모지 선택" className="absolute top-12 right-0 z-10">
          <EmojiPicker
            categories={CATEGORIES}
            searchLabel="이모지 검색"
            categoryLabel="분류"
            emptyText="맞는 이모지가 없어요"
            onPick={(emoji) => {
              setText((current) => \`\${current} \${emoji}\`);
              setOpen(false);
              inputRef.current?.focus();
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
`;export{e as default};