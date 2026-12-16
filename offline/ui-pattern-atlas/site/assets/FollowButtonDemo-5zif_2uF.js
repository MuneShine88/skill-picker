var e=`import { useState } from "react";

import { FollowButton } from "@/shared/ui/patterns/follow/FollowButton";

export function FollowButtonDemo() {
  const [following, setFollowing] = useState(false);
  return (
    <section className="grid w-80 gap-3 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-12 place-items-center rounded-full bg-amber-100 font-semibold text-amber-900"
        >
          동
        </span>
        <div className="flex-1">
          <h3 className="font-semibold text-slate-900">동네가게</h3>
          <p className="text-sm text-slate-600">{\`팔로워 \${following ? 129 : 128}명\`}</p>
        </div>
        <FollowButton
          accountName="동네가게"
          following={following}
          onToggle={setFollowing}
          followLabel="팔로우"
          followingLabel="팔로잉"
        />
      </div>
      <p role="status" className="min-h-5 text-sm text-slate-600">
        {following ? "피드에 새 글이 모여요" : ""}
      </p>
    </section>
  );
}
`;export{e as default};