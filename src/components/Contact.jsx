import { useState } from "react";
import { contact, formEndpoint, profile } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import { BrandIcon, UiIcons } from "./Icons.jsx";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [invalid, setInvalid] = useState({});
  const [status, setStatus] = useState("");
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!form.name.trim()) errors.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = true;
    if (!form.subject.trim()) errors.subject = true;
    if (!form.message.trim()) errors.message = true;

    setInvalid(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("Please complete all highlighted fields.");
      return;
    }

    if (formEndpoint) {
      fetch(formEndpoint, { method: "POST", body: JSON.stringify(form) })
        .then(() => setSent(true))
        .catch(() => setStatus("Unable to send right now — please email me directly."));
    } else {
      setSent(true);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header-grid reveal">
          <div className="section-index-col">
            <span className="section-index">05 / Contact</span>
          </div>
          <div className="section-title-col">
            <h2 className="section-heading">
              Available for entry-level opportunities and collaborations.
            </h2>
            <p className="section-subcopy">
              If you are looking for an analytical developer or have a project where
              mathematics and software intersect, feel free to reach out directly.
            </p>
          </div>
        </div>

        <div className="contact-editorial-grid">
          {/* Left Column: Direct Contact Ledger & Social Index */}
          <Reveal variant="reveal-left" className="contact-directory">
            <div className="directory-block">
              <span className="mono-label">Direct Channels</span>
              <dl className="contact-dl">
                <div className="contact-dl-row">
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`} className="contact-direct-link">
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div className="contact-dl-row">
                  <dt>Phone</dt>
                  <dd>
                    <a href={`tel:${contact.phone}`} className="contact-direct-link">
                      {contact.phone}
                    </a>
                  </dd>
                </div>
                <div className="contact-dl-row">
                  <dt>Location</dt>
                  <dd>{contact.location}</dd>
                </div>
              </dl>
            </div>

            <div className="directory-block">
              <span className="mono-label">Profiles &amp; Repositories</span>
              <ul className="social-index-list">
                {profile.socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-index-link"
                    >
                      <span className="social-name">
                        <BrandIcon name={s.name} />
                        {s.label}
                      </span>
                      <span className="social-handle">{s.handle || s.label}</span>
                      <UiIcons.External />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Column: Clean Architectural Inquiry Form */}
          <Reveal variant="reveal-right" className="contact-form-panel">
            {!sent ? (
              <>
                <div className="form-panel-header">
                  <span className="mono-label">Direct Message</span>
                  <p>Send an inquiry below or write directly to {contact.email}.</p>
                </div>

                <form id="contactForm" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className={`form-group${invalid.name ? " invalid" : ""}`}>
                      <label htmlFor="name">01 / Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange}
                        autoComplete="name"
                      />
                      <span className="error-msg">Please enter your name.</span>
                    </div>
                    <div className={`form-group${invalid.email ? " invalid" : ""}`}>
                      <label htmlFor="email">02 / Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="name@example.com"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                      <span className="error-msg">Please enter a valid email address.</span>
                    </div>
                  </div>

                  <div className={`form-group${invalid.subject ? " invalid" : ""}`}>
                    <label htmlFor="subject">03 / Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="Role opportunity or project inquiry"
                      value={form.subject}
                      onChange={handleChange}
                    />
                    <span className="error-msg">Please add a subject.</span>
                  </div>

                  <div className={`form-group${invalid.message ? " invalid" : ""}`}>
                    <label htmlFor="message">04 / Message</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Write your message here..."
                      value={form.message}
                      onChange={handleChange}
                    ></textarea>
                    <span className="error-msg">Please write a message.</span>
                  </div>

                  <button type="submit" className="editorial-submit-btn">
                    <span>Send Message</span>
                    <UiIcons.ArrowRight />
                  </button>

                  {status && (
                    <div className="form-status show" role="alert">
                      {status}
                    </div>
                  )}
                </form>
              </>
            ) : (
              <div className="form-success show">
                <span className="mono-label">Status — Received</span>
                <h4>Thank you for reaching out.</h4>
                <p>Your message has been recorded. I typically respond within 24 hours.</p>
                <button
                  type="button"
                  className="editorial-link-secondary"
                  onClick={() => {
                    setForm(initialForm);
                    setSent(false);
                    setStatus("");
                  }}
                >
                  Send another message
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
