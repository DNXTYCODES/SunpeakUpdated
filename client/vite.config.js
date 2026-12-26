import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

// Picks up an optional CCTV cutout dropped into client/public (see HeroFloaters.jsx)
const cctvFile = ["hero-cctv.webp", "hero-cctv.png"].find((f) => fs.existsSync(path.resolve("public", f)));
import { PAGES } from "./src/seo.js";
import { FAQS } from "./src/data/faq.js";

const esc = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Fills in the site address, writes one HTML file per page (so link previews on
// WhatsApp/Facebook and search engines see the right title and description
// without running JavaScript), plus sitemap.xml and robots.txt.
function seoFiles(siteUrl) {
  const site = siteUrl.replace(/\/+$/, "");
  const faqLd = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  })}</script>`;
  const homePreload =
    '<link rel="preload" as="image" href="/sunpeak-team.jpg" fetchpriority="high" />';
  return {
    name: "sunpeak-seo-files",
    transformIndexHtml: {
      order: "pre",
      handler: (html) => html.replaceAll("__SITE_URL__", site),
    },
    closeBundle() {
      const dist = path.resolve("dist");
      const file = path.join(dist, "index.html");
      if (!fs.existsSync(file)) return;
      const base = fs.readFileSync(file, "utf8");

      const forPage = (route, page) => {
        const url = site + (route === "/" ? "/" : route);
        return base
          .replace(/<title>.*?<\/title>/s, `<title>${esc(page.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(page.title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(page.description)}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(page.title)}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(page.description)}$2`);
      };

      Object.entries(PAGES).forEach(([route, page]) => {
        let html = forPage(route, page);
        html = route === "/"
          ? html.replace("<!--HOME_PRELOAD-->", homePreload).replace("<!--HOME_FAQ-->", faqLd)
          : html.replace("<!--HOME_PRELOAD-->", "").replace("<!--HOME_FAQ-->", "");
        if (route === "/") {
          fs.writeFileSync(file, html);
        } else {
          const dir = path.join(dist, route.slice(1));
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, "index.html"), html);
        }
      });

      const today = new Date().toISOString().slice(0, 10);
      const priority = { "/": "1.0", "/packages": "0.9", "/services": "0.9", "/products": "0.8" };
      const urls = Object.keys(PAGES)
        .map((route) => `  <url>\n    <loc>${site}${route === "/" ? "/" : route}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority[route] || "0.7"}</priority>\n  </url>`)
        .join("\n");
      fs.writeFileSync(
        path.join(dist, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      fs.writeFileSync(
        path.join(dist, "robots.txt"),
        `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin.html\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n`,
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = env.VITE_SITE_URL || "https://sunpeak.com.ng";
  return {
    plugins: [react(), seoFiles(siteUrl)],
    define: { __HERO_CCTV__: JSON.stringify(cctvFile ? "/" + cctvFile : "") },
    build: { target: "es2019", cssMinify: true },
    server: { proxy: { "/api": "http://localhost:5000", "/uploads": "http://localhost:5000" } },
  };
});
