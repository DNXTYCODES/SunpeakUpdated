// Floating, overlapping solar products for the home hero. These are real
// photos of SunPeak installations, cut out from their backgrounds
// (/public/hero-*.webp), and they bounce continuously with CSS only.
// Purely decorative, so hidden from screen readers.

// Optional: save a transparent photo of a CCTV camera as client/public/hero-cctv.webp
// (or .png) and it joins the group automatically. See vite.config.js.
const CCTV = typeof __HERO_CCTV__ === "string" ? __HERO_CCTV__ : "";

// x/y/w are percentages of the floating area, r is the resting tilt,
// lift is how far the item bounces, dur/delay keep the motion out of sync.
const ITEMS = [
  { key: "panel", src: "/hero-panel.webp", width: 460, height: 830, w: 37, x: 29, y: 3, r: -8, z: 1, lift: -20, dur: 5.2, delay: 0 },
  { key: "inverter", src: "/hero-inverter.webp", width: 263, height: 331, w: 36, x: 3, y: 45, r: 5, z: 3, lift: -26, dur: 4.4, delay: -1.6 },
  { key: "battery", src: "/hero-battery.webp", width: 399, height: 558, w: 35, x: 58, y: 40, r: -5, z: 3, lift: -22, dur: 4.9, delay: -3.1 },
  ...(CCTV
    ? [{ key: "camera", src: CCTV, width: 400, height: 300, w: 34, x: 56, y: 0, r: 8, z: 4, lift: -16, dur: 3.9, delay: -0.8 }]
    : []),
];

export default function HeroFloaters() {
  return (
    <div className="hero-floaters" aria-hidden="true">
      {ITEMS.map(({ key, src, width, height, w, x, y, r, z, lift, dur, delay }) => (
        <div
          className="fl"
          key={key}
          style={{ "--w": `${w}%`, "--x": `${x}%`, "--y": `${y}%`, "--r": `${r}deg`, zIndex: z }}
        >
          <div
            className="fl-bob"
            style={{ "--lift": `${lift}px`, "--tilt": `${r > 0 ? 2.2 : -2.2}deg`, "--dur": `${dur}s`, "--delay": `${delay}s` }}
          >
            <img src={src} alt="" width={width} height={height} decoding="async" draggable="false" />
          </div>
        </div>
      ))}
    </div>
  );
}
