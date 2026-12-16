var e=`import { useState } from "react";

import {
  CookieConsentBanner,
  type CookiePreferences,
} from "@/shared/ui/patterns/cookie-consent-banner/CookieConsentBanner";

export function CookieConsentBannerDemo() {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    analytics: false,
    marketing: false,
  });
  const [customizing, setCustomizing] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  return (
    <div className="grid w-full max-w-xs gap-2">
      {savedMessage ? (
        <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4">
          <p role="status" className="text-xs font-medium text-emerald-700">
            {savedMessage}
          </p>
          <button
            type="button"
            onClick={() => {
              setSavedMessage(null);
              setCustomizing(false);
            }}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            쿠키 설정 다시 열기
          </button>
        </div>
      ) : (
        <CookieConsentBanner
          preferences={preferences}
          customizing={customizing}
          onChange={setPreferences}
          onToggleCustomize={() => setCustomizing((value) => !value)}
          onEssentialOnly={() => {
            setPreferences({ analytics: false, marketing: false });
            setSavedMessage("필수 쿠키만 허용했어요.");
          }}
          onAcceptAll={() => {
            setPreferences({ analytics: true, marketing: true });
            setSavedMessage("모든 쿠키를 허용했어요.");
          }}
          onSave={() => setSavedMessage("선택한 쿠키 설정을 저장했어요.")}
        />
      )}
      <p className="sr-only">
        쿠키 사용 안내에서 필수만 허용, 모두 허용, 항목별 설정을 고를 수 있어요.
      </p>
    </div>
  );
}
`;export{e as default};