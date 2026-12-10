import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

const routes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/regular', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/deep', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/moving', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/subscription', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
    { path: '/cookies', priority: 0.2, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
    return routes.map(({ path, priority, changeFrequency }) => ({
        url: `${site.url}${path === '/' ? '' : path}`,
        changeFrequency,
        priority,
    }));
}
