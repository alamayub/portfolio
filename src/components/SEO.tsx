import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

const DEFAULT_TITLE = 'Ayub Alam | Senior Full-Stack Software Engineer';
const DEFAULT_DESC =
  'Senior Full-Stack Engineer with 5+ years shipping scalable Flutter, React 19, Tauri, and Node.js systems across mobile, desktop, and web.';
const CANONICAL_ORIGINS = ['https://ayub.pages.dev', 'https://ayubalam.com.np'];
const CANONICAL_BASE = CANONICAL_ORIGINS[0];

const ROUTE_LABELS: Record<string, string> = {
  '/about': 'About',
  '/projects': 'Projects',
  '/experience': 'Experience',
  '/skills': 'Technical Skills',
  '/education': 'Education',
  '/contact': 'Contact',
};

export function SEO({
  title,
  description = DEFAULT_DESC,
  keywords,
  image,
  imageAlt = 'Ayub Alam - Senior Full-Stack Software Engineer',
  type = 'website',
  noIndex = false,
  structuredData,
}: SEOProps) {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} | Ayub Alam` : DEFAULT_TITLE;

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : CANONICAL_BASE;
  const canonicalUrl = `${origin}${pathname === '/' ? '' : pathname}`;
  const resolvedImage = image || `${origin}/og-image.png`;

  useEffect(() => {
    document.documentElement.lang = 'en';
    document.title = fullTitle;

    const setMeta = (attrName: string, attrVal: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 1. Standard Search Meta
    setMeta('name', 'description', description);
    if (keywords && keywords.length > 0) {
      setMeta('name', 'keywords', keywords.join(', '));
    }
    setMeta(
      'name',
      'robots',
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    // 2. Open Graph (LinkedIn, Facebook, Slack, Discord, iMessage)
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:image', resolvedImage);
    setMeta('property', 'og:image:type', 'image/png');
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:alt', imageAlt);
    setMeta('property', 'og:site_name', 'Ayub Alam Portfolio');
    setMeta('property', 'og:locale', 'en_US');

    // 3. Twitter / X Cards
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:url', canonicalUrl);
    setMeta('name', 'twitter:image', resolvedImage);
    setMeta('name', 'twitter:image:alt', imageAlt);
    setMeta('name', 'twitter:site', '@alamayub85');
    setMeta('name', 'twitter:creator', '@alamayub85');

    // 4. Canonical Link Tag (omit on noindex pages such as 404/Admin)
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (noIndex) {
      if (canonicalLink) canonicalLink.remove();
    } else if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    } else {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', canonicalUrl);
      document.head.appendChild(link);
    }

    // 5. Dynamic Page-Level Structured Data + BreadcrumbList JSON-LD
    const scriptId = 'page-specific-jsonld';
    let scriptTag = document.getElementById(
      scriptId
    ) as HTMLScriptElement | null;

    if (noIndex) {
      if (scriptTag) scriptTag.remove();
      return;
    }

    const graphItems: Record<string, unknown>[] = [];
    if (structuredData) {
      graphItems.push(structuredData);
    }

    if (pathname !== '/' && ROUTE_LABELS[pathname]) {
      graphItems.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: ROUTE_LABELS[pathname],
            item: canonicalUrl,
          },
        ],
      });
    }

    if (graphItems.length > 0) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = scriptId;
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.text = JSON.stringify(
        graphItems.length === 1
          ? graphItems[0]
          : {
              '@context': 'https://schema.org',
              '@graph': graphItems,
            }
      );
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [
    fullTitle,
    description,
    canonicalUrl,
    keywords,
    resolvedImage,
    imageAlt,
    type,
    noIndex,
    structuredData,
    pathname,
    origin,
  ]);

  return null;
}
