var e=`import { useState } from "react";

import { ActivityFeed, type Activity } from "@/shared/ui/patterns/activity-feed/ActivityFeed";

const SHOWN: readonly Activity[] = [
  {
    id: "comment",
    actor: "이도윤",
    action: "님이 '3분기 보고서'에 댓글을 남겼어요",
    time: "2분 전",
  },
  { id: "edit", actor: "박서연", action: "님이 '출시 일정'을 수정했어요", time: "15분 전" },
  { id: "upload", actor: "최민준", action: "님이 '디자인 시안'을 올렸어요", time: "1시간 전" },
];

const ARRIVED: readonly Activity[] = [
  { id: "share", actor: "김하늘", action: "님이 '3분기 보고서'를 공유했어요", time: "방금 전" },
];

export function ActivityFeedDemo() {
  const [activities, setActivities] = useState(SHOWN);
  const [pending, setPending] = useState(ARRIVED);

  return (
    <div className="w-full max-w-xs">
      <ActivityFeed
        label="팀 활동"
        activities={activities}
        pendingCount={pending.length}
        pendingLabel={(count) => \`새 활동 \${count}개\`}
        onShowPending={() => {
          setActivities((current) => [...pending, ...current]);
          setPending([]);
        }}
      />
    </div>
  );
}
`;export{e as default};