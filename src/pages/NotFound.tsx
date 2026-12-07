import { Link } from 'react-router-dom';
import { PageHero } from '../components/sections';
import { useSeo } from '../lib/useSeo';

export default function NotFound() {
  useSeo('Page not found');
  return (
    <PageHero
      eyebrow="404"
      title="We couldn’t find that page"
      actions={
        <>
          <Link to="/" className="btn btn--primary">Go to home</Link>
          <Link to="/courses" className="btn btn--secondary">Browse courses</Link>
        </>
      }
    >
      The link may be out of date. Try one of these instead.
    </PageHero>
  );
}
