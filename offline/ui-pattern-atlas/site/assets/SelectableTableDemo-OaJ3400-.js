var e=`import { useState } from "react";
import { SelectableTable } from "@/shared/ui/patterns/selectable-table/SelectableTable";

const examples = [
  ["김하늘", "결제 완료"],
  ["이도윤", "배송 중"],
  ["박서준", "결제 완료"],
  ["최유나", "배송 완료"],
] as const;
const orders = Array.from({ length: 248 }, (_, index) => {
  const [customer, status] = examples[index % examples.length]!;
  return { id: "A-" + (1021 + index), customer, status };
});
const pageSize = 20;
export function SelectableTableDemo() {
  const [rows, setRows] = useState(orders);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [lastArchived, setLastArchived] = useState(0);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const visible = rows.slice(page * pageSize, (page + 1) * pageSize);
  const pageSelected = visible.length > 0 && visible.every((row) => selected.has(row.id));
  function archive() {
    setRows(rows.filter((row) => !selected.has(row.id)));
    setLastArchived(selected.size);
    setSelected(new Set());
    setPage(0);
  }
  return (
    <div className="w-full max-w-sm space-y-2 text-xs text-slate-700">
      <div className="flex items-center justify-between">
        <span role="status">
          검색 결과 {rows.length}개 {lastArchived > 0 && \`· \${lastArchived}개 보관\`}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="disabled:opacity-40"
          >
            이전
          </button>
          <span>
            {page + 1}/{pages}
          </span>
          <button
            type="button"
            disabled={page + 1 >= pages}
            onClick={() => setPage(page + 1)}
            className="disabled:opacity-40"
          >
            다음
          </button>
        </div>
      </div>
      <SelectableTable
        caption="주문 목록"
        headers={["주문 번호", "고객", "상태"]}
        rows={visible}
        rowKey={(row) => row.id}
        renderCells={(row) => [row.id, row.customer, row.status]}
        selected={selected}
        onSelectedChange={setSelected}
        scrollable
        selectAllLabel="현재 페이지 주문 모두 선택"
        selectRowLabel={(row) => row.id + " 선택"}
        actions={
          <>
            <span className="font-medium text-blue-900">{selected.size}개 선택</span>
            {pageSelected && selected.size < rows.length && (
              <button
                type="button"
                onClick={() => setSelected(new Set(rows.map((row) => row.id)))}
                className="text-xs font-semibold text-blue-800 underline"
              >
                검색 결과 {rows.length}개 모두 선택
              </button>
            )}
            <button
              type="button"
              onClick={() => setSelected(new Set())}
              className="text-xs underline"
            >
              선택 해제
            </button>
            <button
              type="button"
              onClick={archive}
              className="ml-auto rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white"
            >
              보관하기
            </button>
          </>
        }
      />
    </div>
  );
}
`;export{e as default};