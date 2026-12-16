var e=`import { GanttChart } from "@/shared/ui/patterns/gantt-chart/GanttChart";

const TASKS = [
  { id: "plan", name: "기획", start: 0, days: 3 },
  { id: "design", name: "디자인", start: 3, days: 4, after: "plan" },
  { id: "build", name: "개발", start: 7, days: 6, after: "design" },
  { id: "qa", name: "QA", start: 13, days: 3, after: "build" },
];

export function GanttChartDemo() {
  return (
    <section className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4">
      <GanttChart
        tasks={TASKS}
        span={20}
        labels={{
          title: "앱 출시 일정",
          resize: (task) => \`\${task} 기간\`,
          day: (index) => \`12/\${index + 1}\`,
          status: ({ lastDay, pushed }) =>
            pushed.length === 0
              ? \`12월 \${lastDay + 1}일 끝 · 막대 끝을 끌어 기간을 바꾸세요\`
              : \`\${pushed.map((task) => \`\${task.name} \${task.shift}일\`).join(", ")} 밀림 · 12월 \${lastDay + 1}일 끝\`,
          table: "표로 보기",
          task: "작업",
          period: "기간",
        }}
      />
    </section>
  );
}
`;export{e as default};