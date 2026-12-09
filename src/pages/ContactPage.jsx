import { contact, profile } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { BrandIcon, NavIcons, UiIcons } from "../components/Icons.jsx";
import BentoCard from "../components/BentoCard.jsx";
import PageHeader from "../components/PageHeader.jsx";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact — Get in Touch"
        title="Let's build something useful together."
        lead="Available for entry-level opportunities and collaborations. If you are looking for an analytical developer or have a project where mathematics and software intersect, feel free to reach out directly."
      >
        <a href={`mailto:${contact.email}`} className="btn btn-primary">
          <span>Get in Touch</span>
          <UiIcons.Send />
        </a>
        <Link to="/" className="btn btn-ghost">
          <span>Back to Home</span>
        </Link>
      </PageHeader>

      <div className="bento">
        <BentoCard
          icon={NavIcons.Contact}
          title="Direct Channels"
          desc="The fastest ways to reach me."
          className="span-6"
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
        </BentoCard>

        <BentoCard
          icon={NavIcons.About}
          title="Social Profiles"
          desc="Where to find my work and updates."
          className="span-6"
        >
          <dl className="contact-list">
            {profile.socials.map((s) => (
              <div className="contact-row" key={s.name}>
                <dt>
                  <BrandIcon name={s.name} />
                  <span>{s.label}</span>
                </dt>
                <dd>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.handle}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </BentoCard>

        <BentoCard
          icon={NavIcons.Sparkles}
          title="Get in Touch"
          desc="Open to entry-level roles, internships, and collaborations."
          className="span-12"
        >
          <div className="contact-strip">
            <p className="availability">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </p>
            <a href={`mailto:${contact.email}`} className="btn btn-primary">
              <span>Send an Email</span>
              <UiIcons.Send />
            </a>
          </div>
        </BentoCard>
      </div>
    </>
  );
}
