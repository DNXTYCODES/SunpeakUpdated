export default function Products() {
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
    </main>
  );
}
