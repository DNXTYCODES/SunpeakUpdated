import { FOUNDER_IMG, HERO_BACKGROUND } from "../config";

const SOLAR_SERVICES = [
  { name: "Residential solar", image: "/sunpeak-solar.jpg" },
  { name: "Commercial systems", image: "/sunpeak-commercial.jpg" },
];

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
              <img src={service.image} alt={service.name} />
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

      <section className="founder-wrap">
        <div className="founder">
          <div className="founder-visual">
            <img src={FOUNDER_IMG} alt="SunPeak solar team" />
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
