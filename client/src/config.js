// Edit business details here (WhatsApp number in international format without +, e.g. 2348012345678)
const e = import.meta.env;
const apiOrigin = e.VITE_API_URL || e.VITE_BACKEND_URL || "";
export const API_BASE = apiOrigin
  ? `${/^https?:\/\//i.test(apiOrigin) ? "" : "https://"}${apiOrigin}`.replace(
      /\/+$/,
      "",
    )
  : "";
export const apiUrl = (path) => API_BASE + path;
export const assetUrl = (path) =>
  path?.startsWith("/uploads/") && API_BASE ? API_BASE + path : path;
// Serve smaller, modern-format images when a photo is hosted on Cloudinary
// (f_auto picks WebP/AVIF, q_auto picks the quality, w_ caps the width).
export const imgUrl = (path, width = 600) => {
  const url = assetUrl(path);
  return url && url.includes("res.cloudinary.com") && url.includes("/image/upload/") && !url.includes("/upload/f_auto")
    ? url.replace("/image/upload/", `/image/upload/f_auto,q_auto,w_${width}/`)
    : url;
};
export const CFG = {
  wa: e.VITE_WHATSAPP || "2348134553751",
  phone: e.VITE_PHONE || "+2348134553751",
  email: e.VITE_EMAIL || "info@sunpeak.ng",
  businessName: e.VITE_BUSINESS_NAME || "SunPeak Solar Services",
  address:
    e.VITE_ADDRESS ||
    "27 First East Circular Road, opposite Salvation Army, before Esigie Junction, Benin, Edo, Nigeria",
  hours: e.VITE_HOURS || "Monday-Saturday: 8:00 AM-6:00 PM; Sunday: emergency support only",
  mapUrl: e.VITE_MAP_URL || "https://maps.google.com/?q=27+First+East+Circular+Road+Benin+Edo",
  description: e.VITE_SITE_DESCRIPTION || "Professional solar installation, premium solar products and certified training in Benin, Nigeria.",
  social: {
    Instagram: e.VITE_INSTAGRAM || "https://instagram.com/sunpeak.ng",
    Facebook: e.VITE_FACEBOOK || "",
    TikTok: e.VITE_TIKTOK || "",
    X: e.VITE_X || "https://twitter.com/sunpeak_ng",
    YouTube: e.VITE_YOUTUBE || "",
  },
  bank: {
    name: "SunPeak Solar Services",
    no: "",
    bank: "",
  },
  currency: "₦",
};
export const HERO = ["/sunpeak-solar.jpg", "/sunpeak-install.jpg"];
export const HERO_BACKGROUND = "/sunpeak-team.jpg";
export const FOUNDER_IMG = "/sunpeak-ceo.jpg";
export const TICKER = [
  "Professional solar installation in Benin and across Nigeria",
  "Premium solar products and complete power solutions",
  "Free solar system estimates",
  "Certified solar training and technical support",
];
