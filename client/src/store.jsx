import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { apiUrl, API_BASE, CFG } from "./config";
const Ctx = createContext();
export const useShop = () => useContext(Ctx);
export function ShopProvider({ children }) {
  const [products, setProducts] = useState([]),
    [categories, setCategories] = useState([]),
    [settings, setSettings] = useState(CFG),
    [status, setStatus] = useState("loading"),
    [ui, setUi] = useState({ drawer: false, view: null }),
    [toast, setToast] = useState("");
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sdn_cart") || "[]");
    } catch {
      return [];
    }
  });
  const retryCatalog = useCallback(async () => {
    if (!API_BASE) {
      const fallback = [
        { id: "solar-home", n: "Residential Solar System", c: "Residential", p: [[1, 850000]], d: "Custom home solar system with panels, battery and inverter.", col: "#c9963b", f: 1, img: "/sunpeak-solar.jpg" },
        { id: "solar-commercial", n: "Commercial Solar System", c: "Commercial", p: [[1, 2500000]], d: "Scalable solar solution for offices, shops and businesses.", col: "#3a0f5c", f: 1, img: "/sunpeak-commercial.jpg" },
        { id: "solar-maintenance", n: "Solar Maintenance", c: "Services", p: [[1, 75000]], d: "Inspection, diagnostics and maintenance for existing solar systems.", col: "#a63ee8", img: "/sunpeak-install.jpg" },
        { id: "solar-training", n: "Solar Training", c: "Training", p: [[1, 150000]], d: "Hands-on training for aspiring solar installation technicians.", col: "#e8c47a", img: "/sunpeak-team.jpg" },
      ];
      setProducts(fallback);
      setCategories(["Residential", "Commercial", "Services", "Training"]);
      setSettings(CFG);
      setStatus("ready");
      return;
    }
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 15000);
    setStatus("loading");
    try {
      const r = await fetch(apiUrl("/api/catalog"), {
        credentials: "include",
        signal: controller.signal,
      });
      if (!r.ok) throw Error("Catalog unavailable");
      const j = await r.json();
      setProducts(j.products);
      setCategories(j.categories || [...new Set(j.products.map((p) => p.c))]);
      setSettings({
        ...CFG,
        ...j.settings,
        social: { ...CFG.social, ...j.settings?.social },
        bank: { ...CFG.bank, ...j.settings?.bank },
      });
      setStatus("ready");
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  }, []);
  useEffect(() => {
    retryCatalog();
  }, [retryCatalog]);
  // reprice cart from the live catalogue (discounts may have changed)
  useEffect(() => {
    if (status === "ready")
      setCart((c) =>
        c.flatMap((i) => {
          const p = products.find((x) => x.id === i.id),
            s = p && p.p.find((z) => z[0] === i.size);
          return s
            ? [{ ...i, n: p.n, pr: s[1], o: s[2], img: p.img, col: p.col }]
            : [];
        }),
      );
  }, [products, status]);
  useEffect(() => {
    try {
      localStorage.setItem("sdn_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);
  const notify = useCallback((m) => {
    setToast(m);
    clearTimeout(window.__t);
    window.__t = setTimeout(() => setToast(""), 2200);
  }, []);
  const add = (p, s) =>
    setCart((c) => {
      const k = p.id + "-" + s[0];
      return c.some((x) => x.k === k)
        ? c.map((x) => (x.k === k ? { ...x, q: x.q + 1 } : x))
        : [
            ...c,
            {
              k,
              id: p.id,
              size: s[0],
              unit: p.c === "Gift sets" ? " set" : "ml",
              n: p.n,
              pr: s[1],
              o: s[2],
              q: 1,
              col: p.col,
              img: p.img,
            },
          ];
    });
  const qty = (k, d) =>
    setCart((c) =>
      c
        .map((x) => (x.k === k ? { ...x, q: x.q + d } : x))
        .filter((x) => x.q > 0),
    );
  const v = {
    products,
    status,
    cart,
    setCart,
    add,
    qty,
    notify,
    toast,
    ui,
    setUi,
    categories,
    settings,
    retryCatalog,
    count: cart.reduce((a, b) => a + b.q, 0),
    total: cart.reduce((a, b) => a + b.pr * b.q, 0),
    maxDisc: Math.max(0, ...products.map((p) => p.disc)),
  };
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
