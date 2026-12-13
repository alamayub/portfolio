import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  type?: string;
  noIndex?: boolean;
  structuredData?: Record<string, any>;
}

const DEFAULT_TITLE = "Ayub Alam | Senior Full-Stack Software Engineer";
const DEFAULT_DESC = "Official portfolio of Ayub Alam, Senior Full-Stack Software Engineer specializing in Flutter, React, Tauri, Node.js, and distributed systems. 5+ years shipping scalable apps.";
const CANONICAL_ORIGINS = ["https://ayub.pages.dev", "https://ayubalam.com.np"];
const CANONICAL_BASE = CANONICAL_ORIGINS[0];

export function SEO({
  title,
  description = DEFAULT_DESC,
  keywords,
  image,
  type = "website",
  noIndex = false,
  structuredData,
}: SEOProps) {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} | Ayub Alam` : DEFAULT_TITLE;

  // Resolve dynamic URL: prefer active browser origin in client SPA, fallback to canonical domain
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : CANONICAL_BASE;
  const canonicalUrl = `${origin}${pathname === '/' ? '' : pathname}`;
  const resolvedImage = image || `${origin}/favicon.svg`;

  useEffect(() => {
    // 1. Title
    document.title = fullTitle;

    // Helper to set or update meta tag
    const setMeta = (attrName: string, attrVal: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard Search Meta
    setMeta('name', 'description', description);
    if (keywords && keywords.length > 0) {
      setMeta('name', 'keywords', keywords.join(', '));
    }
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // 3. Open Graph (Facebook, LinkedIn, Slack, Discord)
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:image', resolvedImage);
    setMeta('property', 'og:site_name', 'Ayub Alam Portfolio');
    setMeta('property', 'og:locale', 'en_US');

    // 4. Twitter / X Cards (Support both name and property attributes for universal crawler compatibility)
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', resolvedImage);
    setMeta('name', 'twitter:site', '@alamayub85');
    setMeta('name', 'twitter:creator', '@alamayub85');
    setMeta('property', 'twitter:title', fullTitle);
    setMeta('property', 'twitter:description', description);
    setMeta('property', 'twitter:url', canonicalUrl);
    setMeta('property', 'twitter:image', resolvedImage);

    // 5. Canonical Link Tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 6. Dynamic Page-Level Structured Data (JSON-LD)
    const scriptId = 'page-specific-jsonld';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (structuredData) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = scriptId;
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.text = JSON.stringify(structuredData);
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [fullTitle, description, canonicalUrl, keywords, resolvedImage, type, noIndex, structuredData]);

  return null;
}
