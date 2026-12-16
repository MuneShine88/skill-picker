var e=`import { useState } from "react";

import { SlashCommandMenu } from "@/shared/ui/patterns/slash-command-menu/SlashCommandMenu";

const COMMANDS = [
  { id: "heading", label: "제목", hint: "큰 글씨 소제목", keywords: ["heading", "h2"] },
  { id: "todo", label: "할 일 목록", hint: "체크 상자", keywords: ["체크", "todo"] },
  { id: "table", label: "표", hint: "행과 열", keywords: ["table", "그리드"] },
  { id: "divider", label: "구분선", hint: "가로줄", keywords: ["divider", "hr"] },
  { id: "quote", label: "인용", hint: "들여 쓴 문단", keywords: ["quote"] },
];

type Block = { readonly id: number; readonly kind: string; readonly text?: string };

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "heading":
      return <p className="text-base font-semibold text-slate-900">제목</p>;
    case "todo":
      return (
        <label className="flex items-center gap-2 text-slate-700">
          <input type="checkbox" /> 할 일
        </label>
      );
    case "table":
      return (
        <div
          role="table"
          aria-label="새 표"
          className="grid w-40 grid-cols-3 border-t border-l border-slate-300"
        >
          {Array.from({ length: 6 }, (_, index) => (
            <span key={index} role="cell" className="h-5 border-r border-b border-slate-300" />
          ))}
        </div>
      );
    case "divider":
      return <hr className="border-slate-300" />;
    case "quote":
      return <p className="border-l-2 border-slate-300 pl-2 text-slate-600">인용</p>;
    default:
      return <p className="text-slate-700">{block.text}</p>;
  }
}

export function SlashCommandMenuDemo() {
  const [blocks, setBlocks] = useState<readonly Block[]>([
    { id: 0, kind: "text", text: "12월 1일 · 디자인팀" },
  ]);
  const add = (kind: string, text?: string) =>
    setBlocks((current) => [...current, { id: current.length, kind, text }]);

  return (
    <section className="h-72 w-80 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="px-2 text-sm font-semibold text-slate-900">주간 회의록</h3>
      <ul className="mt-2 max-h-28 space-y-2 overflow-y-auto px-2 text-sm">
        {blocks.map((block) => (
          <li key={block.id}>
            <BlockView block={block} />
          </li>
        ))}
      </ul>
      <div className="mt-1">
        <SlashCommandMenu
          commands={COMMANDS}
          onCommand={(id) => add(id)}
          onText={(text) => add("text", text)}
          labels={{
            input: "본문",
            placeholder: "/를 입력해 블록 추가",
            menu: "블록 명령",
            empty: "일치하는 명령이 없어요",
            count: (count) => \`명령 \${count}개\`,
          }}
        />
      </div>
    </section>
  );
}
`;export{e as default};