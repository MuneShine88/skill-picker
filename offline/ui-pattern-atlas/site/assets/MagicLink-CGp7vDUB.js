var e=`import { useId } from "react";

export interface MagicLinkFormProps {
  readonly email: string;
  readonly onEmailChange: (value: string) => void;
  readonly sent: boolean;
  readonly error?: string;
  readonly onSubmit: () => void;
  readonly onChangeEmail: () => void;
}

/**
 * Passwordless email magic-link form that validates the email, sends a time-limited sign-in
 * link, and switches to a clear check-your-inbox screen with an option to correct the address.
 */
export function MagicLinkForm({
  email,
  onEmailChange,
  sent,
  error,
  onSubmit,
  onChangeEmail,
}: MagicLinkFormProps) {
  const inputId = useId();
  const errorId = useId();

  if (sent) {
    return (
      <section
        aria-label="매직 링크 발송 완료"
        className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4"
      >
        <h3 className="text-sm font-semibold text-slate-900">메일함을 확인해 주세요</h3>
        <p role="status" className="text-xs leading-relaxed text-slate-600">
          <strong className="font-medium text-slate-900">{email}</strong> 주소로 로그인 링크를
          보냈어요. 15분 안에 눌러 로그인하세요.
        </p>
        <button
          type="button"
          onClick={onChangeEmail}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          이메일 바꾸기
        </button>
      </section>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      noValidate
      className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-200 bg-white p-4"
    >
      <div className="space-y-1">
        <label htmlFor={inputId} className="block text-xs font-medium text-slate-700">
          이메일
        </label>
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          value={email}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onEmailChange(event.target.value)}
          placeholder="name@example.com"
          className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        />
        {error ? (
          <p id={errorId} role="alert" className="text-xs text-rose-600">
            {error}
          </p>
        ) : null}
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
      >
        로그인 링크 받기
      </button>
    </form>
  );
}
`;export{e as default};