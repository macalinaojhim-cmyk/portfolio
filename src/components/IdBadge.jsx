import { useRef, useState } from "react";
import { profile } from "../data/portfolio.js";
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
    if (e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rx: Number((-ny * 8).toFixed(2)),
      ry: Number((nx * 10).toFixed(2)),
      sway: Number((nx * -2).toFixed(2)),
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
            viewBox="0 0 320 140"
            className="id-lanyard-svg"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="strapBackGrad"
                x1="250"
                y1="0"
                x2="155"
                y2="106"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#1A1A18" />
                <stop offset="55%" stopColor="#2A2926" />
                <stop offset="100%" stopColor="#161614" />
              </linearGradient>

              <linearGradient
                id="strapFrontGrad"
                x1="286"
                y1="0"
                x2="160"
                y2="106"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#232220" />
                <stop offset="45%" stopColor="#32312D" />
                <stop offset="100%" stopColor="#1E1E1C" />
              </linearGradient>

              <linearGradient
                id="metalClipGrad"
                x1="142"
                y1="94"
                x2="178"
                y2="136"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#E5E2DA" />
                <stop offset="35%" stopColor="#B8B4AA" />
                <stop offset="70%" stopColor="#DFDCD4" />
                <stop offset="100%" stopColor="#7C7970" />
              </linearGradient>

              <filter id="lanyardShadow" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="3"
                  floodColor="#202020"
                  floodOpacity="0.14"
                />
              </filter>
            </defs>

            <g filter="url(#lanyardShadow)">
              {/* Back return loop of fabric strap */}
              <path
                d="M 232 -6 C 214 32, 182 64, 160 96 L 146 96 C 166 60, 196 28, 212 -6 Z"
                fill="url(#strapBackGrad)"
              />
              <path
                d="M 229 -6 C 211 32, 179 64, 158 96"
                stroke="#52504A"
                strokeWidth="0.75"
                strokeDasharray="2.5 2.5"
                opacity="0.65"
              />

              {/* Front main fabric strap curving from upper-right */}
              <path
                d="M 278 -6 C 254 36, 206 68, 174 96 L 152 96 C 184 66, 230 32, 254 -6 Z"
                fill="url(#strapFrontGrad)"
              />
              <path
                d="M 275 -6 C 251 36, 203 68, 171 96"
                stroke="#B65C3A"
                strokeWidth="0.9"
                strokeDasharray="3 2.5"
                opacity="0.8"
              />
              <path
                d="M 257 -6 C 233 32, 187 66, 155 96"
                stroke="#6E6C65"
                strokeWidth="0.75"
                strokeDasharray="2.5 2.5"
                opacity="0.55"
              />

              {/* Terracotta woven keeper band */}
              <path d="M 150 87 L 176 87 L 174 93 L 148 93 Z" fill="#B65C3A" />

              {/* Metal Crimp Clamp */}
              <rect
                x="146"
                y="93"
                width="28"
                height="11"
                rx="1.5"
                fill="url(#metalClipGrad)"
                stroke="#4A4945"
                strokeWidth="0.9"
              />
              <line x1="149" y1="98.5" x2="171" y2="98.5" stroke="#5C5A54" strokeWidth="0.8" />
              <circle cx="160" cy="98.5" r="1.8" fill="#6E6C65" />

              {/* Metal D-Ring Attachment Loop */}
              <rect
                x="153"
                y="104"
                width="14"
                height="9"
                rx="4"
                fill="none"
                stroke="url(#metalClipGrad)"
                strokeWidth="2.4"
              />
              <rect
                x="153"
                y="104"
                width="14"
                height="9"
                rx="4"
                fill="none"
                stroke="#4A4945"
                strokeWidth="0.6"
              />

              {/* Metal Clip Jaw connecting into the ID card slot */}
              <rect
                x="154"
                y="111"
                width="12"
                height="23"
                rx="2"
                fill="url(#metalClipGrad)"
                stroke="#4A4945"
                strokeWidth="0.9"
              />
              <circle cx="160" cy="120" r="2" fill="#4A4945" />
              <line x1="156.5" y1="127" x2="163.5" y2="127" stroke="#5C5A54" strokeWidth="0.9" />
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
              ? "Identification card back side showing personal introduction, focus areas, and OJT experience. Activate to flip to front."
              : "Identification card front side for Jimboy Macalinao, BS Applied Mathematics. Activate to flip to back side."
          }
        >
          <div className="id-card-flipper">
            {/* ═══════════ FRONT FACE ═══════════
                Hierarchy: Profile photo, full name, degree, location, and availability status.
            */}
            <div className="id-card-face id-card-front" aria-hidden={isFlipped}>
              <div className="id-face-top">
                {/* Punched slot for the lanyard clip */}
                <div className="id-slot-area">
                  <div className="id-diecut-slot" aria-hidden="true">
                    <span className="id-clip-tip"></span>
                  </div>
                </div>

                {/* Compact Printed Header */}
                <header className="id-front-header">
                  <span className="id-issuer">PORTFOLIO IDENTIFICATION</span>
                  <span className="id-edition-pill">ED. 2026</span>
                </header>

                {/* Profile Photo (~18% reduced height, preserving natural aspect ratio) */}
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
                    <span>ID · JM</span>
                    <span className="id-side-rule"></span>
                    <span>2026</span>
                  </div>
                </div>

                {/* Full Name & Degree */}
                <div className="id-identity-block">
                  <h3 className="id-holder-name">{profile.name}</h3>
                  <p className="id-holder-degree">BS Applied Mathematics</p>
                </div>

                {/* Location & Availability Status Rows */}
                <dl className="id-front-rows">
                  <div className="id-front-row">
                    <dt>LOCATION</dt>
                    <dd>{profile.location}</dd>
                  </div>
                  <div className="id-front-row">
                    <dt>STATUS</dt>
                    <dd className="id-status-val">
                      <span className="id-status-dot" aria-hidden="true"></span>
                      Open to Opportunities
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Printed Barcode & Flip Prompt Footer */}
              <footer className="id-front-footer">
                <svg
                  viewBox="0 0 170 16"
                  className="id-barcode-svg"
                  aria-hidden="true"
                >
                  {[
                    2, 6, 9, 14, 17, 23, 26, 30, 36, 40, 43, 49, 53, 56, 62, 67,
                    70, 75, 79, 85, 88, 92, 98, 102, 107, 111, 115, 121, 125, 130,
                    134, 140, 144, 148, 154, 158, 163, 166,
                  ].map((x, idx) => (
                    <rect
                      key={x}
                      x={x}
                      y="1"
                      width={idx % 3 === 0 ? "2.2" : idx % 2 === 0 ? "1.1" : "1.6"}
                      height="14"
                      fill="#202020"
                    />
                  ))}
                </svg>
                <span className="id-flip-hint">FLIP CARD ↻</span>
              </footer>
            </div>

            {/* ═══════════ BACK FACE ═══════════
                Hierarchy: Personal introduction, focus areas, and OJT experience.
            */}
            <div className="id-card-face id-card-back" aria-hidden={!isFlipped}>
              <div className="id-face-top">
                <div className="id-slot-area">
                  <div className="id-diecut-slot" aria-hidden="true"></div>
                </div>

                <div className="id-back-strip">
                  <span>REVERSE // PROFILE NOTES</span>
                  <span>{profile.initials} · 2026</span>
                </div>

                {/* 1. Personal Introduction */}
                <div className="id-back-section">
                  <span className="id-field-caption">01 / INTRODUCTION</span>
                  <p className="id-back-intro">
                    4th-year BS Applied Mathematics student applying quantitative
                    reasoning and structured logic to build practical web and data
                    applications.
                  </p>
                </div>

                {/* 2. Focus Areas */}
                <div className="id-back-section">
                  <span className="id-field-caption">02 / FOCUS AREAS</span>
                  <p className="id-back-detail">
                    Software Development, Data Analytics &amp; Operations Research
                    <span className="id-back-sub">
                      Python · JavaScript · React · PHP · MySQL · NumPy · Pandas
                    </span>
                  </p>
                </div>

                {/* 3. OJT Experience */}
                <div className="id-back-section id-back-section-last">
                  <span className="id-field-caption">03 / OJT EXPERIENCE</span>
                  <p className="id-back-detail">
                    HeroApps Software Development Services
                    <span className="id-back-sub">
                      200 Hours · Frontend UI, React, PHP &amp; Git Workflows
                    </span>
                  </p>
                </div>
              </div>

              <footer className="id-back-footer">
                <span className="id-sign-inline">J. Macalinao</span>
                <span className="id-flip-hint">VIEW FRONT ↺</span>
              </footer>
            </div>
          </div>
        </div>
      </div>

      <p className="id-stage-caption">
        <span>FIG. 01 — IDENTIFICATION BADGE</span>
        <span>CLICK OR TAP TO FLIP</span>
      </p>
    </div>
  );
}
