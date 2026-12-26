import { useMemo, useState } from "react";
const APPLIANCES = [
  ["LED bulb", 10], ["Tube light", 40], ["Ceiling fan", 75], ["Standing fan", 85],
  ["Air conditioner (1.5HP)", 1500], ["Refrigerator", 200], ["Deep freezer", 300],
  ["Electric kettle", 1500], ["Microwave oven", 1000], ["Television (32”)", 80],
  ["Home theater", 200], ["Gaming console", 150], ["Desktop computer", 250],
  ["Laptop", 60], ["Printer", 50], ["Washing machine", 500], ["Electric iron", 1000],
  ["Water pump (1HP)", 750], ["Electric stove", 2000], ["Hair dryer", 1500],
];
export default function Calculator({ settings }) {
  const [counts, setCounts] = useState({});
  const totalWatts = useMemo(() => APPLIANCES.reduce((total, [name, watts]) => total + watts * (counts[name] || 0), 0), [counts]);
  const panels = Math.ceil(totalWatts / 400);
  const battery = (Math.ceil((totalWatts * 5) / 1000) * 1.2).toFixed(1);
  const inverter = Math.ceil(totalWatts * 1.25);
  const quoteText = `Hi SunPeak, I used the solar estimator. My selected load is about ${totalWatts}W; please help me with a proper site assessment and quote.`;
  return (
    <main className="sunpeak-page">
      <header className="sunpeak-page-heading"><span className="eyebrow">Plan your system</span><h1>Solar system estimator</h1><p>Choose your appliances for an indicative estimate. A SunPeak site assessment is needed for final sizing.</p></header>
      <div className="sunpeak-calculator">
        <section className="sunpeak-appliance-list"><h2>Select appliances</h2>{APPLIANCES.map(([name, watts]) => <label key={name}><span>{name} <small>{watts}W</small></span><input type="number" min="0" max="99" value={counts[name] || ""} onChange={(event) => setCounts((current) => ({ ...current, [name]: Math.max(0, Number(event.target.value)) }))} /></label>)}</section>
        <aside className="sunpeak-estimate"><h2>Indicative system requirements</h2><p><b>Total connected load</b><strong>{(totalWatts / 1000).toFixed(2)} kW</strong></p><p><b>Suggested inverter</b><strong>{inverter.toLocaleString()} W</strong></p><p><b>Estimated panels</b><strong>{panels} × 400W</strong></p><p><b>Estimated battery</b><strong>{battery} kWh</strong></p><p className="sunpeak-disclaimer">Rough guide only, based on assumed daily use. Actual system size and cost depend on usage patterns, sunlight, installation conditions and required backup hours.</p><a className="btn" href={`https://wa.me/${settings.wa}?text=${encodeURIComponent(quoteText)}`} target="_blank" rel="noreferrer">Request a site assessment</a></aside>
      </div>
    </main>
  );
}
