var e=`import { useState } from "react";

import {
  ActiveSessionList,
  type DeviceSession,
} from "@/shared/ui/patterns/active-sessions/ActiveSessions";

const INITIAL_SESSIONS: readonly DeviceSession[] = [
  { id: "mac", device: "MacBook Pro", location: "서울", lastActive: "지금 사용 중", current: true },
  { id: "iphone", device: "iPhone 16", location: "서울", lastActive: "12분 전" },
  { id: "win", device: "Windows PC", location: "부산", lastActive: "어제" },
];

export function ActiveSessionsDemo() {
  const [sessions, setSessions] = useState<readonly DeviceSession[]>(INITIAL_SESSIONS);
  const [status, setStatus] = useState("");

  const handleSignOut = (id: string) => {
    const target = sessions.find((item) => item.id === id);
    setSessions((current) => current.filter((item) => item.id !== id));
    if (target) setStatus(\`\${target.device} 기기를 로그아웃했어요.\`);
  };

  return (
    <div className="grid w-full max-w-xs gap-2">
      <ActiveSessionList
        sessions={sessions}
        onSignOut={handleSignOut}
        onSignOutOthers={() => {
          setSessions((current) => current.filter((item) => item.current));
          setStatus("다른 기기를 모두 로그아웃했어요.");
        }}
      />
      <p role="status" className="min-h-4 text-xs text-slate-600">
        {status || "현재 기기를 제외하고 원격 로그아웃할 수 있어요."}
      </p>
    </div>
  );
}
`;export{e as default};