var e=`import { useEffect, useState, useSyncExternalStore } from "react";

type Permission = "view" | "edit";
interface LinkRecord {
  id: string;
  permission: Permission;
  duration: number;
  expiresAt: number;
  text: string;
}
interface Props {
  readonly title: string;
  readonly initialText: string;
  readonly storageKey: string;
  readonly labels: {
    owner: string;
    recipient: string;
    open: string;
    create: string;
    replace: string;
    expire: string;
    expired: string;
    permission: string;
    view: string;
    edit: string;
    duration: string;
    day: string;
    week: string;
    address: string;
    save: string;
    saved: string;
    unavailable: string;
  };
}
const DAY = 86400000;
const CHANGE = "share-link-demo-change";
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(CHANGE, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(CHANGE, update);
  };
}
function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function decode(raw: string | null): LinkRecord | null {
  if (!raw) return null;
  try {
    const row = JSON.parse(raw);
    return row &&
      typeof row.id === "string" &&
      ["view", "edit"].includes(row.permission) &&
      [1, 7].includes(row.duration) &&
      Number.isFinite(row.expiresAt) &&
      typeof row.text === "string"
      ? row
      : null;
  } catch {
    return null;
  }
}

function DocumentEditor({
  text,
  save,
  label,
}: {
  text: string;
  save: (text: string) => void;
  label: string;
}) {
  const [draft, setDraft] = useState(text);
  return (
    <div className="space-y-1">
      <textarea
        aria-label="문서 내용"
        rows={2}
        className="w-full rounded border border-blue-400 px-2 py-1"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <button
        type="button"
        className="rounded bg-blue-700 px-3 py-1 text-white disabled:opacity-40"
        disabled={draft === text}
        onClick={() => save(draft)}
      >
        {label}
      </button>
    </div>
  );
}
/** Local browser simulation. Recipients resolve the link ID against the current grant. */
export function ShareLinkSettings({ title, initialText, storageKey, labels }: Props) {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(storageKey),
    () => null,
  );
  const link = decode(raw);
  const [preview, setPreview] = useState<string | null>(null);
  const [role, setRole] = useState<Permission>("view");
  const [days, setDays] = useState(1);
  const [message, setMessage] = useState("");
  const [now, setNow] = useState(() => Date.now());
  const expiry = link?.expiresAt;
  useEffect(() => {
    if (!expiry) return;
    const timer = window.setTimeout(() => setNow(Date.now()), Math.max(0, expiry - Date.now()) + 1);
    return () => window.clearTimeout(timer);
  }, [expiry]);
  const url = new URL(window.location.href);
  const requested = url.searchParams.get("shared");
  const recipient = requested ?? preview;
  const live = Boolean(link && link.expiresAt > now);
  if (link) url.searchParams.set("shared", link.id);
  function persist(next: LinkRecord) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGE));
      setMessage("");
      return true;
    } catch {
      setMessage(labels.unavailable);
      return false;
    }
  }
  function change(
    patch: Partial<Pick<LinkRecord, "permission" | "duration" | "expiresAt" | "text">>,
    requireEdit = false,
  ) {
    const latest = decode(read(storageKey));
    if (
      !latest ||
      latest.id !== (recipient ?? link?.id) ||
      latest.expiresAt <= Date.now() ||
      (requireEdit && latest.permission !== "edit")
    ) {
      setNow(Date.now());
      return false;
    }
    return persist({ ...latest, ...patch });
  }
  const activeRole = live && link ? link.permission : role;
  const activeDays = live && link ? link.duration : days;
  const button = "rounded border border-slate-300 bg-white px-2 py-1";
  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800">
      <header className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">{title}</h3>
        {preview !== null && requested === null && (
          <button
            type="button"
            className={button}
            onClick={() => {
              setPreview(null);
              setMessage("");
            }}
          >
            {labels.owner}
          </button>
        )}
      </header>
      {recipient !== null ? (
        live && link?.id === recipient ? (
          <>
            <p className="font-medium text-blue-800">
              {link.permission === "edit" ? labels.edit : labels.view}
            </p>
            {link.permission === "edit" ? (
              <DocumentEditor
                key={link.id + link.text}
                text={link.text}
                label={labels.save}
                save={(value) => {
                  if (change({ text: value }, true)) setMessage(labels.saved);
                }}
              />
            ) : (
              <p className="rounded bg-slate-50 p-2">{link.text}</p>
            )}
          </>
        ) : (
          <p className="rounded bg-amber-50 p-2 text-amber-900">{labels.expired}</p>
        )
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            <label className="grid gap-1">
              {labels.permission}
              <select
                className={button}
                value={activeRole}
                onChange={(e) => {
                  const permission = e.target.value as Permission;
                  setRole(permission);
                  if (live) change({ permission });
                }}
              >
                <option value="view">{labels.view}</option>
                <option value="edit">{labels.edit}</option>
              </select>
            </label>
            <label className="grid gap-1">
              {labels.duration}
              <select
                className={button}
                value={activeDays}
                onChange={(e) => {
                  const duration = Number(e.target.value);
                  setDays(duration);
                  if (live) change({ duration, expiresAt: Date.now() + duration * DAY });
                }}
              >
                <option value={1}>{labels.day}</option>
                <option value={7}>{labels.week}</option>
              </select>
            </label>
          </div>
          {link && (
            <div className="flex items-center gap-2">
              <input
                aria-label={labels.address}
                className="min-w-0 flex-1 rounded border border-slate-200 px-2 py-1 text-slate-600"
                readOnly
                value={url.href}
                onFocus={(e) => e.target.select()}
              />
              <a
                className="text-blue-800 underline"
                href={url.href}
                target="_blank"
                rel="noreferrer"
              >
                {labels.open}
              </a>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {link && (
              <button
                type="button"
                className={button}
                onClick={() => {
                  setPreview(link.id);
                  setMessage("");
                }}
              >
                {labels.recipient}
              </button>
            )}
            {live ? (
              <button type="button" className={button} onClick={() => change({ expiresAt: 0 })}>
                {labels.expire}
              </button>
            ) : (
              <button
                type="button"
                className="rounded bg-blue-700 px-2 py-1 text-white"
                onClick={() =>
                  persist({
                    id: crypto.randomUUID(),
                    permission: role,
                    duration: days,
                    expiresAt: Date.now() + days * DAY,
                    text: link?.text ?? initialText,
                  })
                }
              >
                {link ? labels.replace : labels.create}
              </button>
            )}
          </div>
        </>
      )}
      <p role="status" className="text-slate-600">
        {message || (recipient === null && link && !live ? labels.expired : "")}
      </p>
    </section>
  );
}
`;export{e as default};