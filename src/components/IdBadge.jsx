import { useRef, useState } from "react";
import { contact, profile } from "../data/portfolio.js";
import profilePhoto from "../assets/profile.jpg";

/**
 * Interactive Physical ID Badge suspended from a realistic curved fabric lanyard
 * with a brushed-metal clip. Supports subtle pendulum motion, pointer 3D tilt on
 * desktop, and click / tap / keyboard flip to inspect the reverse side.
 */
export default function IdBadge() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sway: 0 });
  const cardRef = useRef(null);

  const showPhoto = profile.photo && !imgFailed;

  const handlePointerMove = (e) => {
    // Only apply hover tilt for fine pointers (mouse/trackpad), not touch scrolling
    if (e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 .. 0.5

    setTilt({
      rx: Number((-ny * 9).toFixed(2)),
      ry: Number((nx * 11).toFixed(2)),
      sway: Number((nx * -2.2).toFixed(2)),
    });
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === "touch") return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0, sway: 0 });
  };

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  const assemblyStyle = {
    "--tilt-rx": `${tilt.rx}deg`,
    "--tilt-ry": `${tilt.ry}deg`,
    "--lanyard-sway": `${tilt.sway}deg`,
  };

  return (
    <div className="id-badge-stage">
      <div
        className={`id-pendulum${isHovered ? " is-hovered" : ""}`}
        style={assemblyStyle}
      >
        {/* ─── Realistic Curved Fabric Lanyard & Metal Clip Hardware (SVG) ─── */}
        <div className="id-lanyard-wrap" aria-hidden="true">
          <svg
            viewBox="0 0 320 148"
            className="id-lanyard-svg"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Subtle woven fabric shading along the strap */}
              <linearGradient id="strapBackGrad" x1="250" y1="0" x2="155" y2="112" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1A1A18" />
                <stop offset="55%" stopColor="#2A2926" />
                <stop offset="100%" stopColor="#161614" />
              </linearGradient>

              <linearGradient id="strapFrontGrad" x1="286" y1="0" x2="160" y2="112" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#232220" />
                <stop offset="45%" stopColor="#32312D" />
                <stop offset="100%" stopColor="#1E1E1C" />
              </linearGradient>

              {/* Brushed steel hardware gradient */}
              <linearGradient id="metalClipGrad" x1="142" y1="100" x2="178" y2="144" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E5E2DA" />
                <stop offset="35%" stopColor="#B8B4AA" />
                <stop offset="70%" stopColor="#DFDCD4" />
                <stop offset="100%" stopColor="#7C7970" />
              </linearGradient>

              {/* Soft drop shadow for the hanging strap */}
              <filter id="lanyardShadow" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#202020" floodOpacity="0.14" />
              </filter>
            </defs>

            <g filter="url(#lanyardShadow)">
              {/* Back return loop of fabric strap (hanging from upper-right) */}
              <path
                d="M 232 -6 C 214 34, 182 68, 160 102 L 146 102 C 166 64, 196 30, 212 -6 Z"
                fill="url(#strapBackGrad)"
              />
              {/* Back strap stitched edge */}
              <path
                d="M 229 -6 C 211 34, 179 68, 158 102"
                stroke="#52504A"
                strokeWidth="0.75"
                strokeDasharray="2.5 2.5"
                opacity="0.65"
              />

              {/* Front main fabric strap (natural catenary curve from upper-right) */}
              <path
                d="M 278 -6 C 254 40, 206 74, 174 102 L 152 102 C 184 72, 230 36, 254 -6 Z"
                fill="url(#strapFrontGrad)"
              />

              {/* Subtle terracotta woven edge stitch along the front strap */}
              <path
                d="M 275 -6 C 251 40, 203 74, 171 102"
                stroke="#B65C3A"
                strokeWidth="0.9"
                strokeDasharray="3 2.5"
                opacity="0.8"
              />
              <path
                d="M 257 -6 C 233 36, 187 72, 155 102"
                stroke="#6E6C65"
                strokeWidth="0.75"
                strokeDasharray="2.5 2.5"
                opacity="0.55"
              />

              {/* Terracotta woven keeper band near the bottom of the fabric strap */}
              <path
                d="M 150 93 L 176 93 L 174 99 L 148 99 Z"
                fill="#B65C3A"
              />

              {/* Metal Crimp Clamp holding the fabric ends */}
              <rect
                x="146"
                y="99"
                width="28"
                height="11"
                rx="1.5"
                fill="url(#metalClipGrad)"
                stroke="#4A4945"
                strokeWidth="0.9"
              />
              {/* Stamped horizontal groove on metal clamp */}
              <line x1="149" y1="104.5" x2="171" y2="104.5" stroke="#5C5A54" strokeWidth="0.8" />
              {/* Center rivet on clamp */}
              <circle cx="160" cy="104.5" r="1.8" fill="#6E6C65" />

              {/* Metal D-Ring / Swivel Bail connecting clamp to badge clip */}
              <rect
                x="153"
                y="110"
                width="14"
                height="9"
                rx="4"
                fill="none"
                stroke="url(#metalClipGrad)"
                strokeWidth="2.4"
              />
              <rect
                x="153"
                y="110"
                width="14"
                height="9"
                rx="4"
                fill="none"
                stroke="#4A4945"
                strokeWidth="0.6"
              />

              {/* Metal Bulldog / Badge Clip Jaw threading into the card's slot */}
              <rect
                x="154"
                y="117"
                width="12"
                height="24"
                rx="2"
                fill="url(#metalClipGrad)"
                stroke="#4A4945"
                strokeWidth="0.9"
              />
              <circle cx="160" cy="126" r="2.1" fill="#4A4945" />
              <line x1="156.5" y1="133" x2="163.5" y2="133" stroke="#5C5A54" strokeWidth="0.9" />
            </g>
          </svg>
        </div>

        {/* ─── 3D Interactive Physical ID Card ─── */}
        <div
          ref={cardRef}
          className={`id-card-scene${isFlipped ? " is-flipped" : ""}`}
          onClick={toggleFlip}
          onKeyDown={handleKeyDown}
          onPointerMove={handlePointerMove}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          role="button"
          tabIndex={0}
          aria-pressed={isFlipped}
          aria-label={
            isFlipped
              ? "Identification card back side showing personal introduction. Activate to flip to front."
              : "Identification card for Jimboy Macalinao, BS Applied Mathematics. Activate to flip to back side."
          }
        >
          <div className="id-card-flipper">
            {/* ═══════════ FRONT FACE ═══════════ */}
            <div className="id-card-face id-card-front" aria-hidden={isFlipped}>
              {/* Die-cut slot where the lanyard clip attaches */}
              <div className="id-slot-area">
                <div className="id-diecut-slot" aria-hidden="true">
                  <span className="id-clip-tip"></span>
                </div>
              </div>

              {/* Top Printed Institution / Portfolio Header */}
              <header className="id-front-header">
                <div className="id-header-top">
                  <span className="id-issuer">PORTFOLIO IDENTIFICATION</span>
                  <span className="id-edition-pill">ED. 2026</span>
                </div>
                <div className="id-header-sub">
                  <span>CAMARINES NORTE, PH</span>
                  <span>VOL. 01</span>
                </div>
              </header>

              {/* Portrait Photo Window (reuses existing profile.jpg without altering face) */}
              <div className="id-photo-section">
                <div className="id-photo-window">
                  {showPhoto ? (
                    <img
                      src={profilePhoto}
                      alt={profile.name}
                      className="id-photo-img"
                      draggable={false}
                      onError={() => setImgFailed(true)}
                    />
                  ) : (
                    <div className="id-photo-fallback">{profile.initials}</div>
                  )}
                </div>
                <div className="id-photo-side-meta" aria-hidden="true">
                  <span>FIG. 01</span>
                  <span className="id-side-rule"></span>
                  <span>VERIFIED</span>
                </div>
              </div>

              {/* Primary Identification Details Beneath Photo */}
              <div className="id-identity-block">
                <span className="id-field-caption">HOLDER / FULL NAME</span>
                <h3 className="id-holder-name">{profile.name}</h3>
                <p className="id-holder-degree">BS Applied Mathematics</p>
              </div>

              {/* Structured Swiss Specification Grid */}
              <dl className="id-meta-grid">
                <div className="id-meta-cell">
                  <dt>FOCUS</dt>
                  <dd>Software &amp; Data</dd>
                </div>
                <div className="id-meta-cell">
                  <dt>CARD REF</dt>
                  <dd>JM-2026-01</dd>
                </div>
                <div className="id-meta-cell">
                  <dt>LOCATION</dt>
                  <dd>Mercedes, CN</dd>
                </div>
                <div className="id-meta-cell">
                  <dt>STATUS</dt>
                  <dd className="id-status-val">
                    <span className="id-status-dot" aria-hidden="true"></span>
                    Open to Work
                  </dd>
                </div>
              </dl>

              {/* Printed Barcode & Flip Prompt Footer */}
              <footer className="id-front-footer">
                <svg
                  viewBox="0 0 180 22"
                  className="id-barcode-svg"
                  aria-hidden="true"
                >
                  {[
                    2, 6, 9, 14, 17, 23, 26, 30, 36, 40, 43, 49, 53, 56, 62, 67,
                    70, 75, 79, 85, 88, 92, 98, 102, 107, 111, 115, 121, 125, 130,
                    134, 140, 144, 148, 154, 158, 163, 168, 172, 176,
                  ].map((x, idx) => (
                    <rect
                      key={x}
                      x={x}
                      y="2"
                      width={idx % 3 === 0 ? "2.4" : idx % 2 === 0 ? "1.2" : "1.7"}
                      height="18"
                      fill="#202020"
                    />
                  ))}
                </svg>
                <span className="id-flip-hint">FLIP CARD ↻</span>
              </footer>
            </div>

            {/* ═══════════ BACK FACE ═══════════ */}
            <div className="id-card-face id-card-back" aria-hidden={!isFlipped}>
              {/* Matching die-cut slot on back */}
              <div className="id-slot-area">
                <div className="id-diecut-slot" aria-hidden="true"></div>
              </div>

              {/* Back Magnetic / Editorial Strip */}
              <div className="id-back-strip">
                <span>PORTFOLIO DOSSIER — REVERSE</span>
                <span>{profile.initials} / 2026</span>
              </div>

              {/* Short Personal Introduction */}
              <div className="id-back-body">
                <span className="id-field-caption">PERSONAL INTRODUCTION</span>
                <p className="id-back-intro">
                  4th-year BS Applied Mathematics student turning quantitative
                  reasoning, operations research, and full-stack web development
                  into practical software tools.
                </p>

                <dl className="id-back-specs">
                  <div className="id-back-row">
                    <dt>DISCIPLINE</dt>
                    <dd>Applied Math × Software Dev</dd>
                  </div>
                  <div className="id-back-row">
                    <dt>CORE STACK</dt>
                    <dd>Python, JS, React, PHP, MySQL</dd>
                  </div>
                  <div className="id-back-row">
                    <dt>TRAINING</dt>
                    <dd>200 hrs OJT · HeroApps</dd>
                  </div>
                  <div className="id-back-row">
                    <dt>EMAIL</dt>
                    <dd>{contact.email}</dd>
                  </div>
                </dl>

                {/* Signature / Verification Box */}
                <div className="id-signature-box">
                  <div>
                    <span className="id-field-caption">HOLDER SIGNATURE</span>
                    <div className="id-sign-script" aria-hidden="true">
                      J. Macalinao
                    </div>
                  </div>
                  <span className="id-stamp">{profile.initials}</span>
                </div>
              </div>

              <footer className="id-back-footer">
                <span>CAMARINES NORTE, PHILIPPINES</span>
                <span className="id-flip-hint">FRONT ↺</span>
              </footer>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle caption below the badge */}
      <p className="id-stage-caption">
        <span>FIG. 01 — INTERACTIVE ID BADGE</span>
        <span>CLICK OR TAP CARD TO INSPECT REVERSE</span>
      </p>
    </div>
  );
}
