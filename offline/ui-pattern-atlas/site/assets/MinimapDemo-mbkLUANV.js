var e=`import { Minimap } from "@/shared/ui/patterns/minimap/Minimap";

const NODES = [
  { id: "cart", label: "장바구니", x: 40, y: 60, width: 120, height: 44 },
  { id: "order", label: "주문서", x: 220, y: 60, width: 120, height: 44 },
  { id: "pay", label: "결제", x: 400, y: 60, width: 120, height: 44 },
  { id: "done", label: "완료", x: 580, y: 60, width: 120, height: 44 },
  { id: "refund", label: "환불 처리", x: 520, y: 400, width: 140, height: 44 },
];

const EDGES = [
  ["cart", "order"],
  ["order", "pay"],
  ["pay", "done"],
  ["done", "refund"],
] as const;

export function MinimapDemo() {
  return (
    <section className="space-y-2">
      <h3 className="text-base font-semibold text-slate-900">주문 흐름도</h3>
      <Minimap
        canvasSize={{ width: 900, height: 560 }}
        viewSize={{ width: 320, height: 200 }}
        nodes={NODES}
        edges={EDGES}
        initialZoom={0.6}
        labels={{
          canvas: "주문 흐름도",
          minimap: "미니맵",
          viewport: "보이는 영역. 화살표 키로 이동",
          zoomIn: "확대",
          zoomOut: "축소",
        }}
      />
    </section>
  );
}
`;export{e as default};