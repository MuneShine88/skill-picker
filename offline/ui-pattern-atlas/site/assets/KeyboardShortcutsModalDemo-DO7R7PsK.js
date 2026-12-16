var e=`import { useRef, useState, type KeyboardEvent } from "react";
import { KeyboardShortcutsModal } from "@/shared/ui/patterns/keyboard-shortcuts-modal/KeyboardShortcutsModal";

const searchLabel = "빠른 검색";
const newLabel = "새 문서 만들기";
const helpLabel = "단축키 안내 열기";
function chord(event: KeyboardEvent) {
  const key = event.key.toUpperCase();
  if (event.nativeEvent.isComposing || !/^[A-Z0-9?]$/.test(key)) return "";
  return [
    event.ctrlKey && "Ctrl",
    event.metaKey && "⌘",
    event.altKey && "Alt",
    event.shiftKey && key !== "?" && "Shift",
    key,
  ]
    .filter(Boolean)
    .join(" + ");
}

export function KeyboardShortcutsModalDemo() {
  const [open, setOpen] = useState(false);
  const [binding, setBinding] = useState(() =>
    /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ + K" : "Ctrl + K",
  );
  const [draft, setDraft] = useState("");
  const [editing, setEditing] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [documents, setDocuments] = useState(["주간 회의록", "디자인 검토"]);
  const record = useRef<HTMLInputElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const conflict = draft === "N" ? newLabel : draft === "?" ? helpLabel : "";
  const entries = [
    { description: searchLabel, keys: binding.split(" + ") },
    { description: newLabel, keys: ["N"] },
    { description: helpLabel, keys: ["?"] },
  ];
  function close() {
    setOpen(false);
    setEditing(false);
  }
  function handleKey(event: KeyboardEvent) {
    if (open || event.defaultPrevented || event.target instanceof HTMLInputElement || event.repeat)
      return;
    const key = chord(event);
    if (!key || ![binding, "N", "?"].includes(key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (key === "?") setOpen(true);
    else if (key === "N") setDocuments([...documents, "새 문서 " + (documents.length - 1)]);
    else {
      setSearch(true);
      requestAnimationFrame(() => searchField.current?.focus());
    }
  }
  return (
    <section
      tabIndex={0}
      aria-label="문서 작업 공간"
      onKeyDown={handleKey}
      className="w-full max-w-xs rounded-xl text-sm focus-visible:outline-blue-600"
    >
      <div hidden={open} className="space-y-2 rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex items-center justify-between">
          <strong>내 문서</strong>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded border border-slate-300 px-2 py-1 text-xs"
          >
            ? 단축키 보기
          </button>
        </div>
        <button
          type="button"
          className="rounded border border-slate-200 px-2 py-1 text-xs"
          onClick={() => {
            setSearch(true);
            requestAnimationFrame(() => searchField.current?.focus());
          }}
        >
          {searchLabel} <kbd>{binding}</kbd>
        </button>
        {search && (
          <label className="block text-xs">
            {searchLabel}
            <input
              ref={searchField}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="mt-1 block w-full rounded border border-blue-500 px-2 py-1"
            />
          </label>
        )}
        <ul className="max-h-20 overflow-auto divide-y divide-slate-100">
          {documents
            .filter((name) => name.includes(query))
            .map((name) => (
              <li key={name} className="py-1 text-xs">
                {name}
              </li>
            ))}
        </ul>
      </div>
      <KeyboardShortcutsModal closeLabel="닫기" open={open} shortcuts={entries} onClose={close}>
        <div className="mt-2 space-y-1.5 border-t border-slate-200 pt-2 text-xs">
          {editing ? (
            <>
              <label className="block">
                새 키 조합
                <input
                  ref={record}
                  value={draft}
                  autoCapitalize="characters"
                  spellCheck={false}
                  onChange={(event) => {
                    // Software keyboards may send input without a printable keydown.
                    const key = (event.nativeEvent as InputEvent).data?.toUpperCase();
                    setDraft(key && /^[A-Z0-9?]$/.test(key) ? key : "");
                  }}
                  placeholder="키 조합을 누르세요"
                  onKeyDown={(e) => {
                    if (
                      ["Tab", "Escape", "Unidentified", "Process"].includes(e.key) ||
                      e.nativeEvent.isComposing
                    )
                      return;
                    e.preventDefault();
                    e.stopPropagation();
                    const value = chord(e);
                    if (!["Control", "Alt", "Shift", "Meta"].includes(e.key)) setDraft(value);
                  }}
                  className="ml-2 w-36 rounded border border-blue-500 px-2 py-1"
                />
              </label>
              <p role="status" className="text-amber-800">
                {conflict && "이미 사용 중 · " + conflict}
              </p>
              <button
                disabled={!draft || Boolean(conflict)}
                type="button"
                onClick={() => {
                  setBinding(draft);
                  close();
                }}
                className="rounded bg-slate-900 px-3 py-1 text-white disabled:opacity-40"
              >
                저장
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraft("");
                setEditing(true);
                requestAnimationFrame(() => record.current?.focus());
              }}
              className="rounded border border-slate-300 px-2 py-1"
            >
              빠른 검색 단축키 변경
            </button>
          )}
        </div>
      </KeyboardShortcutsModal>
    </section>
  );
}
`;export{e as default};