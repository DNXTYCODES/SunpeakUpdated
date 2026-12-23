const PACKAGES = [
  { name: "Mini Solar Package", price: 450000, capacity: "1000W", output: "2-3kWh daily", bestFor: "Small apartment or 1-2 room home", items: ["2x 180W panels", "1x 100Ah battery", "1000W inverter", "Basic installation", "1-year warranty"], appliances: "TV, 2 fans, 6 bulbs, decoder", popular: true },
  { name: "Essential Home Package", price: 760000, capacity: "1000W", output: "4-5kWh daily", bestFor: "2-3 bedroom homes", items: ["3x 180W panels", "220Ah batteries", "1000W inverter", "Basic installation", "1-year warranty"], appliances: "TV, 3 fans, 8 bulbs, decoder" },
  { name: "Bronze Home Package", price: 900000, capacity: "1kVA", output: "6-7kWh daily", bestFor: "3-4 bedroom homes", items: ["4x 180W panels", "220Ah batteries", "1kVA inverter", "Standard installation", "2-year warranty"], appliances: "Blender, TV, 3 fans, 8 bulbs, decoder" },
  { name: "Silver Home System", price: 1200000, capacity: "1.5kVA", output: "8-10kWh daily", bestFor: "4-5 bedroom homes with appliances", items: ["3x 320W panels", "220Ah battery", "1.5kVA 12V inverter", "60A MPPT controller", "Professional installation", "3-year warranty", "Basic monitoring"], appliances: "Fridge, blender, washing machine, TV, 2 fans, 10 bulbs, decoder", popular: true },
  { name: "Gold Home System", price: 1550000, capacity: "2.5kVA", output: "10-12kWh daily", bestFor: "Medium homes with essential appliances", items: ["6x 200W panels", "2x 220Ah batteries", "2.5kVA 24V inverter", "60A controller", "Standard installation", "3-year warranty"], appliances: "Fridge, blender, washing machine, 2 TVs, 3 fans" },
  { name: "Platinum Home Solution", price: 1800000, capacity: "2.5kVA", output: "12-15kWh daily", bestFor: "Large homes with multiple appliances", items: ["6x 320W panels", "220Ah battery", "2.5kVA 24V inverter", "60A MPPT controller", "Professional installation", "3-year warranty", "Smart monitoring"], appliances: "Fridge, blender, washing machine, 2 TVs, 3 fans, 15 bulbs" },
  { name: "Premium Home System", price: 1900000, capacity: "3.5kVA", output: "10-12kWh daily", bestFor: "Medium homes with essential appliances", items: ["6x 320W panels", "2x 220Ah batteries", "3.5kVA 24V inverter", "60A MPPT controller", "Standard installation", "3-year warranty"], appliances: "Fridge, blender, washing machine, 2 TVs, 3 fans" },
  { name: "Premium Plus System", price: 2300000, capacity: "3.5kVA", output: "15-18kWh daily", bestFor: "Homes with borehole and heavy appliances", items: ["9x 320W panels", "2x 220Ah batteries", "3.5kVA 24V inverter", "60A MPPT controller", "Professional installation", "5-year warranty"], appliances: "Fridge, 2 blenders, washing machine, 6 TVs, borehole pump" },
  { name: "PowerMax Lithium System", price: 3100000, capacity: "5kW", output: "20-25kWh daily", bestFor: "Medium homes and offices", items: ["6x 460W panels", "5kWh lithium battery", "3kVA inverter", "Advanced installation", "5-year warranty", "Smart monitoring"], appliances: "Fridge, blender, washing machine, 2 TVs, 3 fans, borehole pump" },
  { name: "ProEnergy Solar System", price: 3900000, capacity: "5kVA", output: "25-30kWh daily", bestFor: "Large homes or small offices", items: ["12x 320W panels", "4x 220Ah batteries", "5kVA 48V inverter", "60A MPPT controller", "Advanced installation", "5-year warranty"], appliances: "Fridge, blender, washing machine, 2 TVs, 3 fans" },
  { name: "UltraGrid Lithium System", price: 5400000, capacity: "10kW", output: "35-40kWh daily", bestFor: "Large homes and businesses", items: ["12x 460W panels", "10kWh lithium battery", "15kVA inverter", "Professional installation", "5-year warranty", "24/7 support"], appliances: "2 fridges, 2 blenders, washing machine, 3 TVs, 5 fans, borehole pump, AC" , popular: true},
  { name: "MegaPower Lithium System", price: 7000000, capacity: "15kW", output: "50-60kWh daily", bestFor: "Commercial establishments", items: ["12 premium 460W panels", "15kWh lithium battery", "10kVA inverter", "Industrial installation", "10-year warranty", "Energy management", "Priority support"], appliances: "3 fridges, 2 blenders, 2 washing machines, 5 TVs, 8 fans, pump, 3 ACs, office equipment" },
  { name: "UltraPower Plus Lithium System", price: 7800000, capacity: "17.5kW", output: "50-60kWh daily", bestFor: "High-end commercial establishments", items: ["12 premium 560W panels", "17.5kWh lithium battery", "10kVA inverter", "Industrial installation", "10-year warranty", "Energy management", "Priority support"], appliances: "3 fridges, 2 blenders, 2 washing machines, 5 TVs, 8 fans, pump, 5 ACs, office equipment" },
];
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
