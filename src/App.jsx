import { useEffect, useState } from "react";
import { store } from "./lib/storage.js";
import Sidebar from "./components/Sidebar.jsx";
import Hero from "./components/Hero.jsx";
import ToolsStrip from "./components/ToolsStrip.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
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

  return (
    <div className="app-shell">
      <div className="scroll-progress" style={{ width: progress + "%" }} aria-hidden="true" />

      <Sidebar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />

      <main id="main" className="main">
        <Hero />
        <ToolsStrip />

        <div className="bento">
          <Projects />
          <About />
          <Skills />
          <Education />
          <Experience />
          <Contact />
        </div>

        <Footer />
      </main>

      <button
        className={`back-to-top${showTop ? " show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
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
