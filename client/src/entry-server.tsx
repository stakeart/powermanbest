import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { getPageSeo, publicRoutes } from "./lib/pageSeo";
import { mensStories, storyPath } from "./pages/Home";

export const routes = publicRoutes;
export const feedItems = mensStories.map((story, index) => ({ title: story.title, description: story.excerpt, path: storyPath(index) })).slice(-10).reverse();

export function render(pathname: string) {
  const markup = renderToString(<Router ssrPath={pathname}><App /></Router>);
  return { markup, ...getPageSeo(pathname) };
}
