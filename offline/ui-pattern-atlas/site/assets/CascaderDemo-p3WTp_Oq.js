var e=`import { useState } from "react";

import { Cascader } from "@/shared/ui/patterns/cascader/Cascader";

const REGIONS = [
  {
    value: "seoul",
    label: "서울",
    children: [
      { value: "gangnam", label: "강남구" },
      { value: "mapo", label: "마포구" },
      { value: "jongno", label: "종로구" },
    ],
  },
  {
    value: "gyeonggi",
    label: "경기",
    children: [
      { value: "seongnam", label: "성남시" },
      { value: "suwon", label: "수원시" },
      { value: "goyang", label: "고양시" },
    ],
  },
  {
    value: "busan",
    label: "부산",
    children: [
      { value: "haeundae", label: "해운대구" },
      { value: "suyeong", label: "수영구" },
      { value: "jung", label: "중구" },
    ],
  },
];

export function CascaderDemo() {
  const [region, setRegion] = useState<readonly string[]>([]);

  return (
    <div className="h-56 w-full max-w-xs">
      <Cascader
        label="배송 지역"
        placeholder="시·도를 고르세요"
        levelLabels={["시·도", "구·군"]}
        options={REGIONS}
        value={region}
        onChange={setRegion}
      />
    </div>
  );
}
`;export{e as default};