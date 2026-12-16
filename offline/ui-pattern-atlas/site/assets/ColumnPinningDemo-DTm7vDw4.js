var e=`import { ColumnPinning } from "@/shared/ui/patterns/column-pinning/ColumnPinning";

export function ColumnPinningDemo() {
  return (
    <ColumnPinning
      caption="지점별 월 매출"
      identityLabel="지점"
      pinLabel="지점 열 고정"
      periods={["1월", "2월", "3월", "4월", "5월", "6월"]}
      rows={[
        { name: "강남점", values: ["410만", "425만", "430만", "442만", "450만", "480만"] },
        { name: "홍대점", values: ["310만", "325만", "350만", "370만", "380만", "390만"] },
      ]}
    />
  );
}
`;export{e as default};