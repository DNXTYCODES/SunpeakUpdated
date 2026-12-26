const process = [
  ["01", "Energy audit", "Detailed analysis of your site and power needs."],
  ["02", "System design", "A tailored solar solution planned for your loads."],
  ["03", "Approval and permits", "Guidance on applicable project requirements."],
  ["04", "Installation", "Professional equipment setup and wiring."],
  ["05", "Commissioning", "System testing, handover and activation."],
  ["06", "Support", "Monitoring, maintenance and repair support."],
];
export default function Services() {
  return (
    <main className="sunpeak-page">
      <header className="sunpeak-page-heading">
        <span className="eyebrow">What we do</span>
        <h1>Complete solar services</h1>
        <p>End-to-end solar services for households, businesses and institutions.</p>
      </header>
      <div className="sunpeak-feature-grid">
        <article className="card"><img src="/solar4.jpg" loading="lazy" decoding="async" alt="Solar panels supplied by SunPeak" /><h2>Solar products</h2><p>Solar panels, inverters, batteries and system components selected for your requirements.</p></article>
        <article className="card"><img src="/solarteam.jpg" loading="lazy" decoding="async" alt="SunPeak installation team" /><h2>Residential installation</h2><p>Home systems, typically from 1-5kVA, with battery backup and monitoring options.</p></article>
        <article className="card"><img src="/solar6.jpg" loading="lazy" decoding="async" alt="Commercial solar project" /><h2>Commercial systems</h2><p>Scalable business and industrial systems, energy storage, load management and hybrid solutions.</p></article>
        <article className="card"><img src="/solar8.jpg" loading="lazy" decoding="async" alt="Solar maintenance work" /><h2>Maintenance and repairs</h2><p>System health checks, panel cleaning, battery testing, troubleshooting and repair.</p></article>
        <article className="card"><img src="/i3.jpg" loading="lazy" decoding="async" alt="Solar installation at an institution" /><h2>CCTV and camera installation</h2><p>Security camera installation is also offered as part of SunPeak’s services.</p></article>
      </div>
      <section className="sunpeak-process">
        <h2>Our installation process</h2>
        <div className="sunpeak-step-grid">{process.map(([step, title, desc]) => <article className="card" key={step}><span className="eyebrow">{step}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>
    </main>
  );
}
