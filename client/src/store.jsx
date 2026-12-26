import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { apiUrl, CFG } from "./config";
const Ctx = createContext();
export const useShop = () => useContext(Ctx);
const CACHE_KEY = "sunpeak_catalog_v1";
const readCache = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    return saved && Array.isArray(saved.products) ? saved : null;
  } catch {
    return null;
  }
};
const mergeSettings = (saved) => ({
  ...CFG,
  ...saved,
  social: { ...CFG.social, ...saved?.social },
  bank: { ...CFG.bank, ...saved?.bank },
});

export function ShopProvider({ children }) {
  // Show the last catalog this visitor saw straight away, then refresh it in
  // the background. This keeps repeat visits instant even when the free-tier
  // backend is still waking up.
  const cached = readCache();
  const [products, setProducts] = useState(cached ? cached.products : []),
    [categories, setCategories] = useState(cached ? cached.categories : []),
    [settings, setSettings] = useState(cached ? mergeSettings(cached.settings) : CFG),
    [status, setStatus] = useState(cached ? "ready" : "loading"),
    [ui, setUi] = useState({ drawer: false, view: null }),
    [toast, setToast] = useState("");
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sunpeak_cart") || "[]");
    } catch {
      return [];
    }
  });
  const retryCatalog = useCallback(async (attempt = 0) => {
    // Render's free tier can take 30-60s to wake up, so allow a long timeout
    // and retry quietly a few times before showing the error state.
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 60000);
    setStatus((current) => (current === "ready" ? "ready" : "loading"));
    try {
      const r = await fetch(apiUrl("/api/catalog"), {
        credentials: "include",
        signal: controller.signal,
      });
      if (!r.ok) throw Error("Catalog unavailable");
      const j = await r.json();
      if (!Array.isArray(j.products)) throw Error("Catalog response is invalid");
      const nextCategories = j.categories || [...new Set(j.products.map((p) => p.c))];
      setProducts(j.products);
      setCategories(nextCategories);
      setSettings(mergeSettings(j.settings));
      try {
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ products: j.products, categories: nextCategories, settings: j.settings }),
        );
      } catch {
        /* storage full or blocked: the site still works without the cache */
      }
      setStatus("ready");
    } catch (error) {
      console.error("Could not load the solar catalog:", error);
      if (typeof attempt === "number" && attempt < 2) {
        setTimeout(() => retryCatalog(attempt + 1), 4000);
      } else {
        // keep showing cached products if we have them; only show the error when there is nothing to show
        setStatus((current) => (current === "ready" ? "ready" : "error"));
      }
    } finally {
      clearTimeout(timer);
    }
  }, []);
  useEffect(() => {
    retryCatalog(0);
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
      localStorage.setItem("sunpeak_cart", JSON.stringify(cart));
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
