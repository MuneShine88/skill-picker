var e=`export interface SkipLinkProps {
  readonly href: string;
  readonly label?: string;
  /** Keep visible for embedded demos; in production leave false so it appears on focus. */
  readonly alwaysVisible?: boolean;
  readonly onSkip?: () => void;
}

/**
 * First focusable link on a page that lets keyboard and screen-reader users jump past
 * repeated navigation straight to the main content landmark.
 */
export function SkipLink({
  href,
  label = "본문으로 건너뛰기",
  alwaysVisible = false,
  onSkip,
}: SkipLinkProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        if (!onSkip) return;
        event.preventDefault();
        onSkip();
      }}
      className={\`\${
        alwaysVisible ? "inline-block" : "sr-only focus:not-sr-only focus:inline-block"
      } rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none\`}
    >
      {label}
    </a>
  );
}
`;export{e as default};