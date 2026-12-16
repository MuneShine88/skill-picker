var e=`import {
  TransactionHistory,
  type Transaction,
} from "@/shared/ui/patterns/transaction-history/TransactionHistory";

const TRANSACTIONS: Transaction[] = [
  { id: "t4", date: "12월 3일", title: "망원 시장", amount: -12000 },
  { id: "t3", date: "12월 3일", title: "급여", amount: 2850000 },
  { id: "t2", date: "12월 2일", title: "성수 카페", amount: -6500 },
  { id: "t1", date: "12월 2일", title: "김하늘", amount: 30000 },
];

export function TransactionHistoryDemo() {
  return (
    <div className="w-full max-w-80">
      <TransactionHistory
        transactions={TRANSACTIONS}
        filterLabels={{ all: "전체", in: "입금", out: "출금" }}
        emptyLabel="거래 내역이 없어요"
      />
    </div>
  );
}
`;export{e as default};