var e=`import { KenBurns } from "@/shared/ui/patterns/ken-burns/KenBurns";

function River() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" className="block w-full">
      <rect width="320" height="200" className="fill-amber-200" />
      <rect width="320" height="90" className="fill-orange-300" />
      <circle cx="226" cy="84" r="30" className="fill-rose-500" />
      <path d="M0 112 60 84l44 20 52-34 60 38 46-22 58 26v30H0Z" className="fill-indigo-900" />
      <rect y="120" width="320" height="80" className="fill-indigo-500" />
      <path d="M196 132h62M208 146h40M214 160h28" className="stroke-rose-300" strokeWidth="4" />
    </svg>
  );
}

export function KenBurnsDemo() {
  return (
    <div className="w-full max-w-sm">
      <KenBurns
        pauseLabel="멈추기"
        playLabel="재생"
        caption={<p className="text-xl font-bold">한강 노을</p>}
      >
        <River />
      </KenBurns>
    </div>
  );
}
`;export{e as default};