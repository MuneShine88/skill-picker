var e=`import { useEffect, useRef, useState } from "react";

import { ZoomControls } from "@/shared/ui/patterns/zoom-controls/ZoomControls";

export function ZoomControlsDemo() {
  const [zoom, setZoom] = useState(1);
  const viewRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
    view.scrollTop = (view.scrollHeight - view.clientHeight) / 2;
  }, [zoom]);
  return (
    <div className="grid w-72 justify-items-center gap-3">
      <div
        ref={viewRef}
        role="region"
        aria-label="동네 지도"
        tabIndex={0}
        className="h-40 w-72 overflow-auto rounded-2xl border border-slate-200"
      >
        <div
          className="relative overflow-hidden bg-emerald-100"
          style={{ width: \`\${zoom * 100}%\`, height: \`\${zoom * 100}%\` }}
        >
          <span className="absolute inset-x-0 top-[64%] h-[22%] bg-sky-300" />
          <span className="absolute inset-y-0 left-[28%] w-[6%] bg-white" />
          <span className="absolute inset-x-0 top-[30%] h-[10%] bg-white" />
          <span className="absolute inset-y-0 left-[70%] w-[4%] bg-white" />
          <span
            className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-900 px-2 py-0.5 text-xs whitespace-nowrap text-white"
            style={{ fontSize: \`\${zoom * 0.75}rem\` }}
          >
            시청역
          </span>
        </div>
      </div>
      <ZoomControls
        label="지도 배율"
        value={zoom}
        onChange={setZoom}
        zoomInLabel="확대"
        zoomOutLabel="축소"
      />
    </div>
  );
}
`;export{e as default};