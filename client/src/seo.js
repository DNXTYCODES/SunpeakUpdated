import { PACKAGES } from "./data/packages.js";

export const SITE_NAME = "SunPeak Solar Services";
const lowest = Math.min(...PACKAGES.map((item) => item.price)).toLocaleString("en-NG");

// One source of truth for page titles and descriptions. It is used by the app
// (useSeo) and at build time to write per-page HTML, sitemap and robots.txt.
export const PAGES = {
  "/": {
    title: "SunPeak Solar Services | Solar Installation in Benin City",
    description:
      "Professional solar installation, premium solar products, certified training and free estimates in Benin City, Edo State and across Nigeria.",
  },
  "/services": {
    title: "Solar Services in Benin City | SunPeak Solar",
    description:
      "Residential and commercial solar installation, maintenance and repairs, plus CCTV installation, from SunPeak Solar Services in Benin City.",
  },
  "/products": {
    title: "Solar Panels, Inverters & Batteries | SunPeak Solar",
    description:
      "Browse solar panels, inverters, batteries and system components from SunPeak in Benin City, and ask us for current prices.",
  },
  "/packages": {
    title: "Solar Packages & Prices in Nigeria | SunPeak Solar",
    description: `Compare complete solar packages from \u20a6${lowest}, with panels, batteries, inverter and installation included. Request details on WhatsApp.`,
  },
  "/training": {
    title: "Solar Installation Training in Benin City | SunPeak",
    description:
      "Hands-on, certified solar training courses for installers, technicians and sales teams from SunPeak Solar Services in Benin City.",
  },
  "/projects": {
    title: "Solar Projects & Customer Reviews | SunPeak Solar",
    description:
      "Watch real SunPeak solar installations, read customer reviews and see our package price lists and certification.",
  },
  "/calculator": {
    title: "Solar System Size Calculator | SunPeak Solar",
    description:
      "Estimate the solar panels, inverter and battery size you need for your home or business, then request a quote from SunPeak.",
  },
  "/about": {
    title: "About SunPeak Solar Services | Benin City, Nigeria",
    description:
      "Learn about SunPeak Solar Services, our team and our mission to make reliable solar energy accessible across Nigeria.",
  },
  "/contact": {
    title: "Contact SunPeak Solar Services | Benin City",
    description:
      "Visit, call or WhatsApp SunPeak Solar Services in Benin City, or send a message to request a free solar quote.",
  },
};

// Old URLs that point at the same content as a main page.
export const ALIASES = {
  "/solarpackages": "/packages",
  "/solarcalculator": "/calculator",
  "/ourwork": "/projects",
};

export const normalizePath = (pathname = "/") => {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return ALIASES[clean] || clean;
};
