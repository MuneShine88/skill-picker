var e=`import { PasteCellRange } from "@/shared/ui/patterns/paste-cell-range/PasteCellRange";
export function PasteCellRangeDemo() {
  return (
    <PasteCellRange
      title="매장별 입고 수량"
      headers={["월", "화", "수"]}
      initialRows={[
        { name: "연남", values: [4, 6, 8] },
        { name: "성수", values: [3, 5, 7] },
        { name: "망원", values: [2, 4, 6] },
        { name: "합정", values: [1, 3, 5] },
      ]}
      sample={"12\\t14\\n16\\t18\\n20\\t22"}
      labels={{
        row: "매장",
        input: "클립보드 값 붙여넣기",
        example: "예시 붙여넣기",
        instruction: "시작 셀을 선택하고 붙여넣으세요.",
        apply: "적용",
        cancel: "취소",
        undo: "되돌리기",
        invalid: "같은 열 수로 정리된 0 이상의 정수를 붙여넣으세요.",
        outside: "표 범위를 벗어납니다. 시작 셀을 다시 선택하세요.",
        preview: (n) => n + "칸 미리보기",
        applied: (n) => n + "칸 적용",
        restored: "이전 수량을 복원했습니다.",
      }}
    />
  );
}
`;export{e as default};