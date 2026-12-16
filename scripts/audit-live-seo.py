import concurrent.futures
import json
import pathlib
import re
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

BASE = "https://powerman.best"
OUT = pathlib.Path("/tmp/powerman-seo-live")
OUT.mkdir(exist_ok=True)

def request(url, agent="Mozilla/5.0"):
    req = urllib.request.Request(url, headers={"User-Agent": agent})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, r.geturl(), r.headers.get("Content-Type", ""), r.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as e:
        return e.code, e.geturl(), e.headers.get("Content-Type", ""), e.read().decode("utf-8", errors="replace")
    except Exception as e:
        return None, url, "", str(e)

root = ET.parse(OUT / "sitemap.xml").getroot()
urls = [node.text for node in root.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
results = []
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    for i, (url, result) in enumerate(zip(urls, pool.map(request, urls)), 1):
        status, final_url, content_type, html = result
        title = re.search(r"<title>(.*?)</title>", html, re.S)
        results.append({"url": url, "status": status, "final_url": final_url, "content_type": content_type, "title": title.group(1) if title else None})
        if i % 20 == 0 or i == len(urls):
            print(f"공개 URL 점검 {i}/{len(urls)}", flush=True)

agents = {
    "Googlebot": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Yeti": "Mozilla/5.0 (compatible; Yeti/1.1; +https://naver.me/spd)",
}
bot_results = []
for name, agent in agents.items():
    for route in ["/", "/mens-common-ground/1", "/sitemap.xml", "/robots.txt", "/definitely-not-a-page-seo-check"]:
        status, final_url, content_type, html = request(BASE + route, agent)
        (OUT / f"{name}-{route.strip('/').replace('/', '-') or 'home'}.txt").write_text(html)
        bot_results.append({"agent": name, "route": route, "status": status, "final_url": final_url, "content_type": content_type, "has_h1": "<h1" in html})
        print(name, route, status, flush=True)

report = {"source": BASE, "url_count": len(urls), "unique_urls": len(set(urls)), "urls": results, "bots": bot_results}
(OUT / "audit.json").write_text(json.dumps(report, ensure_ascii=False, indent=2))
print("공개 페이지 성공", sum(item["status"] == 200 for item in results), "/", len(results), flush=True)
