import { useDeferredValue, useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { courses as allCourses, levels, type Course, type Level } from '../content/courses';
import { Icon } from './Icon';

export function CourseCard({ course, headingLevel = 3 }: { course: Course; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  const shown = course.technologies.slice(0, 4);
  const more = course.technologies.length - shown.length;
  return (
    <article className="card course-card">
      <div className="course-card__foot">
        <span className={course.level === 'Intermediate' ? 'tag tag--gold' : 'tag'}>{course.level}</span>
      </div>
      <H style={{ fontSize: '1.2rem' }}>
        <Link to={`/courses/${course.id}`}>{course.title}</Link>
      </H>
      <p className="course-card__summary">{course.summary}</p>
      <p className="tech">
        <span className="sr-only">Covers: </span>
        {shown.join(' · ')}
        {more > 0 ? ` · +${more} more` : ''}
      </p>
      <dl className="course-card__meta">
        <div>
          <dt>Projects</dt>
          <dd>{course.projects.length} hands-on</dd>
        </div>
        <div>
          <dt>Duration</dt>
          <dd>{course.duration ?? 'On request'}</dd>
        </div>
        {course.mode ? (
          <div>
            <dt>Mode</dt>
            <dd>{course.mode}</dd>
          </div>
        ) : null}
        {course.fees ? (
          <div>
            <dt>Fees</dt>
            <dd>{course.fees}</dd>
          </div>
        ) : null}
        <div className="roles">
          <dt>Leads to roles like</dt>
          <dd>{course.careerRoles.slice(0, 2).join(', ')}</dd>
        </div>
      </dl>
      <span className="text-link" aria-hidden="true">
        View program <Icon name="arrowRight" />
      </span>
    </article>
  );
}

export function CourseGrid({ courses = allCourses, compact }: { courses?: Course[]; compact?: boolean }) {
  return (
    <ul className={`course-grid${compact ? ' course-grid--4' : ''}`}>
      {courses.map((c) => (
        <li key={c.id}>
          <CourseCard course={c} />
        </li>
      ))}
    </ul>
  );
}

/** Catalogue with level filter + search. Used on /courses. */
export function CourseExplorer() {
  const [level, setLevel] = useState<Level | 'All'>('All');
  const [query, setQuery] = useState('');
  const q = useDeferredValue(query).trim().toLowerCase();
  const searchId = useId();

  const results = useMemo(
    () =>
      allCourses.filter(
        (c) =>
          (level === 'All' || c.level === level) &&
          (!q ||
            [c.title, c.summary, ...c.technologies, ...c.careerRoles].some((s) => s.toLowerCase().includes(q))),
      ),
    [level, q],
  );

  return (
    <>
      <div className="filters">
        <div className="segmented" role="group" aria-label="Filter by level">
          {(['All', ...levels] as const).map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>
              {l === 'All' ? 'All levels' : l}
            </button>
          ))}
        </div>
        <div className="search-field">
          <label htmlFor={searchId} className="sr-only">Search courses, tools or roles</label>
          <Icon name="search" />
          <input
            id={searchId}
            type="search"
            placeholder="Search tools or roles, e.g. Python"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      <p className="result-count" aria-live="polite">
        Showing {results.length} of {allCourses.length} programs
      </p>
      {results.length ? (
        <CourseGrid courses={results} />
      ) : (
        <div className="empty-state">
          <p><strong>No programs match that search.</strong></p>
          <p>Try a different tool or role, or ask a counsellor which program fits.</p>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => {
              setQuery('');
              setLevel('All');
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
