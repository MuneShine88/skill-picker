var e=`import { useState } from "react";
import { BulkActions, type BulkItem } from "@/shared/ui/patterns/bulk-actions/BulkActions";

const FILES: readonly BulkItem[] = [
  { id: "march", name: "영수증_3월.pdf", detail: "1.2MB" },
  { id: "april", name: "영수증_4월.pdf", detail: "980KB" },
  { id: "contract", name: "계약서.pdf", detail: "3.4MB" },
  { id: "quote", name: "견적서.xlsx", detail: "64KB" },
];

export function BulkActionsDemo() {
  const [files, setFiles] = useState(FILES);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [last, setLast] = useState<{
    verb: string;
    failed: readonly string[];
    files: readonly BulkItem[];
  } | null>(null);

  const all = files.length > 0 && files.every((file) => selected.has(file.id));
  return (
    <section className="grid w-full max-w-xs gap-2 rounded-3xl border border-slate-200 bg-white p-3">
      {files.length > 0 && (
        <label className="flex items-center gap-2 text-xs text-slate-700">
          <input
            type="checkbox"
            aria-label="파일 전체 선택"
            checked={all}
            onChange={() => setSelected(new Set(all ? [] : files.map((file) => file.id)))}
          />
          전체 선택
        </label>
      )}
      <BulkActions
        items={files}
        selected={selected}
        onSelectedChange={setSelected}
        onAction={(action, ids) => {
          const failed: readonly string[] =
            action === "archive" ? ids.filter((id) => id === "contract") : [];
          const done = files.filter((file) => ids.includes(file.id) && !failed.includes(file.id));
          setLast({
            failed,
            verb: action === "delete" ? "지웠어요" : "보관했어요",
            files: done,
          });
          setFiles((current) => current.filter((file) => !done.includes(file)));
          setSelected(new Set());
        }}
        rowFeedback={(item) =>
          last?.failed.includes(item.id) && (
            <div className="flex items-center justify-between gap-2 px-3 pb-2 text-xs">
              <span className="text-amber-800">연결이 끊겼습니다</span>
              <button
                type="button"
                className="rounded border border-slate-300 px-2 py-1"
                onClick={() => {
                  setFiles(files.filter((file) => file.id !== item.id));
                  setSelected(new Set([...selected].filter((id) => id !== item.id)));
                  setLast({
                    ...last,
                    files: [...last.files, item],
                    failed: last.failed.filter((id) => id !== item.id),
                  });
                }}
              >
                다시 시도
              </button>
            </div>
          )
        }
        labels={{
          count: (count) => \`\${count}개 선택\`,
          archive: "보관",
          delete: "삭제",
          clear: "선택 해제",
          toolbar: "선택한 파일 작업",
        }}
      />
      <div role="status" className="min-h-8">
        {last ? (
          <p className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-xs text-white">
            <span className="flex-1">
              {last.failed.length
                ? \`\${last.files.length}개 보관 · \${last.failed.length}개 실패\`
                : \`파일 \${last.files.length}개를 \${last.verb}\`}
            </span>
            {last.files.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setFiles(
                    FILES.filter((file) => files.includes(file) || last.files.includes(file)),
                  );
                  setLast(null);
                }}
                className="font-semibold text-sky-300"
              >
                되돌리기
              </button>
            )}
          </p>
        ) : null}
      </div>
    </section>
  );
}
`;export{e as default};