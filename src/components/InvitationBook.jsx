import React, { useEffect, useRef, useState } from 'react';

function FlowerCanopy({ className }) {
  const blooms = [
    { x: 30, y: 29, size: 23, color: '#eec0ce', center: '#c9829d' },
    { x: 91, y: 40, size: 31, color: '#f2d6d3', center: '#d49ca8' },
    { x: 152, y: 18, size: 27, color: '#c8b7d9', center: '#9e87b8' },
    { x: 208, y: 36, size: 24, color: '#f4e3d8', center: '#d6ad9e' },
    { x: 259, y: 14, size: 22, color: '#e1b5c5', center: '#be819c' },
    { x: 52, y: 84, size: 22, color: '#d8b8d7', center: '#af8bbd' },
    { x: 125, y: 89, size: 19, color: '#f1ded6', center: '#d3a9a1' },
    { x: 16, y: 134, size: 17, color: '#eec7d4', center: '#c88ca5' },
  ];
  const clusters = [
    { x: 42, y: 49, scale: 1.15, color: '#d3aed2' },
    { x: 111, y: 50, scale: .85, color: '#f0d7dc' },
    { x: 180, y: 40, scale: 1, color: '#c6b0d7' },
    { x: 244, y: 26, scale: .72, color: '#efd0d6' },
  ];

  return (
    <svg className={className} viewBox="0 0 300 270" fill="none" aria-hidden="true">
      <g stroke="#98a487" strokeWidth="2" strokeLinecap="round" opacity=".8">
        <path d="M-10 23C70 9 151 0 300 8M9 35C15 86 13 145 24 226M55 25C82 68 91 112 89 175M139 13C151 49 154 92 167 133M217 7C232 37 248 68 257 98" />
      </g>
      <g fill="#a9b49b">
        <path d="M18 45C-5 32-6 13 10 5C25 12 30 29 18 45ZM27 72C36 47 53 43 63 50C60 66 44 77 27 72ZM19 111C-1 101-3 85 8 77C21 83 26 96 19 111ZM22 157C30 134 45 131 53 139C50 153 38 163 22 157Z" />
        <path d="M79 52C57 47 48 32 57 20C73 23 83 35 79 52ZM89 92C96 70 112 63 122 71C119 85 105 95 89 92ZM149 47C128 43 119 29 126 18C142 20 152 33 149 47ZM159 78C166 58 180 53 190 60C186 74 174 83 159 78ZM235 42C217 38 210 25 218 16C231 18 239 29 235 42Z" />
      </g>
      <g fill="#d2dbc0" opacity=".8">
        <path d="M7 64C-4 54-3 43 5 38C15 43 18 54 7 64ZM34 125C40 109 51 106 58 112C56 123 46 129 34 125ZM102 63C107 48 119 44 125 51C122 62 113 68 102 63ZM172 30C178 14 190 10 197 16C195 27 184 34 172 30ZM247 66C252 52 264 49 270 55C267 66 257 71 247 66Z" />
      </g>
      {clusters.map(({ x, y, scale, color }) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
          <path d="M0 0C4 33 1 77 10 127" stroke="#b8ae9a" strokeWidth="1.5" />
          <g fill={color}>
            <ellipse cx="-7" cy="17" rx="8" ry="12" transform="rotate(-35 -7 17)" />
            <ellipse cx="9" cy="25" rx="9" ry="13" transform="rotate(32 9 25)" />
            <ellipse cx="-6" cy="41" rx="8" ry="12" transform="rotate(-36 -6 41)" />
            <ellipse cx="10" cy="51" rx="8" ry="12" transform="rotate(32 10 51)" />
            <ellipse cx="-3" cy="67" rx="7" ry="11" transform="rotate(-35 -3 67)" />
            <ellipse cx="10" cy="78" rx="7" ry="10" transform="rotate(30 10 78)" />
            <ellipse cx="2" cy="94" rx="6" ry="9" transform="rotate(-30 2 94)" />
            <ellipse cx="10" cy="108" rx="5" ry="8" />
          </g>
          <g fill="#f7e6ea" opacity=".45">
            <ellipse cx="-8" cy="15" rx="3" ry="7" transform="rotate(-35 -8 15)" />
            <ellipse cx="8" cy="49" rx="3" ry="7" transform="rotate(32 8 49)" />
            <ellipse cx="-3" cy="65" rx="3" ry="6" transform="rotate(-35 -3 65)" />
          </g>
        </g>
      ))}
      {blooms.map(({ x, y, size, color, center }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${size / 30})`}>
          <g fill={color}>
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse key={angle} cx="0" cy="-12" rx="10" ry="17" transform={`rotate(${angle})`} />
            ))}
          </g>
          <g fill="#fff3ef" opacity=".35">
            <ellipse cx="-2" cy="-10" rx="5" ry="11" transform="rotate(-25)" />
            <ellipse cx="2" cy="-10" rx="5" ry="11" transform="rotate(105)" />
            <ellipse cx="1" cy="-10" rx="5" ry="11" transform="rotate(225)" />
          </g>
          <circle r="8" fill={center} />
          <circle r="3" fill="#f5ded3" />
        </g>
      ))}
      <g fill="#f5e1d3" opacity=".85">
        <circle cx="72" cy="119" r="3" /><circle cx="143" cy="62" r="3" />
        <circle cx="200" cy="87" r="2.5" /><circle cx="35" cy="190" r="2.5" />
        <circle cx="104" cy="151" r="2" /><circle cx="220" cy="58" r="2" />
      </g>
    </svg>
  );
}

function FlowerBorder() {
  return (
    <div className="section-flowers" aria-hidden="true">
      <FlowerCanopy className="section-flower section-flower-left" />
      <FlowerCanopy className="section-flower section-flower-right" />
    </div>
  );
}

function StarMark({ className = '' }) {
  return (
    <svg className={`star-mark ${className}`} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 3 29 12 39 9 36 19 45 24 36 29 39 39 29 36 24 45 19 36 9 39 12 29 3 24 12 19 9 9 19 12 24 3Z" />
      <path d="M24 12 28 20 36 24 28 28 24 36 20 28 12 24 20 20 24 12Z" />
      <circle cx="24" cy="24" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Rings() {
  return (
    <svg className="rings" viewBox="0 0 72 52" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="27" cy="29" rx="12" ry="17" transform="rotate(-27 27 29)" />
        <ellipse cx="45" cy="29" rx="12" ry="17" transform="rotate(27 45 29)" />
        <path d="m51 5 5 4-5 5-5-5 5-4Z" fill="#e8d9bd" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function Crescent({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M43 8a24 24 0 1 0 13 39A22 22 0 0 1 43 8Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="m47 14 2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill="currentColor" />
    </svg>
  );
}

function VenueIcon() {
  return (
    <svg className="detail-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 41S12 30 12 20a12 12 0 1 1 24 0c0 10-12 21-12 21ZM24 16a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
    </svg>
  );
}

function Countdown({ date, translations }) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = new Date(date.isoStartDateTime).getTime() - now;
  const end = new Date(date.isoEndDateTime).getTime();

  if (!Number.isFinite(remaining) || !Number.isFinite(end)) {
    return <p className="countdown-message">Countdown unavailable. Please check the configured event dates.</p>;
  }

  if (remaining <= 0) {
    return (
      <p className="countdown-message">
        {now <= end ? 'Alhamdulillah, today is our engagement day' : 'Thank you for your blessings'}
        <span lang="te">
          {now <= end ? 'అల్హందులిల్లాహ్, నేడే మా నిశ్చితార్థ శుభదినం' : 'మీ ఆశీస్సులకు ధన్యవాదాలు'}
        </span>
      </p>
    );
  }

  const units = [
    { value: Math.floor(remaining / 86400000), key: 'dialDays' },
    { value: Math.floor(remaining / 3600000) % 24, key: 'dialHours' },
    { value: Math.floor(remaining / 60000) % 60, key: 'dialMins' },
    { value: Math.floor(remaining / 1000) % 60, key: 'dialSecs' },
  ];

  return (
    <div className="countdown" role="timer" aria-label="Countdown to the engagement">
      {units.map(({ value, key }) => (
        <div className="countdown-unit" key={key}>
          <strong key={value}>{String(value).padStart(2, '0')}</strong>
          <span>{translations.en[key]}</span>
          <span lang="te">{translations.te[key]}</span>
        </div>
      ))}
    </div>
  );
}

export default function InvitationBook({ config }) {
  const invitationRef = useRef(null);
  const { couple, welcome, greeting, date, venue, dua, translations } = config;
  const { en, te } = translations;
  const firstName = couple.order === 'bride-first' ? en.brideName : en.groomName;
  const secondName = couple.order === 'bride-first' ? en.groomName : en.brideName;
  const firstNameTe = couple.order === 'bride-first' ? te.brideName : te.groomName;
  const secondNameTe = couple.order === 'bride-first' ? te.groomName : te.brideName;
  const shareText = `${en.whatsappShareText}\n\n${te.whatsappShareText}\n\nInvitation / ఆహ్వాన పత్రిక: ${window.location.href}`;
  const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    invitationRef.current.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <article className="invitation-card" ref={invitationRef}>
      <div className="petal-fall" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <span className="petal-path" key={index}><span className="petal" /></span>
        ))}
      </div>
      <header className="invitation-header">
        <FlowerCanopy className="flower-canopy flower-canopy-left" />
        <FlowerCanopy className="flower-canopy flower-canopy-right" />
        <FlowerCanopy className="flower-canopy flower-canopy-accent flower-canopy-accent-left" />
        <FlowerCanopy className="flower-canopy flower-canopy-accent flower-canopy-accent-center" />
        <FlowerCanopy className="flower-canopy flower-canopy-accent flower-canopy-accent-right" />
        <FlowerCanopy className="flower-canopy flower-canopy-bottom-left" />
        <FlowerCanopy className="flower-canopy flower-canopy-bottom-right" />
        <div className="hero-dust" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /></div>
        <div className="hero-layout">
          <div className="hero-content">
            <Crescent className="hero-crescent" />
            <p className="bismillah" lang="ar" dir="rtl">{welcome.bismillahArabic}</p>
            <div className="title-plaque">
              <p className="eyebrow">{welcome.badgeText}</p>
              <p className="eyebrow-te" lang="te">{te.badgeText}</p>
            </div>
            <p className="intro">{welcome.guestHonorLabel}</p>
            <p className="intro-te" lang="te">{te.guestHonorLabel}</p>
            <h1 className="couple-names">
              <span>{firstName}</span>
              <span className="ampersand">&amp;</span>
              <span>{secondName}</span>
            </h1>
            <p className="couple-names-te" lang="te">{firstNameTe} <span>&amp;</span> {secondNameTe}</p>
            <div className="hero-end-mark" aria-hidden="true"><span /><Rings /><span /></div>
          </div>
        </div>
      </header>

      <section className="event-details reveal" aria-label="Engagement details">
        <FlowerBorder />
        <div className="date-detail">
          <div className="date-medallion" aria-hidden="true">
            <span>{date.dayOfMonth}</span>
          </div>
          <p className="detail-label">Save the date <span lang="te"> · శుభదినం</span></p>
          <p className="date-main">{date.dayOfWeek}, {date.monthName} {date.dayOfMonth}, {date.year}</p>
          <p className="date-te" lang="te">{te.dayOfWeek}, {te.monthName} {date.dayOfMonth}, {date.year}</p>
          {date.startTimeDisplay && <p className="event-time">{date.startTimeDisplay}</p>}
        </div>
        <div className="detail-divider" aria-hidden="true" />
        <div className="venue-detail">
          <VenueIcon />
          <p className="detail-label">{en.venueEyebrow} <span lang="te"> · {te.venueEyebrow}</span></p>
          <p className="venue-name">{en.venueName}</p>
          <p className="venue-name-te" lang="te">{te.venueName}</p>
          <p className="address">{en.venueAddress}</p>
          <p className="address address-te" lang="te">{te.venueAddress}</p>
        </div>
        <div className="actions">
          <a className="action action-primary" href={venue.googleMapsUrl} target="_blank" rel="noopener noreferrer">
            <span>View location</span><span lang="te">లొకేషన్ చూడండి</span>
          </a>
          <a className="action action-secondary" href={shareUrl} target="_blank" rel="noopener noreferrer">
            <span>Share on WhatsApp</span><span lang="te">వాట్సాప్‌లో షేర్ చేయండి</span>
          </a>
        </div>
      </section>

      <div className="story-composition">
        <section className="blessings reveal" aria-label="Invitation and blessings">
          <FlowerBorder />
          <StarMark className="blessing-star" />
          <div className="blessing-grid">
            <div className="blessing-panel">
              <p className="salam" lang="ar" dir="rtl">{greeting.salamArabic}</p>
              <p className="blessing-copy">{en.invitationLead}</p>
              <p className="blessing-copy blessing-copy-te" lang="te">{te.invitationLead}</p>
            </div>
            <div className="blessing-panel blessing-prayer">
              <p className="dua" lang="ar" dir="rtl">{dua.blessingDuaArabic}</p>
              <p className="blessing-copy">{en.blessingDuaTranslation}</p>
              <p className="blessing-copy blessing-copy-te" lang="te">{te.blessingDuaTranslation}</p>
            </div>
          </div>
        </section>
      </div>

      <section className="countdown-section reveal" aria-label="Countdown">
        <FlowerBorder />
        <StarMark className="countdown-star" />
        <p className="detail-label">Counting the moments <span lang="te"> · ఆ శుభ ఘడియల కోసం</span></p>
        <Countdown date={date} translations={translations} />
      </section>
      <footer className="invitation-footer">
        <FlowerBorder />
        <p>{dua.closingNote}</p>
        <p lang="te">{te.closingNote}</p>
      </footer>
    </article>
  );
}
