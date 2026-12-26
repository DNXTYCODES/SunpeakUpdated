// Floating, overlapping solar products for the home hero. They are drawn as
// inline SVG cutouts (sharp at any size and almost no download weight) and
// bounce continuously with CSS only. Purely decorative, so hidden from
// screen readers.

const SolarPanel = () => (
  <svg viewBox="0 0 260 340" focusable="false">
    <defs>
      <linearGradient id="sp-frame" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#eef1f5" />
        <stop offset="1" stopColor="#8f9bad" />
      </linearGradient>
      <linearGradient id="sp-cell" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2f6fcb" />
        <stop offset="1" stopColor="#102c66" />
      </linearGradient>
      <linearGradient id="sp-sheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".42" />
        <stop offset=".6" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <pattern id="sp-grid" width="38" height="34.2" patternUnits="userSpaceOnUse" patternTransform="translate(16 16)">
        <rect x="1.3" y="1.3" width="35.4" height="31.6" rx="2" fill="url(#sp-cell)" />
        <path d="M13 1.3V32.9M25 1.3V32.9" stroke="#a9c8f2" strokeOpacity=".38" strokeWidth=".7" />
      </pattern>
    </defs>
    <rect x="2" y="2" width="256" height="336" rx="9" fill="url(#sp-frame)" stroke="#6f7b8d" strokeWidth="1.5" />
    <rect x="13" y="13" width="234" height="314" rx="3" fill="#081a40" />
    <rect x="16" y="16" width="228" height="308" fill="url(#sp-grid)" />
    <polygon points="16,16 170,16 16,230" fill="url(#sp-sheen)" />
    <rect x="112" y="327" width="36" height="9" rx="2" fill="#475569" />
  </svg>
);

const Inverter = () => (
  <svg viewBox="0 0 200 270" focusable="false">
    <defs>
      <linearGradient id="inv-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#b9c4d3" />
      </linearGradient>
      <linearGradient id="inv-lcd" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0e7490" />
        <stop offset="1" stopColor="#134e5e" />
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="192" height="262" rx="18" fill="url(#inv-body)" stroke="#8d9bb0" strokeWidth="2" />
    <rect x="16" y="16" width="168" height="98" rx="11" fill="#0f172a" />
    <rect x="24" y="24" width="152" height="82" rx="7" fill="url(#inv-lcd)" />
    <text x="100" y="62" textAnchor="middle" fontSize="23" fontWeight="700" fill="#cffafe" fontFamily="Inter, Arial, sans-serif">5 kVA</text>
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={55 + i * 17} y="76" width="12" height="16" rx="2" fill={i < 4 ? "#4ade80" : "#164e63"} />
    ))}
    {[44, 84, 124, 164].map((x) => (
      <circle key={x} cx={x} cy="140" r="11" fill="#e9eef5" stroke="#94a3b8" strokeWidth="1.5" />
    ))}
    <circle cx="70" cy="168" r="4.5" fill="#22c55e" />
    <circle cx="100" cy="168" r="4.5" fill="#f59e0b" />
    <circle cx="130" cy="168" r="4.5" fill="#cbd5e1" />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1="44" y1={190 + i * 8} x2="156" y2={190 + i * 8} stroke="#c3ccd9" strokeWidth="3" strokeLinecap="round" />
    ))}
    {[30, 70, 110, 150].map((x) => (
      <rect key={x} x={x} y="238" width="20" height="18" rx="3" fill="#1f2937" />
    ))}
  </svg>
);

