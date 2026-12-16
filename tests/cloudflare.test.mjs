import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { build } from "esbuild";

const root = path.resolve("dist/public");
const routes = JSON.parse(await readFile("worker/routes.json", "utf8"));
await mkdir(".webdev", { recursive: true });
await build({ entryPoints: ["worker/index.ts"], outfile: ".webdev/worker-test.mjs", bundle: true, format: "esm", platform: "browser" });
const { default: worker } = await import(path.resolve(".webdev/worker-test.mjs"));
const env = { ASSETS: { async fetch(request) {
  const name = new URL(request.url).pathname;
  try {
    const file = await readFile(path.join(root, name));
    return new Response(request.method === "HEAD" ? null : file, { headers: { "Content-Type": name.endsWith(".html") ? "text/html; charset=utf-8" : "application/octet-stream" } });
  } catch { return new Response("Not found", { status: 404 }); }
} } };
const get = pathname => worker.fetch(new Request(`https://example.com${pathname}`), env);

test("메인 제목과 안전한 설명이 초기 HTML에 포함된다", async () => {
  const response = await get("/");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /<title>비닉스 센트립 \| 필름형 복용 주의사항<\/title>/);
  const description = html.match(/name="description" content="([^"]+)"/)[1];
  assert.ok(description.length <= 255);
  assert.match(description, /질산염/);
  assert.doesNotMatch(description, /100mg|위장을 거치지|공복 복용/);
  assert.match(html, /<h1/);
  assert.match(html, /https:\/\/bitmon02.shop\//);
  assert.doesNotMatch(html, /%VITE_|manus-storage|debug-collector|\/umami/);
});

test("모든 공개 페이지가 실제 본문과 고유 메타를 제공한다", async () => {
  for (const route of routes) {
    const response = await get(route);
    const html = await response.text();
    assert.equal(response.status, 200, route);
    assert.match(html, /<h1/, route);
    assert.match(html, /<title>[^<]+<\/title>/, route);
    if (route.startsWith("/mens-common-ground/")) assert.doesNotMatch(html, /<title>비닉스 센트립 \| 필름형 복용 주의사항<\/title>/, route);
  }
});

test("잘못된 경로와 상세 ID는 실제 404를 반환한다", async () => {
  for (const route of ["/missing", "/mens-common-ground/9999", "/mens-common-ground/abc", "/404"]) {
    const response = await get(route);
    assert.equal(response.status, 404, route);
    assert.match(await response.text(), /noindex,follow/);
  }
});

test("정적 파일, HEAD, 비허용 메서드를 올바르게 처리한다", async () => {
  assert.equal((await get("/assets/jungnyeokwon-logo.png")).status, 200);
  assert.equal((await get("/assets/missing.png")).status, 404);
  assert.equal((await get("/sitemap.xml")).status, 200);
  const head = await worker.fetch(new Request("https://example.com/", { method: "HEAD" }), env);
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  const post = await worker.fetch(new Request("https://example.com/", { method: "POST" }), env);
  assert.equal(post.status, 405);
});

test("Wrangler 배포가 빌드를 실행하고 정확한 자산 폴더를 사용한다", async () => {
  const config = await readFile("wrangler.toml", "utf8");
  assert.match(config, /name = "powermannew"/);
  assert.match(config, /\[build\]\s+command = "pnpm run build:cloudflare"/);
  assert.match(config, /directory = "\.\/dist\/public"/);
  assert.match(config, /workers_dev = true/);
  assert.match(config, /html_handling = "none"/);
});


test("사이트맵은 95개 정규 URL만 포함하고 출처 없는 날짜를 넣지 않는다", async () => {
  const response = await get("/sitemap.xml");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /application\/xml/);
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.equal(urls.length, routes.length);
  assert.equal(new Set(urls).size, routes.length);
  assert.deepEqual(urls, routes.map(route => `https://powerman.best${route}`));
  assert.doesNotMatch(xml, /<lastmod>|<priority>|<changefreq>|\/404/);
  assert.equal(xml, await readFile("client/public/sitemap.xml", "utf8"));
});

test("네이버 수집용 RSS는 실제 마지막 콘텐츠 10개의 본문을 포함한다", async () => {
  const response = await get("/feed.xml");
  assert.match(response.headers.get("content-type"), /application\/rss\+xml/);
  const xml = await response.text();
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(match => match[1]);
  assert.equal(items.length, 10);
  for (const item of items) {
    assert.match(item, /<content:encoded><!\[CDATA\[<article/);
    assert.match(item, /<h1>/);
    assert.match(item, /class="story-detail-body"/);
    assert.match(item, /https:\/\/powerman.best\/mens-common-ground\//);
  }
  assert.match(items[0], /\/mens-common-ground\/93/);
  assert.doesNotMatch(xml, /<pubDate>|<lastBuildDate>/);
});

test("95개 페이지의 제목·설명·canonical·공유·소유 확인이 모두 정합하다", async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const route of routes) {
    const html = await (await get(route)).text();
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    const description = html.match(/name="description" content="([^"]+)"/)[1];
    assert.ok(!titles.has(title), route); titles.add(title);
    assert.ok(!descriptions.has(description), route); descriptions.add(description);
    assert.match(html, new RegExp(`rel="canonical" href="https://powerman.best${route}"`));
    assert.match(html, /name="google-site-verification"/);
    assert.match(html, /name="naver-site-verification"/);
    assert.match(html, /name="twitter:image" content="https:\/\//);
    const schema = JSON.parse(html.match(/<script id="page-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(schema["@context"], "https://schema.org");
    for (const img of html.match(/<img\b[^>]*>/g) || []) assert.match(img, /\balt=/);
    assert.doesNotMatch(html, /<title>[^<]*\.\.\./);
    assert.doesNotMatch(html, /"@type":"Review"|"aggregateRating"/);
  }
});

test("robots는 Googlebot·Yeti를 포함한 공개 수집을 허용하고 사이트맵을 안내한다", async () => {
  const response = await get("/robots.txt");
  assert.match(response.headers.get("content-type"), /text\/plain/);
  const text = await response.text();
  assert.match(text, /User-agent: \*\s+Allow: \//);
  assert.match(text, /Sitemap: https:\/\/powerman.best\/sitemap.xml/);
  assert.doesNotMatch(text, /Disallow: \/|Feed:/);
});

test("정규 경로로 redirect하고 오류 페이지에 noindex 헤더를 제공한다", async () => {
  const redirected = await get("/vitality-care/");
  assert.equal(redirected.status, 308);
  assert.equal(new URL(redirected.headers.get("location")).pathname, "/vitality-care");
  assert.equal((await get("/missing")).headers.get("x-robots-tag"), "noindex, follow");
});
