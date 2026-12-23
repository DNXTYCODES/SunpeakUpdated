export default function About() {
  return (
    <>
      <div className="wrap"></div>
      <div className="banner">
        <div className="wrap">
          <h2>About SunPeak</h2>
          <p className="sub">Professional solar solutions for homes and businesses across Nigeria.</p>
        </div>
      </div>
      <div className="wrap">
        <div className="two" style={{ marginTop: "20px" }}>
          <div>
            <p>SunPeak Solar Services helps customers in Benin and across Nigeria reduce power costs with dependable solar systems. Our work covers system design, equipment supply, installation, maintenance and certified technical training.</p>
            <p>We focus on clear assessments, professionally installed equipment and practical support after commissioning.</p>
          </div>
          <div className="card">
            <h3>At a glance</h3>
            <p><b>Founded:</b> 2015<br /><b>Base:</b> Benin, Edo State<br /><b>Coverage:</b> Across Nigeria<br /><b>Services:</b> Installation, products, maintenance and training</p>
          </div>
        </div>
        <h3 style={{ margin: "36px 0 12px" }}>Our mission</h3>
        <div className="grid">
          <div className="card"><h3>Accessibility</h3><p>Make dependable solar energy affordable and practical.</p></div>
          <div className="card"><h3>Quality</h3><p>Use carefully selected equipment and professional installation.</p></div>
          <div className="card"><h3>Support</h3><p>Provide guidance, maintenance and technical assistance.</p></div>
        </div>
        <h3 style={{ margin: "36px 0 12px" }}>Frequently asked questions</h3>
        <div className="card">
          <p><b>How quickly can I get a quote?</b><br />We provide preliminary quotes within 24 hours.</p>
          <p><b>Do you offer maintenance?</b><br />Yes, we offer system maintenance and ongoing support.</p>
          <p><b>What areas do you serve?</b><br />We serve customers across Nigeria, with a strong presence in Benin.</p>
          <p><b>Can I finance a solar system?</b><br />Flexible payment options may be available. Contact the team for current arrangements.</p>
        </div>
      </div>
    </>
  );
}
