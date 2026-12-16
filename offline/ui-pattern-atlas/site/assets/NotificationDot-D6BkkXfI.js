var e=`export interface NotificationDotProps {
  readonly show: boolean;
  readonly className?: string;
}

/**
 * Small dot on an icon that only says something new arrived, without a count. It is decorative:
 * put the news in the control's accessible name too ("알림, 새 알림 있음"), because a dot alone is
 * not read. Hide it once the news has been opened.
 */
export function NotificationDot({ show, className = "" }: NotificationDotProps) {
  if (!show) return null;
  return (
    <span
      aria-hidden="true"
      className={\`size-2.5 rounded-full bg-rose-600 ring-2 ring-white \${className}\`}
    />
  );
}
`;export{e as default};