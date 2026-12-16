var e=`export interface FollowButtonProps {
  readonly following: boolean;
  readonly onToggle: (following: boolean) => void;
  /** Account name, so the button reads "동네가게 팔로우". */
  readonly accountName: string;
  readonly followLabel?: string;
  readonly followingLabel?: string;
}

/**
 * Follow toggle. The text says the current state, so it does not rely on colour, and the account
 * name in the accessible name keeps several buttons in a list apart.
 */
export function FollowButton({
  following,
  onToggle,
  accountName,
  followLabel = "팔로우",
  followingLabel = "팔로잉",
}: FollowButtonProps) {
  const label = following ? followingLabel : followLabel;
  return (
    <button
      type="button"
      aria-label={\`\${accountName} \${label}\`}
      onClick={() => onToggle(!following)}
      className={\`min-w-20 rounded-full border px-4 py-1.5 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none \${
        following
          ? "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
          : "border-blue-600 bg-blue-600 text-white hover:bg-blue-700"
      }\`}
    >
      {label}
    </button>
  );
}
`;export{e as default};