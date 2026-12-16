var e=`import { useId, useState } from "react";

export interface FooterLink {
  readonly label: string;
  readonly href: string;
  /** Draw it bolder, e.g. the privacy policy, which Korean law asks to stand out. */
  readonly emphasis?: boolean;
}

export interface FooterProps {
  readonly links: readonly FooterLink[];
  /** Name of the disclosure button, e.g. "사업자 정보". */
  readonly infoLabel: string;
  readonly info: readonly { readonly term: string; readonly detail: string }[];
  readonly copyright: string;
  /** Name of the link list, so it is not confused with the main navigation. */
  readonly navLabel?: string;
  readonly defaultOpen?: boolean;
}

/**
 * The end of every page: policy links, the company's legal details and the copyright. The
 * details sit behind a disclosure button so the footer stays short on phones; it is a real
 * \`<footer>\`, so screen readers can jump to it as the contentinfo landmark.
 */
export function Footer({
  links,
  infoLabel,
  info,
  copyright,
  navLabel = "사이트 정보",
  defaultOpen = false,
}: FooterProps) {
  const [open, setOpen] = useState(defaultOpen);
  const infoId = useId();

  return (
    <footer className="space-y-3 border-t border-slate-200 bg-slate-50 px-5 py-4 text-xs text-slate-600">
      <nav aria-label={navLabel}>
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={\`hover:underline \${link.emphasis ? "font-bold text-slate-900" : ""}\`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={infoId}
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-1 font-medium text-slate-700"
      >
        {infoLabel}
        <span aria-hidden="true" className={\`transition \${open ? "rotate-180" : ""}\`}>
          ▾
        </span>
      </button>
      <dl id={infoId} hidden={!open} className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
        {info.map((row) => (
          <div key={row.term} className="contents">
            <dt className="text-slate-500">{row.term}</dt>
            <dd>{row.detail}</dd>
          </div>
        ))}
      </dl>
      <p className="text-slate-500">{copyright}</p>
    </footer>
  );
}
`;export{e as default};