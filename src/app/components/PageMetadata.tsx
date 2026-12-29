import { useEffect } from 'react';
import { useLocation } from 'react-router';
import pageMetadata from '../../../shared/pageMetadata.json';

export function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = pathname.replace(/\/$/, '') || '/';
    const meta = (pageMetadata as Record<string, { title: string; description: string }>)[route];
    const title = meta?.title ?? 'Page Not Found | Ethan Li';
    const description = meta?.description ?? 'Explore Ethan Li’s projects and experiences.';
    document.title = title;
    const setMeta = (attribute: 'name' | 'property', key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, key); document.head.append(element); }
      element.content = value;
    };
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', 'https://www.ethanli.ai/logo.png');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (meta) {
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
      canonical.href = 'https://www.ethanli.ai' + route;
      setMeta('property', 'og:url', canonical.href);
    } else { canonical?.remove(); document.head.querySelector('meta[property="og:url"]')?.remove(); }
  }, [pathname]);
  return null;
}
