import { useEffect, useState } from "react";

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

export default function CatalogFaqLoader({ status, onRetry }) {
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
