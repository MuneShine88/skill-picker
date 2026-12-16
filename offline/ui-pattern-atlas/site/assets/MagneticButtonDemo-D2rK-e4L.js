var e=`import { useState } from "react";

import { MagneticButton } from "@/shared/ui/patterns/magnetic-button/MagneticButton";

export function MagneticButtonDemo() {
  const [opened, setOpened] = useState(false);
  return (
    <section className="grid justify-items-center">
      <MagneticButton onClick={() => setOpened(true)}>문의하기</MagneticButton>
      <p role="status" className="min-h-5 text-sm text-slate-600">
        {opened ? "문의 창을 열었어요." : ""}
      </p>
    </section>
  );
}
`;export{e as default};