import { contact, profile } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { BrandIcon, NavIcons, UiIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

/** Home contact strip: compact channels + socials + call-to-action. */
export default function Contact() {
  return (
    <BentoCard
      id="contact"
      icon={NavIcons.Contact}
      title="Contact"
      desc="Let's build something useful together."
      className="span-12"
    >
      <div className="contact-strip">
        <div className="contact-chips">
          <span className="contact-chip">
            <UiIcons.Mail />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </span>
          <span className="contact-chip">
            <UiIcons.Phone />
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
          </span>
          <span className="contact-chip">
            <UiIcons.Pin />
            <span>{contact.location}</span>
          </span>
        </div>

        <div className="contact-strip-actions">
          <div className="sidebar-socials">
            {profile.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label={s.label}
                title={s.label}
              >
                <BrandIcon name={s.name} />
              </a>
            ))}
          </div>
          <Link to="/contact" className="btn btn-primary btn-sm">
            <span>Get in Touch</span>
            <UiIcons.ArrowRight />
          </Link>
        </div>
      </div>
    </BentoCard>
  );
}
