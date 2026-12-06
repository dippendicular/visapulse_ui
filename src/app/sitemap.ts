import type { MetadataRoute } from 'next';
import { services } from '@/content/services';
import { siteUrl } from '@/content/site';

const pages = ['', '/services', '/about', '/fees', '/contact', '/book', '/tools', '/tools/crs', '/tools/fsw-67', '/tools/clb-converter', '/destinations', '/destinations/canada', '/destinations/canada/gallery', '/destinations/australia', '/about/consultant', '/resources/checklists', '/success-stories', '/success-stories/analytics', '/success-stories/gallery', '/resources', '/resources/glossary', '/privacy', '/terms', '/disclaimer', '/complaints', '/accessibility'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: 'weekly' as const })),
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, changeFrequency: 'monthly' as const })),
  ];
}
