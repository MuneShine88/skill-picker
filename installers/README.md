# 절차형 설치 파일

- `speckit/`: Spec Kit(specify-cli) 휠과 의존성. 파이썬 3.11~3.13, macOS(arm64·x86_64)·Windows(x64)·Linux(x86_64). skill-picker가 `uv tool install --no-index --find-links` 또는 `pip install --no-index`로 설치합니다.
- Superpowers · context-mode · gstack: `vendor/` 안의 저장소 사본을 그대로 씁니다 (로컬 마켓플레이스 / 복사).
- Feature Dev: Claude Code의 공식 마켓플레이스(claude-plugins-official)로 설치합니다.
