import type { MetadataRoute } from 'next';
const routes = ['', '/about', '/memberships', '/programs', '/contact'];
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  // Set NEXT_PUBLIC_SITE_URL after the production domain is known; avoid publishing a guessed canonical domain.
  if (!siteUrl) return [];
  return routes.map((route) => ({ url: `${siteUrl}${route}`, changeFrequency: 'monthly', priority: route === '' ? 1 : 0.7 }));
}
