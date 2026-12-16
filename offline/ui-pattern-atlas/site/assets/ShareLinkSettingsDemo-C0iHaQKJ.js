var e=`import { ShareLinkSettings } from "@/shared/ui/patterns/share-link-settings/ShareLinkSettings";
export function ShareLinkSettingsDemo() {
  return (
    <ShareLinkSettings
      title="봄 전시 기획안"
      initialText="전시 준비 중"
      storageKey="atlas.demo.share-link.exhibition.v1"
      labels={{
        owner: "관리 화면",
        recipient: "받는 사람으로 열기",
        open: "새 탭에서 열기",
        create: "링크 만들기",
        replace: "새 링크 만들기",
        expire: "지금 만료",
        expired: "만료되었거나 사용할 수 없는 링크입니다.",
        permission: "링크 권한",
        view: "보기만 가능",
        edit: "편집 가능",
        duration: "만료까지",
        day: "1일",
        week: "7일",
        address: "공유 주소",
        save: "저장",
        saved: "변경 내용을 저장했습니다.",
        unavailable: "이 브라우저에 링크를 저장할 수 없습니다.",
      }}
    />
  );
}
`;export{e as default};