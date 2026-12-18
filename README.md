# skill-picker (플러그인 v2.7.0)

할 일을 말하면 맞는 스킬을 찾아 꺼내 쓰게 하는 Claude Code 플러그인입니다.
스킬 저장소 15곳을 미리 받아 두고, 절차형 플러그인은 하나만 골라 설치해 충돌을 막습니다.
Claude Code 기본 명령(/loop, /simplify 등)도 할 일에 맞으면 추천합니다.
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
```
# macOS / Linux
cp -R plugin ~/.claude/skills/skill-picker
# Windows (명령 프롬프트)
xcopy plugin "%USERPROFILE%\.claude\skills\skill-picker\" /E /I
```
Claude Code가 이 폴더를 플러그인(`skill-picker@skills-dir`)으로 읽습니다.

## 쓰는 법
| 입력 | 하는 일 |
|---|---|
| `/skill-picker` (처음) | 받을 위치를 묻고 저장소 15곳을 순서대로 받은 뒤, 절차형 4개 중 하나를 고르고, 별도 플러그인은 Y/N으로 물음 |
| `/skill-picker <할 일>` | 최신 커밋 확인 → 바뀐 저장소만 다시 받기 → 맞는 스킬 찾아 실행 |
| `/skill-picker status` · `update` · `switch <id>` · `addon` | 상태 보기 · 전부 새로 받기 · 절차형 바꾸기 · 별도 플러그인 관리 |

플러그인으로 깔면 메뉴에 `/skill-picker:skill-picker`로 보일 수 있습니다. `/skill-picker`까지 치면 자동완성으로 고를 수 있습니다.

> **가입·외부 계정이 필요한 스킬은 넣지 않습니다.** 외부 서비스 커넥터, API 키가 있어야 도는 스킬, Stitch 계정이 필요한 Stitch 스킬 등은 `sources.json`의 `exclude`로 뺐습니다.

## 세 가지 구분
| 구분 | 고르는 방식 | 들어 있는 것 |
|---|---|---|
| 꺼내 쓰기 (라이브러리) | 받아만 두고 필요할 때 읽어서 씀 | 아래 저장소 15곳 |
| 절차형 | 준비 때 **4개 중 1개만** 설치 | Superpowers · gstack · Spec Kit · Feature Dev |
| 별도 연결 | 준비 때 **Y/N** | context-mode (플러그인, 큰 웹·MCP 결과를 걸러 컨텍스트 절약, hook 있음) · UI Pattern Atlas (MCP, UI 패턴 데모를 브라우저로 보며 고르기) · UI Pattern Atlas 오프라인판 (인터넷·MCP가 막힌 곳용, 약 25MB) |

Claude Code 기본 명령 `/loop` · `/schedule` · `/batch` · `/simplify` · `/checkup` · `/insights`는 설치 없이 추천만 합니다.

## 받아 두는 저장소 (꺼내 쓰기용)
matt · addy · Cursor 플러그인 모음(pstack 포함) · superpowers(글만) · impeccable · adc · archify
**v2.0:** Anthropic 공식 플러그인(Playground 포함 — 따로 받지 않고 Claude Code의 공식 마켓플레이스가 있으면 그대로 사용) · effective-html(html-plan 등) · Karpathy 가이드라인 · AutoResearch
**v2.1:** diagram-design · Stitch 스킬(계정 없이 되는 5개만) · awesome-design-md(브랜드 디자인 규칙 134개, 목록 1개로 색인) · Apple Design(HIG 리뷰, dickwu)

## 오프라인 스탠드얼론 (`offline` 브랜치)
`offline` 브랜치 자체가 플러그인 폴더입니다. 참조하는 저장소 18개는 서브모듈로 연결돼 있고, 받을 때 **각 저장소의 최신 main(또는 master)**을 가져옵니다.
```
git clone --recurse-submodules --remote-submodules --shallow-submodules -b offline https://github.com/MuneShine88/skill-picker skill-picker
```
1. git 기록을 빼고 최신 파일만 압축합니다: `python3 skill-picker/skills/skill-picker/scripts/sp.py pack` → `skill-picker.zip` (약 360MB). 폴더에서 바로 지우려면 `pack --strip`.
2. 압축 파일을 옮겨 `~/.claude/skills/`에 풀면 `~/.claude/skills/skill-picker`가 됩니다. Windows: `%USERPROFILE%\.claude\skills\skill-picker`
3. Claude Code에서 `/skill-picker` → 폴더 안의 파일로 바로 색인합니다. git·인터넷이 필요 없습니다.
4. 절차형 설치 파일도 폴더 안에 있습니다 (Superpowers · Feature Dev 사본, Spec Kit 설치 파일 `installers/speckit`).

## UI Pattern Atlas 오프라인판 (사내망용)
MCP와 외부 사이트가 막혀도 UI 패턴을 찾고 데모를 눈으로 확인할 수 있습니다. 빌드 결과물은 이 저장소의 `offline-ui-pattern-atlas` 브랜치에 있고, 설치할 때만 git으로 받습니다.
```
python3 .../sp.py addon install ui-pattern-atlas-offline
python3 .../sp.py pattern find 모달          # 패턴 찾기 (한국어·영어)
python3 .../sp.py pattern show modal-dialog  # 쓸 때 · 피할 때 · 대안 · 접근성
python3 .../sp.py pattern serve --slug modal-dialog   # 내 PC(127.0.0.1)에 데모 띄우기
python3 .../sp.py pattern code modal-dialog  # React + Tailwind 코드
python3 .../sp.py pattern stop
```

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
