var e=`import { useState, type KeyboardEvent, type PointerEvent } from "react";

export interface Candle {
  readonly label: string;
  readonly open: number;
  readonly high: number;
  readonly low: number;
  readonly close: number;
}

export interface CandlestickChartLabels {
  readonly title: string;
  readonly keyboardHint: string;
  readonly rise: string;
  readonly fall: string;
  readonly open: string;
  readonly high: string;
  readonly low: string;
  readonly close: string;
  readonly table: string;
}

export interface CandlestickChartProps {
  readonly candles: readonly Candle[];
  /** "kr": rising red, falling blue (Korean markets). "global": rising green, falling red. */
  readonly colors?: "kr" | "global";
  readonly format?: (value: number) => string;
  readonly labels: CandlestickChartLabels;
}

const W = 320;
const H = 150;
const PAD = { top: 8, right: 8, bottom: 18, left: 40 };
const COLORS = {
  kr: { rise: "fill-red-500 stroke-red-500", fall: "fill-blue-600 stroke-blue-600" },
  global: { rise: "fill-emerald-600 stroke-emerald-600", fall: "fill-red-500 stroke-red-500" },
};

/**
 * Daily price chart where each candle shows open and close as a body and the day's high and
 * low as a wick. Days that close above their open are drawn hollow and the rest filled, so the
 * body reads without colour; the readout spells out all four prices and the change from the
 * previous close. Pointer or ←/→ picks
 * a day.
 */
export function CandlestickChart({
  candles,
  colors = "kr",
  format = (value) => value.toLocaleString("ko-KR"),
  labels,
}: CandlestickChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...candles.map((candle) => candle.high));
  const min = Math.min(...candles.map((candle) => candle.low));
  const step = (W - PAD.left - PAD.right) / candles.length;
  const x = (index: number) => PAD.left + step * (index + 0.5);
  const y = (value: number) => PAD.top + ((max - value) / (max - min)) * (H - PAD.top - PAD.bottom);
  const palette = COLORS[colors];
  const shown = active === null ? null : candles[active];
  const previous = active === null || active === 0 ? null : (candles[active - 1] ?? null);

  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * W;
    setActive(Math.min(candles.length - 1, Math.max(0, Math.floor((px - PAD.left) / step))));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    setActive((current) =>
      Math.min(
        candles.length - 1,
        Math.max(0, (current ?? (delta > 0 ? -1 : candles.length)) + delta),
      ),
    );
  }

  function change(candle: Candle, before: Candle | null) {
    const base = before?.close ?? candle.open;
    const rate = ((candle.close - base) / base) * 100;
    const sign = rate > 0 ? "+" : "";
    return \`\${rate >= 0 ? labels.rise : labels.fall} \${sign}\${rate.toFixed(1)}%\`;
  }

  return (
    <figure className="text-sm">
      <figcaption className="font-semibold text-slate-900">{labels.title}</figcaption>
      <div
        tabIndex={0}
        role="group"
        aria-label={\`\${labels.title}, \${labels.keyboardHint}\`}
        onKeyDown={handleKeyDown}
        onBlur={() => setActive(null)}
        className="mt-2 rounded focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
      >
        <svg
          viewBox={\`0 0 \${W} \${H}\`}
          aria-hidden="true"
          className="w-full touch-none"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setActive(null)}
        >
          {[max, (max + min) / 2, min].map((value) => (
            <g key={value}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={y(value)}
                y2={y(value)}
                className="stroke-slate-200"
              />
              <text
                x={PAD.left - 4}
                y={y(value)}
                textAnchor="end"
                dominantBaseline="middle"
                className="fill-slate-500 text-[9px]"
              >
                {format(Math.round(value))}
              </text>
            </g>
          ))}
          {active !== null ? (
            <rect
              x={PAD.left + step * active}
              y={PAD.top}
              width={step}
              height={H - PAD.top - PAD.bottom}
              className="fill-slate-100"
            />
          ) : null}
          {candles.map((candle, index) => {
            const rising = candle.close >= candle.open;
            const top = y(Math.max(candle.open, candle.close));
            const bottom = y(Math.min(candle.open, candle.close));
            const bodyWidth = step * 0.56;
            return (
              <g key={candle.label} className={rising ? palette.rise : palette.fall}>
                <line x1={x(index)} x2={x(index)} y1={y(candle.high)} y2={y(candle.low)} />
                <rect
                  x={x(index) - bodyWidth / 2}
                  y={top}
                  width={bodyWidth}
                  height={Math.max(bottom - top, 1)}
                  strokeWidth={1.2}
                  className={rising ? "fill-white" : ""}
                />
                {index % 2 === 0 ? (
                  <text
                    x={x(index)}
                    y={H - 5}
                    textAnchor="middle"
                    className="fill-slate-500 stroke-none text-[9px]"
                  >
                    {candle.label}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>
      <p aria-live="polite" className="mt-1 min-h-8 text-xs text-slate-700 tabular-nums">
        {shown
          ? \`\${shown.label} · \${change(shown, previous)} · \${labels.open} \${format(shown.open)} \${labels.high} \${format(shown.high)} \${labels.low} \${format(shown.low)} \${labels.close} \${format(shown.close)}\`
          : ""}
      </p>
      <details className="text-xs">
        <summary className="cursor-pointer text-slate-600">{labels.table}</summary>
        <table className="mt-1 w-full text-right tabular-nums">
          <thead>
            <tr className="text-slate-500">
              <th scope="col" className="text-left font-normal" />
              <th scope="col" className="font-normal">
                {labels.open}
              </th>
              <th scope="col" className="font-normal">
                {labels.high}
              </th>
              <th scope="col" className="font-normal">
                {labels.low}
              </th>
              <th scope="col" className="font-normal">
                {labels.close}
              </th>
            </tr>
          </thead>
          <tbody>
            {candles.map((candle) => (
              <tr key={candle.label}>
                <th scope="row" className="text-left font-normal text-slate-600">
                  {candle.label}
                </th>
                <td>{format(candle.open)}</td>
                <td>{format(candle.high)}</td>
                <td>{format(candle.low)}</td>
                <td>{format(candle.close)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
`;export{e as default};