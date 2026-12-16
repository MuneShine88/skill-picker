# skill-picker 오프라인 스탠드얼론

이 브랜치(`offline`)는 skill-picker를 **인터넷 없이** 쓰기 위한 묶음입니다.

| 폴더 | 내용 |
|---|---|
| `plugin/` | skill-picker 플러그인 (main과 같음) |
| `index.html` | 스킬 선택판 페이지 (브라우저로 바로 열기) |
| `offline/ui-pattern-atlas/` | UI Pattern Atlas 정적 사이트 (패턴 604개, MIT) |
| `vendor/<owner>__<repo>/` | skill-picker가 참조하는 저장소 18개 (git 서브모듈, 각 저장소의 라이선스를 따름) |

## 받기
```
git clone --recurse-submodules --shallow-submodules -b offline https://github.com/MuneShine88/skill-picker skill-picker-offline
```
약 650MB입니다. 서브모듈을 빼먹었다면 폴더 안에서 `git submodule update --init --depth 1`.

## 설치
1. `plugin` 폴더를 `~/.claude/skills/skill-picker`로 복사합니다 (Windows: `%USERPROFILE%\.claude\skills\skill-picker`).
2. Claude Code에서 `/skill-picker` → 준비할 때 이 폴더 위치를 알려 주면 `--vendor`로 연결합니다.
   직접 실행: `python3 plugin/skills/skill-picker/scripts/sp.py setup --library ~/.claude/skill-picker-library --vendor <이 폴더>`

## 오프라인에서 되는 것 / 안 되는 것
- 꺼내 쓰기 저장소 15곳, UI Pattern Atlas 오프라인판: **모두 됨**
- 절차형: Superpowers · Feature Dev는 사본을 로컬 마켓플레이스로 설치, gstack은 사본 복사 후 `./setup`(Bun 필요)
- Spec Kit: `specify-cli` 설치에 PyPI 접속이 필요해 오프라인에서는 안 될 수 있음
- context-mode: 사본으로 플러그인 설치는 되지만, 실행에 필요한 npm 패키지는 인터넷이 필요할 수 있음

## 새 버전 받기
이 폴더에서 `git pull --recurse-submodules` (또는 새로 clone) 뒤 `/skill-picker update`.
