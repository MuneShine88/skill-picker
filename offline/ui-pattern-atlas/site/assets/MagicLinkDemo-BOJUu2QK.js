var e=`import { useState } from "react";

import { MagicLinkForm } from "@/shared/ui/patterns/magic-link/MagicLink";

export function MagicLinkDemo() {
  const [email, setEmail] = useState("sky@example.com");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);

  const handleSubmit = () => {
    if (!email.includes("@")) {
      setError("올바른 이메일 주소를 입력해 주세요.");
      return;
    }
    setError(undefined);
    setSent(true);
  };

  return (
    <div className="grid w-full max-w-xs gap-1">
      <MagicLinkForm
        email={email}
        onEmailChange={(value) => {
          setEmail(value);
          if (error) setError(undefined);
        }}
        sent={sent}
        error={error}
        onSubmit={handleSubmit}
        onChangeEmail={() => setSent(false)}
      />
      <p className="sr-only">로그인 링크 받기를 누르면 메일함을 확인해 주세요 안내로 바뀌어요.</p>
    </div>
  );
}
`;export{e as default};