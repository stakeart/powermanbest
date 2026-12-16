import { createServer } from "vite";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const output = path.resolve("dist/public");
const template = await readFile(path.join(output, "index.html"), "utf8");
const escape = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const json = value => JSON.stringify(value).replace(/</g, "\\u003c");
const meta = (html, attr, key, value) => html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), (_, before, after) => `${before}${escape(value)}${after}`);
const origin = "https://powerman.best";
const vite = await createServer({ configFile: "vite.cloudflare.ts", server: { middlewareMode: true }, appType: "custom" });

try {
  const { render, routes, feedItems } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const pages = new Map();
  for (const route of [...routes, "/404"]) {
    const page = render(route);
    pages.set(route, page);
    let html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`);
    for (const [key, value] of Object.entries({ description: page.description, keywords: page.keywords, robots: page.robots })) html = meta(html, "name", key, value);
    for (const [key, value] of Object.entries({ title: page.title, description: page.description, url: page.canonical, image: page.image, type: page.type })) html = meta(html, "property", `og:${key}`, value);
    html = html
      .replace(/(<link rel="canonical" href=")[^"]*(")/, (_, before, after) => `${before}${escape(page.canonical)}${after}`)
      .replace('<div id="root"></div>', `<div id="root">${page.markup}</div>`)
      .replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/, `<script id="page-structured-data" type="application/ld+json">${json(page.schema)}</script>`)
      .replace("</head>", `<meta name="twitter:title" content="${escape(page.title)}" /><meta name="twitter:description" content="${escape(page.description)}" /><meta name="twitter:image" content="${escape(page.image)}" /></head>`);
    const target = route === "/" ? path.join(output, "index.html") : path.join(output, `${route.slice(1)}.html`);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html);
  }

  // Dates are omitted: no trustworthy per-article publication/update dates exist.
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${escape(origin + route)}</loc></url>`).join("\n")}\n</urlset>\n`;
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
  const cdata = value => `<![CDATA[${value.replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
  const items = feedItems.map(item => {
    const page = pages.get(item.path);
    const article = page.markup.match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0] || page.markup;
    const absoluteArticle = article.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, value) => `${attr}="${origin}/${value}"`);
    const url = origin + item.path;
    return `  <item>\n    <title>${escape(item.title)}</title>\n    <link>${escape(url)}</link>\n    <guid isPermaLink="true">${escape(url)}</guid>\n    <description>${escape(item.description)}</description>\n    <content:encoded>${cdata(absoluteArticle)}</content:encoded>\n  </item>`;
  }).join("\n");
  const feed = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">\n<channel>\n  <title>정력원 · 비닉스 센트립 필름형 안내</title>\n  <link>${origin}/</link>\n  <description>비닉스·센트립 복용 주의사항과 중장년 남성의 건강·활력관리 정보를 안내합니다.</description>\n  <language>ko-KR</language>\n  <atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml" />\n${items}\n</channel>\n</rss>\n`;
  await mkdir("client/public", { recursive: true });
  for (const [name, contents] of Object.entries({ "sitemap.xml": sitemap, "robots.txt": robots, "feed.xml": feed })) {
    await writeFile(path.join(output, name), contents);
    await writeFile(path.join("client/public", name), contents);
  }
  await mkdir("worker", { recursive: true });
  await writeFile("worker/routes.json", JSON.stringify(routes, null, 2) + "\n");
  await rm(path.join(output, "__manus__"), { recursive: true, force: true });
  console.log(`SEO 생성 완료: ${routes.length}개 공개 페이지, 404, sitemap, robots, 본문 포함 RSS ${feedItems.length}개`);
} finally {
  await vite.close();
}
