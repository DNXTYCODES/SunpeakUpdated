import { imgUrl } from "../config";

const money = (amount) => `₦${Number(amount).toLocaleString("en-NG")}`;

export default function Products({ products = [], status, retryCatalog }) {
  return (
    <main className="sd-shop">
      <div className="sd-shop-head">
        <span className="eyebrow">Solar solutions</span>
        <h1>Our products</h1>
        <p className="sub">Quality solar equipment for homes, businesses and solar professionals.</p>
        <hr />
      </div>
      <p className="shop-quicklinks">
        Looking for a complete system? <button className="linkbtn" data-go="packages">View solar packages</button>
        {" · "}
        <button className="linkbtn" data-go="calculator">Estimate your system size</button>
        {" · "}
        <button className="linkbtn" data-go="contact">Request a quote</button>
      </p>
      <section className="sunpeak-process">
        <h2>Solar products</h2>
        {status === "error" ? (
          <div className="sunpeak-note">
            <p>The live product catalog could not be loaded. Package pricing and service information remain available.</p>
            <button className="btn line" onClick={retryCatalog}>Retry catalog</button>
          </div>
        ) : status === "loading" ? (
          <p role="status">Connecting to the live product catalog…</p>
        ) : products.length ? (
          <div className="sunpeak-feature-grid shop-products">
            {products.map((product) => (
              <article className="sunpeak-product card" key={product.id}>
                <img
                  src={imgUrl(product.img, 500) || "/solar4.jpg"}
                  alt={product.n}
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="190"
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