const CctvCamera = () => (
  <svg viewBox="0 0 300 220" focusable="false">
    <defs>
      <linearGradient id="cam-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#b6c1d0" />
      </linearGradient>
      <radialGradient id="cam-lens" cx=".4" cy=".35" r=".75">
        <stop offset="0" stopColor="#60a5fa" />
        <stop offset=".45" stopColor="#1e3a8a" />
        <stop offset="1" stopColor="#020617" />
      </radialGradient>
    </defs>
    <rect x="8" y="34" width="24" height="104" rx="5" fill="#8d9bb0" stroke="#64748b" />
    <circle cx="20" cy="56" r="3" fill="#475569" />
    <circle cx="20" cy="116" r="3" fill="#475569" />
    <rect x="28" y="76" width="56" height="16" rx="8" fill="#64748b" />
    <circle cx="90" cy="96" r="15" fill="#475569" stroke="#334155" strokeWidth="2" />
    <g transform="rotate(-9 175 100)">
      <rect x="84" y="62" width="152" height="66" rx="28" fill="url(#cam-body)" stroke="#8d9bb0" strokeWidth="2" />
      <rect x="76" y="48" width="176" height="20" rx="10" fill="#e5eaf1" stroke="#8d9bb0" strokeWidth="2" />
      <ellipse cx="238" cy="95" rx="23" ry="33" fill="#0f172a" />
      <ellipse cx="241" cy="95" rx="16" ry="25" fill="#111827" stroke="#334155" strokeWidth="2" />
      <ellipse cx="243" cy="95" rx="10" ry="16" fill="url(#cam-lens)" />
      <ellipse cx="240" cy="87" rx="3.5" ry="6" fill="#fff" fillOpacity=".75" />
      {[-22, -12, 12, 22].map((dy) => (
        <circle key={dy} cx="231" cy={95 + dy} r="2.2" fill="#fca5a5" />
      ))}
      <circle cx="116" cy="95" r="3.6" fill="#ef4444" />
      <line x1="140" y1="82" x2="200" y2="82" stroke="#c3ccd9" strokeWidth="3" strokeLinecap="round" />
      <line x1="140" y1="95" x2="200" y2="95" stroke="#c3ccd9" strokeWidth="3" strokeLinecap="round" />
      <line x1="140" y1="108" x2="200" y2="108" stroke="#c3ccd9" strokeWidth="3" strokeLinecap="round" />
    </g>
  </svg>
);

const Battery = () => (
  <svg viewBox="0 0 190 270" focusable="false">
    <defs>
      <linearGradient id="bat-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4b5563" />
        <stop offset="1" stopColor="#111827" />
      </linearGradient>
    </defs>
    <rect x="56" y="2" width="78" height="18" rx="9" fill="#6b7280" />
    <rect x="4" y="12" width="182" height="254" rx="16" fill="url(#bat-body)" stroke="#6b7280" strokeWidth="2" />
    <rect x="10" y="20" width="26" height="238" rx="10" fill="#fff" fillOpacity=".07" />
    <rect x="18" y="34" width="154" height="86" rx="9" fill="#0b1220" stroke="#374151" strokeWidth="1.5" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={30 + i * 28} y="48" width="20" height="30" rx="3" fill={i < 4 ? "#22c55e" : "#334155"} />
    ))}
    <text x="95" y="106" textAnchor="middle" fontSize="15" fontWeight="700" fill="#86efac" fontFamily="Inter, Arial, sans-serif">80% CHARGED</text>
    <rect x="26" y="140" width="138" height="72" rx="7" fill="#f1f5f9" />
    <text x="95" y="171" textAnchor="middle" fontSize="20" fontWeight="700" fill="#0f172a" fontFamily="Inter, Arial, sans-serif">48V · 100Ah</text>
    <text x="95" y="192" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569" fontFamily="Inter, Arial, sans-serif" letterSpacing="1">LITHIUM BATTERY</text>
    <circle cx="62" cy="240" r="12" fill="#dc2626" stroke="#fecaca" strokeWidth="2" />
    <circle cx="128" cy="240" r="12" fill="#0b1220" stroke="#9ca3af" strokeWidth="2" />
  </svg>
);

// x/y/w are percentages of the floating area, r is the resting tilt,
// lift is how far the item bounces, dur/delay keep the motion out of sync.
const ITEMS = [
  { key: "panel", Art: SolarPanel, w: 50, x: 27, y: 6, r: -9, z: 1, lift: -20, dur: 5.2, delay: 0 },
  { key: "inverter", Art: Inverter, w: 31, x: 1, y: 40, r: 6, z: 3, lift: -26, dur: 4.4, delay: -1.6 },
  { key: "battery", Art: Battery, w: 30, x: 67, y: 45, r: -5, z: 3, lift: -22, dur: 4.9, delay: -3.1 },
  { key: "camera", Art: CctvCamera, w: 43, x: 53, y: 0, r: 8, z: 4, lift: -16, dur: 3.9, delay: -0.8 },
];

export default function HeroFloaters() {
  return (
    <div className="hero-floaters" aria-hidden="true">
      {ITEMS.map(({ key, Art, w, x, y, r, z, lift, dur, delay }) => (
        <div
          className="fl"
          key={key}
          style={{ "--w": `${w}%`, "--x": `${x}%`, "--y": `${y}%`, "--r": `${r}deg`, zIndex: z }}
        >
          <div
            className="fl-bob"
            style={{ "--lift": `${lift}px`, "--tilt": `${r > 0 ? 2.2 : -2.2}deg`, "--dur": `${dur}s`, "--delay": `${delay}s` }}
          >
            <Art />
          </div>
        </div>
      ))}
    </div>
  );
}
