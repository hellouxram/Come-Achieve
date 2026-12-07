import { Link } from 'react-router-dom';
import { courses } from '../content/courses';
import { nav, site } from '../content/site';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              src="/brand/logos/logo-horizontal-reversed.svg"
              alt={`${site.name}, ${site.descriptor}`}
              width={260}
              height={53}
            />
            <p>IT career training and dedicated job assistance in Hyderabad, from learning to earning.</p>
          </div>

          <div className="footer-col">
            <h2>Explore</h2>
            <ul>
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to}>{n.label}</Link>
                </li>
              ))}
              <li><Link to="/career-paths">Career Paths</Link></li>
              <li><Link to="/faculty">Faculty</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-col--wide">
            <h2>Programs</h2>
            <ul>
              {courses.map((c) => (
                <li key={c.id}>
                  <Link to={`/courses/${c.id}`}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col--contact">
            <h2>Contact</h2>
            <ul>
              {site.contact.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>{p.display}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
              </li>
              <li>{site.contact.location}</li>
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="tagline" aria-label="Achieve more">ACHIEVE MORE.</p>
        </div>
      </div>
    </footer>
  );
}
