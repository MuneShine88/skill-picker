var e=`import { PhoneVerification } from "@/shared/ui/patterns/phone-verification/PhoneVerification";

const CARRIERS = ["SKT", "KT", "LG U+", "알뜰폰"];

export function PhoneVerificationDemo() {
  return (
    <div className="w-full max-w-80">
      <PhoneVerification
        carriers={CARRIERS}
        onRequestCode={() => {}}
        verify={(code) => code === "123456"}
        labels={{
          carrier: "통신사",
          phone: "휴대폰 번호",
          send: "인증번호 받기",
          resend: "다시 받기",
          code: "인증번호",
          codeHint: "데모 번호 123456",
          confirm: "확인",
          timeLeft: (time) => \`남은 시간 \${time}\`,
          expired: "시간이 지났어요. 인증번호를 다시 받아 주세요",
          wrong: "인증번호가 맞지 않아요",
          done: "본인인증이 끝났어요",
        }}
      />
    </div>
  );
}
`;export{e as default};