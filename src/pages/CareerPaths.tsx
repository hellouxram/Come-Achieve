import { useDeferredValue, useId, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CourseGrid } from '../components/CourseGrid';
import { Icon } from '../components/Icon';
import { CtaBand, PageHero } from '../components/sections';
import { getCourse, type Course } from '../content/courses';
import { domainMatches, domains, getDomain } from '../content/domains';
import { useSeo } from '../lib/useSeo';
import NotFound from './NotFound';

export function CareerPathsPage() {
  useSeo('IT Career Paths', 'Explore 10 IT domains and the roles in each, from software development and data to cloud, security and testing.');
  const [query, setQuery] = useState('');
  const q = useDeferredValue(query);
  const sid = useId();
  const results = domains.filter((d) => domainMatches(d, q));
  const roleCount = domains.reduce((n, d) => n + d.roles.length, 0);

  return (
    <>
      <PageHero eyebrow={`${domains.length} domains, ${roleCount} roles`} title="Explore IT career paths" crumbs={[{ label: 'Home', to: '/' }, { label: 'Career Paths' }]}>
        Find the technology domain that matches your interests and goals, then see which program prepares you for it.
      </PageHero>
      <section className="section section--tight" aria-labelledby="domains-title">
        <div className="container">
          <h2 id="domains-title" className="sr-only">All career domains</h2>
          <div className="filters" style={{ marginTop: 0 }}>
            <div className="search-field">
              <label htmlFor={sid} className="sr-only">Search roles, domains or tools</label>
              <Icon name="search" />
              <input id={sid} type="search" placeholder="Search roles or tools, e.g. AWS" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>
          <p className="result-count" aria-live="polite">Showing {results.length} of {domains.length} domains</p>
          <ul className="course-grid">
            {results.map((d) => (
              <li key={d.id}>
                <article className="card domain-card">
                  <span className={d.programIds.length ? 'tag' : 'tag tag--muted'} style={{ justifySelf: 'start' }}>
                    {d.programIds.length ? 'Program available' : 'Career guidance'}
                  </span>
                  <h3><Link to={`/career-paths/${d.id}`}>{d.title}</Link></h3>
                  <p>{d.summary}</p>
                  <ul className="chip-list">{d.roles.slice(0, 4).map((r) => <li key={r}>{r}</li>)}</ul>
                </article>
              </li>
            ))}
          </ul>
          {results.length === 0 ? (
            <div className="empty-state">
              <p><strong>No domains match that search.</strong></p>
              <button type="button" className="btn btn--secondary btn--sm" onClick={() => setQuery('')}>Clear search</button>
            </div>
          ) : null}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function CareerPathDetailPage() {
  const { slug } = useParams();
  const domain = getDomain(slug);
  useSeo(domain ? `${domain.title} Career Path` : 'Career path not found', domain?.description);
  if (!domain) return <NotFound />;
  const programs = domain.programIds.map(getCourse).filter((c): c is Course => Boolean(c));

  return (
    <>
      <PageHero
        eyebrow="Career path"
        title={domain.title}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Career Paths', to: '/career-paths' }, { label: domain.title }]}
        actions={<Link to={`/contact?interest=${domain.id}#enquiry`} className="btn btn--primary">Get guidance <Icon name="arrowRight" /></Link>}
      >
        {domain.description}
      </PageHero>
      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <div>
              <h2>Career roles</h2>
              <ul className="chip-list">{domain.roles.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <div className="two-col">
              <div>
                <h2>Skills you’ll build</h2>
                <ul className="check-list">{domain.skills.map((s) => <li key={s}><Icon name="check" />{s}</li>)}</ul>
              </div>
              <div>
                <h2>Tools</h2>
                <ul className="chip-list">{domain.tools.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </div>
            <div>
              <h2>Prepare with</h2>
              {programs.length ? (
                <CourseGrid courses={programs} />
              ) : (
                <p>There isn’t a dedicated program for this domain yet. A counsellor can suggest the closest starting point for you.</p>
              )}
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
