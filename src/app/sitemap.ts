import { MetadataRoute } from 'next';
import { getAllRoadmaps } from '@/lib/content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://codingsick.com';

  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/roadmaps`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
  ];

  const roadmaps = getAllRoadmaps();

  const roadmapRoutes = roadmaps.map(rm => ({
    url: `${baseUrl}/roadmaps/${rm.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const topicRoutes: MetadataRoute.Sitemap = [];
  for (const rm of roadmaps) {
    for (const level of rm.levels) {
      for (const topic of level.topics) {
        topicRoutes.push({
          url: `${baseUrl}/roadmaps/${rm.id}/topic/${topic.id}`,
          lastModified: new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        });
      }
    }
  }

  return [...routes, ...roadmapRoutes, ...topicRoutes];
}
