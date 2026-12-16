var e=`import { useEffect, useState } from "react";
import { AttachmentPreview } from "@/shared/ui/patterns/attachment-preview/AttachmentPreview";

function Quote({ version, amount }: { readonly version: string; readonly amount: string }) {
  return (
    <>
      <h3 className="font-semibold">제작 견적서</h3>
      <p className="mt-1 text-xs text-slate-600">{version}</p>
      <p className="mt-2 border-t border-slate-200 pt-1 text-right font-medium">{amount}</p>
    </>
  );
}

export function AttachmentPreviewDemo() {
  const [pdf, setPdf] = useState<{ name: string; url: string }>();
  const [invalid, setInvalid] = useState(false);
  useEffect(
    () => () => {
      if (pdf) URL.revokeObjectURL(pdf.url);
    },
    [pdf],
  );
  return (
    <div className="w-full max-w-sm space-y-2">
      <label className="relative inline-flex cursor-pointer items-center rounded text-xs text-indigo-700 underline focus-within:ring-2">
        내 PDF 선택
        <input
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            event.target.value = "";
            const valid =
              file.type === "application/pdf" || (!file.type && /\\.pdf$/i.test(file.name));
            setInvalid(!valid);
            if (valid) setPdf({ name: file.name, url: URL.createObjectURL(file) });
          }}
        />
      </label>
      {invalid && (
        <p role="alert" className="text-xs text-red-700">
          PDF 파일을 선택해 주세요.
        </p>
      )}
      <AttachmentPreview
        key={pdf?.url ?? "examples"}
        initialId={pdf?.url}
        label="첨부 문서"
        previewLabel="첫 페이지"
        sendErrorLabel="전송하지 못했습니다. 다시 시도해 주세요."
        sendLabel="보내기"
        confirmation={(name) => \`\${name} 전송 완료\`}
        files={[
          {
            id: "draft",
            name: "견적-초안.pdf",
            firstPage: <Quote version="초안" amount="120,000원" />,
          },
          {
            id: "final",
            name: "견적-확정.pdf",
            firstPage: <Quote version="확정" amount="108,000원" />,
          },
          ...(pdf
            ? [
                {
                  id: pdf.url,
                  name: pdf.name,
                  firstPage: (
                    <>
                      <object
                        data={pdf.url + "#page=1&toolbar=0&view=FitH"}
                        type="application/pdf"
                        aria-label={pdf.name}
                        className="h-20 w-full"
                      />
                      <a
                        href={pdf.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-indigo-700 underline"
                      >
                        원본 PDF 열기
                      </a>
                    </>
                  ),
                },
              ]
            : []),
        ]}
        onSend={() => {
          /* The catalog demo confirms locally. */
        }}
      />
    </div>
  );
}
`;export{e as default};