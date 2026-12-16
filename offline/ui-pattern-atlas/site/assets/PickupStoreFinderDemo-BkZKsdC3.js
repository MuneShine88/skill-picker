var e=`import { PickupStoreFinder } from "@/shared/ui/patterns/pickup-store-finder/PickupStoreFinder";

const ITEMS = [
  { id: "tumbler", name: "텀블러", quantity: 1 },
  { id: "mug", name: "머그컵", quantity: 1 },
];

const STORES = [
  { id: "seongsu", name: "성수점", x: 30, y: 35, stock: { tumbler: 3, mug: 1 } },
  { id: "konkuk", name: "건대점", x: 75, y: 30, stock: { tumbler: 2, mug: 4 } },
  { id: "wangsimni", name: "왕십리점", x: 35, y: 78, stock: { tumbler: 0, mug: 5 } },
];

export function PickupStoreFinderDemo() {
  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">
      <h3 className="font-semibold text-slate-900">매장 픽업</h3>
      <PickupStoreFinder
        items={ITEMS}
        stores={STORES}
        initialStoreId="seongsu"
        labels={{
          cart: "장바구니",
          map: "픽업 매장 지도",
          stores: "픽업 매장",
          allAvailable: "모두 픽업 가능",
          shortage: (item, missing) => \`\${item} \${missing}개 부족\`,
          increase: (item) => \`\${item} 수량 늘리기\`,
          decrease: (item) => \`\${item} 수량 줄이기\`,
          status: (store, reasons) =>
            reasons.length === 0
              ? \`\${store}에서 픽업해요\`
              : \`\${store}: \${reasons.join(", ")} · 다른 매장을 고르세요\`,
        }}
      />
    </section>
  );
}
`;export{e as default};