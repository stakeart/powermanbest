import { mensStories, storyPath } from "../pages/Home";
import { HOME_TITLE, HOME_DESCRIPTION, SITE_ORIGIN } from "./siteMeta";

export const publicRoutes = ["/", "/vitality-care", ...mensStories.map((_, index) => storyPath(index))];
const logo = `${SITE_ORIGIN}/assets/jungnyeokwon-logo.png`;

export function getPageSeo(pathname: string) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const match = /^\/mens-common-ground\/([1-9]\d*)$/.exec(path);
  const story = match ? mensStories[Number(match[1]) - 1] : undefined;
  const valid = publicRoutes.includes(path);
  let title = HOME_TITLE;
  let description = HOME_DESCRIPTION;
  let keywords = "비닉스,센트립,필름형,구강붕해,복용주의사항,정력원";
  if (path === "/vitality-care") {
    const count = mensStories.filter(item => item.category.includes("중장년 활력관리")).length;
    title = "중장년 활력관리 | 음식·영양제·운동 정보 | 정력원";
    description = `중장년 남성의 균형 있는 활력관리를 위한 ${count}편의 음식·영양제·운동·수면 정보를 확인하세요. 슈퍼푸드 영양 정보와 무리하지 않는 생활습관을 안내합니다.`;
    keywords = "중장년활력관리,음식,영양제,운동,수면,정력원";
  } else if (story) {
    title = `${story.title} | 정력원`;
    description = story.excerpt;
    keywords = `${story.title},${story.category.replaceAll("·", ",")},정력원`;
  } else if (!valid) {
    title = "페이지를 찾을 수 없습니다 | 정력원";
    description = "요청한 페이지를 찾을 수 없습니다. 정력원 홈으로 이동해 주세요.";
    keywords = "";
  }
  const canonical = `${SITE_ORIGIN}${valid ? path : "/404"}`;
  const image = story?.image && /^https:\/\//.test(story.image) ? story.image : logo;
  const organization = { "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: "정력원", url: `${SITE_ORIGIN}/`, logo: { "@type": "ImageObject", url: logo } };
  const website = { "@type": "WebSite", "@id": `${SITE_ORIGIN}/#website`, name: "정력원", url: `${SITE_ORIGIN}/`, publisher: { "@id": organization["@id"] }, inLanguage: "ko-KR" };
  const page: Record<string, unknown> = { "@type": story ? "Article" : path === "/vitality-care" ? "CollectionPage" : "WebPage", "@id": `${canonical}#page`, name: title, description, url: canonical, inLanguage: "ko-KR", isPartOf: { "@id": website["@id"] } };
  if (story) Object.assign(page, { headline: story.title, image, author: { "@id": organization["@id"] }, publisher: { "@id": organization["@id"] }, mainEntityOfPage: canonical, articleSection: story.category });
  if (path === "/vitality-care") {
    const entries = mensStories.map((item, index) => ({ item, index })).filter(({ item }) => item.category.includes("중장년 활력관리"));
    page.mainEntity = { "@type": "ItemList", numberOfItems: entries.length, itemListElement: entries.map(({ item, index }, position) => ({ "@type": "ListItem", position: position + 1, name: item.title, url: `${SITE_ORIGIN}${storyPath(index)}` })) };
  }
  return { title, description, keywords, canonical, image, valid, type: story ? "article" : "website", robots: valid ? "index,follow,max-image-preview:large" : "noindex,follow", schema: { "@context": "https://schema.org", "@graph": valid ? [organization, website, page] : [page] } };
}
