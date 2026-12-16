var e=`import { FillHandle } from "@/shared/ui/patterns/fill-handle/FillHandle";

export function FillHandleDemo() {
  return (
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-base font-semibold text-slate-900">주간 입고 계획</h3>
      <FillHandle
        caption="주간 입고 계획"
        columns={["1주", "2주", "3주", "4주", "5주"]}
        rowLabel="입고(박스)"
        initialValues={[2, 4, null, null, null]}
        selectionEnd={1}
        handleLabel="채우기 핸들. 오른쪽 화살표로 범위를 늘리고 Enter로 채우기"
        idleMessage="모서리 핸들을 끌어 이어서 채우세요"
        filledMessage={(filled) => \`\${filled.length}칸에 \${filled.join(", ")} 채움\`}
      />
    </section>
  );
}
`;export{e as default};