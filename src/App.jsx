import { useEffect, useState } from "react";
import { store } from "./lib/storage.js";
import { RouterProvider, useRouter } from "./lib/router.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Home from "./pages/Home.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import SkillsPage from "./pages/SkillsPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import EducationPage from "./pages/EducationPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import Footer from "./components/Footer.jsx";

const PAGES = {
  "/": Home,
  "/projects": ProjectsPage,
  "/skills": SkillsPage,
  "/about": AboutPage,
  "/education": EducationPage,
  "/contact": ContactPage,
};

const PAGE_TITLES = {
  "/": "Jimboy Macalinao — BS Applied Mathematics Student | Full-Stack Developer",
  "/projects": "Projects — Jimboy Macalinao",
  "/skills": "Skills — Jimboy Macalinao",
  "/about": "About — Jimboy Macalinao",
  "/education": "Education — Jimboy Macalinao",
  "/contact": "Contact — Jimboy Macalinao",
};

function Shell() {
  const { route, hash, tick } = useRouter();

  const [theme, setTheme] = useState(() => {
    const saved = store.get("portfolio-editorial-theme");
    if (saved) return saved;
    return "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    store.set("portfolio-editorial-theme", theme);
  }, [theme]);

  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowTop(window.scrollY > 650);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Route changes: scroll to the hash target (or to the top) and update the title. */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = hash.replace(/^#/, "");
    const el = id ? document.getElementById(id) : null;
    if (el) {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [route, hash, tick]);

  useEffect(() => {
    document.title = PAGE_TITLES[route] || PAGE_TITLES["/"];
  }, [route]);

  const Page = PAGES[route] || Home;

  return (
    <div className="app-shell">
      <div className="scroll-progress" style={{ width: progress + "%" }} aria-hidden="true" />

      <Sidebar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />

      <main id="main" className="main">
        <Page />
        <Footer />
      </main>

      <button
        className={`back-to-top${showTop ? " show" : ""}`}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          })
        }
        aria-label="Back to top"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5m-7 7 7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}
