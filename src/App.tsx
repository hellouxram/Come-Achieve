import { useEffect, useRef } from 'react';
import { Link, Outlet, createBrowserRouter, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Icon } from './components/Icon';
import { site } from './content/site';
import { CareerPathDetailPage, CareerPathsPage } from './pages/CareerPaths';
import { CourseDetailPage, CoursesPage } from './pages/Courses';
import Home from './pages/Home';
import { AboutPage, ContactPage, FacultyPage, FaqPage, JobAssistancePage } from './pages/Info';
import NotFound from './pages/NotFound';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    // Leave focus alone on the initial load so the skip link stays the first tab stop.
    if (first.current) {
      first.current = false;
      if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
      return;
    }
    if (hash) {
      // Wait for the route to render before scrolling to the anchor.
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
      return;
    }
    window.scrollTo(0, 0);
    // Move focus to main content on route change for screen-reader users.
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}

function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Outlet />
      </main>
      <Footer />
      <nav className="quick-bar" aria-label="Quick contact">
        <a href={site.contact.phones[0].href} className="btn btn--secondary"><Icon name="phone" /> Call</a>
        <Link to="/contact#enquiry" className="btn btn--primary">Enquire</Link>
      </nav>
    </>
  );
}

// Preserves every route on the live site, plus /job-assistance.
export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'courses', element: <CoursesPage /> },
      { path: 'courses/:slug', element: <CourseDetailPage /> },
      { path: 'job-assistance', element: <JobAssistancePage /> },
      { path: 'career-paths', element: <CareerPathsPage /> },
      { path: 'career-paths/:slug', element: <CareerPathDetailPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'faculty', element: <FacultyPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
