import { Link } from 'react-router-dom';
import { CourseGrid } from '../components/CourseGrid';
import { Icon } from '../components/Icon';
import {
  CareerJourney,
  EnquirySection,
  FaqSection,
  Hero,
  JobAssistanceSection,
  Pillars,
  SectionHeading,
  WhySection,
} from '../components/sections';
import { courses } from '../content/courses';
import { homeFaqs } from '../content/faqs';
import { testimonials } from '../content/site';
import { useSeo } from '../lib/useSeo';

export default function Home() {
  useSeo();
  return (
    <>
      <Hero />
      <Pillars />

      <section className="section" aria-labelledby="courses-title">
        <div className="container">
          <div className="section-head-row">
            <SectionHeading id="courses-title" eyebrow="Courses" title="Programs built for career growth">
              Every program combines structured training, hands-on projects, certification preparation and job assistance.
            </SectionHeading>
            <Link to="/courses" className="text-link">
              Compare all {courses.length} programs <Icon name="arrowRight" />
            </Link>
          </div>
          <div style={{ marginTop: 'var(--s-5)' }}>
            <CourseGrid compact />
          </div>
        </div>
      </section>

      <WhySection />
      <CareerJourney />
      <JobAssistanceSection />

      {/* Student success: renders only when real, consented testimonials exist. */}
      {testimonials.length > 0 ? (
        <section className="section" aria-labelledby="success-title">
          <div className="container">
            <SectionHeading id="success-title" eyebrow="Student success" title="In our learners’ words" />
            <ul className="audience-grid">
              {testimonials.map((t) => (
                <li key={t.name} className="card">
                  <blockquote style={{ margin: 0 }}>
                    <p>“{t.quote}”</p>
                  </blockquote>
                  <p><strong>{t.name}</strong>, {t.program}</p>
                  {t.outcome ? <p>{t.outcome}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <FaqSection items={homeFaqs} />
      <EnquirySection />
    </>
  );
}
