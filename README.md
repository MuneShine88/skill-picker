# skill-picker (플러그인 v2.0.0)

할 일을 말하면 맞는 스킬을 찾아 꺼내 쓰게 하는 Claude Code 플러그인입니다.
스킬 저장소 12곳을 미리 받아 두고, 절차형 플러그인은 하나만 골라 설치해 충돌을 막습니다.
이 플러그인에는 hook이 없습니다.

## 설치 (둘 중 하나)

**A. GitHub에서 (집·외부망)**
```
/plugin marketplace add MuneShine88/skill-picker
/plugin install skill-picker@skill-picker
```
업데이트: `/plugin marketplace update skill-picker`

**B. 압축 파일로 (사내망·git pull이 안 될 때)**
zip 안의 `plugin` 폴더를 `~/.claude/skills/skill-picker`로 복사합니다.
Windows는 `%USERPROFILE%\.claude\skills\skill-picker`입니다.
Claude Code가 이 폴더를 플러그인(`skill-picker@skills-dir`)으로 읽습니다.

## 쓰는 법
| 입력 | 하는 일 |
|---|---|
| `/skill-picker` (처음) | 받을 위치를 묻고 저장소 12곳을 순서대로 받은 뒤, 절차형 4개 중 하나를 고르게 함 |
| `/skill-picker <할 일>` | 최신 커밋 확인 → 바뀐 저장소만 다시 받기 → 맞는 스킬 찾아 실행 |
| `/skill-picker status` · `update` · `switch <id>` | 상태 보기 · 전부 새로 받기 · 절차형 바꾸기 |

플러그인으로 깔면 메뉴에 `/skill-picker:skill-picker`로 보일 수 있습니다. `/skill-picker`까지 치면 자동완성으로 고를 수 있습니다.

## 받아 두는 저장소 (꺼내 쓰기용)
matt · addy · pstack · superpowers(글만) · emil · impeccable · adc · archify
**v2에서 추가:** Playground(Anthropic 공식) · effective-html(html-plan 등) · Karpathy 가이드라인 · AutoResearch

## 내 저장소 더하기·빼기
```
python3 <플러그인>/skills/skill-picker/scripts/sp.py source add my-skills https://github.com/나/저장소
python3 .../sp.py source remove adc      # 기본 저장소 끄기
python3 .../sp.py source restore adc     # 다시 켜기
python3 .../sp.py sync
```
내 목록은 `~/.claude/skill-picker/sources.local.json`에 따로 저장되어 플러그인 업데이트에도 남습니다.

## 스킬 선택판 (웹)
`index.html`은 GitHub Pages로 보는 스킬 선택판 대시보드입니다. 플러그인과는 따로 동작합니다.

## 폴더 구조
```
.claude-plugin/marketplace.json   ← 마켓플레이스 정보
plugin/
  .claude-plugin/plugin.json      ← 플러그인 정보
  skills/skill-picker/            ← 라우터 스킬 (SKILL.md, sources.json, scripts/sp.py)
  agents/skill-runner.md          ← 긴 스킬을 따로 실행하는 에이전트
```
