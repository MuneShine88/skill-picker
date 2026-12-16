var e=`import { useState } from "react";

import { ReferralCard } from "@/shared/ui/patterns/referral-reward/ReferralCard";

const CODE = "SEOUL24";
const LINK = \`https://example.com/invite/\${CODE}\`;

export function ReferralRewardDemo() {
  const [shared, setShared] = useState(false);

  return (
    <div className="w-full max-w-80 space-y-2">
      <ReferralCard
        code={CODE}
        joined={2}
        goal={3}
        onCopy={(code) => void navigator.clipboard?.writeText(code)}
        onShare={() => {
          if (navigator.share)
            void navigator.share({ title: "같이 써요", url: LINK }).catch(() => {});
          else void navigator.clipboard?.writeText(LINK);
          setShared(true);
        }}
        labels={{
          heading: "친구 초대하고 5,000P 받기",
          code: "내 초대 코드",
          copy: "복사",
          copied: "복사했어요",
          share: "초대 링크 공유",
          progress: (joined, goal) => \`초대한 친구 \${joined}/\${goal}명\`,
          next: "1명 더 초대하면 5,000P를 받아요",
        }}
      />
      <p className="min-h-5 text-center text-xs text-slate-500">
        {shared ? "공유할 수 없는 브라우저에서는 링크를 복사해요" : ""}
      </p>
    </div>
  );
}
`;export{e as default};