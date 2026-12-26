import { useEffect } from "react";
import { PAGES, SITE_NAME, normalizePath } from "./seo";

const upsert = (selector, create, attrs) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
};

// Keeps the title, description, canonical URL and social tags correct when a
// visitor moves between pages without a full reload.
export default function useSeo(pathname) {
  useEffect(() => {
    const key = normalizePath(pathname);
    const page = PAGES[key];
    const site = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/+$/, "");
    const url = site + (page ? (key === "/" ? "/" : key) : pathname);
    const title = page ? page.title : `Page not found | ${SITE_NAME}`;
    const description = page ? page.description : PAGES["/"].description;
    document.title = title;
    upsert('meta[name="description"]', "meta", { name: "description", content: description });
    upsert('meta[name="robots"]', "meta", { name: "robots", content: page ? "index,follow,max-image-preview:large" : "noindex,follow" });
    upsert('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    upsert('meta[property="og:title"]', "meta", { property: "og:title", content: title });
    upsert('meta[property="og:description"]', "meta", { property: "og:description", content: description });
    upsert('meta[property="og:url"]', "meta", { property: "og:url", content: url });
    upsert('meta[name="twitter:title"]', "meta", { name: "twitter:title", content: title });
    upsert('meta[name="twitter:description"]', "meta", { name: "twitter:description", content: description });
  }, [pathname]);
}
