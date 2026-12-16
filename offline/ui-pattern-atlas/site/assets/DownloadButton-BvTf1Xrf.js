var e=`export interface DownloadButtonProps {
  readonly href: string;
  /** Name the file is saved under. */
  readonly fileName: string;
  readonly label: string;
  /** Format and size, e.g. "PDF, 240KB". */
  readonly detail: string;
  readonly onDownload?: () => void;
}

/** Link that saves a file. The format and size are part of its name, so they are read too. */
export function DownloadButton({ href, fileName, label, detail, onDownload }: DownloadButtonProps) {
  return (
    <a
      href={href}
      download={fileName}
      onClick={onDownload}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4">
        <path
          d="M10 3v9m-3.5-3.5L10 12l3.5-3.5M4 16h12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label} <span className="font-normal">{detail}</span>
    </a>
  );
}
`;export{e as default};