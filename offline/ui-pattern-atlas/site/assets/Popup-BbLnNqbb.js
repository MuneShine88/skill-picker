var e=`import { useId, type ReactNode } from "react";

export interface PopupProps {
  readonly open: boolean;
  readonly title: string;
  readonly onClose: () => void;
  readonly children?: ReactNode;
}

/**
 * Small window over a corner of its nearest positioned parent. It is not modal: it takes no
 * focus when it opens and everything behind it stays usable. Escape inside it closes it.
 */
export function Popup({ open, title, onClose, children }: PopupProps) {
  const titleId = useId();
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      className="absolute right-3 bottom-3 grid w-52 gap-2 rounded-xl border border-slate-200 bg-white p-3 text-slate-900 shadow-lg"
    >
      <h3 id={titleId} className="text-sm font-semibold">
        {title}
      </h3>
      {children}
    </div>
  );
}
`;export{e as default};