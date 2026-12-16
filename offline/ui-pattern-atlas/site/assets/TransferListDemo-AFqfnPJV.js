var e=`import { useState } from "react";

import { TransferList } from "@/shared/ui/patterns/transfer-list/TransferList";

const MEMBERS = [
  { id: "haneul", label: "김하늘" },
  { id: "doyun", label: "이도윤" },
  { id: "seoyeon", label: "박서연" },
  { id: "minjun", label: "최민준" },
  { id: "yuna", label: "정유나" },
];

export function TransferListDemo() {
  const [chosen, setChosen] = useState<readonly string[]>(["haneul"]);

  return (
    <div className="w-full max-w-sm">
      <TransferList
        items={MEMBERS}
        chosen={chosen}
        onChange={setChosen}
        availableLabel="전체 멤버"
        chosenLabel="알림 받을 사람"
        addLabel="고른 사람 추가"
        removeLabel="고른 사람 빼기"
      />
    </div>
  );
}
`;export{e as default};