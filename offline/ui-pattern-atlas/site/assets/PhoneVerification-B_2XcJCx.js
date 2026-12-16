var e=`import { useEffect, useId, useState, type FormEvent } from "react";

export interface PhoneVerificationLabels {
  readonly carrier: string;
  readonly phone: string;
  readonly send: string;
  readonly resend: string;
  readonly code: string;
  /** Placeholder for the code field. */
  readonly codeHint?: string;
  readonly confirm: string;
  /** Visible countdown, e.g. "2:59" → "남은 시간 2:59". */
  readonly timeLeft: (time: string) => string;
  readonly expired: string;
  readonly wrong: string;
  readonly done: string;
}

export interface PhoneVerificationProps {
  readonly carriers: readonly string[];
  readonly labels: PhoneVerificationLabels;
  /** Sends the code; called with the carrier and the phone number's digits. */
  readonly onRequestCode: (carrier: string, phone: string) => void;
  readonly verify: (code: string) => boolean;
  readonly onVerified?: () => void;
  readonly codeLength?: number;
  /** Seconds the code stays valid. */
  readonly expiresIn?: number;
}

/** 01012345678 → 010-1234-5678, 0101234567 → 010-123-4567. */
export function formatMobile(digits: string): string {
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return \`\${digits.slice(0, 3)}-\${digits.slice(3)}\`;
  const middle = digits.length === 11 ? 4 : 3;
  return \`\${digits.slice(0, 3)}-\${digits.slice(3, 3 + middle)}-\${digits.slice(3 + middle)}\`;
}

function clock(seconds: number): string {
  return \`\${Math.floor(seconds / 60)}:\${String(seconds % 60).padStart(2, "0")}\`;
}

/**
 * Mobile identity check: pick the carrier, enter the number, receive a code and type it back
 * before the countdown ends. The code field only appears once a code has been sent.
 */
export function PhoneVerification({
  carriers,
  labels,
  onRequestCode,
  verify,
  onVerified,
  codeLength = 6,
  expiresIn = 180,
}: PhoneVerificationProps) {
  const id = useId();
  const [carrier, setCarrier] = useState("");
  const [phone, setPhone] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [verified, setVerified] = useState(false);
  const canSend = carrier !== "" && /^01\\d{8,9}$/.test(phone) && !verified;
  const expired = remaining === 0;

  useEffect(() => {
    if (remaining === null || remaining <= 0 || verified) return;
    const timer = setTimeout(() => setRemaining(remaining - 1), 1000);
    return () => clearTimeout(timer);
  }, [remaining, verified]);

  function send() {
    onRequestCode(carrier, phone);
    setRemaining(expiresIn);
    setCode("");
    setError("");
  }

  // A code belongs to the number it was sent to: changing either detail asks for a new one.
  function changeDetails(nextCarrier: string, nextPhone: string) {
    setCarrier(nextCarrier);
    setPhone(nextPhone);
    if (nextCarrier === carrier && nextPhone === phone) return;
    setRemaining(null);
    setCode("");
    setError("");
  }

  function confirm(event: FormEvent) {
    event.preventDefault();
    if (verify(code)) {
      setVerified(true);
      setError("");
      onVerified?.();
    } else {
      setError(labels.wrong);
    }
  }

  const field =
    "h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-50";
  const button =
    "h-10 shrink-0 rounded-md px-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40";
  const message = verified ? labels.done : expired ? labels.expired : error;

  return (
    <form onSubmit={confirm} className="space-y-4">
      <fieldset disabled={verified}>
        <legend className="text-sm font-medium text-slate-800">{labels.carrier}</legend>
        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {carriers.map((name) => (
            <label
              key={name}
              className="cursor-pointer rounded-md border border-slate-300 py-2 text-center text-sm whitespace-nowrap text-slate-700 has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-blue-600"
            >
              <input
                type="radio"
                name={\`\${id}-carrier\`}
                value={name}
                checked={carrier === name}
                onChange={() => changeDetails(name, phone)}
                className="sr-only"
              />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={\`\${id}-phone\`} className="text-sm font-medium text-slate-800">
          {labels.phone}
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id={\`\${id}-phone\`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            value={formatMobile(phone)}
            disabled={verified}
            onChange={(event) =>
              changeDetails(carrier, event.target.value.replace(/\\D/g, "").slice(0, 11))
            }
            className={field}
          />
          <button
            type="button"
            disabled={!canSend}
            onClick={send}
            className={\`\${button} border border-slate-300 text-slate-800 hover:bg-slate-50\`}
          >
            {remaining === null ? labels.send : labels.resend}
          </button>
        </div>
      </div>
      {remaining !== null ? (
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor={\`\${id}-code\`} className="text-sm font-medium text-slate-800">
              {labels.code}
            </label>
            {verified ? null : (
              <span className="text-xs text-rose-700 tabular-nums">
                {labels.timeLeft(clock(remaining))}
              </span>
            )}
          </div>
          <div className="mt-2 flex gap-2">
            <input
              id={\`\${id}-code\`}
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder={labels.codeHint}
              value={code}
              disabled={verified || expired}
              aria-invalid={error !== "" || undefined}
              onChange={(event) =>
                setCode(event.target.value.replace(/\\D/g, "").slice(0, codeLength))
              }
              className={\`\${field} tracking-widest\`}
            />
            <button
              type="submit"
              disabled={verified || expired || code.length !== codeLength}
              className={\`\${button} bg-slate-900 text-white hover:bg-slate-700\`}
            >
              {labels.confirm}
            </button>
          </div>
        </div>
      ) : null}
      <p
        role="status"
        className={\`min-h-5 text-sm \${verified ? "font-medium text-emerald-700" : "text-rose-700"}\`}
      >
        {message}
      </p>
    </form>
  );
}
`;export{e as default};