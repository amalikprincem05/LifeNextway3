import type { MetadataRoute } from 'next';
import { ALL_TOOLS, INITIAL_GUIDES, INITIAL_BLOG_POSTS } from '@/lib/data/catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lifenextway.com';
  const staticRoutes = [
    '',
    '/tools',
    '/guides',
    '/blog',
    '/about',
    '/contact',
    '/faq',
    '/privacy-policy',
    '/terms-and-conditions',
    '/affiliate-disclosure',
    '/disclaimer',
    '/cookie-policy',
    '/search',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const toolRoutes = ALL_TOOLS.map((t) => ({
    url: `${baseUrl}/tools/${t.slug}`,
    lastModified: new Date(),
  }));

  const guideRoutes = INITIAL_GUIDES.map((g) => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = INITIAL_BLOG_POSTS.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...toolRoutes, ...guideRoutes, ...blogRoutes];
}
