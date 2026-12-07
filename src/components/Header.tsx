import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { nav, site } from '../content/site';
import { Icon } from './Icon';

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      // Keep focus inside the toggle + open panel.
      const items = [
        toggleRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>('a, button'),
      ].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);

    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand-link" aria-label={`${site.name}, home`}>
          <img
            src="/brand/logos/logo-horizontal.svg"
            alt={`${site.name}, ${site.descriptor}`}
            width={234}
            height={48}
          />
        </Link>

        <nav className="primary-nav" aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <Link to="/contact#enquiry" className="btn btn--primary btn--sm btn--enrol-desktop">
            Enrol Now
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        ref={panelRef}
        className="mobile-nav"
        data-open={open}
        hidden={!open}
      >
        <nav className="container" aria-label="Mobile">
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className="mobile-nav__link">
                  {item.label}
                  <Icon name="arrowRight" />
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mobile-nav__cta">
            <Link to="/contact#enquiry" className="btn btn--primary">
              Enrol Now
            </Link>
            <a href={site.contact.phones[0].href} className="btn btn--secondary">
              <Icon name="phone" /> Call {site.contact.phones[0].display}
            </a>
          </div>
          <div className="mobile-nav__contact">
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            <span>{site.contact.location}</span>
          </div>
        </nav>
      </div>
    </header>
  );
}
