import { assetUrl } from "../config";

const money = (amount) => `₦${Number(amount).toLocaleString("en-NG")}`;

export default function Products({ products = [], status, retryCatalog }) {
  const services = [
    ["Residential solar", "Reliable backup and complete power for homes.", "/sunpeak-solar.jpg"],
    ["Commercial solar", "Reduce operating costs for offices, shops and factories.", "/sunpeak-commercial.jpg"],
    ["Solar maintenance", "Inspection, diagnostics and dependable ongoing support.", "/sunpeak-install.jpg"],
  ];

  return (
    <main className="sd-shop">
      <div className="sd-shop-head">
        <span className="eyebrow">Solar solutions</span>
        <h1>Our products and services</h1>
        <p className="sub">Professional systems for homes, businesses and solar professionals.</p>
        <hr />
      </div>
      <div className="sd-grid">
        {services.map(([name, description, image]) => (
          <article className="pcard" key={name}>
            <div className="pvisual"><img src={image} alt={name} /></div>
            <div className="pinfo">
              <span className="tag">SunPeak</span>
              <h3>{name}</h3>
              <p>{description}</p>
              <button className="btn" data-go="contact">Request a quote</button>
            </div>
          </article>
        ))}
      </div>
      <section className="sunpeak-process">
        <h2>Solar products from our live catalog</h2>
        {status === "error" ? (
          <div className="sunpeak-note">
            <p>The live product catalog could not be loaded. Package pricing and service information remain available.</p>
            <button className="btn line" onClick={retryCatalog}>Retry catalog</button>
          </div>
        ) : status === "loading" ? (
          <p role="status">Connecting to the live product catalog…</p>
        ) : products.length ? (
          <div className="sunpeak-feature-grid">
            {products.map((product) => (
              <article className="sunpeak-product card" key={product.id}>
                <img
                  src={assetUrl(product.img) || "/solar4.jpg"}
                  alt={product.n}
                  onError={(event) => {
                    event.currentTarget.src = "/solar4.jpg";
                  }}
                />
                <span className="eyebrow">{product.c}</span>
                <h2>{product.n}</h2>
                <p>{product.d}</p>
                <strong>
                  {product.p?.length
                    ? product.p.length > 1
                      ? `${money(product.p[0][1])} – ${money(product.p.at(-1)[1])}`
                      : money(product.p[0][1])
                    : "Contact for pricing"}
                </strong>
                <button className="btn" data-go="contact">Ask about this product</button>
              </article>
            ))}
          </div>
        ) : (
          <div className="sunpeak-note">
            <p>No solar products have been published in the live catalog yet. Contact SunPeak for current stock and pricing.</p>
          </div>
        )}
      </section>
    </main>
  );
}
