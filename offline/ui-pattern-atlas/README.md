# UI Pattern Atlas 오프라인판

[ydj515/ui-pattern-atlas](https://github.com/ydj515/ui-pattern-atlas)(MIT)를 정적 사이트로 빌드한 결과물입니다.
인터넷이 막힌 환경에서 skill-picker가 이 폴더로 패턴을 찾고(`site/mcp/catalog.json`), 내 PC 웹서버로 데모를 띄웁니다.

- 원본 커밋: 24e8bf8c3299091d14ed1edb8a0aabf92b765c56 (v1.3.0, 2026-12-12)
- 빌드: Node 24, `pnpm install --frozen-lockfile && pnpm exec vite build && node scripts/export-mcp-catalog.ts`
- 내용: 패턴 604개 · 주제 46개 · 비교 65개 · 컴포넌트 소스 455개
- 바깥 주소로 나가는 요청 0건 확인 (2026-12-16)

## 직접 띄우기 (skill-picker 없이)
```
python3 ../../plugin/skills/skill-picker/scripts/sp.py pattern serve --site ./site
```
또는 아무 정적 서버로 `site/`를 열되, `/patterns/...` 같은 깊은 주소는 index.html로 돌려줘야 합니다.
