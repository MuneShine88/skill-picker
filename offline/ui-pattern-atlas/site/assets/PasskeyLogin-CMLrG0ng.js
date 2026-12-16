var e=`export type PasskeyStatus = "idle" | "verifying" | "authenticated";

export interface PasskeySignInProps {
  readonly accountHint: string;
  readonly status: PasskeyStatus;
  readonly onAuthenticate: () => void;
  readonly onFallback: () => void;
  readonly onReset?: () => void;
}

/**
 * Passwordless passkey / biometric sign-in card with a clear verifying state and an
 * accessible fallback to password login when a device cannot use WebAuthn.
 */
export function PasskeySignIn({
  accountHint,
  status,
  onAuthenticate,
  onFallback,
  onReset,
}: PasskeySignInProps) {
  return (
    <section
      aria-label="패스키 로그인"
      className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-200 bg-white p-4"
    >
      <div className="space-y-0.5">
        <h3 className="text-sm font-semibold text-slate-900">패스키로 빠르게 로그인</h3>
        <p className="text-xs text-slate-500">{accountHint}</p>
      </div>

      {status === "authenticated" ? (
        <div className="space-y-2 rounded-xl bg-emerald-50 p-3">
          <p role="status" className="text-xs font-medium text-emerald-800">
            패스키로 로그인됐어요
          </p>
          {onReset ? (
            <button
              type="button"
              onClick={onReset}
              className="rounded-md border border-emerald-200 bg-white px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
            >
              다시 시도
            </button>
          ) : null}
        </div>
      ) : (
        <div className="space-y-2">
          <button
            type="button"
            disabled={status === "verifying"}
            onClick={onAuthenticate}
            className="w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-wait disabled:bg-slate-500"
          >
            {status === "verifying" ? "기기 생체 인증 확인 중" : "패스키로 로그인"}
          </button>
          <button
            type="button"
            onClick={onFallback}
            className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            비밀번호로 대신 로그인
          </button>
        </div>
      )}
    </section>
  );
}
`;export{e as default};