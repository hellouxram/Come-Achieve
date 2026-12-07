import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { site } from '../content/site';

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Per-route title, description, canonical and OG tags. */
export function useSeo(title?: string, description: string = site.defaultDescription) {
  const { pathname } = useLocation();
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : site.defaultTitle;
    const url = `${site.url}${pathname === '/' ? '/' : pathname}`;
    document.title = full;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, pathname]);
}
