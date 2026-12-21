import React from 'react';
import '../styles/CustomerService.css';

/* ==========================================================================
   SINGLE SOURCE OF TRUTH for every contact detail on this page.
   Change a value here and both the visible text and the link update together,
   so they can never disagree again.
   These values are copied from the footer in App.jsx.
   ========================================================================== */
const CONTACT = {
  company: 'Namaste Sewaro Cargo Service Pvt. Ltd.',
  phoneDisplay: '+977 9851134936',
  phoneHref: 'tel:+9779851134936',
  email: 'namastesewaro@gmail.com',
  addressLine: 'Kathmandu, Nepal',
  addressNote: 'Main office',
  // Same Google Maps embed as the footer
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d733.9240538507814!2d85.34787906024164!3d27.70036566703931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8408b1a92f2b887f%3A0x8aa05535943a166a!2sNamaste%20Sewaro%20Cargo%20Service%20PVT.LTD!5e1!3m2!1sen!2snp!4v1788939188621!5m2!1sen!2snp',
  // Coordinates taken from that same embed (latitude, longitude)
  directionsHref:
    'https://www.google.com/maps/search/?api=1&query=27.70036566703931,85.34787906024164',
};

const helpTopics = [
  'Questions about your logistics account',
  'Cargo routing',
  'Invoice payments',
];

/* ---------- Small inline icons (no extra dependency) ---------- */
const iconProps = {
  viewBox: '0 0 24 24',
  width: 22,
  height: 22,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg {...iconProps} width="16" height="16">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const ExternalIcon = () => (
  <svg {...iconProps} width="14" height="14">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const CheckIcon = () => (
  <svg {...iconProps} width="16" height="16">
    <path d="m5 12 4.5 4.5L19 7" />
  </svg>
);

const CustomerService = ({ onBackClick }) => {
  return (
    <div className="cs-page">
      {/* ---------- Header band ---------- */}
      <header className="cs-hero">
        <div className="cs-hero-inner">
          <button type="button" className="cs-back" onClick={onBackClick}>
            <ArrowLeftIcon />
            Back to home
          </button>

          <span className="cs-eyebrow">Customer support</span>
          <h1 className="cs-title">How can we help?</h1>
          <p className="cs-lead">
            Contact the {CONTACT.company} team about your account, cargo routing or invoice payments.
          </p>
        </div>
      </header>

      <main className="cs-main">
        {/* ---------- Contact cards ---------- */}
        <div className="cs-grid">
          <article className="cs-card">
            <span className="cs-chip"><PhoneIcon /></span>
            <h2 className="cs-card-label">Phone</h2>
            <a className="cs-card-value" href={CONTACT.phoneHref}>
              {CONTACT.phoneDisplay}
            </a>
            <p className="cs-card-note">Call our support team</p>
          </article>

          <article className="cs-card">
            <span className="cs-chip"><MailIcon /></span>
            <h2 className="cs-card-label">Email</h2>
            <a className="cs-card-value cs-card-value-email" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <p className="cs-card-note">Write to us any time</p>
          </article>

          <article className="cs-card">
            <span className="cs-chip"><PinIcon /></span>
            <h2 className="cs-card-label">Office</h2>
            <p className="cs-card-value cs-card-value-text">{CONTACT.addressLine}</p>
            <p className="cs-card-note">{CONTACT.addressNote}</p>
            <a
              className="cs-card-link"
              href={CONTACT.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions <ExternalIcon />
            </a>
          </article>
        </div>

        {/* ---------- Map + what we help with ---------- */}
        <div className="cs-lower">
          <section className="cs-map" aria-label="Office location">
            <iframe
              title={`${CONTACT.company} location`}
              src={CONTACT.mapEmbed}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>

          <section className="cs-help">
            <h2 className="cs-help-title">We can help with</h2>
            <ul className="cs-help-list">
              {helpTopics.map((topic) => (
                <li key={topic}>
                  <span className="cs-tick"><CheckIcon /></span>
                  {topic}
                </li>
              ))}
            </ul>
            <p className="cs-help-tip">
              Please have your tracking number ready so we can find your shipment faster.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default CustomerService;