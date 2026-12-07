import { Link, useParams } from 'react-router-dom';
import { CourseExplorer } from '../components/CourseGrid';
import { Icon } from '../components/Icon';
import { CtaBand, FaqList, PageHero } from '../components/sections';
import { getCourse } from '../content/courses';
import { getDomain } from '../content/domains';
import { certificationNote, jobServices } from '../content/site';
import { useSeo } from '../lib/useSeo';
import NotFound from './NotFound';

export function CoursesPage() {
  useSeo('Courses', 'Compare Come Achieve IT programs: Non-IT to IT, Full Stack, Data & AI, Generative AI, Cloud & DevOps, Cyber Security, Testing & QA and Business Intelligence.');
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Find the program that fits where you’re starting"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Courses' }]}
      >
        Eight programs, each with hands-on projects, certification preparation and job assistance. Not sure which one? A free
        counselling call will help you choose.
      </PageHero>
      <section className="section section--tight" aria-labelledby="catalogue-title">
        <div className="container">
          <h2 id="catalogue-title" className="sr-only">All programs</h2>
          <CourseExplorer />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function CourseDetailPage() {
  const { slug } = useParams();
  const course = getCourse(slug);
  useSeo(course?.title ?? 'Program not found', course ? `${course.summary} ${course.description}` : undefined);
  if (!course) return <NotFound />;

  const domain = getDomain(course.domainId);
  const enquire = `/contact?interest=${course.id}#enquiry`;

  return (
    <>
      <PageHero
        eyebrow={course.level}
        title={course.title}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Courses', to: '/courses' }, { label: course.title }]}
        actions={
          <>
            <Link to={enquire} className="btn btn--primary">Enrol now <Icon name="arrowRight" /></Link>
            <Link to="/contact#enquiry" className="btn btn--secondary">Talk to a counsellor</Link>
          </>
        }
      >
        {course.description}
      </PageHero>

      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <div className="two-col">
              <div>
                <h2>Who it’s for</h2>
                <ul className="check-list">
                  {course.audience.map((a) => <li key={a}><Icon name="check" />{a}</li>)}
                </ul>
              </div>
              <div>
                <h2>Prerequisites</h2>
                <ul className="check-list">
                  {course.prerequisites.map((a) => <li key={a}><Icon name="check" />{a}</li>)}
                </ul>
              </div>
            </div>

            <div>
              <h2>Tools & technologies</h2>
              <ul className="chip-list">{course.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>

            <div>
              <h2>Curriculum</h2>
              <ol className="curriculum">
                {course.curriculum.map((m) => (
                  <li key={m.title} className="card">
                    <div>
                      <h3>{m.title}</h3>
                      <p>{m.topics.join(', ')}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="small-note">Indicative outline. The final syllabus is confirmed during counselling.</p>
            </div>

            <div className="two-col">
              <div>
                <h2>Hands-on projects</h2>
                <ul className="check-list">
                  {course.projects.map((p) => <li key={p}><Icon name="check" />{p}</li>)}
                </ul>
                <p className="small-note">Sample projects. Exact projects may vary by batch.</p>
              </div>
              <div>
                <h2>Certification preparation</h2>
                <ul className="check-list">
                  {course.certificationPrep.map((p) => <li key={p}><Icon name="check" />{p}</li>)}
                </ul>
                <p className="small-note">{certificationNote}</p>
              </div>
            </div>

            <div>
              <h2>Career opportunities</h2>
              <ul className="chip-list">{course.careerRoles.map((r) => <li key={r}>{r}</li>)}</ul>
              {domain ? (
                <p style={{ marginTop: 'var(--s-2)' }}>
                  <Link to={`/career-paths/${domain.id}`} className="text-link">Explore the {domain.title} career path <Icon name="arrowRight" /></Link>
                </p>
              ) : null}
            </div>

            <div>
              <h2>Job assistance</h2>
              <ul className="chip-list">{jobServices.map((s) => <li key={s.title}>{s.title}</li>)}</ul>
              <p className="small-note">Dedicated support with your job search, not a guarantee of employment.</p>
            </div>

            <div>
              <h2>Program FAQs</h2>
              <FaqList items={course.faqs} idPrefix={`faq-${course.id}`} />
            </div>
          </div>

          <aside className="detail__aside" aria-label="Program summary">
            <div className="card facts">
              <dl>
                <div><dt>Level</dt><dd>{course.level}</dd></div>
                <div><dt>Duration & batches</dt><dd>{course.duration ?? 'Shared during free counselling'}</dd></div>
                {course.mode ? <div><dt>Mode</dt><dd>{course.mode}</dd></div> : null}
                <div><dt>Fees</dt><dd>{course.fees ?? 'Ask the career team'}</dd></div>
                <div><dt>Projects</dt><dd>{course.projects.length} hands-on projects</dd></div>
                <div><dt>Includes</dt><dd>Certification prep and job assistance</dd></div>
              </dl>
              <Link to={enquire} className="btn btn--primary">Enquire about this program</Link>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand title="Not sure this is the right fit?" body="Compare programs or talk it through with a counsellor before you decide." />
    </>
  );
}
