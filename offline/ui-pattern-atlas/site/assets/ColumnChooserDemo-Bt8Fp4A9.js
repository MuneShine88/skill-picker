var e=`import { ColumnChooser } from "@/shared/ui/patterns/column-chooser/ColumnChooser";

export function ColumnChooserDemo() {
  return (
    <ColumnChooser
      caption="배송 목록"
      identityLabel="주문"
      legend="표시할 열"
      resetLabel="기본값"
      columns={[
        { key: "amount", label: "금액" },
        { key: "carrier", label: "택배사" },
        { key: "tracking", label: "송장 번호" },
      ]}
      rows={[
        { name: "A-17", values: { amount: "32,000원", carrier: "한빛", tracking: "1024" } },
        { name: "A-18", values: { amount: "18,000원", carrier: "새봄", tracking: "1025" } },
      ]}
    />
  );
}
`;export{e as default};