import { useEffect } from "react";
import { useLocation } from "wouter";
import { getPageSeo } from "../lib/pageSeo";

export default function SeoManager() {
  const [location] = useLocation();
  useEffect(() => {
    const seo = getPageSeo(location.split(/[?#]/)[0]);
    document.title = seo.title;
    const meta = (attribute: "name" | "property", key: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) { element = document.createElement("meta"); element.setAttribute(attribute, key); document.head.appendChild(element); }
      element.setAttribute("content", content);
    };
    meta("name", "description", seo.description);
    meta("name", "keywords", seo.keywords);
    meta("name", "robots", seo.robots);
    for (const [key, value] of Object.entries({ title: seo.title, description: seo.description, url: seo.canonical, image: seo.image, type: seo.type })) meta("property", `og:${key}`, value);
    meta("name", "twitter:title", seo.title);
    meta("name", "twitter:description", seo.description);
    meta("name", "twitter:image", seo.image);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.setAttribute("rel", "canonical"); document.head.appendChild(canonical); }
    canonical.setAttribute("href", seo.canonical);
    let schema = document.getElementById("page-structured-data");
    if (!schema) { schema = document.createElement("script"); schema.id = "page-structured-data"; schema.setAttribute("type", "application/ld+json"); document.head.appendChild(schema); }
    schema.textContent = JSON.stringify(seo.schema);
  }, [location]);
  return null;
}
