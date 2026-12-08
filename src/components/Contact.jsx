import { contact, profile } from "../data/portfolio.js";
import { BrandIcon, NavIcons, UiIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

export default function Contact() {
  return (
    <BentoCard
      id="contact"
      icon={NavIcons.Contact}
      title="Contact"
      desc="Let's build something useful together."
      className="span-5"
    >
      <dl className="contact-list">
        <div className="contact-row">
          <dt>
            <UiIcons.Mail />
            <span>Email</span>
          </dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div className="contact-row">
          <dt>
            <UiIcons.Phone />
            <span>Phone</span>
          </dt>
          <dd>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
          </dd>
        </div>
        <div className="contact-row">
          <dt>
            <UiIcons.Pin />
            <span>Location</span>
          </dt>
          <dd>{contact.location}</dd>
        </div>
      </dl>

      <div className="sidebar-socials contact-socials">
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

      <a href={`mailto:${contact.email}`} className="btn btn-primary contact-cta">
        <span>Get in Touch</span>
        <UiIcons.Send />
      </a>
    </BentoCard>
  );
}
