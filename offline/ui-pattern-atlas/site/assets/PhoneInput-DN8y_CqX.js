var e=`import { useId } from "react";

export interface PhoneCountry {
  readonly code: string;
  readonly name: string;
  /** Calling code without the plus, e.g. "82". */
  readonly dial: string;
  /** Digit groups of a full number, e.g. [3, 4, 4] for 010-1234-5678. */
  readonly groups: readonly number[];
  /** Whether the national number starts with a trunk 0 that drops in international form. */
  readonly trunkZero?: boolean;
}

export interface PhoneValue {
  readonly country: string;
  readonly digits: string;
}

export interface PhoneInputProps {
  readonly label: string;
  readonly countryLabel: string;
  readonly countries: readonly PhoneCountry[];
  readonly value: PhoneValue;
  readonly onChange: (value: PhoneValue) => void;
}

export function formatPhone(digits: string, groups: readonly number[]) {
  const parts: string[] = [];
  let rest = digits;
  for (const size of groups) {
    if (!rest) break;
    parts.push(rest.slice(0, size));
    rest = rest.slice(size);
  }
  return parts.join("-");
}

/** The number in E.164, the form most SMS and sign-in services expect, e.g. +821012345678. */
export function toE164(value: PhoneValue, countries: readonly PhoneCountry[]) {
  const country = countries.find((candidate) => candidate.code === value.country);
  if (!country || !value.digits) return "";
  const national = country.trunkZero ? value.digits.replace(/^0/, "") : value.digits;
  return \`+\${country.dial}\${national}\`;
}

/**
 * A phone number with its country code picked first. The number is grouped as people type, in
 * the chosen country's format, and the field keeps only digits so the value can be stored in
 * E.164. The country is a native select, so it works with every keyboard and screen reader.
 */
export function PhoneInput({ label, countryLabel, countries, value, onChange }: PhoneInputProps) {
  const inputId = useId();
  const country = countries.find((candidate) => candidate.code === value.country) ?? countries[0];
  const maxDigits = country?.groups.reduce((sum, size) => sum + size, 0) ?? 15;

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-slate-800">
        {label}
      </label>
      <div className="flex overflow-hidden rounded-lg border border-slate-300 bg-white focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20">
        <select
          aria-label={countryLabel}
          value={value.country}
          onChange={(event) => onChange({ country: event.target.value, digits: "" })}
          className="border-r border-slate-200 bg-slate-50 px-2 text-sm text-slate-700 outline-none"
        >
          {countries.map((option) => (
            <option key={option.code} value={option.code}>
              {option.name} +{option.dial}
            </option>
          ))}
        </select>
        <input
          id={inputId}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={formatPhone(value.digits, country?.groups ?? [])}
          onChange={(event) =>
            onChange({
              country: value.country,
              digits: event.target.value.replace(/\\D/g, "").slice(0, maxDigits),
            })
          }
          className="min-w-0 flex-1 px-3 py-2 text-sm text-slate-900 outline-none"
        />
      </div>
    </div>
  );
}
`;export{e as default};