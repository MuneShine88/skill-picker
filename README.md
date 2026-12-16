# skill-picker 오프라인 스탠드얼론

이 브랜치(`offline`)는 **폴더 자체가 skill-picker 플러그인**입니다. 받은 폴더를 그대로 `~/.claude/skills/skill-picker`에 두면, `/skill-picker`가 이 안의 파일만으로 스킬을 찾고 씁니다. git·인터넷이 필요 없습니다.

| 폴더 | 내용 |
|---|---|
| `.claude-plugin/`, `skills/`, `agents/` | skill-picker 플러그인 (main과 같음) |
| `vendor/<owner>__<repo>/` | 참조하는 저장소 18개 (서브모듈, 받을 때 각 저장소의 최신 main/master) |
| `installers/` | 절차형 설치 파일 (Spec Kit 휠 등) |
| `offline/ui-pattern-atlas/` | UI Pattern Atlas 정적 사이트 (패턴 604개, MIT) |
| `index.html` | 스킬 선택판 페이지 (브라우저로 바로 열기) |

## 1. 받기 (인터넷 되는 곳에서)
```
git clone --recurse-submodules --remote-submodules --shallow-submodules -b offline https://github.com/MuneShine88/skill-picker skill-picker
```
<<<<<<< HEAD
`--remote-submodules`가 각 저장소의 **최신 기본 브랜치**를 받게 합니다. 빼면 이 브랜치에 기록된 커밋을 받습니다.
=======
1. git 기록을 빼고 최신 파일만 압축합니다: `python3 skill-picker/skills/skill-picker/scripts/sp.py pack` → `skill-picker.zip` (약 360MB). 폴더에서 바로 지우려면 `pack --strip`.
2. 압축 파일을 옮겨 `~/.claude/skills/`에 풀면 `~/.claude/skills/skill-picker`가 됩니다. Windows: `%USERPROFILE%\.claude\skills\skill-picker`
3. Claude Code에서 `/skill-picker` → 폴더 안의 파일로 바로 색인합니다. git·인터넷이 필요 없습니다.
4. 절차형 설치 파일도 폴더 안에 있습니다 (Superpowers · Feature Dev 사본, Spec Kit 설치 파일 `installers/speckit`).
>>>>>>> main

## 2. git 기록 빼고 최신 파일만 묶기
```
python3 skill-picker/skills/skill-picker/scripts/sp.py pack
```
→ `skill-picker.zip` (약 360MB, git 기록 없음). 받은 폴더에서 바로 git 기록을 지우려면 `pack --strip` (이후에는 git으로 갱신 불가, 새로 받아야 함).

## 3. 옮기기
압축 파일을 옮겨 아래 위치에 풉니다.
- macOS / Linux: `~/.claude/skills/skill-picker`
- Windows: `%USERPROFILE%\.claude\skills\skill-picker`

## 4. 쓰기
Claude Code에서 `/skill-picker` → 위치를 묻지 않고 폴더 안의 파일로 색인합니다. 이후 `/skill-picker <할 일>`.

## 오프라인에서 되는 것 / 안 되는 것
| | 오프라인 |
|---|---|
| 꺼내 쓰기 저장소 15곳 (스킬·에이전트·명령 약 600개) | 됨 |
| UI Pattern Atlas 오프라인판 (검색 · 데모 · 코드) | 됨 |
| 절차형 Superpowers · Feature Dev | 됨 (폴더 안 사본을 로컬 마켓플레이스로 설치) |
| 절차형 Spec Kit | 됨 (`installers/speckit`, 파이썬 3.11~3.13) |
| 절차형 gstack | 일부 (`./setup`이 Bun·브라우저를 내려받으려 함) |
| context-mode | 일부 (플러그인은 설치되지만 실행에 npm 패키지가 필요할 수 있음) |

## 새 버전
인터넷 되는 곳에서 1번을 다시 하거나, 이 폴더에서 `git submodule update --remote --depth 1` 뒤 다시 옮깁니다. 그다음 `/skill-picker setup`.
