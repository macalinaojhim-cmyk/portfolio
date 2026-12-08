import { marquee } from "../data/portfolio.js";
import Marquee from "./Marquee.jsx";

export default function ToolsStrip() {
  return (
    <section className="tools-strip card" aria-label="Tools I work with">
      <div className="tools-strip-label">
        <span className="mono-label">Daily Drivers</span>
        <strong>Tools I work with</strong>
      </div>
      <Marquee items={marquee} />
    </section>
  );
}
