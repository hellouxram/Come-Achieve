import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Faq } from '../content/courses';
import {
  bridgeSteps,
  differentiators,
  heroImage,
  jobAssistanceDisclaimer,
  jobServices,
  journey,
  journeyStages,
  pillars,
  site,
} from '../content/site';
import { EnquiryForm } from './EnquiryForm';
import { Icon } from './Icon';

/* ---------- SectionHeading ---------- */
export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  center,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`section-head${center ? ' section-head--center' : ''}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id}>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

/* ---------- Decorative brand sweep ---------- */
export function BrandSweep({ className }: { className: string }) {
  return <img src="/brand/graphics/brand-sweep.svg" alt="" aria-hidden="true" className={className} width={1200} height={320} />;
}

/* ---------- Hero ---------- */
const pathSteps = [
  { title: 'Learn', note: 'Foundations, explained from the ground up' },
  { title: 'Practice', note: 'Labs and hands-on projects' },
  { title: 'Get Skilled', note: 'Go deep in one domain' },
  { title: 'Get Certified', note: 'Certification preparation' },
  { title: 'Get Hired', note: 'Dedicated job assistance' },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <BrandSweep className="hero__sweep" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{site.descriptor} · Hyderabad</p>
          <h1 id="hero-title">
            Learn In-Demand IT Skills, <span className="accent">Get Hired.</span>
          </h1>
          <p className="hero__lead">
            Build practical technology skills and prepare for your next career opportunity with Come Achieve.
          </p>
          <div className="btn-row">
            <Link to="/courses" className="btn btn--primary">
              Explore Courses <Icon name="arrowRight" />
            </Link>
            <Link to="/job-assistance" className="btn btn--secondary">
              Job Assistance
            </Link>
          </div>
          <p className="hero__call">
            Prefer to talk? Call <a href={site.contact.phones[0].href}>{site.contact.phones[0].display}</a> for free career counselling.
          </p>
          <ul className="hero__facts" aria-label="What every program includes">
            <li><Icon name="check" /> Hands-on projects</li>
            <li><Icon name="check" /> Certification preparation</li>
            <li><Icon name="check" /> Non-IT backgrounds welcome</li>
          </ul>
        </div>

        <div className="hero__visual">
          {heroImage ? (
            <div className="hero__photo">
              <img src={heroImage.src} alt={heroImage.alt} width={heroImage.width} height={heroImage.height} fetchPriority="high" />
            </div>
          ) : (
            <figure className="path-card" aria-labelledby="path-title">
              <div className="path-card__head">
                <div>
                  <p id="path-title">From learning to earning</p>
                  <span>How every program is structured</span>
                </div>
                <img src="/brand/logos/logo-symbol-white.svg" alt="" width={52} height={29} />
              </div>
              <ol className="path-steps">
                {pathSteps.map((s) => (
                  <li key={s.title}>
                    <span>
                      <strong>{s.title}</strong>
                      <small>{s.note}</small>
                    </span>
                  </li>
                ))}
              </ol>
              <figcaption className="path-card__note">
                Job assistance is support with your search, not a job guarantee.
              </figcaption>
              <div className="path-card__badge" aria-hidden="true">
                <img src="/brand/icons/location.svg" alt="" width={40} height={38} />
                <p><strong>Hyderabad-based</strong>IT training & career development</p>
              </div>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Pillars ---------- */
export function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="pillars-wrap">
      <div className="container">
        <h2 id="pillars-title" className="sr-only">What Come Achieve offers</h2>
        <ul className="pillars" style={{ listStyle: 'none' }}>
          {pillars.map((p) => (
            <li key={p.title} className="pillar">
              <img src={p.icon} alt="" width={56} height={53} />
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Why Come Achieve ---------- */
export function WhySection() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container why">
        <div className="why__intro">
          <SectionHeading id="why-title" eyebrow="Why Come Achieve" title="Training that starts where you are">
            Programs are built for people at every stage, including people who have never written a line of code. Each one
            begins with the fundamentals, moves into one domain, and finishes with projects, certification prep and interview
            practice.
          </SectionHeading>
          <div className="bridge-panel">
            <h3>Coming from a non-IT background?</h3>
            <p>The bridge program breaks the switch into ten practical steps, each one building on the last.</p>
            <ol>
              {bridgeSteps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <Link to="/courses/non-it-to-it" className="text-link">
              See the bridge program <Icon name="arrowRight" />
            </Link>
          </div>
        </div>
        <ul className="why__list">
          {differentiators.map((d) => (
            <li key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Career journey ---------- */
export function CareerJourney() {
  return (
    <section className="section section--navy" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeading id="journey-title" eyebrow="Your career journey" title="From your first call to job assistance">
          Eight steps, with support at each one. Your counsellor helps you decide where to start.
        </SectionHeading>
        <ol className="journey">
          {journeyStages.map((stage, n) => (
            <li key={stage.label} className="journey__stage">
              <span className="journey__marker" aria-hidden="true" />
              <p className="journey__label">Stage {n + 1}</p>
              <h3>{stage.label}</h3>
              <ul className="journey__steps">
                {stage.steps.map((i) => (
                  <li key={journey[i].title}>
                    <strong>{journey[i].title}</strong>
                    <span>{journey[i].body}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
          <Link to="/contact#enquiry" className="btn btn--primary">Book free counselling <Icon name="arrowRight" /></Link>
          <Link to="/career-paths" className="btn btn--ghost-light">Explore career paths</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Job assistance ---------- */
export function JobAssistanceSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="section section--white" aria-labelledby="assist-title">
      <div className="container assist">
        <div className="assist__intro">
          <SectionHeading id="assist-title" eyebrow="Job assistance" title="Training doesn’t stop at skills">
            Once you finish your program, the career team works with you on everything between your first resume draft and your
            final interview.
          </SectionHeading>
          <p className="note"><Icon name="info" /><span><strong>Who it’s for:</strong> {jobAssistanceDisclaimer}</span></p>
          <div className="btn-row">
            <Link to="/contact#enquiry" className="btn btn--primary">Talk to a career counsellor</Link>
            {showLink ? <Link to="/job-assistance" className="btn btn--secondary">How it works</Link> : null}
          </div>
        </div>
        <ul className="assist__grid">
          {jobServices.map((s) => (
            <li key={s.title} className="card">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- FAQ accordion ---------- */
export function FaqList({ items, idPrefix }: { items: Faq[]; idPrefix: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const expanded = open === i;
        const btnId = `${idPrefix}-q${i}`;
        const panelId = `${idPrefix}-a${i}`;
        return (
          <div key={item.question} className="accordion__item">
            <h3>
              <button
                id={btnId}
                type="button"
                className="accordion__trigger"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : i)}
              >
                {item.question}
                <span className="accordion__icon" aria-hidden="true"><Icon name="chevronDown" /></span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className="accordion__panel" hidden={!expanded}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FaqSection({ items }: { items: Faq[] }) {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-layout__head">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions we hear a lot">
            Straight answers about programs, eligibility, fees and job assistance.
          </SectionHeading>
          <div className="btn-row">
            <Link to="/faq" className="btn btn--secondary btn--sm">See all FAQs</Link>
            <a href={site.contact.phones[0].href} className="btn btn--sm text-link">
              <Icon name="phone" /> {site.contact.phones[0].display}
            </a>
          </div>
        </div>
        <div className="faq-layout__list">
          <FaqList items={items} idPrefix="home-faq" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Conversion / enquiry ---------- */
export function EnquirySection({ title = 'Your next career move starts here.' }: { title?: string }) {
  return (
    <section id="enquiry" className="section section--navy" aria-labelledby="enquiry-title">
      <div className="container enquiry">
        <div className="enquiry__intro">
          <p className="eyebrow">Free career counselling</p>
          <h2 id="enquiry-title">{title}</h2>
          <p>Tell us where you are today and where you want to go. We’ll help you choose the right path.</p>
          <ul className="contact-list">
            {site.contact.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href}>
                  <span className="icon-box"><Icon name="phone" /></span>
                  <span><small>Call us</small><strong>{p.display}</strong></span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.contact.email}`}>
                <span className="icon-box"><Icon name="mail" /></span>
                <span><small>Email</small><strong>{site.contact.email}</strong></span>
              </a>
            </li>
            <li>
              <span className="contact-item">
                <span className="icon-box"><Icon name="pin" /></span>
                <span><small>Location</small><strong>{site.contact.location}</strong></span>
              </span>
            </li>
          </ul>
          <div className="after-submit">
            <h3>What happens after you send this</h3>
            <ol>
              <li>Our career team gets your enquiry and contacts you by phone or email.</li>
              <li>Your first counselling session is free. We talk through your background and goals.</li>
              <li>You get a recommended starting point, plus batch timings to choose from.</li>
            </ol>
          </div>
        </div>
        <div className="enquiry__form">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

/* ---------- Inner page hero ---------- */
export function PageHero({
  eyebrow,
  title,
  children,
  crumbs,
  actions,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  crumbs?: { label: string; to?: string }[];
  actions?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <BrandSweep className="page-hero__sweep" />
      <div className="container">
      <div className="page-hero__inner">
        {crumbs ? (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              {crumbs.map((c) => (
                <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
        ) : null}
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {children ? <p>{children}</p> : null}
        {actions ? <div className="btn-row" style={{ marginTop: 'var(--s-1)' }}>{actions}</div> : null}
      </div>
      </div>
    </section>
  );
}

/* ---------- CTA band ---------- */
export function CtaBand({
  title = 'Not sure which IT career is right for you?',
  body = 'Talk to our career team and find a learning path that fits your background, interests and goals.',
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="section--tight section" aria-label="Career counselling">
      <div className="container">
        <div className="cta-band">
          <BrandSweep className="cta-band__sweep" />
          <div>
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
          <div className="btn-row">
            <Link to="/contact#enquiry" className="btn btn--primary">Book free counselling</Link>
            <a href={site.contact.phones[0].href} className="btn btn--ghost-light"><Icon name="phone" /> Call us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
