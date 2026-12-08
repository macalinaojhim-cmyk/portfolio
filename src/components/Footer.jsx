import { profile } from "../data/portfolio.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {year} {profile.name} · {profile.fullLocation}
      </p>
      <p className="footer-note">
        Set in Space Grotesk, Inter &amp; JetBrains Mono. Built with React + Vite.
      </p>
    </footer>
  );
}
