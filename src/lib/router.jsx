import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * Minimal history-based router (no dependencies).
 *
 * - Understands the Vite `base` path (import.meta.env.BASE_URL), so it works
 *   both in dev and on GitHub Pages under `/portfolio/`.
 * - Direct URLs, refresh, and browser back/forward are handled via `popstate`.
 * - GitHub Pages fallback: `dist/404.html` (see scripts/postbuild.mjs) serves
 *   the SPA for deep links like `/portfolio/projects`.
 */

const BASE = ((import.meta.env && import.meta.env.BASE_URL) || "/").replace(/\/+$/, "");

/** Build a real href for a route + optional hash (e.g. "/projects", "#skills"). */
export function hrefFor(to, hash = "") {
  return `${BASE}${to}${hash}`;
}

/** Normalize a location pathname into an app route ("/" or "/projects"). */
function normalize(pathname) {
  let p = pathname.replace(/\/+$/, "") || "/";
  if (BASE && (p === BASE || p.startsWith(BASE + "/"))) {
    p = p.slice(BASE.length) || "/";
  }
  if (/^\/index\.html$/i.test(p)) p = "/";
  if (!p.startsWith("/")) p = "/" + p;
  return p;
}

const RouterContext = createContext(null);

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(() => normalize(window.location.pathname));
  const [hash, setHash] = useState(() => window.location.hash);
  // Increments on every navigation so repeated clicks to the same target re-run effects.
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const onPop = () => {
      setRoute(normalize(window.location.pathname));
      setHash(window.location.hash);
      setTick((t) => t + 1);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to, { hash: nextHash = "", replace = false } = {}) => {
    const url = hrefFor(to, nextHash);
    const current =
      window.location.pathname + window.location.search + window.location.hash;
    if (url !== current) {
      window.history[replace ? "replaceState" : "pushState"]({}, "", url);
    }
    setRoute(normalize(window.location.pathname));
    setHash(nextHash);
    setTick((t) => t + 1);
  }, []);

  const value = useMemo(
    () => ({ route, hash, tick, navigate }),
    [route, hash, tick, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

/** Anchor that performs client-side navigation while keeping real hrefs. */
export function Link({ to, hash = "", onClick, children, ...rest }) {
  const { navigate } = useRouter();
  return (
    <a
      href={hrefFor(to, hash)}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.();
        navigate(to, { hash });
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
