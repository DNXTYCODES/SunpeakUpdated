import { useEffect, useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useShop } from "./store";
import { API_BASE } from "./config";
import { Header, Footer, CartDrawer, ProductModal } from "./components";
import { Phone } from "lucide-react";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Packages from "./pages/Packages";
import Training from "./pages/Training";
import Projects from "./pages/Projects";
import Calculator from "./pages/Calculator";

// Official WhatsApp glyph (speech bubble with handset), solid fill.
const WhatsAppIcon = ({ size = 26 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const AdminRedirect = () => {
  useEffect(() => {
    location.replace(API_BASE ? `${API_BASE}/admin` : "/admin.html");
  }, []);
  return null;
};

const LOADING_FAQS = [
  {
    question: "What is included in a SunPeak solar package?",
    answer:
      "Listed packages include panels, batteries, inverter, charge controller, installation, VAT and basic commissioning. Structural work is quoted separately.",
  },
  {
    question: "How much do the packages cost?",
    answer:
      "Listed packages start at ₦450,000. See Solar Packages for the full published list; confirm current prices and equipment with SunPeak.",
  },
  {
    question: "How long does an installation take?",
    answer:
      "The original SunPeak information estimates 2-3 days for most homes and 5-7 days for commercial systems after assessment.",
  },
  {
    question: "What information is needed for a solar estimate?",
    answer:
      "Your appliances, usage patterns and desired backup hours help. The online calculator is an estimate; a site assessment is needed for final sizing.",
  },
  {
    question: "Where does SunPeak provide service?",
    answer:
      "SunPeak is based in Benin, Edo State and serves residential and commercial customers across Nigeria.",
  },
  {
    question: "How can I ask about solar training?",
    answer:
      "Training dates depend on demand and instructor availability. Use the Training page to request current schedules and enrollment information.",
  },
];

function CatalogFaqLoader({ status, onRetry }) {
  const [faqIndex, setFaqIndex] = useState(0);
  useEffect(() => {
    if (status === "ready") return undefined;
    const timer = window.setInterval(
      () => setFaqIndex((current) => (current + 1) % LOADING_FAQS.length),
      7000,
    );
    return () => window.clearInterval(timer);
  }, [status]);
  if (status === "ready") return null;
  const faq = LOADING_FAQS[faqIndex];
  return (
    <section className="catalog-faq-loader" aria-label="Catalog loading and FAQs">
      <div className="catalog-faq-status" role={status === "error" ? "alert" : "status"}>
        <span className={`catalog-loader-indicator${status === "error" ? " has-error" : ""}`} aria-hidden="true" />
        <div>
          <strong>
            {status === "loading"
              ? "Loading the live catalog and business details"
              : "Live catalog is temporarily unavailable"}
          </strong>
          <p>
            {status === "loading"
              ? "While we connect, here are answers to common solar questions."
              : "Solar package information and these FAQs are still available. Please try reconnecting."}
          </p>
        </div>
        {status === "error" && (
          <button className="btn line" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
      <div
        className="catalog-faq-slide"
        aria-live="polite"
        aria-atomic="true"
        key={faqIndex}
      >
        <span className="eyebrow">SunPeak FAQ {faqIndex + 1} of {LOADING_FAQS.length}</span>
        <h2>{faq.question}</h2>
        <p>{faq.answer}</p>
        <a href="#" data-go="packages">View solar packages and pricing</a>
      </div>
    </section>
  );
}

export default function App() {
  const nav = useNavigate(),
    { pathname } = useLocation(),
    {
      setUi,
      toast,
      settings,
      count,
      products,
      categories,
      status,
      retryCatalog,
      add,
      notify,
      maxDisc,
    } = useShop();
  const openCart = () => setUi((ui) => ({ ...ui, drawer: true }));
  const openProduct = (product) => setUi((ui) => ({ ...ui, view: product.id }));
  const handleCardAdd = (product, selectedVariant) => {
    if (!selectedVariant) {
      openProduct(product);
      return;
    }
    const sizeUnit = product.c === "Gift sets" ? " set" : "ml";
    const selectedSize = product.p?.find(
      (option) => `${option[0]}${sizeUnit}` === selectedVariant,
    );
    if (!selectedSize) {
      openProduct(product);
      return;
    }
    add(product, selectedSize);
    notify(`${product.n} added to cart`);
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const pages = {
      "/": "Home",
      "/products": "Solar products",
      "/about": "About us",
      "/contact": "Contact",
      "/services": "Solar services",
      "/packages": "Solar packages",
      "/training": "Solar training",
      "/projects": "Projects and reviews",
      "/calculator": "Solar calculator",
    };
    const page = pages[pathname] || "Page not found";
    const title =
      pathname === "/"
        ? `${settings.businessName} | Solar installation in Benin`
        : `${page} | ${settings.businessName}`;
    const description =
      `${settings.description} ${page === "Contact" ? settings.address : "Solar installation and training in Benin, Nigeria."}`.trim();
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = description;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title;
    const ogDescription = document.querySelector(
      'meta[property="og:description"]',
    );
    if (ogDescription) ogDescription.content = description;
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.content = `${location.origin}/sunpeaklogo.png`;
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.content = `${location.origin}/sunpeaklogo.png`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = `${location.origin}${pathname}`;
  }, [pathname, settings]);
  // any element with data-go (and optional data-cat) navigates client-side
  useEffect(() => {
    const h = (e) => {
      const g = e.target.closest("[data-go]");
      if (!g) return;
      e.preventDefault();
      const t = g.dataset.go,
        c = g.dataset.cat;
      setUi({ drawer: false, view: null });
      nav(
        (t === "home" ? "/" : "/" + t) +
          (c && c !== "All" ? "?cat=" + encodeURIComponent(c) : ""),
      );
    };
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, [nav, setUi]);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setUi({ drawer: false, view: null });
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [setUi]);
  return (
    <>
      <Header cartCount={count} onCart={openCart} />
      <main>
        <CatalogFaqLoader status={status} onRetry={retryCatalog} />
        <div className="tab on" key={pathname}>
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  products={products}
                  categories={categories}
                  settings={settings}
                  status={status}
                  retryCatalog={retryCatalog}
                  onAdd={handleCardAdd}
                />
              }
            />
            <Route
              path="/products"
              element={
                <Products
                  products={products}
                  categories={categories}
                  status={status}
                  maxDisc={maxDisc}
                  retryCatalog={retryCatalog}
                  onAdd={handleCardAdd}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            <Route path="/packages" element={<Packages settings={settings} />} />
            <Route path="/solarpackages" element={<Packages settings={settings} />} />
            <Route path="/training" element={<Training settings={settings} />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/calculator" element={<Calculator settings={settings} />} />
            <Route path="/solarcalculator" element={<Calculator settings={settings} />} />
            <Route path="/ourwork" element={<Projects />} />
            <Route path="/admin" element={<AdminRedirect />} />
            <Route
              path="*"
              element={
                <div className="wrap pagehead">
                  <h2>Page not found</h2>
                  <p>
                    <button className="btn" data-go="home">
                      Go home
                    </button>
                  </p>
                </div>
              }
            />
          </Routes>
        </div>
      </main>
      <Footer settings={settings} />
      <div className="contact-fabs" aria-label="Contact us">
        <a
          className="contact-fab call-fab"
          href={
            settings.phone
              ? `tel:${settings.phone.replace(/[^\d+]/g, "")}`
              : "/contact"
          }
          aria-label="Call us"
          title="Call us"
        >
          <Phone size={22} strokeWidth={1.9} fill="currentColor" aria-hidden="true" />
        </a>
        <a
          className="contact-fab whatsapp-fab"
          href={
            settings.wa
              ? `https://wa.me/${settings.wa.replace(/\D/g, "")}`
              : "/contact"
          }
          target={settings.wa ? "_blank" : undefined}
          rel={settings.wa ? "noopener noreferrer" : undefined}
          aria-label="Chat with us on WhatsApp"
          title="Chat on WhatsApp"
        >
          <WhatsAppIcon size={27} />
        </a>
      </div>
      <CartDrawer />
      <ProductModal onAdd={add} />
      <div
        className="toast"
        role="status"
        style={{ display: toast ? "block" : "none" }}
      >
        {toast}
      </div>
    </>
  );
}