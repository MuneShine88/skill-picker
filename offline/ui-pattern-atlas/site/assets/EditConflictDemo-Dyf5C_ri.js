var e=`import { EditConflict } from "@/shared/ui/patterns/edit-conflict/EditConflict";

export function EditConflictDemo() {
  return (
    <section className="w-80 space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-slate-900">기획전 편집 · 버전 2에서 수정 중</h3>
      <EditConflict
        fields={[
          { id: "title", label: "제목" },
          { id: "discount", label: "할인율" },
        ]}
        base={{ title: "겨울 니트 기획전", discount: "10%" }}
        initialDraft={{ title: "연말 니트 기획전", discount: "10%" }}
        theirs={{ title: "겨울 니트 특가전", discount: "20%" }}
        theirAuthor="지수"
        theirVersion={3}
        labels={{
          save: "저장",
          saveResolved: "고른 내용으로 저장",
          conflict: (author) => \`\${author}님이 먼저 저장했어요. 겹친 칸을 골라 주세요\`,
          mine: "내 수정",
          theirs: (author) => \`\${author} 수정\`,
          merged: (fieldLabels, author) =>
            \`\${fieldLabels.join(", ")}은 \${author}님 수정을 반영해요\`,
          saved: (version) => \`버전 \${version}로 저장했어요\`,
        }}
      />
    </section>
  );
}
`;export{e as default};