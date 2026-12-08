import Hero from "../components/Hero.jsx";
import ToolsStrip from "../components/ToolsStrip.jsx";
import Projects from "../components/Projects.jsx";
import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import Education from "../components/Education.jsx";
import Experience from "../components/Experience.jsx";
import Contact from "../components/Contact.jsx";

/**
 * Home dashboard: hero + tools strip + compact teaser cards,
 * each linking to its dedicated page for the full content.
 */
export default function Home() {
  return (
    <>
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
    </>
  );
}
