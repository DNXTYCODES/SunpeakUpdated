import { FOUNDER_IMG, HERO_BACKGROUND, imgUrl } from "../config";
import CatalogFaqLoader from "../CatalogFaqLoader";
import YouTubeEmbed from "../YouTubeEmbed";
import HeroFloaters from "../HeroFloaters";
import { BadgeCheck, Calculator, MapPin, Wrench } from "lucide-react";
import { FAQS } from "../data/faq";
import { PACKAGES } from "../data/packages";
import { YOUTUBE_VIDEOS, REVIEWS } from "../data/stories";
import { TRACKS } from "../data/training";

const SOLAR_SERVICES = [
  { name: "Residential solar", image: "/sunpeak-solar.jpg" },
  { name: "Commercial systems", image: "/sunpeak-commercial.jpg" },
];

const money = (amount) => `₦${Number(amount).toLocaleString("en-NG")}`;
const FEATURED = ["Mini Solar Package", "Silver Home System", "UltraGrid Lithium System"];

export default function Home({
  products,
  categories,
  settings,
  status,
  retryCatalog,
  onAdd,
}) {
  const waLink = `https://wa.me/${settings.wa.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi SunPeak! I would like a solar solution.",
  )}`;

  return (
    <>
      <section
        className="home-hero"
        style={{ backgroundImage: `url("${HERO_BACKGROUND}")` }}
      >
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>
              Affordable &amp; professional <em>solar solutions.</em>
            </h1>
            <p>
              Professional solar installation, premium products, certified
              training and instant cost estimates in Benin and across Nigeria.
            </p>
            <div className="hero-actions">
              <a className="btn solid" href={waLink} target="_blank" rel="noreferrer">
                Get a free quote
              </a>
              <button className="btn ghost" data-go="about">
                About SunPeak
              </button>
            </div>
          </div>
          <HeroFloaters />
        </div>
      </section>

      <CatalogFaqLoader status={status} onRetry={retryCatalog} />

      <section className="trust-strip" aria-label="Why choose SunPeak">
        <div className="trust-item">
          <Wrench size={22} aria-hidden="true" />
          <span><b>Professional installation</b>Safe, reliable work by trained engineers</span>
        </div>
        <div className="trust-item">
          <Calculator size={22} aria-hidden="true" />
          <span><b>Free solar estimates</b>Know your cost before you commit</span>
        </div>
        <div className="trust-item">
          <BadgeCheck size={22} aria-hidden="true" />
          <span><b>Certified training</b>Hands-on courses for solar professionals</span>
        </div>
        <div className="trust-item">
          <MapPin size={22} aria-hidden="true" />
          <span><b>Based in Benin City</b>Serving homes and businesses across Nigeria</span>
        </div>
      </section>

      <section className="section hp-section hp-videos" aria-labelledby="stories-title">
        <div className="section-head">
          <div>
            <span className="eyebrow">See our work</span>
            <h2 id="stories-title">Customer stories</h2>
          </div>
          <a href="#" data-go="projects">All projects and reviews</a>
        </div>
        <div className="hp-grid">
          {YOUTUBE_VIDEOS.slice(0, 3).map(([id, title]) => (
            <article className="hp-card hp-video" key={id}>
              <YouTubeEmbed id={id} title={title} />
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="philosophy">
        <span className="eyebrow">Powering Nigeria's future</span>
        <blockquote>
          “Reliable solar energy should be accessible to every home and
          business. We combine quality equipment, professional installation
          and long-term support.”
        </blockquote>
      </section>

      <section className="category-rail">
        {SOLAR_SERVICES.map((service) => (
          <button key={service.name} className="category-tile" data-go="services">
            <div className="tile-image">
              <img src={service.image} loading="lazy" decoding="async" alt={service.name} />
            </div>
            <em>{service.name}</em>
            <small>Explore our services</small>
            <i />
          </button>
        ))}
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Trusted expertise</span>
            <h2>Complete solar services</h2>
          </div>
          <a href="#" data-go="services">View services</a>
        </div>
        <div className="grid">
          {[
            ["01", "System design", "Custom solar solutions designed around your exact energy needs."],
            ["02", "Professional installation", "Certified engineers deliver safe, reliable installations."],
            ["03", "Maintenance", "Ongoing support and maintenance for dependable 24/7 power."],
          ].map(([number, title, text]) => (
            <div className="card" key={title}>
              <span className="tag">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section hp-section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Solar packages</span>
            <h2>Complete systems, clear prices</h2>
          </div>
          <a href="#" data-go="packages">View all {PACKAGES.length} packages</a>
        </div>
        <div className="hp-grid">
          {PACKAGES.filter((item) => FEATURED.includes(item.name)).map((item) => (
            <article className="hp-card" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.bestFor}</p>
              <strong className="hp-price">{money(item.price)}</strong>
              <small>{item.capacity} · {item.output}</small>
              <button className="btn line" data-go="packages">See what's included</button>
            </article>
          ))}
        </div>
        <p className="hp-calc">
          Not sure what size you need?{" "}
          <button className="linkbtn" data-go="calculator">Try our solar calculator</button>
        </p>
      </section>

      {status === "ready" && products.length > 0 && (
        <section className="section hp-section">
          <div className="section-head">
            <div>
              <span className="eyebrow">Solar products</span>
              <h2>Popular equipment</h2>
            </div>
            <a href="#" data-go="products">View all products</a>
          </div>
          <div className="hp-grid hp-grid-4">
            {products.slice(0, 4).map((product) => (
              <button className="hp-card hp-product" data-go="products" key={product.id}>
                <img
                  src={imgUrl(product.img, 500) || "/solar4.jpg"}
                  alt={product.n}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.src = "/solar4.jpg";
                  }}
                />
                <span className="eyebrow">{product.c}</span>
                <h3>{product.n}</h3>
                {product.p?.length > 0 && <strong className="hp-price">{money(product.p[0][1])}</strong>}
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="section hp-section" aria-labelledby="reviews-title">
        <div className="section-head">
          <div>
            <span className="eyebrow">Reviews</span>
            <h2 id="reviews-title">What our customers say</h2>
          </div>
          <a href="#" data-go="projects">More reviews</a>
        </div>
        <div className="hp-grid">
          {REVIEWS.map((review) => (
            <blockquote className="hp-card hp-review" key={review.name}>
              <span className="sunpeak-stars" aria-label="5 out of 5 stars">★★★★★</span>
              <p>“{review.text}”</p>
              <footer>{review.name} · {review.role}, {review.location}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="section hp-section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Learn with SunPeak</span>
            <h2>Solar training</h2>
          </div>
          <a href="#" data-go="training">View training</a>
        </div>
        <div className="hp-grid">
          {TRACKS.map((track) => (
            <article className="hp-card" key={track.title}>
              <span className="eyebrow">{track.duration}</span>
              <h3>{track.title}</h3>
              <p>{track.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="founder-wrap">
        <div className="founder">
          <div className="founder-visual">
            <img src={FOUNDER_IMG} loading="lazy" decoding="async" alt="SunPeak solar team" />
            <span className="founder-tag">Since 2015</span>
          </div>
          <div className="founder-copy">
            <h2>
              Built for reliable <em>power.</em>
            </h2>
            <p>
              SunPeak provides solar installation, maintenance, products and
              training for homes, businesses and communities across Nigeria.
            </p>
            <p className="note" style={{ marginTop: 12 }}>
              Solar solutions for a brighter future
            </p>
          </div>
        </div>
      </section>

      <section className="section hp-section hp-faq" aria-labelledby="faq-title">
        <div className="section-head">
          <div>
            <span className="eyebrow">Good to know</span>
            <h2 id="faq-title">Frequently asked questions</h2>
          </div>
        </div>
        <div className="hp-faq-list">
          {FAQS.map(([question, answer]) => (
            <details className="hp-faq-item" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div className="help-banner">
          <span className="eyebrow">Free solar estimate</span>
          <h2>
            Ready to reduce <em>your power costs?</em>
          </h2>
          <p>Speak with our team and get a solution tailored to your needs.</p>
          <a
            className="help-link"
            href={waLink}
            target="_blank"
            rel="noreferrer"
          >
            Request a consultation
          </a>
        </div>
        <div className="order-strip">
          <div className="order-step"><b>01</b>Tell us your power needs</div>
          <div className="order-step"><b>02</b>Receive a tailored design</div>
          <div className="order-step"><b>03</b>Approve your quote</div>
          <div className="order-step"><b>04</b>Our engineers install</div>
        </div>
      </section>
    </>
  );
}
