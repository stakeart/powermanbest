# 정력원 Cloudflare Workers 구조

기존 네이비·아이보리·골드 정보 중심 디자인과 큰 타이포그래피를 유지한다. UI와 콘텐츠는 React + Wouter, 스타일은 Tailwind CSS로 구성한다.

## 빌드와 요청 처리

`npx wrangler deploy` → `wrangler.toml [build]` → `pnpm run build:cloudflare` → 독립 Vite 정적 번들 → Node 기반 React 사전 렌더링 → `dist/public` 업로드 순서로 실행한다.

- `vite.config.ts`, `vite.cloudflare.ts`: React/Tailwind만 사용하는 독립 설정. Manus 전용 런타임과 저장소 프록시가 없다.
- `client/src/entry-server.tsx`: 공개 경로 목록과 경로별 실제 본문·메타를 렌더링한다.
- `scripts/prerender.mjs`: 95개 공개 페이지와 404 HTML, sitemap 및 Worker 경로 목록을 생성한다.
- `worker/index.ts`: 공개 경로를 해당 HTML로 연결하고 정적 파일을 ASSETS 바인딩에서 제공한다. 알 수 없는 경로는 404 HTML을 HTTP 404로 제공한다.
- `tests/cloudflare.test.mjs`: 실제 빌드 파일과 Worker 요청 처리 경로를 검증한다.

GitHub에는 소스와 잠금 파일을 업로드하고, dist와 node_modules는 포함하지 않는다. Cloudflare 배포 시 빌드를 자동 실행하므로 이 폴더들이 없어도 정상 동작해야 한다. canonical 및 sitemap의 사용자 지정 도메인은 기존 `powerman.best`를 유지한다.
