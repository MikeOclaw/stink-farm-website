import type { MetadataRoute } from 'next';
import { posts } from '@/lib/blog-posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.stinkfarmgame.com';
  const routes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/buy', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/how-to-play', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/faq', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/farm-families', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/poker', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'monthly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'monthly' },
  ];

  const blogRoutes = posts.map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  }));

  return [...routes, ...blogRoutes].map((route) => ({
    url: `${base}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
