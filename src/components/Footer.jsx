import { profile } from "../data/portfolio.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {year} {profile.name}
      </p>
      <p className="footer-note">
        Built with React + Vite.
      </p>
    </footer>
  );
}
