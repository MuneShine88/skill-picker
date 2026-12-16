var e=`import { useEffect, useId, useRef, type ReactNode } from "react";

export interface BlurProps {
  readonly open: boolean;
  /** Called on Escape or a press on the covered background. */
  readonly onClose: () => void;
  readonly title: string;
  readonly children?: ReactNode;
}

/**
 * Dialog over a blurred page. Built on the native \`<dialog>\`, so the page behind is inert, focus
 * stays inside and returns on close. A light layer goes with the blur for browsers without it.
 */
export function Blur({ open, onClose, title, children }: BlurProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-64 rounded-2xl bg-white p-0 text-slate-900 shadow-xl backdrop:bg-white/30 backdrop:backdrop-blur-md"
    >
      <div className="grid gap-4 p-5 text-center">
        <h2 id={titleId} className="text-base font-semibold">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
`;export{e as default};