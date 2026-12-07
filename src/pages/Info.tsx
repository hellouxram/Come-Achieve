import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import {
  CareerJourney,
  CtaBand,
  EnquirySection,
  FaqList,
  JobAssistanceSection,
  PageHero,
  SectionHeading,
  WhySection,
} from '../components/sections';
import { faqGroups } from '../content/faqs';
import { audiences, faculty, jobAssistanceDisclaimer, site } from '../content/site';
import { useSeo } from '../lib/useSeo';

function FacultyList() {
  return (
    <ul className="faculty-grid">
      {faculty.map((f) => (
        <li key={f.id} className="card faculty-card">
          <span className="avatar" aria-hidden="true">{f.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}</span>
          <div>
            <h3>{f.name}</h3>
            <p className="small-note" style={{ marginTop: 2 }}>{f.expertise.join(' · ')}</p>
            <ul className="check-list" aria-label={`${f.name} certifications`}>
              {f.certifications.map((c) => <li key={c}><Icon name="check" />{c}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function AboutPage() {
  useSeo('About', 'Come Achieve is an IT career training and job-assistance institute in Hyderabad for students, professionals and people from non-IT backgrounds.');
  return (
    <>
      <PageHero eyebrow="About Come Achieve" title="From learning to earning" crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}>
        Come Achieve is an IT career training and job-assistance institute in Hyderabad. We help students and working
        professionals, including people from non-IT backgrounds, build industry-ready skills and step confidently into IT careers.
      </PageHero>

      <section className="section section--white" aria-labelledby="approach-title">
        <div className="container why">
          <div className="why__intro" style={{ position: 'static' }}>
            <SectionHeading id="approach-title" eyebrow="Our approach" title="Skills today. Jobs tomorrow.">
              Learn the fundamentals properly, practise on real projects, prepare for certification, and get dedicated support as
              you enter the job market.
            </SectionHeading>
            <ol className="steps-inline" aria-label="How it adds up">
              {['Learn', 'Practice', 'Get Skilled', 'Get Certified', 'Get Hired'].map((s, i) => (
                <li key={s}><span>0{i + 1}</span>{s}</li>
              ))}
            </ol>
          </div>
          <ul className="why__list">
            {[
              'IT career counselling and skill assessment',
              'Foundation training for complete beginners',
              'Domain specialisation across data, cloud, development, security, testing and more',
              'Hands-on, real-world projects',
              'Certification preparation',
              'Resume, LinkedIn and interview preparation',
            ].map((s) => <li key={s}><p style={{ color: 'var(--c-navy)', fontWeight: 500 }}>{s}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="audience-title">
        <div className="container">
          <SectionHeading id="audience-title" eyebrow="Who it’s for" title="Built for people at every stage">
            Whether you’re in college, already in IT, or have never written a line of code.
          </SectionHeading>
          <ul className="audience-grid">
            {audiences.map((a) => (
              <li key={a.title} className="card"><h3>{a.title}</h3><p>{a.body}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <WhySection />

      <section className="section section--white" aria-labelledby="faculty-title">
        <div className="container">
          <div className="section-head-row">
            <SectionHeading id="faculty-title" eyebrow="Faculty" title="Learn from certified professionals">
              Our faculty hold industry certifications in data, AI and security.
            </SectionHeading>
            <Link to="/faculty" className="text-link">Meet the faculty <Icon name="arrowRight" /></Link>
          </div>
          <FacultyList />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function FacultyPage() {
  useSeo('Faculty', 'Meet Come Achieve faculty, certified professionals in data, AI, Databricks and security.');
  return (
    <>
      <PageHero eyebrow="Faculty" title="Learn from certified professionals" crumbs={[{ label: 'Home', to: '/' }, { label: 'Faculty' }]}>
        Our faculty hold industry certifications in data, AI and security, and teach the way the work is actually done.
      </PageHero>
      <section className="section section--tight" aria-labelledby="faculty-list-title">
        <div className="container">
          <h2 id="faculty-list-title" className="sr-only">Faculty members</h2>
          <FacultyList />
          <p className="small-note" style={{ marginTop: 'var(--s-3)' }}>Full faculty profiles are coming soon.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function JobAssistancePage() {
  useSeo('Job Assistance', 'Resume preparation, LinkedIn guidance, mock interviews and job search support for every Come Achieve learner who completes a program.');
  return (
    <>
      <PageHero
        eyebrow="Career support"
        title="Support from your first resume to your final interview"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Job Assistance' }]}
        actions={<Link to="/contact#enquiry" className="btn btn--primary">Talk to a career counsellor</Link>}
      >
        {jobAssistanceDisclaimer}
      </PageHero>
      <JobAssistanceSection showLink={false} />
      <CareerJourney />
      <section className="section" aria-labelledby="ja-faq-title">
        <div className="container faq-layout">
          <div className="faq-layout__head">
            <SectionHeading id="ja-faq-title" eyebrow="FAQ" title="About job assistance" />
          </div>
          <div className="faq-layout__list">
            <FaqList items={faqGroups.find((g) => g.id === 'job-assistance')!.items} idPrefix="ja-faq" />
          </div>
        </div>
      </section>
      <EnquirySection title="Ready to plan your next move?" />
    </>
  );
}

export function FaqPage() {
  useSeo('FAQ', 'Answers about Come Achieve programs, eligibility, schedule, fees, enrolment, certification preparation and job assistance.');
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}>
        Programs, eligibility, schedule, fees, enrolment and career support.
      </PageHero>
      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          {faqGroups.map((g) => (
            <div key={g.id} className="faq-group">
              <h2 id={`faq-${g.id}`}>{g.title}</h2>
              <FaqList items={g.items} idPrefix={`faq-${g.id}`} />
            </div>
          ))}
          <p style={{ marginTop: 'var(--s-6)' }}>
            Still have a question? Call <a href={site.contact.phones[0].href}>{site.contact.phones[0].display}</a> or{' '}
            <Link to="/contact#enquiry">send an enquiry</Link>.
          </p>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  useSeo('Contact', 'Talk to a Come Achieve career counsellor. Call, email or send an enquiry to find the right IT career path.');
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to a career counsellor" crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}>
        Admissions are open and your first counselling session is free.
      </PageHero>
      <EnquirySection />
    </>
  );
}
