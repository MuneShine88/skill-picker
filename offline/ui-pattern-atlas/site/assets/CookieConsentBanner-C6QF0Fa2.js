var e=`export interface CookiePreferences {
  readonly analytics: boolean;
  readonly marketing: boolean;
}

export interface CookieConsentBannerProps {
  readonly preferences: CookiePreferences;
  readonly onChange: (next: CookiePreferences) => void;
  readonly onAcceptAll: () => void;
  readonly onEssentialOnly: () => void;
  readonly onSave: () => void;
  readonly customizing: boolean;
  readonly onToggleCustomize: () => void;
}

/**
 * Fair cookie consent banner giving equal visual weight to "Essential only" and "Accept all"
 * while allowing granular opt-in for analytics and marketing cookies.
 */
export function CookieConsentBanner({
  preferences,
  onChange,
  onAcceptAll,
  onEssentialOnly,
  onSave,
  customizing,
  onToggleCustomize,
}: CookieConsentBannerProps) {
  return (
    <section
      aria-label="쿠키 동의 설정"
      className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-slate-900">쿠키 사용 안내</h3>
        <p className="text-xs leading-relaxed text-slate-600">
          필수 쿠키 외에 분석·맞춤 추천 쿠키 사용 여부를 고를 수 있어요.
        </p>
      </div>

      {customizing ? (
        <div className="space-y-2 rounded-xl bg-slate-50 p-2.5 text-xs">
          <label className="flex items-center justify-between text-slate-700">
            <span>분석 쿠키</span>
            <input
              type="checkbox"
              checked={preferences.analytics}
              onChange={(event) => onChange({ ...preferences, analytics: event.target.checked })}
            />
          </label>
          <label className="flex items-center justify-between text-slate-700">
            <span>맞춤 추천 쿠키</span>
            <input
              type="checkbox"
              checked={preferences.marketing}
              onChange={(event) => onChange({ ...preferences, marketing: event.target.checked })}
            />
          </label>
          <button
            type="button"
            onClick={onSave}
            className="w-full rounded-lg bg-slate-900 py-1.5 font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            선택 저장
          </button>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onEssentialOnly}
              className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
            >
              필수만 허용
            </button>
            <button
              type="button"
              onClick={onAcceptAll}
              className="rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
            >
              모두 허용
            </button>
          </div>
          <button
            type="button"
            onClick={onToggleCustomize}
            className="w-full text-center text-xs text-slate-600 underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            항목별 설정
          </button>
        </div>
      )}
    </section>
  );
}
`;export{e as default};