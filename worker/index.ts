import routes from "./routes.json";

interface Env { ASSETS: { fetch(request: Request): Promise<Response> }; }
const pages = new Set(routes);
const documents: Record<string, string> = {
  "/sitemap.xml": "application/xml; charset=utf-8",
  "/feed.xml": "application/rss+xml; charset=utf-8",
  "/robots.txt": "text/plain; charset=utf-8",
  "/manus-routes.json": "application/json; charset=utf-8",
};

function withHeaders(response: Response, type?: string, notFound = false): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  if (type) { headers.set("Content-Type", type); headers.set("Cache-Control", "public, max-age=300"); }
  if (notFound) { headers.set("X-Robots-Tag", "noindex, follow"); headers.set("Cache-Control", "no-cache"); }
  return new Response(response.body, { status: notFound ? 404 : response.status, headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    const url = new URL(request.url);
    const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
    if (pages.has(pathname)) {
      if (url.pathname !== pathname) { url.pathname = pathname; return Response.redirect(url.toString(), 308); }
      url.pathname = pathname === "/" ? "/index.html" : `${pathname}.html`;
      return withHeaders(await env.ASSETS.fetch(new Request(url, request)));
    }
    if (documents[url.pathname]) return withHeaders(await env.ASSETS.fetch(request), documents[url.pathname]);
    if (url.pathname.startsWith("/assets/")) return withHeaders(await env.ASSETS.fetch(request));
    url.pathname = "/404.html";
    const response = await env.ASSETS.fetch(new Request(url, request));
    return withHeaders(new Response(request.method === "HEAD" ? null : response.body, { status: response.status, headers: response.headers }), "text/html; charset=utf-8", true);
  },
};
