var e=`import { useState } from "react";

const MODES = [
  ["example", "구글 예시"],
  ["a", "선택지 12개"],
  ["b", "묶어서 4개"],
] as const;

type Mode = (typeof MODES)[number][0];
type HomeLayout = "portal" | "single";

const PORTAL_MENUS = [
  "뉴스",
  "쇼핑",
  "지도",
  "메일",
  "날씨",
  "증권",
  "웹툰",
  "블로그",
  "카페",
  "동영상",
  "사전",
  "책",
] as const;

const GROUPED_MENUS = {
  "주문과 배송": ["주문 조회", "배송 문의", "주소"],
  "환불과 교환": ["환불", "교환", "결제 수단"],
  혜택: ["쿠폰", "포인트", "알림"],
  "내 정보": ["회원 정보", "비밀번호", "탈퇴"],
} as const;

type GroupKey = keyof typeof GROUPED_MENUS;

export function HicksLawDemo() {
  const [mode, setMode] = useState<Mode>("example");
  const [layout, setLayout] = useState<HomeLayout>("single");
  const [query, setQuery] = useState("근처 카페");
  const [searched, setSearched] = useState(false);
  const [pickedFlat, setPickedFlat] = useState<string | null>(null);
  const [pickedGroup, setPickedGroup] = useState<GroupKey | null>(null);

  const statusText =
    mode === "a"
      ? pickedFlat
        ? \`'\${pickedFlat}' 선택 · 12개 항목을 한꺼번에 훑느라 결정이 느려져요\`
        : "고를 것이 많을수록 결정이 느려져요"
      : mode === "b"
        ? pickedGroup
          ? \`'\${pickedGroup}' 묶음 열림 · 찾는 메뉴의 묶음을 알면 12개를 다 훑지 않고 이 3개만 보면 돼요\`
          : "자주 찾는 것부터 묶어 줄이면 빨리 골라요"
        : layout === "portal"
          ? "메뉴가 한꺼번에 많으면 어디부터 눌러야 할지 시선이 흩어져요"
          : searched
            ? \`'\${query || "근처 카페"}' 검색 결과 · 첫 행동 선택지를 검색창 하나로 줄여 바로 시작해요\`
            : "첫 화면의 행동 선택지를 검색창 하나로 줄여 바로 검색을 시작해 보세요";

  return (
    <section className="grid w-80 gap-3 text-slate-900">
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">
        <legend className="sr-only">비교</legend>
        {MODES.map(([value, label]) => (
          <label
            key={value}
            className="flex-1 cursor-pointer rounded-md py-1.5 text-center has-checked:bg-white has-checked:font-semibold has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
          >
            <input
              type="radio"
              name="hicks-law-mode"
              className="sr-only"
              checked={mode === value}
              onChange={() => setMode(value)}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="min-h-48 rounded-3xl border border-slate-200 bg-white p-4">
        {mode === "example" ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="font-semibold text-slate-700">구글</span>
              <span>공식 동작을 바탕으로 재구성한 예시</span>
            </div>
            <div className="flex h-36 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-2.5">
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/70 p-0.5 text-[11px]">
                <button
                  type="button"
                  aria-pressed={layout === "portal"}
                  onClick={() => {
                    setLayout("portal");
                    setSearched(false);
                  }}
                  className={\`rounded-md py-1 font-semibold \${
                    layout === "portal"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }\`}
                >
                  메뉴 12개
                </button>
                <button
                  type="button"
                  aria-pressed={layout === "single"}
                  onClick={() => setLayout("single")}
                  className={\`rounded-md py-1 font-semibold \${
                    layout === "single"
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }\`}
                >
                  검색창 하나
                </button>
              </div>
              {layout === "portal" ? (
                <div className="grid grid-cols-4 gap-1 text-[11px]">
                  {PORTAL_MENUS.map((menu) => (
                    <span
                      key={menu}
                      className="rounded-md border border-slate-200 bg-white py-1 text-center text-slate-700"
                    >
                      {menu}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center gap-2">
                  <p className="text-sm font-bold tracking-tight text-slate-800">Google</p>
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      setSearched(true);
                    }}
                    className="flex w-full items-center gap-1.5 rounded-full border border-slate-300 bg-white py-1 pr-1 pl-3"
                  >
                    <input
                      type="text"
                      aria-label="검색어"
                      value={query}
                      onChange={(event) => {
                        setQuery(event.target.value);
                        setSearched(false);
                      }}
                      className="min-w-0 flex-1 bg-transparent text-xs text-slate-900 outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-blue-700"
                    >
                      검색
                    </button>
                  </form>
                  {searched ? (
                    <p className="text-[11px] font-medium text-blue-700">
                      {query || "근처 카페"} 검색 결과 · 도보 3분 로스터리 카페
                    </p>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        ) : mode === "a" ? (
          <>
            <p className="mb-2 text-sm font-bold">무엇을 도와드릴까요?</p>
            <div className="grid grid-cols-3 gap-1 text-xs">
              {[
                "주문 조회",
                "배송 문의",
                "환불",
                "교환",
                "쿠폰",
                "포인트",
                "회원 정보",
                "비밀번호",
                "알림",
                "결제 수단",
                "주소",
                "탈퇴",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={pickedFlat === item}
                  onClick={() => setPickedFlat(item)}
                  className={\`cursor-pointer rounded-md border py-1.5 \${
                    pickedFlat === item
                      ? "border-blue-600 bg-blue-50 font-semibold text-blue-800"
                      : "border-slate-200 hover:bg-slate-50"
                  }\`}
                >
                  {item}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="mb-2 text-sm font-bold">무엇을 도와드릴까요?</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {(Object.keys(GROUPED_MENUS) as GroupKey[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={pickedGroup === item}
                  onClick={() => setPickedGroup(item)}
                  className={\`cursor-pointer rounded-lg border py-2.5 font-semibold \${
                    pickedGroup === item
                      ? "border-blue-600 bg-blue-50 text-blue-800"
                      : "border-slate-200 hover:bg-slate-50"
                  }\`}
                >
                  {item}
                </button>
              ))}
            </div>
            {pickedGroup ? (
              <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                {GROUPED_MENUS[pickedGroup].map((sub) => (
                  <span
                    key={sub}
                    className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            ) : null}
          </>
        )}
      </div>
      <p role="status" className="text-xs text-slate-600">
        {statusText}
      </p>
    </section>
  );
}
`;export{e as default};