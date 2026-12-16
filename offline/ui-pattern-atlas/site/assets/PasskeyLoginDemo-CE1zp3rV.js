var e=`import { useEffect, useState } from "react";

import { PasskeySignIn, type PasskeyStatus } from "@/shared/ui/patterns/passkey-login/PasskeyLogin";

export function PasskeyLoginDemo() {
  const [status, setStatus] = useState<PasskeyStatus>("idle");
  const [fallbackNote, setFallbackNote] = useState(false);

  useEffect(() => {
    if (status !== "verifying") return;
    const timer = window.setTimeout(() => setStatus("authenticated"), 700);
    return () => window.clearTimeout(timer);
  }, [status]);

  return (
    <div className="grid w-full max-w-xs gap-2">
      <PasskeySignIn
        accountHint="sky@example.com"
        status={status}
        onAuthenticate={() => {
          setFallbackNote(false);
          setStatus("verifying");
        }}
        onFallback={() => {
          setStatus("idle");
          setFallbackNote(true);
        }}
        onReset={() => setStatus("idle")}
      />
      {fallbackNote ? (
        <p role="status" className="text-xs text-slate-600">
          비밀번호 입력 화면으로 전환했어요.
        </p>
      ) : (
        <p className="sr-only">패스키로 로그인하면 생체 인증 확인 후 로그인돼요.</p>
      )}
    </div>
  );
}
`;export{e as default};