import { PACKAGES } from "../data/packages";

const money = (amount) => `₦${amount.toLocaleString("en-NG")}`;

export default function Packages({ settings }) {
  return (
    <main className="sunpeak-page">
      <header className="sunpeak-page-heading">
        <span className="eyebrow">Solar system pricing</span>
        <h1>Packages for every energy need</h1>
        <p>Indicative package prices from SunPeak. Final sizing and quotation follow an energy audit.</p>
      </header>
      <div className="sunpeak-package-grid">
        {PACKAGES.map((item) => (
          <article className={`sunpeak-package${item.popular ? " is-popular" : ""}`} key={item.name}>
            {item.popular && <span className="tag">Popular choice</span>}
            <h2>{item.name}</h2>
            <p>{item.bestFor}</p>
            <strong className="sunpeak-price">{money(item.price)}</strong>
            <dl>
              <div><dt>Capacity</dt><dd>{item.capacity}</dd></div>
              <div><dt>Daily output</dt><dd>{item.output}</dd></div>
              <div><dt>Can power</dt><dd>{item.appliances}</dd></div>
            </dl>
            <ul>{item.items.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <a className="btn" href={`https://wa.me/${settings.wa}?text=${encodeURIComponent(`Hi SunPeak, please send me details for the ${item.name} listed at ${money(item.price)}.`)}`} target="_blank" rel="noreferrer">Ask about package</a>
          </article>
        ))}
      </div>
      <aside className="sunpeak-note">
        <h2>Package notes</h2>
        <p>SunPeak’s source site states that package prices include solar panels, batteries, inverter, charge controller, installation, VAT and basic commissioning. Structural modifications are quoted separately. Confirm all inclusions, equipment specifications, warranty terms and current prices with SunPeak before purchase; prices may change.</p>
        <p>Most residential installations take 2-3 days; commercial systems may take 5-7 days after assessment. System output depends on site conditions and usage.</p>
      </aside>
    </main>
  );
}
