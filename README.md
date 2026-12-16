# 정력원 — 비닉스·센트립 Cloudflare Workers 배포본

React 19, TypeScript, Vite 7, Tailwind CSS 4, Wouter 기반의 정력원 제품 안내 사이트입니다. 새 GitHub 저장소는 `propower999/powermannew`이며, 기존 Manus 프로젝트 저장소와 분리한 독립 소스입니다.

## 설치와 확인

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm check
pnpm build
pnpm run test:cloudflare
```

로컬 개발은 `pnpm dev`로 시작합니다. `pnpm build`는 `dist/public`에 95개 공개 페이지와 404 HTML을 생성합니다. 이미지·로고, sitemap, robots 및 RSS도 함께 포함합니다.

## Cloudflare Workers Git 연결

Cloudflare Workers에서 GitHub의 `propower999/powermannew`, 브랜치 `main`을 선택합니다. Root directory는 저장소 최상위로 둡니다.

| 설정 | 값 |
| --- | --- |
| Build command | 비워 둠 (`wrangler.toml`에서 자동 실행) |
| Deploy command | `npx wrangler deploy` |
| Worker name | `powermannew` |
| Production branch | `main` |
| Node.js | 22 |

`wrangler.toml`에 `[build] command = "pnpm run build:cloudflare"`가 포함되어 있으므로 배포 명령만으로 빌드가 먼저 실행됩니다. 빌드 폴더를 GitHub에 올릴 필요가 없습니다. 별도 Cloudflare Vite 플러그인이나 Node 서버, Manus 환경변수는 필요하지 않습니다.

실제 계정에 배포하지 않고 확인하려면 다음 명령을 사용합니다.

```sh
pnpm exec wrangler deploy --dry-run
```

온라인 배포에는 Cloudflare 계정 권한이 필요합니다. GitHub 업로드 또는 dry-run 성공은 실제 온라인 배포 완료를 뜻하지 않습니다.

## SEO와 의약품 정보

메인 제목은 `비닉스 센트립 | 필름형 복용 주의사항`입니다. 페이지별 초기 HTML에 실제 본문과 메타 정보를 포함하며 잘못된 경로에는 HTTP 404를 반환합니다. 기존 지정 도메인 `https://powerman.best`를 canonical과 sitemap에 유지합니다. 아직 그 도메인이 새 Worker에 연결되지 않았다면 Cloudflare Custom domains에서 별도 연결해야 합니다.

메타 설명은 제품별 성분·함량 및 공식 설명서 확인, 용량·간격 준수, 질산염계 약물 병용 금기와 지속 발기 시 진료를 안내합니다. 두 제품에 공통 100mg 기준이나 공복 복용을 적용하지 않으며, 입안에서 녹는다는 사실만으로 구강 점막 흡수나 빠른 효과를 단정하지 않습니다. 구매 URL은 `https://bitmon02.shop/`을 유지합니다.

검토에 사용한 성분별 공식 자료는 DailyMed의 [VIAGRA](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ae2079a2-f3a9-4739-9611-0742b71e4761)와 [CIALIS](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ebddb745-81f9-4b25-8739-b2886032ed26) 설명서입니다. 이 자료가 비닉스·센트립 제품 자체의 허가·성분·함량·필름제 투여법 검증을 의미하지는 않습니다. 실제 제품의 포장, 공식 설명서와 의사·약사 지침을 우선하세요.

## 2026-12-16 최종 SEO 검증

이 배포본은 Google·네이버 검색 수집을 위한 코드 설정까지 반영한 최종본입니다. `/sitemap.xml`은 중복 없는 95개 정규 URL만 포함하고, 404·파라미터 URL과 출처 없는 lastmod·priority·changefreq를 제외합니다. `/feed.xml`은 실제 마지막 콘텐츠 10개의 전체 article 본문을 포함합니다. robots는 모든 공개 검색로봇의 수집을 허용하며 사이트맵을 안내합니다.

95개 페이지의 제목·설명·canonical·OG·Twitter·구조화 데이터는 초기 HTML과 클라이언트 이동에서 같은 데이터를 사용합니다. 상세 제목을 임의로 잘라 반복하던 형식을 없애고 각 콘텐츠 제목을 그대로 사용합니다. 표시하지 않는 FAQ 구조화 데이터, 가짜 리뷰·평점, 검증되지 않은 전문가 자격·게시 날짜를 추가하지 않습니다. 이미지 대체 텍스트와 내부 링크도 점검했습니다.

Google 및 네이버 소유확인 메타 태그는 유지했습니다. 실제 Search Console/서치어드바이저 소유확인 완료, 사이트맵 제출, 색인 완료와 검색 순위는 계정에서 별도로 확인해야 합니다. 이 파일이 이를 완료하거나 검색 노출을 보장하는 것은 아닙니다. 배포 후 등록할 주소는 아래와 같습니다.

- 대표 사이트: `https://powerman.best/`
- Google/네이버 사이트맵: `https://powerman.best/sitemap.xml`
- 네이버 RSS: `https://powerman.best/feed.xml`

현재 공개 `powerman.best`의 사이트맵은 HTTP 200, XML 95개 URL로 확인했고 모든 URL이 200을 반환했습니다. 공개 서버는 아직 이전 버전이라 없는 경로에도 200을 반환하지만, 이 새 Worker는 실제 404와 noindex를 반환합니다. 새 ZIP의 변경사항은 Cloudflare에 배포해야 공개 서버에 적용됩니다.

GitHub가 계정 정지 오류를 반환한 이후의 최종 SEO 변경은 GitHub에 업로드하지 않았습니다. 이 최종 ZIP에만 포함되어 있습니다. GitHub를 거치지 않으려면 압축을 푼 프로젝트 폴더에서 `pnpm install --frozen-lockfile`, `pnpm exec wrangler login`, `pnpm exec wrangler deploy`를 순서대로 실행할 수 있습니다. Cloudflare 계정 로그인과 배포 권한은 사용자가 제공해야 합니다. ZIP 파일 자체를 Worker 코드로 업로드하는 방식은 아닙니다.

검증: TypeScript 검사, 전체 빌드, Wrangler dry-run, 회귀 테스트 10개, XML 파서, 모든 초기 HTML의 고유 메타·alt·내부 링크 검사를 통과했습니다. Core Web Vitals 점수와 Rich Results Test, 실제 계정의 검색 노출 여부는 측정하지 않았습니다.

참고 기준: [Google 사이트맵 공식 문서](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [네이버 검색 최적화 공식 안내](https://searchadvisor.naver.com/guide/seo-basic-intro), [네이버 robots 공식 안내](https://searchadvisor.naver.com/guide/seo-basic-robots).
